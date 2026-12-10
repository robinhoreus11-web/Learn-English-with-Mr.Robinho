# Kit for the B1–C2 lessons: each lesson is written once with its Arabic and Bengali explanations side by side.
from foundation_kit import mc as _mc, gap as _gap, lesson as _lesson

BN = {}   # Bengali text for each lesson code, read by lessons_bn_adv.py


def mc(q, correct, *wrong, why=('', '')):
    e = _mc(q, correct, *wrong, why=why[0]); e['_bn'] = why[1]; return e


def gap(q, answers, why=('', '')):
    e = _gap(q, answers, why=why[0]); e['_bn'] = why[1]; return e


def L2(code, title, title_bn, title_en, body, body_bn, vocab, dlg, ph, ex, task):
    """vocab: (english, arabic, bengali); task: (type, english, arabic, bengali)."""
    clean = [{k: v for k, v in e.items() if k != '_bn'} for e in ex]
    les = _lesson(code, title, title_en, body, [(v[0], v[1]) for v in vocab], dlg, ph, clean,
                  {'type': task[0], 'en': task[1], 'ar': task[2]})
    BN[code] = dict(title=title_bn, body=body_bn.strip(), vocab=[v[2] for v in vocab],
                    why=[e['_bn'] for e in ex], task=task[3])
    return les
