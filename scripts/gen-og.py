#!/usr/bin/env python3
"""もしも備え: OG cards 1200x630 + icons. Font: Noto Sans CJK JP (system). Run: python3 scripts/gen-og.py"""
import os
from PIL import Image, ImageDraw, ImageFont
SITE = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); PUB = os.path.join(SITE, 'public')
BOLD = '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'; REG = '/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc'
JP = 0  # index of "Noto Sans CJK JP" inside the .ttc
def font(path, size):
    for i in range(10):
        f = ImageFont.truetype(path, size, index=i)
        if f.getname()[0].endswith('JP'): return f
    return ImageFont.truetype(path, size)
W, H, S, M = 1200, 630, 2, 80
BG, INK, TEAL, OCHRE, MUTED, LINE = '#FAFAF7', '#1E293B', '#1D5B52', '#C26D1F', '#5B6474', '#E4E2DA'
CARDS = [
 ('home', '家庭の防災・在宅避難ガイド', '「もしも」の日に、|いつもの暮らしを守る備え'),
 ('calculator', '無料ツール', '在宅避難・備蓄シミュレーター|水・簡易トイレ・非常食・電源の目安'),
 ('guides', '防災ガイド', '防災ガイド一覧|日本の家庭のための29の備え'),
 ('guides-zaitaku-hinan', '暮らしを守る', '在宅避難の基本ガイド|マンション・戸建てで|7日間暮らす備え'),
 ('guides-kani-toilet', '暮らしを守る', '防災用簡易トイレの選び方と必要数|断水・停電で一番困る|トイレ対策'),
 ('guides-bousai-ruck', '持ち出す', '本当に使える防災リュック|（一次持ち出し袋）の|中身チェックリスト'),
 ('guides-rolling-stock', '食べる・飲む', '無理なく続く|ローリングストックと|非常食の選び方（7日分）'),
 ('guides-portable-power', '電気をつなぐ', '停電・地震に備える|ポータブル電源の選び方|（100V・50Hz/60Hz・リン酸鉄）'),
 ('guides-earthquake-typhoon-timeline', 'その時に動く', '地震・台風・南海トラフ注意情報|今すぐやるべき|時系列アクション'),
 ('guides-mansion-bousai', '住まいを守る', 'マンション防災・高層階対策|エレベーター停止・断水・|家具固定の備え'),
 ('guides-pet-bousai', '家族を守る', 'ペット防災・同行避難ガイド|犬・猫と7日間を乗り切る備え'),
 ('guides-baby-senior-bousai', '家族を守る', '赤ちゃん・高齢者・女性のための|防災備蓄|ミルク・お薬・衛生用品'),
 ('guides-car-bousai', '持ち出す・移動', '車載防災グッズ・車中泊避難ガイド|渋滞・雪の立ち往生に備える'),
 ('guides-summer-winter-blackout', '季節の備え', '真夏・真冬の停電対策|熱中症・低体温症を防ぐ備え'),
 ('guides-family-contact-plan', '家族で決める', '家族の安否確認・避難連絡カード|集合場所と連絡手段を|決めておく'),
 ('guides-typhoon-heavy-rain-prep', 'その時に動く', '台風・豪雨・線状降水帯への備え|警戒レベル別の行動と|浸水・停電対策'),
 ('guides-nankai-trough-earthquake', 'その時に動く', '南海トラフ地震への備え|臨時情報の意味と|家庭で今日からできる対策'),
 ('guides-earthquake-furniture-securing', '住まいを守る', '地震の家具転倒防止と|室内の安全対策|突っ張り棒・L字金具・耐震マット'),
 ('guides-first-aid-medicine-kit', '家族を守る', '防災用の救急箱・常備薬・|お薬手帳の備え|持病薬のローリングストック'),
 ('guides-evacuation-shelter-kit', '持ち出す・移動', '避難所生活で|本当に必要な持ち物リスト|プライバシー・騒音・衛生・現金'),
 ('guides-off-grid-cooking-cassette-stove', '食べる・飲む', '停電・ガス停止時の|カセットコンロとポリ袋調理|ボンベの必要本数と節水術'),
 ('guides-disaster-apps-info-sources', 'その時に動く', '災害時に役立つ|公式アプリ・情報源まとめ|NERV防災・Yahoo!防災速報・171'),
 ('checklists', '無料ツール・印刷OK', '印刷して使える|防災チェックリスト一覧|持ち出し袋・備蓄・マンション・ペット・車'),
 ('playbooks', '今起きているときの行動ガイド', '今、起きている状況を選ぶ|地震・停電・断水・台風・津波|真夏・真冬の停電'),
 ('playbooks-earthquake-now', '今起きているときの行動', '地震が起きた直後の行動|最初の15分・6時間・24時間'),
 ('playbooks-blackout-now', '今起きているときの行動', '停電が起きたときの行動|通電火災・冷蔵庫・連絡手段'),
 ('playbooks-water-outage-now', '今起きているときの行動', '断水したときの行動|簡易トイレ・マンション排水・給水所'),
 ('playbooks-typhoon-heavy-rain-now', '今起きているときの行動', '台風・豪雨・警戒レベル|発令時の行動|レベル4までに全員避難'),
 ('playbooks-tsunami-alert-now', '今起きているときの行動', '津波警報・大津波警報が|出たときの行動|すぐに高い場所へ'),
 ('playbooks-heatwave-winter-blackout-now', '今起きているときの行動', '真夏・真冬の停電時の行動|熱中症・低体温症・|一酸化炭素中毒を防ぐ'),
 ('playbooks-nuclear-disaster-now', '今起きているときの行動', '原子力災害のときの行動|屋内退避・換気を止める・|安定ヨウ素剤は指示があるときだけ'),
 ('playbooks-solar-flare-now', '今起きているときの行動', '太陽フレア・磁気嵐の警報が|出たときの行動|GPS・停電・通信障害への備え'),
 ('gear', 'おすすめ防災グッズ', 'おすすめ防災グッズ一覧|トイレ・水・電源・ラジオ・コンロ|10の徹底比較ガイド'),
 ('gear-best-portable-power-stations', '徹底比較ガイド', '防災用ポータブル電源|おすすめ比較|容量Whとリン酸鉄の選び方'),
 ('gear-best-emergency-toilets', '徹底比較ガイド', '防災用簡易トイレ|おすすめ比較|必要な回数とにおい対策'),
 ('gear-best-cassette-stoves', '徹底比較ガイド', 'カセットコンロ・ガスボンベ|おすすめ比較|イワタニ達人スリム・マイ暖III'),
 ('gear-best-emergency-food', '徹底比較ガイド', '非常食・アルファ米|おすすめ比較|5年保存とローリングストック'),
 ('gear-best-emergency-radios', '徹底比較ガイド', '防災ラジオ・手回し充電ラジオ|おすすめ比較|RF-TJ20・ICF-B09・乾電池式'),
 ('gear-best-long-term-water', '徹底比較ガイド', '長期保存水（5年・7年・10年）|おすすめ比較と|マンションでの保管術'),
 ('guides-rolling-stock-food', '食べる・飲む', 'ローリングストックの始め方と|おすすめ食品リスト|7日分の買い物リストつき'),
 ('guides-mansion-earthquake-prep', '住まいを守る', 'マンションの地震対策と|在宅避難ガイド|揺れた直後から復旧までの判断'),
 ('guides-baby-disaster-kit', '家族を守る', '赤ちゃん・乳幼児の防災グッズと|液体ミルク備蓄ガイド|おむつ・離乳食・避難のしかた'),
 ('guides-pet-disaster-prep', '家族を守る', 'ペットの防災と同行避難ガイド|犬・猫の備蓄リストとしつけ'),
 ('guides-senior-disaster-prep', '家族を守る', '高齢者の防災対策と|薬・持病の備え|お薬手帳・避難の判断'),
 ('guides-typhoon-flood-hazard-map', 'その時に動く', '台風・水害の備えと|ハザードマップの見方|警戒レベル1〜5と避難のタイミング'),
 ('guides-winter-blackout-heating', '季節の備え', '冬の停電・寒さ対策|カセットガスと防寒の備え|一酸化炭素中毒を防ぐ使い方'),
 ('guides-everyday-carry-bousai-pouch', '持ち出す・移動', '毎日持ち歩く防災ポーチ|（0次防災）の中身リスト|通勤中の地震・帰宅困難に備える'),
 ('gear-solar-panel', '徹底比較ガイド', '防災用ソーラーパネル|おすすめ比較|100W・200W・USBタイプの選び方'),
 ('gear-first-aid-kit', '徹底比較ガイド', '家庭用・防災用救急箱|おすすめ比較|セット品と自作、中身のチェックリスト'),
 ('power-simulator', '無料ツール', '停電時のポータブル電源|容量シミュレーター|家電を選ぶだけで必要なWhがわかる'),
 ('gear-flashlight-lantern', '徹底比較ガイド', '防災用LEDランタン・懐中電灯|おすすめ比較|乾電池式・充電式・ヘッドライト'),
 ('gear-furniture-earthquake-stopper', '徹底比較ガイド', '家具転倒防止グッズ|おすすめ比較|突っ張り棒・耐震マット・L字金具'),
 ('guides-fridge-food-safety-blackout', '食べる・飲む', '停電時の冷蔵庫・冷凍庫は|何時間持つ？|食材の安全目安と保冷対策'),
 ('guides-evacuation-shelter-vs-home', 'その時に動く', '在宅避難と避難所避難の|判断基準|チェックリストと持ち出し優先順位'),
 ('about', 'ABOUT', 'もしも備えについて|運営方針'),
 ('disclosure', 'DISCLOSURE', '広告・アフィリエイト表記|（ステマ規制対応）'),
 ('privacy', 'PRIVACY', 'プライバシーポリシー'),
]
NOSTART = set('、。，．・：；？！）」』】〕ーぁぃぅぇぉっゃゅょァィゥェォッャュョ％）｜')
def wrap(t, f, mw):
    out = []
    for seg in t.split('|'): out += wrap1(seg, f, mw)
    return out
