/**
 * Inner Personality Quiz  -  隠れ性癖診断 v2
 *
 * 3軸スコアリング:
 *   軸A: 主導(aDom) <-> 反応(aSub)   -- D/s スペクトル理論
 *   軸B: 感情(bEmo) <-> 感覚(bSen)   -- Morin コア・エロティック・テーマ
 *   軸C: 融合(cMer) <-> 独立(cInd)   -- 愛着理論
 */

// ===== 12問 (軸ごと4問・弱/中/強/極) =====
const questions = [

  // ---- 軸A  弱 ----
  {
    text: "グループLINEで話し合いになったとき、あなたは？",
    choices: [
      { label: "自分がまとめ役になって仕切りたい",             scores: { aDom: 2 } },
      { label: "案は出すが、最終決定は誰かに委ねる",           scores: { aDom: 1, cInd: 1 } },
      { label: "誰かがリードしてくれると自然と安心する",       scores: { aSub: 1, cMer: 1 } },
      { label: "特に何もしない。流れに乗るだけ",               scores: { aSub: 2 } },
    ],
  },

  // ---- 軸B  弱 ----
  {
    text: "初対面の人に惹かれるとき、最初に気になるのは？",
    choices: [
      { label: "話の内容や価値観、その人の「物語」",           scores: { bEmo: 2 } },
      { label: "表情や声に滲み出る感情の揺れ",                 scores: { bEmo: 1, cMer: 1 } },
      { label: "声のトーン、仕草、全体の感触",                 scores: { bSen: 1, cInd: 1 } },
      { label: "目が合った瞬間の、あの電流のような感覚",       scores: { bSen: 2 } },
    ],
  },

  // ---- 軸C  弱 ----
  {
    text: "好きな人との連絡頻度、理想はどれ？",
    choices: [
      { label: "起きてから寝るまで、ずっとつながっていたい",   scores: { cMer: 2 } },
      { label: "毎日連絡はしたい、返信は気が向いたらでいい",   scores: { cMer: 1, aSub: 1 } },
      { label: "会いたくなったときに連絡できればそれでいい",   scores: { cInd: 1, aDom: 1 } },
      { label: "連絡の頻度より、会ったときの濃さが全て",       scores: { cInd: 2 } },
    ],
  },

  // ---- 軸A  中 ----
  {
    text: "旅行の計画を立てるとき、どちらが近い？",
    choices: [
      { label: "全部自分で決めたい。任せてくれた方が燃える",   scores: { aDom: 2 } },
      { label: "提案はするが、相手の意見を聞いて最終判断",     scores: { aDom: 1, bEmo: 1 } },
      { label: "「ここ行こう」と引っ張ってくれると嬉しい",     scores: { aSub: 1, bEmo: 1 } },
      { label: "計画なんてどうでもいい、流れに身を任せたい",   scores: { aSub: 2 } },
    ],
  },

  // ---- 軸B  中 ----
  {
    text: "記憶に深く残っている体験はどんなもの？",
    choices: [
      { label: "誰かと深夜まで語り合った、あの会話",           scores: { bEmo: 2 } },
      { label: "涙が出るほど感動した、あの映画や音楽",         scores: { bEmo: 1, cMer: 1 } },
      { label: "肌で感じた、あの場所の空気や温度",             scores: { bSen: 1, cInd: 1 } },
      { label: "全身が震えた、あの衝動的な瞬間",               scores: { bSen: 2 } },
    ],
  },

  // ---- 軸C  中 ----
  {
    text: "恋人と過ごす理想の休日は？",
    choices: [
      { label: "朝から晩まで、ずっと一緒にいたい",             scores: { cMer: 2 } },
      { label: "一緒にいるけど、それぞれ好きなことをする",     scores: { cMer: 1, cInd: 1 } },
      { label: "午後だけ会って、夜は一人でいたい",             scores: { cInd: 1, bEmo: 1 } },
      { label: "会わない日もある。だから会う日が濃くなる",     scores: { cInd: 2 } },
    ],
  },

  // ---- 軸A  強 ----
  {
    text: "口論になったとき、自分はどうなる？",
    choices: [
      { label: "絶対に引かない。論破するまで続ける",           scores: { aDom: 2 } },
      { label: "最終的に自分の意見を通したいが、話は聞く",     scores: { aDom: 1, bEmo: 1 } },
      { label: "強く出られると、つい折れてしまう",             scores: { aSub: 1, bEmo: 1 } },
      { label: "争いが嫌。全て相手に合わせて終わらせたい",     scores: { aSub: 2 } },
    ],
  },

  // ---- 軸B  強 ----
  {
    text: "恋愛で「最もドキドキした」のはどんな場面？",
    choices: [
      { label: "深夜、二人で本音を全部話したあの夜",           scores: { bEmo: 2 } },
      { label: "相手が泣いているのを、黙って抱きしめた瞬間",   scores: { bEmo: 1, cMer: 1 } },
      { label: "手が触れた瞬間、頭が真っ白になったあの感覚",   scores: { bSen: 1, cMer: 1 } },
      { label: "衝動に任せて、気づいたら動いていた瞬間",       scores: { bSen: 2 } },
    ],
  },

  // ---- 軸C  強 ----
  {
    text: "自分の「見せたくない部分」について、あなたは？",
    choices: [
      { label: "全部見せたい。隠しごとゼロの関係がいい",       scores: { cMer: 2 } },
      { label: "深い部分は見せたいが、少しは謎も持っていたい", scores: { cMer: 1, cInd: 1 } },
      { label: "大事な核心部分は、絶対に守っておきたい",       scores: { cInd: 1, aDom: 1 } },
      { label: "完全に理解されることは、むしろ怖い",           scores: { cInd: 2 } },
    ],
  },

  // ---- 軸A  極 ----
  {
    text: "親密な関係の中で、最もゾクっとする瞬間は？",
    choices: [
      { label: "相手を完全にコントロールしている、あの感覚",   scores: { aDom: 2 } },
      { label: "相手が自分だけを求めて、自分がリードする瞬間", scores: { aDom: 1, cMer: 1 } },
      { label: "全てを委ねて、相手に決めてもらえる安心感",     scores: { aSub: 1, cMer: 1 } },
      { label: "相手に完全に支配されている、あの感覚",         scores: { aSub: 2 } },
    ],
  },

  // ---- 軸B  極 ----
  {
    text: "最も深いところで「求めている」のはどれ？",
    choices: [
      { label: "魂レベルで、誰かと完全に理解し合うこと",       scores: { bEmo: 2 } },
      { label: "「この人だけは違う」と特別視されること",        scores: { bEmo: 1, cMer: 1 } },
      { label: "全身の感覚が鋭くなる、あの刺激の瞬間",         scores: { bSen: 1, cMer: 1 } },
      { label: "理性が溶けていく、あの感覚の極致",             scores: { bSen: 2 } },
    ],
  },

  // ---- 軸C  極 ----
  {
    text: "あなたにとって「究極の親密さ」とは？",
    choices: [
      { label: "相手と完全に溶け合い、境界がなくなること",     scores: { cMer: 2 } },
      { label: "相手の全てを知り、自分も全て受け入れてもらうこと", scores: { cMer: 1, bEmo: 1 } },
      { label: "相手を深く知りながら、自分らしさも保っていること", scores: { cInd: 1, bEmo: 1 } },
      { label: "絶対に理解されない部分を持ちながら、愛されること", scores: { cInd: 2 } },
    ],
  },
];

