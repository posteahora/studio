"""What the clean-up cut and the listening check need to know about the words of a language: which are only sounds
people make while they think, and which are too common to mean anything when they come back a few words later.
A language matters here: "um" is a hesitation in English and the word "one" in Portuguese.
"""
import re, unicodedata

# Never a word of the language: always a hesitation.
FILLERS = {
    'en': {'um', 'umm', 'uh', 'uhh', 'uhm', 'er', 'erm', 'ah', 'hmm', 'mm', 'mhm'},
    'es': {'eh', 'ehh', 'ehm', 'em', 'mm', 'mmm', 'hm', 'hmm', 'um', 'uh', 'uhm'},
    'pt': {'hum', 'hm', 'hmm', 'mm', 'mmm', 'ahn', 'ahm', 'hã', 'ã', 'ãh', 'ãhn', 'eh', 'ehm', 'uh', 'uhm'},
}
ANY = {'hm', 'hmm', 'mm', 'mmm', 'uhm', 'ehm'}          # a language without a list: only what is a word nowhere
# Ordinary words that are a hesitation only when set off by commas (", like, "; ", este, "; ", tipo, ").
SET_OFF = {
    'en': (('like',), ('you', 'know')),
    'es': (('este',), ('pues',)),
    'pt': (('é',), ('tipo',), ('né',)),
}
SMALL = {
    'en': set("a an the of to in on at by for from with as and or but so if than then that this these those it its it's i you we they he she "
              "my your our their is are was were be been am do does did have has had will would can could not no all some any each every".split()),
    'es': set("un una unos unas el la los las lo al del de a en por para con sin sobre entre y e o u ni pero si que qué como cómo cuando más muy ya "
              "este esta esto estos estas ese esa eso esos esas yo tú vos usted él ella ellos ellas nosotros ustedes me te se nos le les mi mis tu tus su sus "
              "es son era eran fue ser está están estoy estás hay he has ha han hacer hace no sí todo toda todos todas cada algo".split()),
    'pt': set("um uma uns umas o a os as ao aos à às do da dos das de no na nos nas em por pelo pela para pra pro com sem sobre entre e ou nem mas se que como quando mais muito já "
              "este esta isto esse essa isso esses essas aquele aquela eu tu você vocês ele ela eles elas nós me te se nos lhe meu minha seu sua "
              "é são era eram foi ser está estão estou tem têm ter há não sim todo toda todos todas cada algo".split()),
}


def plain(text, accents=True):
    """A word as it is compared: lower case, letters and digits of any alphabet and the apostrophe. Accents tell words
    apart ("esta" and "está"), so they stay unless `accents` is off."""
    text = unicodedata.normalize('NFC', text.lower())
    if not accents: text = ''.join(c for c in unicodedata.normalize('NFD', text) if not unicodedata.combining(c))
    return re.sub(r"[^\w']|_", '', text)


def fillers(language): return FILLERS.get(language, ANY)
def set_off(language): return SET_OFF.get(language, ())
def is_small(word, language):
    """Too common to mark a restart on its own. Without a list for the language, its short words."""
    return word in SMALL[language] if language in SMALL else len(word) <= 3
