// Generates Japanese A4 PDF checklists into public/pdf/ (Noto Sans CJK JP via Chrome). Run: node scripts/gen-pdf.mjs
import { chromium } from 'playwright';
import fs from 'node:fs';
const src = fs.readFileSync('src/pages/checklists/index.astro', 'utf8');
const strip = (s) => s.replace(/<a class="az-pill"[\s\S]*?<\/a>/g, '').replace(/<[^>]+>/g, '').trim();
function section(id) {
  const m = src.match(new RegExp('<section class="cl-sec" id="' + id + '"[\\s\\S]*?</section>'));
  const s = m[0];
  const title = strip(s.match(/<h2>([\s\S]*?)<\/h2>/)[1]);
  const lead = strip((s.match(/<p class="cl-lead">([\s\S]*?)<\/p>/) || ['', ''])[1]);
  const groups = [...s.matchAll(/<div class="cl-g"><h3>([\s\S]*?)<\/h3><ul class="cl-list">([\s\S]*?)<\/ul><\/div>/g)].map((g) => ({ h: strip(g[1]), items: [...g[2].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((x) => strip(x[1])) }));
  return { title, lead, groups };
}
const CSS = '@page{size:A4;margin:12mm 13mm}*{box-sizing:border-box}body{font-family:"Noto Sans CJK JP","Noto Sans JP",sans-serif;color:#1E293B;font-size:10pt;line-height:1.5;margin:0}' +
 '.hd{display:flex;align-items:center;justify-content:space-between;border-bottom:3px solid #1D5B52;padding-bottom:6px;margin-bottom:8px}.brand{display:flex;align-items:center;gap:8px;font-weight:700;font-size:13pt;color:#1D5B52}.brand small{display:block;font-size:6.5pt;color:#5B6474;letter-spacing:.1em;font-weight:500}' +
 '.mark{width:26px;height:26px}.meta{font-size:8.5pt;color:#5B6474;text-align:right}h1{font-size:17pt;margin:6px 0 2px}.lead{color:#5B6474;font-size:9pt;margin:0 0 8px}' +
 '.cols{column-count:2;column-gap:8mm}.g{break-inside:avoid;margin:0 0 7px;border:1px solid #E4E2DA;border-radius:6px;padding:6px 9px}.g h2{font-size:10.5pt;margin:0 0 3px;color:#164740;border-left:4px solid #C26D1F;padding-left:6px}' +
 'ul{list-style:none;margin:0;padding:0}li{position:relative;padding:3px 0 3px 22px;border-bottom:1px dotted #E4E2DA}li:last-child{border-bottom:0}li:before{content:"";position:absolute;left:2px;top:6px;width:12px;height:12px;border:1.6px solid #1D5B52;border-radius:2px;background:#fff}' +
 '.ft{margin-top:8px;border-top:1px solid #E4E2DA;padding-top:5px;font-size:7.5pt;color:#5B6474;display:flex;justify-content:space-between}.box{border:1px solid #E4E2DA;background:#FBF1E6;border-radius:6px;padding:6px 10px;font-size:8.5pt;margin-bottom:8px}' +
 'table{width:100%;border-collapse:collapse;margin:0 0 7px}td,th{border:1px solid #9AA3AF;padding:5px 7px;font-size:9.5pt;text-align:left;vertical-align:top}th{background:#EAF2F0;color:#164740;width:30%;font-weight:700}td{height:24px}.sec{font-size:11pt;font-weight:700;color:#164740;margin:8px 0 4px;border-left:4px solid #C26D1F;padding-left:6px}.big td{height:46px}';
const MARK = '<svg class="mark" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1D5B52"/><path d="M32 13 11 31h6v19h30V31h6z" fill="#FAFAF7"/><circle cx="32" cy="38" r="7" fill="#C26D1F"/></svg>';
const head = (sub) => '<div class="hd"><div class="brand">' + MARK + '<span>もしも備え<small>MOSHIMO SONAE</small></span></div><div class="meta">' + sub + '<br>点検日：　　　年　　月　　日</div></div>';
const foot = (url) => '<div class="ft"><span>もしも備え｜moshimosonae.com' + url + '</span><span>年2回（9月1日・1月17日）の見直しがおすすめです</span></div>';
function checklist(id, extraNote, url) {
  const s = section(id);
  return '<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>' + CSS + '</style></head><body>' + head('印刷用チェックリスト（A4）') + '<h1>' + s.title + '</h1><p class="lead">' + s.lead + '</p>' + (extraNote ? '<div class="box">' + extraNote + '</div>' : '') + '<div class="cols">' + s.groups.map((g) => '<div class="g"><h2>' + g.h + '</h2><ul>' + g.items.map((i) => '<li>' + i + '</li>').join('') + '</ul></div>').join('') + '</div>' + foot(url) + '</body></html>';
}
const rows = (labels, cls = '') => '<table class="' + cls + '">' + labels.map((l) => '<tr><th>' + l + '</th><td></td></tr>').join('') + '</table>';
const card = '<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>' + CSS + '</style></head><body>' + head('家族の防災連絡カード（手書き用）') +
 '<h1>家族の防災連絡カード</h1><p class="lead">家族で話し合って手書きで記入し、冷蔵庫や防災リュック、財布に入れておきましょう。スマホが使えないときのために、紙で持つことが大切です。</p>' +
 '<p class="sec">家族の情報</p><table><tr><th style="width:18%">名前</th><th style="width:22%;background:#EAF2F0">携帯電話</th><th style="width:20%">生年月日・血液型</th><th style="width:40%">持病・アレルギー・服薬</th></tr>' + Array.from({ length: 5 }, () => '<tr><td></td><td></td><td></td><td></td></tr>').join('') + '</table>' +
 '<p class="sec">集合場所・避難場所</p>' + rows(['自宅近くの集合場所（一時避難場所）', '指定避難所', '自宅が危ないときの避難先（親戚・知人宅など）', '津波・洪水のときの高い場所']) +
 '<p class="sec">連絡手段と大切な連絡先</p>' + rows(['災害用伝言ダイヤル', '遠方の親戚（三角連絡）', '学校・保育園・勤務先', 'かかりつけ医・薬局', 'ペットの預け先・動物病院', 'マンション管理会社']) +
 '<div class="box"><b>災害用伝言ダイヤル171：</b>録音は「171 → 1 → 自宅の電話番号」、再生は「171 → 2 → 自宅の電話番号」。毎月1日・15日、防災週間などに体験利用できます。救急・火事は119、事件・事故は110。</div>' +
 '<p class="sec">切り取って財布に（ミニカード）</p><table class="big"><tr><td style="width:50%">名前：<br>血液型：　　　持病・アレルギー：</td><td>集合場所：<br>緊急連絡先：</td></tr></table>' + foot('/guides/family-contact-plan/') + '</body></html>';

const gl = (title, lead, note, url, groups, tail = '') => '<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>' + CSS + '</style></head><body>' + head('印刷用チェックリスト（A4）') + '<h1>' + title + '</h1><p class="lead">' + lead + '</p>' + (note ? '<div class="box">' + note + '</div>' : '') + '<div class="cols">' + groups.map(([h, items]) => '<div class="g"><h2>' + h + '</h2><ul>' + items.map((i) => '<li>' + i + '</li>').join('') + '</ul></div>').join('') + '</div>' + tail + foot(url) + '</body></html>';
const mansionW7 = gl('マンション地震対策チェックリスト', '揺れる前の備え・揺れた直後の行動・在宅避難までを1枚にまとめました。年2回（9月1日・1月17日）に、家族で点検しましょう。', '揺れがおさまるまでは、まず身を守る（頭を守り、丈夫な机の下などへ）。火を消すのは揺れがおさまってから。避難のために、玄関ドアを開けて逃げ道を確保します。', '/guides/mansion-earthquake-prep/', [
 ['揺れる前：家具・室内', ['背の高い家具を突っ張り棒と耐震マットで固定', '冷蔵庫・テレビを転倒防止ベルトで固定', '食器棚に耐震ラッチを付ける', '窓や食器棚のガラスに飛散防止フィルム', '寝室・子ども部屋に背の高い家具を置かない', '玄関から避難経路までの通路に物を置かない']],
 ['揺れた直後（〜15分）', ['頭を守り、丈夫な机の下など安全な場所へ', '揺れがおさまってから火の元を確認する', '玄関ドアを開けて、避難経路を確保する', '足元の割れたガラスに注意し、靴・スリッパをはく', 'ガスのにおい・水漏れがないか確認する', '家族の安否を確認し、171・SNSで連絡する']],
 ['在宅か避難かの判断', ['建物の傾き・壁や柱の大きなひびがないか確認', '管理会社・管理組合の案内を確認する', 'エレベーターは使わない（安全確認までは階段）', '火災・ガス漏れ・津波の恐れがあれば避難する', '余震に備え、安全な部屋で過ごす']],
 ['ライフライン停止中', ['安全確認までトイレの水を流さない（排水管の破損）', '簡易トイレを使い、汚物はポリ袋に密閉', '水・食料は7日分を目安に備蓄', '階段での給水に備え、水を運ぶ袋を用意', 'カセットコンロ・ガスボンベを使い、必ず換気する', 'ポータブル電源・モバイルバッテリーを満充電に']],
 ['備蓄（上層階向け）', ['飲料水・生活用水 1人1日3L×7日', '簡易トイレ 1人1日5回×7日', '主食・缶詰・レトルト・パックご飯', 'ヘッドライト・ランタン・予備電池', '携帯ラジオ・モバイルバッテリー', '常備薬・お薬手帳・救急セット']],
 ['管理組合・ご近所', ['防災マニュアルと備蓄倉庫の場所を確認', 'ベランダの避難ハッチ・隔て板の前に物を置かない', '上下階・隣戸の方と顔見知りになる', '安否確認の方法（マグネット・タオル）を共有', '防災訓練・エレベーター停止時の対応を確認']],
]);
const typhoonW7 = gl('台風・水害チェックリスト（警戒レベル別）', '台風・大雨・線状降水帯の前に確認したいことを、時間の流れに沿ってまとめました。警戒レベル3〜4で動き、レベル5を待たないことが大切です。', '警戒レベル3＝高齢者等避難／レベル4＝避難指示（危険な場所の全員が避難）／レベル5＝緊急安全確保（命を守る最善の行動）。夜になる前、雨が強くなる前に避難しましょう。', '/guides/typhoon-flood-hazard-map/', [
 ['ふだんの備え', ['ハザードマップで自宅の浸水・土砂災害の想定を確認', '避難場所・避難所と、歩いて行く経路を家族で確認', '複数の避難先（高い場所・親戚宅）を決めておく', '家族の連絡カードを作り、集合場所を共有', '防災アプリ・メール配信（避難情報）を登録']],
 ['台風が近づく前（1〜2日前）', ['雨戸・窓の補強、ベランダの物を片付ける', '側溝・排水口を掃除し、土のうを準備', '飲料水・食料・簡易トイレを7日分確認', 'モバイルバッテリー・ポータブル電源を満充電', '懐中電灯・ラジオの電池を確認', '車のガソリンを満タンにし、高い場所へ移動']],
 ['警戒レベル3（高齢者等避難）', ['高齢者・乳幼児・持病のある方は避難を開始', '持ち出しリュックを玄関に出す', '避難経路の冠水・がけ・河川を確認', '家族・近所に避難先を連絡', '電気のブレーカー・ガスの元栓を確認']],
 ['警戒レベル4（避難指示）', ['危険な場所にいる全員が、すぐに避難する', '冠水した道は歩かない。水深が浅くても流れで危険', '避難が難しい場合は、近くの高い建物や自宅の2階以上へ（垂直避難）', '避難先に着いたら、家族へ無事を連絡', '長靴は避ける。歩きやすい靴で、ひもで結ぶ']],
 ['持ち出し・水害時の持ち物', ['ヘッドライト・笛・ヘルメット・軍手', '飲料水・食料・常備薬・お薬手帳', 'スマホ・モバイルバッテリー・携帯ラジオ', '現金・保険証のコピー（防水ポーチ）', 'レインポンチョ・タオル・着替え']],
 ['水がひいたあと', ['自治体の案内に従って、自宅に戻る', '電気・ガス・水道は、点検が済むまで使わない', '浸水した家電は、使う前に点検する', '消毒と換気、泥のかき出しは、手袋・長靴・マスクで', '浸水被害は写真を撮り、罹災証明の申請を確認']],
]);
const petTail = '<p class="sec">ペットの基本情報（記入用）</p>' + rows(['名前・種類・年齢・体重', '性別・避妊去勢・毛色の特徴', 'マイクロチップ番号・鑑札番号', 'ワクチン接種日（狂犬病・混合）', '持病・アレルギー・服用中の薬', 'かかりつけ動物病院（電話番号）', '同行避難できる避難所の名称']);
const petW7 = gl('ペット防災チェックリスト（詳細版）', '犬・猫と一緒に避難（同行避難）するために、備蓄・しつけ・健康管理・避難所での準備を1枚にまとめました。', '「同行避難」は避難所まで一緒に逃げること。避難所で同じ部屋で過ごせるとは限りません。お住まいの自治体のルール（ペット可否・ケージの持参・ワクチン確認）を、事前に確認しておきましょう。', '/guides/pet-disaster-prep/', [
 ['備蓄（7日分以上）', ['フード 7日分以上（療法食・薬は多めに）', 'ペット用の飲料水（犬：体重1kgあたり1日50〜60ml、猫：1日約200〜250ml）', 'ペットシーツ・猫砂・うんち袋・消臭袋', '折りたたみ食器', 'ウェットティッシュ・タオル・ブラシ']],
 ['避難の道具', ['キャリー・クレート（普段から慣らす）', '首輪・リード・ハーネス（予備も）', '洗濯ネット（猫の保護・通院用）', '迷子札（連絡先を記載）・鑑札・注射済票', 'お気に入りの毛布・おもちゃ（安心グッズ）']],
 ['しつけ・慣らし', ['キャリーを「安心できる場所」にする', '「おいで」「待て」「ハウス」ができる（犬）', 'ほかの人・犬・猫に慣れる', '決まった場所でトイレができる', '体を触られること（爪切り・耳掃除）に慣れる']],
 ['健康管理・迷子対策', ['狂犬病・混合ワクチンの接種と証明書の保管', 'マイクロチップの装着と登録情報の更新', 'ノミ・ダニの予防、寄生虫の予防', '顔・全身の写真をスマホと紙に保存', '飼い主と一緒に写った写真も保存']],
 ['避難所での過ごし方', ['ケージ・クレートの中か、リードでつなぐ', 'ふん尿は飼い主が責任をもって処理', '鳴き声・においに配慮する', 'ペットが苦手・アレルギーの方に配慮する', '食欲・排泄・震えの異変は獣医師・救護所へ']],
 ['家に残す場合の最終手段', ['最優先は、飼い主が安全に避難すること', '水とフードを多めに置いておく', '避難先を張り紙で知らせる', '早めに、安全な預け先も複数確保する']],
], petTail);

const OUT = 'public/pdf/'; fs.mkdirSync(OUT, { recursive: true });
const docs = [
  ['72h-go-bag-jp.pdf', checklist('go-bag', '玄関や寝室の近くに置き、半年に1回は中身（水・食料・電池・薬の期限、子どもの服のサイズ）を見直しましょう。', '/checklists/')],
  ['7-day-home-stockpile-jp.pdf', checklist('home-7days', '水は1人1日3L、簡易トイレは1人1日5回、カセットボンベは1人1週間約6本が目安です。必要量は moshimosonae.com/calculator/ で計算できます。', '/checklists/')],
  ['mansion-bousai-jp.pdf', checklist('mansion', 'マンションでは、排水管の安全確認が終わるまでトイレを流さないでください。停電で給水ポンプが止まると上層階から断水しやすくなります。', '/checklists/')],
  ['pet-bousai-jp.pdf', checklist('pet', '「同行避難」は避難所まで一緒に逃げること。避難所で同じ部屋で過ごせるとは限りません。お住まいの自治体のルールを確認しましょう。', '/checklists/')],
  ['family-contact-card-blank-jp.pdf', card],
  ['mansion-earthquake-checklist.pdf', mansionW7],
  ['typhoon-flood-checklist.pdf', typhoonW7],
  ['pet-disaster-checklist.pdf', petW7],
];
const ONLY = process.argv[2] === 'w7' ? ['mansion-earthquake-checklist.pdf', 'typhoon-flood-checklist.pdf', 'pet-disaster-checklist.pdf'] : null;
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage();
for (const [name, html] of docs) {
  if (ONLY && !ONLY.includes(name)) continue;
  await p.setContent(html, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: OUT + name, format: 'A4', printBackground: true, preferCSSPageSize: true });
  fs.writeFileSync('/tmp/' + name + '.txt', await p.evaluate(() => document.body.innerText));
  console.log(name, fs.statSync(OUT + name).size);
}
await b.close();
