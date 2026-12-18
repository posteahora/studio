"""Stage 1b: narrate a storyboard with the free local Kokoro voice.
Writes projects/<name>/voice/<shot>.wav and voice/voice.json (durations + word timings).
Run through `npm run voice <project>`; no network or paid call is made.
"""
import json, re, sys
from pathlib import Path
import numpy as np
import soundfile as sf
import onnxruntime as ort
from kokoro_onnx import Kokoro
from phonemizer import phonemize

project, models = Path(sys.argv[1]), Path(sys.argv[2])
storyboard = json.loads((project / 'storyboard.json').read_text())
settings = {'provider': 'kokoro', 'speed': 1.0, **storyboard.get('voice', {})}
if settings['provider'] != 'kokoro':
    sys.exit(f"Only the local 'kokoro' voice is wired into the pipeline so far (storyboard asks for '{settings['provider']}').")

# The narration's language: English (the default), Spanish (Latin American unless "es-es") or Brazilian Portuguese.
# English keeps the v1.1 model it was tuned on; Spanish and Portuguese use Kokoro v1.0, which has their voices.
LANGUAGES = {
    'en': ('en', 'en-us', 'af_maple'), 'en-us': ('en', 'en-us', 'af_maple'),
    'es': ('es', 'es-419', 'ef_dora'), 'es-419': ('es', 'es-419', 'ef_dora'), 'es-mx': ('es', 'es-419', 'ef_dora'), 'es-es': ('es', 'es', 'ef_dora'),
    'pt': ('pt', 'pt-br', 'pf_dora'), 'pt-br': ('pt', 'pt-br', 'pf_dora'), 'pt-pt': ('pt', 'pt', 'pf_dora'),
}
asked = str(settings.get('language') or 'en').strip().lower()
if asked not in LANGUAGES:
    sys.exit(f'The built-in voice speaks English ("en"), Spanish ("es") and Portuguese ("pt"); the storyboard asks for "{asked}". For another language use ElevenLabs or a recording.')
lang, espeak, default_voice = LANGUAGES[asked]
settings['language'] = lang
settings.setdefault('voice', default_voice)
model, voices, vocab = (('kokoro-v1.1-zh.onnx', 'voices-v1.1-zh.bin', models / 'config.json') if lang == 'en' else ('kokoro-v1.0.onnx', 'voices-v1.0.bin', None))
if not (models / model).exists():
    sys.exit(f'The voice model for {asked} ({model}) is not installed. Run:  npm run setup')

out = project / 'voice'; out.mkdir(exist_ok=True)
index_file = out / 'voice.json'
previous = json.loads(index_file.read_text()) if index_file.exists() else {}
same_voice = all(previous.get(k, 'en' if k == 'language' else None) == settings[k] for k in ('provider', 'voice', 'speed', 'language'))

options = ort.SessionOptions(); options.intra_op_num_threads = 4
session = ort.InferenceSession(str(models / model), sess_options=options, providers=['CPUExecutionProvider'])
kokoro = Kokoro.from_session(session, str(models / voices), **({'vocab_config': str(vocab)} if vocab else {}))
# A voice of another language would read the words with the wrong accent: say which ones fit.
fits = {'en': 'ab', 'es': 'e', 'pt': 'p'}[lang]
if settings['voice'] not in kokoro.get_voices() or settings['voice'][0] not in fits:
    choices = ', '.join(v for v in kokoro.get_voices() if v[0] in fits)
    sys.exit(f'"{settings["voice"]}" is not a {asked} voice. Pick one of: {choices}.')

# Names the speech engine would split or misread, said as their owners say them (keys: lowercase, no punctuation).
LEXICON = {
    'posteahora': 'pˈosteaˈoɾa',
    'posteahora.com': {'en': 'pˈosteaˈoɾadˈɑːtkˈɑːm', 'es': 'pˈosteaˈoɾapˈuntokˈom', 'pt': 'pˈosteaˈoɾapˈontʊkˈom'},
}
said_as = lambda entry: entry.get(lang, entry['en']) if isinstance(entry, dict) else entry
PUNCT = '.,!?;:…'

def clean(phones):
    if lang == 'en':
        phones = phones.replace('ɚ', 'əɹ').replace('ɝ', 'ɜːɹ').replace('ɐ', 'ə').replace('ɬ', 'l')
    return ''.join(c for c in phones if c in kokoro.tokenizer.vocab)

