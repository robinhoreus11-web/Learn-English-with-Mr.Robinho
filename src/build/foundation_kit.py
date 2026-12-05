# Helpers for writing foundation lessons in the same format as courses.json lessons.
import hashlib


def mc(q, correct, *wrong, why=''):
    """Multiple choice; the correct option is placed at a stable, varied position."""
    opts = list(wrong)
    k = int(hashlib.md5(q.encode()).hexdigest(), 16) % (len(wrong) + 1)
    opts.insert(k, correct)
    return {"t": "mc", "q": q, "o": opts, "c": opts.index(correct), "why": why}


def gap(q, answers, why=''):
    return {"t": "gap", "q": q, "a": list(answers), "why": why}


def speak(en, ar):
    return {"type": "speak", "en": en, "ar": ar}


def write(en, ar):
    return {"type": "write", "en": en, "ar": ar}


def lesson(code, title, title_en, body, vocab, dlg, ph, ex, task):
    assert 8 <= len(vocab) <= 12, code
    assert len(ex) >= 5, code
    return {"level": code[:2], "id": "f-" + code, "code": code, "title": title, "title_en": title_en,
            "body": body.strip(), "vocab": [list(v) for v in vocab], "dlg": [list(d) for d in dlg],
            "ph": ph, "ex": ex, "task": task}