// ===== 8タイプ定義 =====
const resultTypes = [
  {
    id: "empress",
    label: "クモ",
    sprite: "assets/characters/empress.png",
    catch: "愛しながら、飲み込む",
    axes: { A: "Dom", B: "Emo", C: "Mer" },
    desc: "愛情の深さと支配欲が表裏一体。相手を心から愛しているからこそ、全てを掌握したくなる。執着を「愛」と呼び、相手の全てを知り尽くして初めて安心できる。その熱量は異常なほど激しく、気づけば相手を完全に包囲している。",
    tags: ["#執着型愛情", "#感情支配", "#重めな愛", "#深淵の溺愛"],
    compat: {
      best:   { typeId: "lover",    reason: "感情の深さが共鳴し、支配と服従が鏡のように噛み合う。互いを深みへ引き込む、危険なほど相性がいい。" },
      danger: { typeId: "fool",     reason: "感情の重さと刺激追求の軽さが衝突。どちらも消耗し、関係が爆発しやすい。" },
    },
  },
  {
    id: "magician",
    label: "ヘビ",
    sprite: "assets/characters/magician.png",
    catch: "距離から、糸を引く",
    axes: { A: "Dom", B: "Emo", C: "Ind" },
    desc: "感情で動きながら、決して手の内を明かさない。相手を理解し尽くしてから動く慎重さと、適度な距離から静かに操る技術を持つ。冷たく見えるが、内心は誰よりも燃えている。その謎めいた磁力が、相手を引き寄せ続ける。",
    tags: ["#感情操作", "#ミステリアス", "#計算された愛情", "#冷熱両面"],
    compat: {
      best:   { typeId: "moon",     reason: "互いに距離を保ちながら、感情の深さで静かに共鳴する。言葉より沈黙で理解し合える稀な関係。" },
      danger: { typeId: "devil",    reason: "感覚優先で境界が曖昧な相手の「溶け方」に、計算的な自分が翻弄される。" },
    },
  },
  {
    id: "force",
    label: "クロヒョウ",
    sprite: "assets/characters/force.png",
    catch: "感覚で征服し、溶ける",
    axes: { A: "Dom", B: "Sen", C: "Mer" },
    desc: "感覚的な支配欲と、相手と溶け合いたい融合願望が同居する矛盾した欲求。圧倒的な存在感で相手を引き込みながら、その感覚の渦の中に自分も溶け込んでいく。征服しながら、されている。その逆説こそが快楽の核心。",
    tags: ["#感覚の支配者", "#征服と融合", "#本能優先", "#矛盾した欲望"],
    compat: {
      best:   { typeId: "devil",    reason: "感覚と融合の波長が完璧に一致。支配と陶酔が循環し、どこまでも深みにはまっていく。" },
      danger: { typeId: "magician", reason: "知的な距離感と計算に、本能で動く自分が苛立ちを覚える。" },
    },
  },
  {
    id: "chariot",
    label: "ウマ",
    sprite: "assets/characters/chariot.png",
    catch: "欲望のまま、疾走する",
    axes: { A: "Dom", B: "Sen", C: "Ind" },
    desc: "ルールも束縛も意に介さない。感覚に従い、欲望の赴くままに動く。誰にも縛られず、しかし確かに誰かを引きつける磁力を持つ。自由であることが最大の武器であり、最も危険な誘惑でもある。",
    tags: ["#自由奔放", "#感覚至上主義", "#束縛拒否", "#本能の化身"],
    compat: {
      best:   { typeId: "fool",     reason: "刺激を追う同志として波長が完璧に合う。互いの自由を侵さず、共に疾走できる唯一の相手。" },
      danger: { typeId: "empress",  reason: "感情の重さと束縛に、自分の自由が窒息しそうになる。" },
    },
  },
  {
    id: "lover",
    label: "イルカ",
    sprite: "assets/characters/lover.png",
    catch: "感情の渦に、全てを委ねる",
    axes: { A: "Sub", B: "Emo", C: "Mer" },
    desc: "愛することに全力投球。相手の感情を自分のものとして受け取り、共に溺れることに喜びを感じる。深みにはまることを恐れず、むしろ求めている。その純粋な没入感は誰をも惹きつけるが、自分が消えそうになることもある。",
    tags: ["#全力溺愛", "#感情の渦", "#純粋な没入", "#一途すぎる"],
    compat: {
      best:   { typeId: "empress",  reason: "支配と服従が完璧に噛み合い、感情の共鳴が止まらない。互いを深みへと引き込む絆。" },
      danger: { typeId: "chariot",  reason: "感情の重さを理解されず、軽さに傷つく。追いかけるほど離れていく。" },
    },
  },
  {
    id: "moon",
    label: "フクロウ",
    sprite: "assets/characters/moon.png",
    catch: "陰から、ひそかに崇拝する",
    axes: { A: "Sub", B: "Emo", C: "Ind" },
    desc: "誰よりも深く感じるが、それを見せない。距離を置きながら相手を観察し、心の中で密かに崇め続ける。表面上は淡白でも、内側では誰も知らない感情の嵐が吹いている。その静けさの裏に、燃え尽きそうな熱がある。",
    tags: ["#内なる崇拝", "#秘密の感情", "#観察者", "#距離の美学"],
    compat: {
      best:   { typeId: "magician", reason: "互いの「見せない感情」が静かに共鳴する。言葉より沈黙で理解し合える、稀な関係。" },
      danger: { typeId: "lover",    reason: "感情の爆発量に圧倒され、自分の空間が侵食される恐怖を感じる。" },
    },
  },
  {
    id: "devil",
    label: "キツネ",
    sprite: "assets/characters/devil.png",
    catch: "快楽に溶け、消えていく",
    axes: { A: "Sub", B: "Sen", C: "Mer" },
    desc: "感覚的な快楽の中に自分を失うことへの抵抗がない。相手と溶け合いながら刺激の波に身を任せ、「自分」の輪郭が曖昧になるほど没入することに恐怖より快楽を見出す。境界のなさが、最も深い喜びになる。",
    tags: ["#感覚への溺没", "#境界の消失", "#快楽至上主義", "#危険な融合"],
    compat: {
      best:   { typeId: "force",    reason: "征服と陶酔が完璧に噛み合い、支配する側と溶ける側が循環していく。" },
      danger: { typeId: "magician", reason: "感情的な計算と距離感に、素直に溶けようとする自分が傷つく。" },
    },
  },
  {
    id: "fool",
    label: "クラゲ",
    sprite: "assets/characters/fool.png",
    catch: "刺激を追い、さまよい続ける",
    axes: { A: "Sub", B: "Sen", C: "Ind" },
    desc: "特定の誰かに縛られることなく、常に新しい刺激と感覚を求めて動き続ける。自由に見えるが、実は「完全に安心できる場所」を求めて漂っている。その放浪の中に、本物の孤独が隠れている。",
    tags: ["#刺激中毒", "#自由な漂流", "#隠れた孤独", "#永遠の旅人"],
    compat: {
      best:   { typeId: "chariot",  reason: "刺激追求の波長が完璧に一致。互いの自由を認め合い、共に疾走できる唯一の相手。" },
      danger: { typeId: "empress",  reason: "重い感情の渦に飲み込まれ、自由を奪われる恐怖を感じる。" },
    },
  },
];