def wrap1(t, f, mw):
    lines, cur = [], ''
    for ch in t:
        if f.getlength(cur + ch) <= mw or not cur: cur += ch; continue
        if ch in NOSTART: cur, carry = cur[:-1], cur[-1] + ch
        else: carry = ch
        lines.append(cur); cur = carry
    if cur: lines.append(cur)
    return lines
def mark(d, x, y, s):
    d.rounded_rectangle([x, y, x + 64 * s, y + 64 * s], radius=14 * s, fill=TEAL)
    d.polygon([(x + 32 * s, y + 13 * s), (x + 11 * s, y + 31 * s), (x + 17 * s, y + 31 * s), (x + 17 * s, y + 50 * s), (x + 47 * s, y + 50 * s), (x + 47 * s, y + 31 * s), (x + 53 * s, y + 31 * s)], fill=BG)
    d.ellipse([x + 25 * s, y + 31 * s, x + 39 * s, y + 45 * s], fill=OCHRE)
def card(kick, title):
    im = Image.new('RGB', (W * S, H * S), BG); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 14 * S, H * S], fill=TEAL)
    for r in (300, 220, 140): d.ellipse([(1130 - r) * S, (560 - r) * S, (1130 + r) * S, (560 + r) * S], outline='#EEEBE2', width=3 * S)
    kf = font(BOLD, 26 * S); d.text((M * S, 70 * S), kick, font=kf, fill=OCHRE)
    d.rectangle([M * S, 116 * S, (M + 60) * S, 120 * S], fill=OCHRE)
    for size in range(64, 38, -2):
        f = font(BOLD, size * S); lines = wrap(title, f, (W - 2 * M - 30) * S); lh = int(size * 1.45)
        if len(lines) * lh <= 300 and len(lines) <= 4: break
    y = 150 * S
    for l in lines: d.text((M * S, y), l, font=f, fill=INK); y += lh * S
    d.rectangle([M * S, 515 * S, (W - M) * S, 517 * S], fill=LINE)
    mark(d, M * S, 538 * S, 0.8 * S)
    bf = font(BOLD, 32 * S); d.text(((M + 66) * S, 540 * S), 'もしも備え', font=bf, fill=INK)
    df = font(REG, 26 * S); d.text(((W - M) * S - df.getlength('moshimosonae.com'), 550 * S), 'moshimosonae.com', font=df, fill=MUTED)
    return im.resize((W, H), Image.LANCZOS)
os.makedirs(os.path.join(PUB, 'og'), exist_ok=True)
print('font:', font(BOLD, 20).getname())
from fontTools.ttLib import TTCollection
_c=[f for f in TTCollection(BOLD).fonts if 'JP' in f['name'].getDebugName(1)][0].getBestCmap()
_miss=sorted({ch for _,k,t in CARDS for ch in (k+t+'もしも備えmoshimosonae.com') if ch!='|' and ord(ch) not in _c})
print('MISSING GLYPHS:', _miss)
for slug, k, t in CARDS:
    p = os.path.join(PUB, 'og', slug + '.png'); card(k, t).save(p, 'PNG', optimize=True); print(slug, os.path.getsize(p) // 1024, 'kB')
for n, s in [('favicon-48.png', 48), ('apple-touch-icon.png', 180), ('icon-192.png', 192), ('icon-512.png', 512)]:
    im = Image.new('RGBA', (512, 512), (0, 0, 0, 0)); mark(ImageDraw.Draw(im), 0, 0, 8); im.resize((s, s), Image.LANCZOS).save(os.path.join(PUB, n))
