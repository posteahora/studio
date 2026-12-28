"""Word-level transcript of a recording, made locally with faster-whisper (nothing leaves this machine).
  python pipeline/transcribe.py <video or audio> <words.json> <models dir> [--language es] [--clean] [--names "Claude Code, ChatGPT"] [--model turbo]
  python pipeline/transcribe.py --download <models dir>        # only fetch the speech model (setup does this)
Writes {"source", "transcriber", "language", "duration", "words": [{"text", "start", "end"}]}, times in seconds.
The model is Whisper large-v3-turbo, which hears Spanish, Portuguese and English equally well. The language is
recognised from the first half minute of speech; --language says it instead (a stretch of a recording whose language is known).
The model is read from <models dir>/faster-whisper-<model>; if it is not there, it is downloaded (about 1.6 GB, once).
By default the transcript is VERBATIM: Whisper is nudged, in the language spoken, to write down fillers and restarts
(um, uh, repeated words) so the clean-up edit can find and cut them. --clean turns that off. A short recording (one line of
a voiceover) is only heard reliably without it. --names gives the recogniser the spelling of names it could not know.
Word times are its estimates, good to a few hundredths of a second.
"""
import hashlib, json, os, re, subprocess, sys
from pathlib import Path

MODEL = 'turbo'
# The one version of the model this project was tested with, and the checksum its weights must match.
REPOSITORY, REVISION = 'dropbox-dash/faster-whisper-large-v3-turbo', '0a363e9161cbc7ed1431c9597a8ceaf0c4f78fcf'
WEIGHTS = 'e76620f83d5f5b69efd3d87e3dc180c1bd21df9fbebacfd4335e5e1efcc018da'
FILES = ('model.bin', 'config.json', 'tokenizer.json', 'vocabulary.json', 'preprocessor_config.json')
# A prompt written the way the speech should be transcribed keeps the hesitations in. In the wrong language it does harm.
VERBATIM = {
    'en': 'Um, uh, so, like, you know, I, I mean, uh, okay.',
    'es': 'Eh, este, o sea, bueno, pues, yo, yo digo, mmm, vale.',
    'pt': 'É, hum, tipo, então, né, eu, eu acho, ahn, tá.',
}


def model_folder(models, name=MODEL):
    """The folder of the speech model, downloaded first if it is not all there."""
    local = Path(models) / f'faster-whisper-{name}'
    if name != MODEL and (local / 'model.bin').exists(): return local
    if name == MODEL and all((local / f).exists() for f in FILES): return local
    from faster_whisper.utils import download_model
    print(f'Downloading the {name} speech model into {models} (once{", about 1.6 GB" if name == MODEL else ""})…', flush=True)
    try:
        if name == MODEL: download_model(REPOSITORY, output_dir=str(local), revision=REVISION)
        else: download_model(name, output_dir=str(local))
    except Exception as error: sys.exit(f'The speech model could not be downloaded. Check the internet connection and try again; what has arrived is kept.\n{str(error)[-500:]}')
    if name == MODEL:
        digest = hashlib.sha256()
        with open(local / 'model.bin', 'rb') as f:
            while block := f.read(1 << 22): digest.update(block)
        if digest.hexdigest() != WEIGHTS:
            (local / 'model.bin').unlink()
            sys.exit('The speech model does not match its expected checksum; removed it. Try again.')
    return local


def language_of(model, sound):
    """The language spoken, from the first half minute of speech; None if there is no speech to tell it from."""
    from faster_whisper.vad import get_speech_timestamps
    if not get_speech_timestamps(sound): return None
    found, sure, every = model.detect_language(sound, vad_filter=True)
    # Unsure is nearly always one of the languages this product is for, taken for a neighbour of it (Galician).
    return found if sure >= .5 else max((p, code) for code, p in every if code in VERBATIM)[1]


def main():
    if sys.argv[1:2] == ['--download']:
        if len(sys.argv) != 3: sys.exit(__doc__)
        model_folder(sys.argv[2]); return
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if len(args) < 3: sys.exit(__doc__)
    option = lambda name: sys.argv[sys.argv.index(name) + 1] if name in sys.argv else None
    source, output, models = args[0], args[1], Path(args[2])
    name, language = option('--model') or MODEL, option('--language')
    if language and not re.fullmatch('[a-z]{2,3}', language): sys.exit(f'"{language}" is not a language code. Use two letters, such as es, pt or en.')
    import numpy as np
    from faster_whisper import WhisperModel
    model = WhisperModel(str(model_folder(models, name)), device='cpu', compute_type='int8', cpu_threads=min(8, max(4, (os.cpu_count() or 4) // 2)), local_files_only=True)
    # Decode with FFmpeg so word times are clip times: a recording's audio track often starts a little after its
    # picture (0.13 s on a phone), and first_pts=0 pads that gap instead of silently dropping it.
    decoded = subprocess.run(['ffmpeg', '-v', 'error', '-i', source, '-vn', '-ac', '1', '-ar', '16000', '-af', 'aresample=async=1:first_pts=0', '-f', 'f32le', '-'], capture_output=True)
    if decoded.returncode != 0 or not decoded.stdout: sys.exit('Could not read the audio of ' + source + '\n' + decoded.stderr.decode()[-500:])
    sound = np.frombuffer(decoded.stdout, dtype=np.float32)
    language = 'en' if name.endswith('.en') else language or language_of(model, sound)
    words = []
    if language:
        segments, _ = model.transcribe(sound, language=language, word_timestamps=True, vad_filter=True, condition_on_previous_text=False, beam_size=5,
                                       initial_prompt=None if '--clean' in sys.argv else VERBATIM.get(language), hotwords=option('--names') or None)
        for segment in segments:
            for word in segment.words or []:
                text = word.word.strip()
                # A piece that comes without its space belongs to the word before it: "d" + "'água", "10" + ",000".
                if text and words and language in VERBATIM and not word.word.startswith(' '): words[-1].update(text=words[-1]['text'] + text, end=max(words[-1]['end'], round(float(word.end), 3)))
                elif text and word.end > word.start: words.append({'text': text, 'start': round(float(word.start), 3), 'end': round(float(word.end), 3)})
    Path(output).write_text(json.dumps({'source': Path(source).name, 'transcriber': f'faster-whisper {name} (local)', 'language': language, 'duration': round(len(sound) / 16000, 3), 'words': words}, indent=1) + '\n')
    print(f'Transcribed {len(words)} words locally{f" (language: {language})" if language else ""} -> {output}')


if __name__ == '__main__': main()