// typeId -> type オブジェクトのマップ
const typeMap = Object.fromEntries(resultTypes.map((t) => [t.id, t]));

// ===== 物語から見る価値観テスト =====
const storyCharacters = [
  {
    id: "al",
    name: "アル",
    role: "警備隊長",
    summary: "王都から届いた命令に従って村側の橋を閉じ、隊長の地位にとどまった。",
    valueId: "order",
    valueLabel: "秩序と安全",
    valueDescription: "決まりや仕組みを通じて、人々の暮らしを守ること。",
    everydayLabel: "家族と安心して過ごす日常",
    everydayPrompt: "家庭や友人との間で、安心して一緒に過ごせる時間や、互いに守る約束を大切にしていませんか？",
    group: "standing",
  },
  {
    id: "rina",
    name: "リナ",
    role: "村の代表",
    summary: "別の進め方を提案されたが、自分の計画を変えず、代表を続けた。",
    valueId: "freedom",
    valueLabel: "自由と変革",
    valueDescription: "一人ひとりが選び、古い仕組みを変えられること。",
    everydayLabel: "自分の道を自分で選ぶ",
    everydayPrompt: "家族や友人の集まりでも、周囲に合わせるだけでなく、自分で選ぶ余地を大切にしていませんか？",
    group: "standing",
  },
  {
    id: "mio",
    name: "ミオ",
    role: "旅の医師",
    summary: "身分で分けずにけが人を治療し、王立診療所の任命を失った。",
    valueId: "care",
    valueLabel: "共感と救護",
    valueDescription: "目の前の人の痛みに気づき、必要な手を差し伸べること。",
    everydayLabel: "愛情を示し、そばで支える親密さ",
    everydayPrompt: "親しい人に気を配り、愛情を示し合ったり、そばで支え合ったりすることを重視していませんか？",
    group: "values",
  },
  {
    id: "teo",
    name: "テオ",
    role: "王宮の記録官",
    summary: "水路の危険を記した報告書を封印文書庫に戻し、記録官を続けた。",
    valueId: "truth",
    valueLabel: "真実と透明性",
    valueDescription: "大切な事実を隠さず、判断の材料を共有すること。",
    everydayLabel: "正直に話せる関係",
    everydayPrompt: "家族や友人とは、気まずくても正直に話し、隠し事の少ない関係でいたいと思いませんか？",
    group: "standing",
  },
  {
    id: "sera",
    name: "セラ",
    role: "交易商",
    summary: "運賃を払えない家族を荷車に乗せ、隊商組合の許可を失った。",
    valueId: "reciprocity",
    valueLabel: "約束と互恵",
    valueDescription: "互いの約束を守り、受けたものを分かち合うこと。",
    everydayLabel: "約束を守り、持ちつ持たれつ",
    everydayPrompt: "親しい間柄でも、約束を守ることや、助け合いのバランスを大切にしていませんか？",
    group: "values",
  },
  {
    id: "knox",
    name: "ノックス",
    role: "王子",
    summary: "緊急時の決定を集会に委ね、単独の指揮権を失った。",
    valueId: "consensus",
    valueLabel: "合意と参加",
    valueDescription: "影響を受ける人々が決定に参加し、声を反映できること。",
    everydayLabel: "皆の声を聞いて、一緒に決める",
    everydayPrompt: "家庭や友人のことを決めるとき、自分の意見も聞いてもらい、皆で決めることを望みませんか？",
    group: "values",
  },
];

