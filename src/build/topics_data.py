# Life Topics v15: 20 topics, each lived for 7–10 days. The first three are complete; the rest are listed as coming soon.
import re
from topics_hotel import HOTEL
from topics_health import HEALTH
from topics_travel import TRAVEL
from topics_me_work import ME, WORK
from topics_food_shop import FOOD, SHOP
from topics_emerg_sport import EMERGENCY, SPORT
from topics_b3a import WEATHER, HOME, TECH
from topics_b3b import STUDY, FILMS, FEELINGS
from topics_b4 import NEWS, PLANET, EVENTS, PAPERS, FUTURE
READY = [HOTEL, HEALTH, TRAVEL, ME, WORK, FOOD, SHOP, EMERGENCY, SPORT, WEATHER, HOME, TECH, STUDY, FILMS, FEELINGS, NEWS, PLANET, EVENTS, PAPERS, FUTURE]
import topic_videos

SOON = [
 ('me', '👋', 'التعارف وأنا وحياتي', 'Me and my life', 'আমি ও আমার জীবন', ['عن نفسي', 'الشغل', 'العيلة']),
 ('work', '💼', 'الشغل والوظيفة', 'Work & jobs', 'কাজ ও চাকরি', ['مقابلة عمل', 'يومي في الشغل', 'الزملاء والمدير']),
 ('food', '🍽️', 'الأكل والمطاعم', 'Food & restaurants', 'খাবার ও রেস্তোরাঁ', ['الطلب في المطعم', 'الطبخ في البيت', 'الأكل الصحي']),
 ('shop', '🛍️', 'التسوق والفلوس', 'Shopping & money', 'কেনাকাটা ও টাকা', ['المحلات', 'الأسعار والمساومة', 'البنك والتحويل']),
 ('emergency', '🚨', 'الطوارئ', 'Emergencies', 'জরুরি অবস্থা', ['حادثة', 'الإسعاف والبوليس', 'فقدان حاجة']),
 ('sport', '⚽', 'الرياضة', 'Sport', 'খেলাধুলা', ['كرة القدم', 'كرة السلة', 'الجيم واللياقة']),
 ('weather', '🌦️', 'الطقس والأماكن', 'Weather & places', 'আবহাওয়া ও জায়গা', ['الجو', 'المدن', 'الطبيعة']),
 ('home', '🏠', 'البيت والسكن', 'Home & housing', 'বাড়ি ও বাসস্থান', ['إيجار شقة', 'مشاكل البيت والتصليح', 'الجيران']),
 ('tech', '📱', 'التكنولوجيا والموبايل', 'Technology & phones', 'প্রযুক্তি ও ফোন', ['التطبيقات', 'مشكلة تقنية', 'السوشيال ميديا']),
 ('study', '🎓', 'التعليم والتعلّم', 'Education & learning', 'শিক্ষা', ['المدرسة والجامعة', 'تعلّم لغة', 'الامتحانات']),
 ('films', '🎬', 'الأفلام والمسلسلات والموسيقى', 'Films, series & music', 'সিনেমা ও গান', ['تحكي فيلم', 'رأيك', 'الحاجات اللي بتحبها']),
 ('feelings', '💬', 'المشاعر والعلاقات', 'Feelings & relationships', 'অনুভূতি ও সম্পর্ক', ['تعبّر عن إحساسك', 'الصحاب', 'حل خلاف']),
 ('news', '📰', 'الأخبار (بشكل محايد)', 'The news (neutral)', 'খবর', ['تفهم خبر', 'تقول رأيك بأدب', 'تتجنب الجدال']),
 ('planet', '🌍', 'البيئة والمجتمع', 'Environment & society', 'পরিবেশ ও সমাজ', ['التلوث', 'العادات والثقافات', 'التطوع']),
 ('events', '🎉', 'الأعياد والمناسبات', 'Holidays & celebrations', 'উৎসব ও অনুষ্ঠান', ['رمضان والعيد', 'الأفراح', 'أعياد الميلاد']),
 ('papers', '📄', 'الخدمات الحكومية والأوراق', 'Visas & paperwork', 'ভিসা ও কাগজপত্র', ['التأشيرة والإقامة', 'ملء استمارة', 'المواعيد الرسمية']),
 ('future', '🌟', 'الأحلام والمستقبل', 'Dreams & the future', 'স্বপ্ন ও ভবিষ্যৎ', ['خطط', 'طموح', 'نصيحة']),
]

# 10-day plan; each day lists the steps it asks for. s = subtopic index.
PLAN = [
 dict(d=1, s=0, steps=['words', 'dialogue']), dict(d=2, s=0, steps=['story', 'videos2', 'say']), dict(d=3, s=0, steps=['videos2', 'talk']),
 dict(d=4, s=1, steps=['words', 'dialogue', 'videos1']), dict(d=5, s=1, steps=['story', 'videos2', 'talk']),
 dict(d=6, s=2, steps=['words', 'dialogue', 'videos1']), dict(d=7, s=2, steps=['story', 'videos2', 'talk']),
 dict(d=8, s=-1, steps=['listen20']), dict(d=9, s=-1, steps=['review', 'videos2']), dict(d=10, s=-1, steps=['test', 'speak2']),
]


