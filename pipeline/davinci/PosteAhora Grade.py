# PosteAhora Studio: colour-grades clips in DaVinci Resolve (the free version is enough).
#
# Run it from DaVinci Resolve: Workspace > Scripts > PosteAhora Grade. It reads the job the studio wrote,
#   ~/Library/Application Support/PosteAhora Studio/grade-job.json   (macOS)
#   %APPDATA%\PosteAhora Studio\grade-job.json                        (Windows)
# {"lut": "PosteAhora/poster-talk.cube", "width": 1080, "height": 1920, "fps": 30,
#  "clips": [{"input": "/abs/footage.mp4", "output": "/abs/footage-graded.mp4"}]}
# and, for each clip, imports it into a project called "PosteAhora Grade", puts the LUT on its first node, renders an
# H.264 MP4 with the original sound next to where the studio expects it, and writes the outcome back into the job file
# ("status": "done" or "failed", with "log").
# Free Resolve runs scripts only from this menu (external scripting is a Studio feature), hence the one click.
import json, os, sys, time

try:
    resolve  # defined by Resolve when the script runs from its menu
except NameError:
    import DaVinciResolveScript as dvr  # running from a terminal against Resolve Studio
    resolve = dvr.scriptapp('Resolve')

if sys.platform == 'win32':
    BASE = os.path.join(os.environ.get('APPDATA', ''), 'PosteAhora Studio')
else:
    BASE = os.path.expanduser('~/Library/Application Support/PosteAhora Studio')
JOB = os.path.join(BASE, 'grade-job.json')
log = []


def say(*a):
    line = ' '.join(str(x) for x in a)
    log.append(line)
    print('[PosteAhora Grade]', line)


def finish(job, status):
    job['status'], job['log'], job['finishedAt'] = status, log, time.strftime('%Y-%m-%dT%H:%M:%S')
    with open(JOB, 'w') as f: json.dump(job, f, indent=1)
    say('finished:', status)


def main():
    if not os.path.exists(JOB):
        say('No job at', JOB, '- ask the studio (or your agent) to prepare one first.'); return
    job = json.load(open(JOB))
    if not resolve:
        say('Resolve is not reachable.'); return
    pm = resolve.GetProjectManager()
    name = 'PosteAhora Grade ' + time.strftime('%Y%m%d-%H%M%S')
    project = pm.CreateProject(name)
    if not project:
        say('Could not create the project', name); return finish(job, 'failed')
    w, h, fps = str(job.get('width', 1080)), str(job.get('height', 1920)), str(job.get('fps', 30))
    for k, v in (('timelineResolutionWidth', w), ('timelineResolutionHeight', h), ('timelineFrameRate', fps),
                 ('timelinePlaybackFrameRate', fps)):
        if not project.SetSetting(k, v): say('setting', k, 'was not accepted')
    project.RefreshLUTList()
    pool = project.GetMediaPool()
    lut = job.get('lut', 'PosteAhora/poster-talk.cube')
    jobs = []
    for i, clip in enumerate(job.get('clips', [])):
        items = pool.ImportMedia([clip['input']])
        if not items:
            say('Could not import', clip['input']); return finish(job, 'failed')
        tl = pool.CreateTimelineFromClips('grade %d' % (i + 1), items)
        project.SetCurrentTimeline(tl)
        resolve.OpenPage('color')
        for item in tl.GetItemListInTrack('video', 1):
            if not item.SetLUT(1, lut):
                say('Could not set the LUT', lut, '- is it in the LUT folder?'); return finish(job, 'failed')
        say('graded', os.path.basename(clip['input']), 'with', lut)
        resolve.OpenPage('deliver')
        codecs = project.GetRenderCodecs('mp4') or {}
        codec = next((v for k, v in codecs.items() if '264' in k or '264' in v), 'H264')
        project.SetCurrentRenderFormatAndCodec('mp4', codec)
        out = clip['output']
        project.SetRenderSettings({'SelectAllFrames': True, 'TargetDir': os.path.dirname(out),
                                   'CustomName': os.path.splitext(os.path.basename(out))[0], 'ExportVideo': True,
                                   'ExportAudio': True, 'FormatWidth': int(w), 'FormatHeight': int(h), 'VideoQuality': 'Best'})
        jobs.append(project.AddRenderJob())
    if not project.StartRendering(jobs):
        say('Rendering did not start'); return finish(job, 'failed')
    while project.IsRenderingInProgress(): time.sleep(1)
    bad = [j for j in jobs if (project.GetRenderJobStatus(j) or {}).get('JobStatus') != 'Complete']
    for j in jobs: say('render', j, project.GetRenderJobStatus(j))
    pm.SaveProject()
    finish(job, 'failed' if bad else 'done')


main()