const storyTypes = [
  {
    id: "order",
    label: "秩序を支える守護者",
    catch: "確かな仕組みで、人々を守る",
    desc: "決まりや仕組みを通じて、人々の暮らしを守る価値観に共感する傾向があります。",
    tags: ["#秩序", "#安全", "#責任", "#安定"],
  },
  {
    id: "freedom",
    label: "変化を起こす開拓者",
    catch: "選ぶ自由から、新しい道をひらく",
    desc: "一人ひとりが選び、古い仕組みを変えられる価値観に共感する傾向があります。",
    tags: ["#自由", "#変革", "#自立", "#挑戦"],
  },
  {
    id: "care",
    label: "痛みに寄り添う救護者",
    catch: "目の前の一人を、置き去りにしない",
    desc: "目の前の人の痛みに気づき、必要な手を差し伸べる価値観に共感する傾向があります。",
    tags: ["#共感", "#救護", "#思いやり", "#人情"],
  },
  {
    id: "truth",
    label: "事実を明かす記録者",
    catch: "判断の前に、知る権利を守る",
    desc: "大切な事実を隠さず、判断の材料を共有する価値観に共感する傾向があります。",
    tags: ["#真実", "#透明性", "#説明責任", "#公正"],
  },
  {
    id: "reciprocity",
    label: "約束をつなぐ交易人",
    catch: "損得を越えて、信頼を返す",
    desc: "互いの約束を守り、受けたものを分かち合う価値観に共感する傾向があります。",
    tags: ["#約束", "#互恵", "#信頼", "#誠実"],
  },
  {
    id: "consensus",
    label: "声をつなぐ調停者",
    catch: "決める場に、皆の声を届ける",
    desc: "影響を受ける人々が決定に参加し、声を反映できる価値観に共感する傾向があります。",
    tags: ["#対話", "#参加", "#合意", "#共存"],
  },
];