def _exprs(blk):
    out = []
    for l in blk.strip().splitlines():
        f = [x.strip() for x in l.split('|')]
        assert len(f) == 4, l
        out.append(dict(en=f[0], ar=f[1], ex=f[2], tag=f[3]))
    return out


def _words(blk):
    out = []
    for l in blk.strip().splitlines():
        f = [x.strip() for x in l.split('|')]
        assert len(f) == 5, l
        out.append(dict(en=f[0], ipa=f[1], easy=f[2], ar=f[3], tag=f[4]))
    return out


def _dialogue(blk):
    out = []
    for l in blk.strip().splitlines():
        sp, tx = l.split(':', 1)
        out.append([sp.strip(), tx.strip()])
    return out


def _story(t, topic):
    id, lv, title, ar, bn, beats, pov_title, pov = t
    out = []
    for b in beats:
        k, rest = b.split(':', 1)
        if k == 's': out.append({'t': 's', 'x': rest.strip()})
        else:
            q, acc, ans = [p.strip() for p in rest.split('|')]
            out.append({'t': 'q', 'x': q, 'ok': [a.strip().lower() for a in acc.split('/')], 'a': ans})
    return {'id': id, 'tag': topic, 'lv': lv, 'title': title, 'ar': ar, 'bn': bn, 'beats': out, 'pov_title': pov_title, 'pov': pov}


def _pick(bank, tags, n, lo):
    """the items whose tag is one of the video's focus tags, in bank order; topped up from the rest of the bank"""
    a = [i for i, x in enumerate(bank) if x['tag'] in tags]
    b = [i for i, x in enumerate(bank) if x['tag'] not in tags]
    k = a[:n] if len(a) >= lo else a + b[:max(0, lo - len(a))]
    return sorted(k)


def build():
    vids = topic_videos.parse()
    topics, stories = [], []
    for T in READY:
        subs = []
        for s in T['subs']:
            ex, wd = _exprs(s['exprs']), _words(s['words'])
            vs = []
            for v in vids.get(s['id'], []):
                vs.append(dict(v, ex=_pick(ex, v['tags'], 22, 16), wd=_pick(wd, v['tags'], 12, 10)))
            st = _story(s['story'], T['id']); stories.append(st)
            subs.append(dict(id=s['id'], ar=s['ar'], en=s['en'], bn=s['bn'], lv=s['lv'], ex=ex, wd=wd, dlg=_dialogue(s['dialogue']),
                             story=st['id'], talk=s['talk'], task=s['task'], videos=vs))
        topics.append(dict(id=T['id'], icon=T['icon'], ar=T['ar'], en=T['en'], bn=T['bn'], why=T['why'], ready=True, subs=subs))
    ready = {T['id'] for T in READY}
    for id, icon, ar, en, bn, subs in SOON:
        if id in ready: continue
        topics.append(dict(id=id, icon=icon, ar=ar, en=en, bn=bn, ready=False, soon=subs))
    order = ['hotel', 'health', 'travel', 'work', 'food', 'me', 'shop', 'emergency', 'sport', 'weather', 'home', 'tech', 'study', 'films', 'feelings', 'news', 'planet', 'events', 'papers', 'future']
    topics.sort(key=lambda t: order.index(t['id']))
    return dict(topics=topics, plan=PLAN), stories


def voice_lines():
    """every English line the topic pages can play, with the voice that reads it"""
    data, stories = build()
    out = []
    for T in data['topics']:
        for s in T.get('subs', []):
            L = []
            for x in s['ex']: L += [[x['en'], 'af_heart', 0.9, 650], [x['ex'], 'af_heart', 0.92, 700]]
            for w in s['wd']:
                for alt in re.split(r'\s*/\s*', w['en']): L.append([alt, 'am_michael', 0.85, 650])
            for i, (sp, tx) in enumerate(s['dlg']): L.append([tx, 'af_bella' if i % 2 == 0 else 'am_michael', 0.95, 600])
            L.append([s['task'], 'af_heart', 0.92, 700])
            out.append(['X-tp-' + s['id'], L])
    for st in stories:
        L = []
        for b in st['beats']:
            if b['t'] == 's': L.append([b['x'], 'af_heart', 0.95, 750])
            else: L += [[b['x'], 'am_michael', 0.95, 600], [b['a'], 'af_bella', 0.95, 600]]
        L.append([st['pov'], 'am_michael', 0.95, 700])
        out.append(['X-ms-' + st['id'], L])
    return out


if __name__ == '__main__':
    d, st = build()
    for T in d['topics'][:3]:
        for s in T['subs']:
            print(s['id'], 'exprs', len(s['ex']), 'words', len(s['wd']), 'dialogue', len(s['dlg']), 'videos', len(s['videos']),
                  'per video ex', min(len(v['ex']) for v in s['videos']), '-', max(len(v['ex']) for v in s['videos']))
    print('stories', len(st), 'voice items', sum(len(x[1]) for x in voice_lines()))