def phonemes(text):
    """The line as phonemes, and whether each word of the text is one spoken word in them.
    The whole line is tried first (the most natural reading). When the engine splits or joins words (a brand name,
    a dash on its own), every word is read on its own, so the timings line up with the text word for word."""
    tokens = text.split()
    whole = clean(phonemize(text, language=espeak, preserve_punctuation=True, with_stress=True).strip())
    if len([w for w in whole.split(' ') if w.strip(PUNCT)]) == len(tokens) and not any(t.lower().strip(PUNCT + '"\'') in LEXICON for t in tokens):
        return whole, list(range(len(tokens)))
    read = phonemize(tokens, language=espeak, preserve_punctuation=True, with_stress=True)
    words, spoken = [], []
    for index, (token, said) in enumerate(zip(tokens, read)):
        key = token.lower().strip(PUNCT + '"\'')
        said = said_as(LEXICON[key]) + token[len(token.rstrip(PUNCT)):] if key in LEXICON else said.replace(' ', '')
        said = clean(said.strip())
        if said.strip(PUNCT): words.append(said); spoken.append(index)
    return ' '.join(words), spoken

def spread(tokens, duration):
    """Fallback timing: share the real duration between words by letter count."""
    weights = [len(t) + 2 for t in tokens]; total = sum(weights); at = 0.0; words = []
    for token, weight in zip(tokens, weights):
        end = at + duration * weight / total; words.append({'text': token, 'start': round(at, 3), 'end': round(end, 3)}); at = end
    return words

shots = {}
for shot in storyboard['shots']:
    # A shot id becomes a file name here: the same rule as the check (pipeline/timeline.js), so it cannot name a path.
    if not re.fullmatch(r'[a-z0-9-]+', str(shot.get('id') or '')):
        sys.exit(f"Shot {str(shot.get('id'))[:40]!r} needs an \"id\" made of lowercase letters, digits and dashes. Run the check on the storyboard first.")
    text = (shot.get('narration') or '').strip()
    if not text: continue
    old = previous.get('shots', {}).get(shot['id'])
    phones, spoken_tokens = phonemes(text)
    # Kept when the line, the voice and its reading are the same. A reading changes when a name is added to LEXICON;
    # a take from before readings were stored is kept unless its words were spread by guesswork.
    same_reading = old.get('phonemes') == phones if old and 'phonemes' in old else bool(old) and old.get('timing') == 'model'
    if same_voice and old and old['text'] == text and same_reading and (out / old['file']).exists():
        shots[shot['id']] = {**old, 'phonemes': phones}; print(f"  {shot['id']}: unchanged, kept"); continue
    audio, rate, timings = kokoro.create_timed(phones, voice=settings['voice'], speed=settings['speed'], lang={'en': 'en-us', 'es': 'es', 'pt': 'pt-br'}[lang], is_phonemes=True, sentence_pause=.12, clause_pause=.05)
    duration = len(audio) / rate
    # Group phoneme timings into words at the spaces the model actually spoke.
    words, group = [], []
    for t in [*(timings or []), None]:
        if t is not None and t.phoneme != ' ': group.append(t); continue
        spoken = [p for p in group if p.phoneme not in PUNCT]
        if spoken: words.append({'start': round(float(spoken[0].start), 3), 'end': round(float(spoken[-1].end), 3)})
        group = []
    tokens = text.split()
    if words and len(words) == len(spoken_tokens):
        # A word with nothing to say (a dash) sits, without length, where the word before it ended.
        timed, at = [], 0.0
        by_token = dict(zip(spoken_tokens, words))
        for index, token in enumerate(tokens):
            word = by_token.get(index) or {'start': at, 'end': at}
            timed.append({**word, 'text': token}); at = word['end']
        words, timing = timed, 'model'
    else:
        words, timing = spread(tokens, duration), 'spread'
    file = f"{shot['id']}.wav"
    sf.write(out / file, audio, rate, subtype='PCM_16')
    shots[shot['id']] = {'text': text, 'file': file, 'duration': round(duration, 3), 'timing': timing, 'phonemes': phones, 'words': words}
    print(f"  {shot['id']}: {duration:.2f}s, {len(words)} words ({timing} timing)", flush=True)

index_file.write_text(json.dumps({**settings, 'shots': shots}, indent=2) + '\n')
print(f"Narrated {len(shots)} shots with Kokoro {settings['voice']} ({lang}) -> {out.name}/")