// ===== タイプ判定 =====
function determineType(sc) {
  const A = sc.aDom >= sc.aSub ? "Dom" : "Sub";
  const B = sc.bEmo >= sc.bSen ? "Emo" : "Sen";
  const C = sc.cMer >= sc.cInd ? "Mer" : "Ind";
  return resultTypes.find((t) => t.axes.A === A && t.axes.B === B && t.axes.C === C);
}

// ===== State =====
let currentIndex  = 0;
let currentResult = null;
let quizMode = "standard";
let storyRanking = [];
const scores = { aDom: 0, aSub: 0, bEmo: 0, bSen: 0, cMer: 0, cInd: 0 };

// ===== DOM =====
const screenStart  = document.getElementById("screen-start");
const screenStory  = document.getElementById("screen-story");
const screenQuiz   = document.getElementById("screen-quiz");
const screenResult = document.getElementById("screen-result");

const totalCountEl         = document.getElementById("total-count");
const progressBar          = document.getElementById("progress-bar");
const questionCountEl      = document.getElementById("question-count");
const questionTextEl       = document.getElementById("question-text");
const choicesEl            = document.getElementById("choices");
const storyRankProgressEl  = document.getElementById("story-rank-progress");

const resultSpriteEl       = document.getElementById("result-sprite");
const resultLabelEl        = document.getElementById("result-label");
const profileTitleEl       = document.getElementById("profile-title");
const resultTypeEl         = document.getElementById("result-type");
const resultCatchEl        = document.getElementById("result-catch");
const resultDescEl         = document.getElementById("result-desc");
const resultTagsEl         = document.getElementById("result-tags");
const compatBestTypeEl     = document.getElementById("compat-best-type");
const compatBestReasonEl   = document.getElementById("compat-best-reason");
const compatDangerTypeEl   = document.getElementById("compat-danger-type");
const compatDangerReasonEl = document.getElementById("compat-danger-reason");
const compatCardEl         = document.getElementById("compat-card");
const storyRereadBtn       = document.getElementById("btn-story-reread");
const storyUndoBtn         = document.getElementById("btn-story-undo");
const homeBtn              = document.getElementById("btn-home");
const storyResultsEl       = document.getElementById("story-results");
const storyResultRankingEl = document.getElementById("story-result-ranking");
const standingScoreEl      = document.getElementById("standing-score");
const valuesScoreEl        = document.getElementById("values-score");
const storyGroupResultEl   = document.getElementById("story-group-result");
const storyEverydayEl      = document.getElementById("story-everyday");
const storyEverydayValueEl = document.getElementById("story-everyday-value");
const storyEverydayRoleEl  = document.getElementById("story-everyday-position");
const storyValueTieNoteEl  = document.getElementById("story-value-tie-note");

// ===== Screen =====
function showScreen(el) {
  [screenStart, screenStory, screenQuiz, screenResult].forEach((s) => s.classList.remove("active"));
  el.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===== Quiz =====
function initQuiz() {
  currentIndex  = 0;
  currentResult = null;
  quizMode = "standard";
  Object.keys(scores).forEach((k) => (scores[k] = 0));
  storyRereadBtn.hidden = true;
  storyUndoBtn.hidden = true;
  storyRankProgressEl.hidden = true;
  storyResultsEl.hidden = true;
  showScreen(screenQuiz);
  renderQuestion();
}

function initStoryQuiz() {
  currentIndex  = 0;
  currentResult = null;
  quizMode = "story";
  storyRanking = [];
  document.getElementById("btn-story-rate").textContent = "読み終えて、順位づけを始める";
  showScreen(screenStory);
}

function startStoryRatings() {
  document.getElementById("btn-story-rate").textContent = "順位づけに戻る";
  showScreen(screenQuiz);
  renderQuestion();
}

function renderQuestion() {
  const isStory = quizMode === "story";
  const count = isStory ? storyCharacters.length : questions.length;
  const choices = isStory
    ? storyCharacters
        .filter((character) => !storyRanking.includes(character.id))
        .map((character) => ({
          label: `${character.name}（${character.role}）`,
          characterId: character.id,
        }))
    : questions[currentIndex].choices;

  storyRankProgressEl.hidden = !isStory;
  storyRereadBtn.hidden = !isStory;
  storyUndoBtn.hidden = !isStory || storyRanking.length === 0;
  storyRankProgressEl.innerHTML = "";
  storyRanking.forEach((characterId, index) => {
    const character = storyCharacters.find((item) => item.id === characterId);
    const item = document.createElement("li");
    item.textContent = `${index + 1}位　${character.name}`;
    storyRankProgressEl.appendChild(item);
  });

  const pct = (isStory ? storyRanking.length : currentIndex) / count * 100;
  progressBar.style.width     = pct + "%";
  questionCountEl.textContent = isStory
    ? `順位づけ ${storyRanking.length + 1} / ${count}`
    : `Q${currentIndex + 1} / ${count}`;
  questionTextEl.textContent = isStory
    ? storyRanking.length === count - 1
      ? "最後に残った人物が6位です。順位を確定してください。"
      : `${storyRanking.length + 1}位にしたい人物を選んでください。`
    : questions[currentIndex].text;
  storyRereadBtn.disabled = false;

  choicesEl.innerHTML = "";
  choices.forEach((c) => {
    const btn = document.createElement("button");
    btn.className   = "choice-btn";
    btn.textContent = c.label;
    btn.addEventListener("click", () => {
      choicesEl.querySelectorAll(".choice-btn").forEach((b) => (b.disabled = true));
      storyRereadBtn.disabled = true;
      btn.classList.add("selected");
      if (isStory) {
        storyRanking.push(c.characterId);
        currentIndex = storyRanking.length;
        if (storyRanking.length === storyCharacters.length) {
          progressBar.style.width = "100%";
          setTimeout(showStoryResult, 260);
        } else {
          renderQuestion();
        }
      } else {
        setTimeout(() => selectChoice(c.scores), 260);
      }
    });
    choicesEl.appendChild(btn);
  });
}

function selectChoice(choiceScores) {
  Object.entries(choiceScores).forEach(([key, val]) => { scores[key] += val; });
  currentIndex++;
  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    progressBar.style.width = "100%";
    showResult();
  }
}

// ===== Result =====
function showResult() {
  currentResult = determineType(scores);

  storyEverydayEl.hidden = true;
  storyResultsEl.hidden = true;
  resultSpriteEl.src = currentResult.sprite;
  resultSpriteEl.alt = currentResult.label;
  resultSpriteEl.hidden = false;
  compatCardEl.hidden = false;
  homeBtn.hidden = true;
  resultLabelEl.textContent = "あなたの隠れ性癖タイプは";
  profileTitleEl.textContent = "心理プロフィール";
  resultTypeEl.textContent  = currentResult.label;
  resultCatchEl.textContent = `"${currentResult.catch}"`;
  resultDescEl.textContent  = currentResult.desc;

  resultTagsEl.innerHTML = "";
  currentResult.tags.forEach((tag) => {
    const span = document.createElement("span");
    span.className   = "tag";
    span.textContent = tag;
    resultTagsEl.appendChild(span);
  });

  const best   = typeMap[currentResult.compat.best.typeId];
  const danger = typeMap[currentResult.compat.danger.typeId];

  compatBestTypeEl.textContent     = best.label;
  compatBestReasonEl.textContent   = currentResult.compat.best.reason;
  compatDangerTypeEl.textContent   = danger.label;
  compatDangerReasonEl.textContent = currentResult.compat.danger.reason;

  showScreen(screenResult);
}

function determineStoryType() {
  const ranked = storyRanking.map((characterId, index) => {
    const character = storyCharacters.find((item) => item.id === characterId);
    return { character, rank: index + 1, points: storyCharacters.length - index };
  });
  const groupScores = { standing: 0, values: 0 };
  ranked.forEach(({ character, points }) => {
    groupScores[character.group] += points;
  });
  const valueRanked = ranked
    .map((item) => ({
      ...item,
      valuePoints: item.character.group === "standing" ? 7 - item.points : item.points,
    }))
    .sort((a, b) => b.valuePoints - a.valuePoints || b.points - a.points)
    .map((item, index) => ({ ...item, valueRank: index + 1 }));

  return {
    ranked,
    valueRanked,
    primary: valueRanked[0],
    secondary: valueRanked[1],
    leastResonant: valueRanked[valueRanked.length - 1],
    groupScores,
  };
}

function showStoryResult() {
  const storyResult = determineStoryType();
  const primaryType = storyTypes.find((type) => type.id === storyResult.primary.character.valueId);
  if (!primaryType) throw new Error("Story ranking references an unknown value type.");
  currentResult = primaryType;

  const standingScore = storyResult.groupScores.standing;
  const valuesScore = storyResult.groupScores.values;
  const groupDifference = Math.abs(standingScore - valuesScore);
  const standingPreferred = standingScore > valuesScore;
  const preferredGroup = standingPreferred ? "立場を守る選択" : "価値観に沿う選択";
  const groupTitle = standingPreferred ? "立場維持寄り" : "価値観優先寄り";
  const groupStrength = groupDifference >= 9
    ? "大きく"
    : groupDifference >= 5
      ? "比較的"
      : "わずかに";
  const groupResult =
    `立場を守る選択は${standingScore}点、価値観に沿う選択は${valuesScore}点です。` +
    `「${preferredGroup}」をした人物が、もう一方より順位点で${groupDifference}点高く、` +
    `今回の順位では${groupStrength}上位に並びました。`;
  const valueRankingHasTies = storyResult.valueRanked.some((item, index, list) =>
    index > 0 && item.valuePoints === list[index - 1].valuePoints
  );
  const everydayGroupDescription = standingPreferred
    ? "親しいグループでは、場を安定させるために調整役や責任を引き受ける立場になりがちではありませんか？"
    : "親しいグループでは、立場が変わる不安があっても、自分や仲間の意見を伝える役回りになりがちではありませんか？";
  const groupSummary = standingPreferred
    ? "親しい人たちの間では、役割を引き受けたり、関係の安定を優先したりすることがあるかもしれません。"
    : "親しい人たちの間でも、納得できないことに異議を唱えたり、周囲の声を代弁したりすることがあるかもしれません。";

  resultSpriteEl.hidden = true;
  compatCardEl.hidden = true;
  homeBtn.hidden = false;
  storyEverydayEl.hidden = false;
  storyResultsEl.hidden = false;
  resultLabelEl.textContent = "物語から見える価値観";
  profileTitleEl.textContent = "診断結果の読み解き";
  resultTypeEl.textContent = `${currentResult.label}・${groupTitle}`;
  resultCatchEl.textContent =
    `${storyResult.primary.character.everydayLabel}を主軸に、${storyResult.secondary.character.everydayLabel}も重視`;
  resultDescEl.textContent =
    `${currentResult.desc} 今回は「${storyResult.primary.character.everydayLabel}」を中心に、「${storyResult.secondary.character.everydayLabel}」も大切にする傾向が表れています。${groupSummary}これは物語上の行動に対する相対評価から作った、娯楽用の見立てです。`;
  storyValueTieNoteEl.hidden = !valueRankingHasTies;
  storyEverydayValueEl.textContent = storyResult.primary.character.everydayPrompt;
  storyEverydayRoleEl.textContent = everydayGroupDescription;

  resultTagsEl.innerHTML = "";
  [...currentResult.tags, `次点：${storyResult.secondary.character.everydayLabel}`].forEach((tag) => {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = tag;
    resultTagsEl.appendChild(span);
  });

  storyResultRankingEl.innerHTML = "";
  storyResult.valueRanked.forEach(({ character, valueRank, valuePoints, rank, points }) => {
    const item = document.createElement("li");
    const heading = document.createElement("strong");
    const detail = document.createElement("span");
    const group = document.createElement("small");

    heading.textContent = `${valueRank}位　${character.valueLabel}（${valuePoints}点）`;
    detail.textContent =
      `${character.name}（人物順位 ${rank}位）— 日常では「${character.everydayLabel}」：${character.valueDescription}`;
    group.textContent = character.group === "standing"
      ? "立場を守る選択をした人物"
      : "価値観に沿う選択をした人物";
    item.append(heading, detail, group);
    storyResultRankingEl.appendChild(item);
  });

  standingScoreEl.textContent = `${standingScore}点`;
  valuesScoreEl.textContent = `${valuesScore}点`;
  storyGroupResultEl.textContent = groupResult;

  showScreen(screenResult);
}

// ===== Share =====
function shareResult() {
  if (!currentResult) return;
  if (quizMode === "story") {
    const storyResult = determineStoryType();
    const groupPreference = storyResult.groupScores.standing > storyResult.groupScores.values
      ? "立場を守る選択に共感"
      : "価値観に沿う選択に共感";
    const text =
      `【物語から見る価値観テスト】\n` +
      `私が最も共感した価値観は「${storyResult.primary.character.valueLabel}」\n` +
      `次点：「${storyResult.secondary.character.valueLabel}」\n` +
      `${groupPreference}\n\n` +
      `${location.href}\n` +
      `#価値観テスト`;

    if (navigator.share) {
      navigator.share({ title: "物語から見る価値観テスト", text }).catch(() => {});
    } else {
      window.open(
        "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text),
        "_blank",
        "noopener,noreferrer"
      );
    }
    return;
  }

  const best = typeMap[currentResult.compat.best.typeId];
  const text =
    `【隠れ性癖診断】\n` +
    `私のタイプは「${currentResult.label}」\n` +
    `${currentResult.catch}\n\n` +
    `最高相性：${best.label}\n` +
    `${location.href}\n` +
    `#隠れ性癖診断`;

  if (navigator.share) {
    navigator.share({ title: "隠れ性癖診断", text }).catch(() => {});
  } else {
    window.open(
      "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text),
      "_blank",
      "noopener,noreferrer"
    );
  }
}

// ===== Events =====
document.getElementById("btn-start").addEventListener("click", initQuiz);
document.getElementById("btn-story-start").addEventListener("click", initStoryQuiz);
document.getElementById("btn-story-rate").addEventListener("click", startStoryRatings);
storyRereadBtn.addEventListener("click", () => showScreen(screenStory));
storyUndoBtn.addEventListener("click", () => {
  storyRanking.pop();
  currentIndex = storyRanking.length;
  renderQuestion();
});
homeBtn.addEventListener("click", () => showScreen(screenStart));
document.getElementById("btn-retry").addEventListener("click", () => {
  quizMode === "story" ? initStoryQuiz() : initQuiz();
});
document.getElementById("btn-share").addEventListener("click", shareResult);

// init
totalCountEl.textContent = questions.length;
