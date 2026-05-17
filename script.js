const allIdioms = [
    { idiom: "相づちを打つ", reading: "あいづちをうつ", meaning: "相手の話に調子を合わせて、受け答えをする。", sentence: "友達の相談に真剣に［　　　］て話を聞く。" },
    { idiom: "後の祭り", reading: "あとのまつり", meaning: "時機遅れで、むだなこと。手遅れ。", sentence: "テストが終わってから勉強しても［　　　］だ。" },
    { idiom: "一日の長", reading: "いちじつのちょう", meaning: "知識・経験・技能などが少しすぐれていること。", sentence: "将棋に関しては、毎日練習している兄の方に［　　　］がある。" },
    { idiom: "色をなす", reading: "いろをなす", meaning: "怒って顔色を変える。", sentence: "注意された彼は、たちまち［　　　］て反論した。" },
    { idiom: "うつつを抜かす", reading: "うつつをぬかす", meaning: "ある事に夢中になり、心を奪われる。", sentence: "ゲームに［　　　］て勉強がおろそかになる。" },
    { idiom: "縁起でもない", reading: "えんぎでもない", meaning: "不吉で縁起が悪い。", sentence: "旅行の前に事故の話をするなんて［　　　］。" },
    { idiom: "縁起を担ぐ", reading: "えんぎをかつぐ", meaning: "ちょっとした物事に対して、よい前兆だとか悪い前兆であるとかを気にする。", sentence: "大切な試合の前は、とんかつを食べて［　　　］。" },
    { idiom: "縁もゆかりもない", reading: "えんもゆかりもない", meaning: "何のかかわりもない。類義の語を重ねて強調した表現。", sentence: "全く［　　　］遠くの町に引っ越すことになった。" },
    { idiom: "十八番", reading: "おはこ", meaning: "得意の芸。得意とする物事。", sentence: "お楽しみ会で、彼女の［　　　］であるマジックを披露する。" },
    { idiom: "思うつぼ", reading: "おもうつぼ", meaning: "意図した状態。たくらんだとおり。", sentence: "ここで諦めたら、ライバルの［　　　］だ。" },
    { idiom: "音頭をとる", reading: "おんどをとる", meaning: "人の先に立って手はずを整え、皆をまとめてゆく。", sentence: "学級委員が［　　　］て、文化祭の準備を進める。" },
    { idiom: "恩に着せる", reading: "おんにきせる", meaning: "恩を施したことについて、ことさらにありがたく思わせようとする。恩に掛ける。", sentence: "ノートを貸したことを、いつまでも［　　　］てくる。" },
    { idiom: "恩を仇で返す", reading: "おんをあだでかえす", meaning: "恩返しをしないで、かえって恩人に害を与える。恩を仇で報ずる。", sentence: "親切にしてくれた人をだますなんて、［　　　］ようなものだ。" },
    { idiom: "恩を売る", reading: "おんをうる", meaning: "相手からの感謝や見返りなどを期待して恩を施す。", sentence: "あとで頼み事をするために、今のうちに彼に［　　　］ておこう。" },
    { idiom: "けがの功名", reading: "けがのこうみょう", meaning: "過失と思われたこと、なにげなしにやったことが、意外によい結果になること。", sentence: "失敗した料理が意外とおいしくできたのは、まさに［　　　］だ。" },
    { idiom: "座が白ける", reading: "ざがしらける", meaning: "盛り上がっていた一座の雰囲気がよくない（しらけた）感じになる。", sentence: "冗談が全く通じず、すっかり［　　　］しまった。" },
    { idiom: "図に乗る", reading: "ずにのる", meaning: "思いどおりになっていい気になる。", sentence: "一度テストで良い点を取ったくらいで［　　　］と、次は失敗するよ。" },
    { idiom: "そりが合わない", reading: "そりがあわない", meaning: "考え方が一致せずどうしても協調できない。", sentence: "どうしても意見がぶつかり、彼とは［　　　］。" },
    { idiom: "高が知れる", reading: "たかがしれる", meaning: "たいしたことはない。", sentence: "一日だけの練習では、上達の度合いも［　　　］ている。" },
    { idiom: "高飛車", reading: "たかびしゃ", meaning: "相手に対して高圧的な態度をとること。", sentence: "相手の意見を聞かず、［　　　］な態度で命令してくる。" },
    { idiom: "高みの見物", reading: "たかみのけんぶつ", meaning: "第三者の立場から、興味本位に物事のなりゆきを傍観すること。", sentence: "二人の口げんかを、遠くから［　　　］する。" },
    { idiom: "高をくくる", reading: "たかをくくる", meaning: "どうせたいしたことはないと、軽くみる。", sentence: "相手が下級生だからと［　　　］ていたら、試合で負けてしまった。" },
    { idiom: "断末魔", reading: "だんまつま", meaning: "息を引き取るまぎわ。臨終。", sentence: "退治された鬼が、［　　　］の叫び声をあげる。" },
    { idiom: "竹馬の友", reading: "ちくばのとも", meaning: "ともに竹馬で遊んだような、幼い時からの友。", sentence: "久しぶりに故郷に帰り、［　　　］と語り合う。" },
    { idiom: "つぶぞろい", reading: "つぶぞろい", meaning: "たくさんの中の粒の大きさや質が、良質でよくそろっていること。集まった人々の能力や質がそろっていて、見劣りするものがまじっていないこと。", sentence: "今年の代表選手は、実力者ばかりの［　　　］だ。" },
    { idiom: "てんてこまい", reading: "てんてこまい", meaning: "あわててさわぐこと。あわただしく立ち働くこと。", sentence: "急な来客が重なり、お茶出しの準備で［　　　］になる。" },
    { idiom: "堂に入る", reading: "どうにいる", meaning: "学問や技芸がすぐれて、深奥をきわめている。", sentence: "毎日練習を続けている彼のバイオリンの腕前は、すっかり［　　　］ている。" },
    { idiom: "途方に暮れる", reading: "とほうにくれる", meaning: "方法や手段が尽きて、どうしてよいかわからなくなる。", sentence: "山道で道に迷ってしまい、どうしていいか分からず［　　　］。" },
    { idiom: "二の句がつげない", reading: "にのくがつげない", meaning: "次に言う言葉が出てこない。あきれたり驚いたりして、次に言うべき言葉を失う。", sentence: "あきれるほどの言い訳を聞かされ、あぜんとして［　　　］。" },
    { idiom: "二の舞を演じる", reading: "にのまいをえんじる", meaning: "前の人と同じあやまちを繰り返す。", sentence: "先輩と同じ失敗を繰り返し、［　　　］ことのないように気をつけよう。" },
    { idiom: "抜き差しならない", reading: "ぬきさしならない", meaning: "動きがとれない。のっぴきならない。どうしようもない。", sentence: "問題が複雑になりすぎて、ついに［　　　］状況に陥ってしまった。" },
    { idiom: "非の打ちどころがない", reading: "ひのうちどころがない", meaning: "すぐれていて、少しも欠点がないこと。", sentence: "あの人のスピーチは完璧で、全く［　　　］。" },
    { idiom: "間が抜ける", reading: "まがぬける", meaning: "調子が外れる。拍子抜けする。大事なことが抜け落ちている。", sentence: "一人だけ違う返事をしてしまい、なんだか［　　　］感じになってしまった。" },
    { idiom: "間が悪い", reading: "まがわるい", meaning: "きまりが悪い。ばつが悪い。運が悪い。折が悪い。", sentence: "遊びに行こうとした瞬間に雨が降り出し、とても［　　　］。" },
    { idiom: "見得を切る", reading: "みえをきる", meaning: "ことさらに自分の力を誇示するような態度・言動をする。また、いい所を見せようと無理をする。", sentence: "「この勝負、絶対に勝つ」とみんなの前でかっこよく［　　　］。" },
    { idiom: "神輿を担ぐ", reading: "みこしをかつぐ", meaning: "他人をおだて上げる。もちあげる。", sentence: "みんなに［　　　］られ、すっかりその気になってリーダーを引き受けた。" },
    { idiom: "三日坊主", reading: "みっかぼうず", meaning: "物事に飽きやすく、長続きしないこと。また、その人。", sentence: "早起きを決意したが、悲しいことに［　　　］で終わってしまった。" },
    { idiom: "武者ぶるい", reading: "むしゃぶるい", meaning: "戦いや重大な場面に臨んで、興奮のためにからだが震えること。", sentence: "強い相手との対戦を前にして、思わず［　　　］がした。" },
    { idiom: "もっけの幸い", reading: "もっけのさいわい", meaning: "思いがけない幸運。", sentence: "宿題を忘れた日にたまたま先生が出張になり、まさに［　　　］だった。" },
    { idiom: "やぶから棒", reading: "やぶからぼう", meaning: "突然に物事を行うさま。だしぬけ。唐突。", sentence: "いきなり［　　　］に難しい質問をされて、答えに困ってしまった。" },
    { idiom: "らちがあかない", reading: "らちがあかない", meaning: "物事が解決しないこと、決着がつかないこと。", sentence: "お互いに譲らず、いつまで話し合っても［　　　］。" },
    { idiom: "輪をかける", reading: "わをかける", meaning: "程度をさらにはなはだしくする。", sentence: "今日はいつもに［　　　］て、厳しい寒さだ。" }
];

const TOTAL_QUESTIONS = 20;
const CHOICES_COUNT = 6;
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const playScreen = document.getElementById('play-screen');
const explanationScreen = document.getElementById('explanation-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const progressBar = document.getElementById('progress-bar');
const questionNumberEl = document.getElementById('question-number');
const questionTextEl = document.getElementById('question-text');
const choicesContainer = document.getElementById('choices-container');

const resultBadge = document.getElementById('result-badge');
const idiomNameEl = document.getElementById('idiom-name');
const idiomMeaningEl = document.getElementById('idiom-meaning');

const scoreTextEl = document.getElementById('score-text');
const sealContainer = document.getElementById('seal-container');
const normalResultMessage = document.getElementById('normal-result-message');

// Initialize Game
function initGame() {
    currentQuestionIndex = 0;
    score = 0;
    // Shuffle and pick 20 questions
    currentQuestions = [...allIdioms].sort(() => 0.5 - Math.random()).slice(0, TOTAL_QUESTIONS);
    
    showScreen(playScreen);
    loadQuestion();
}

// Load a Question
function loadQuestion() {
    const q = currentQuestions[currentQuestionIndex];
    
    // Update Progress
    questionNumberEl.textContent = `第${currentQuestionIndex + 1}問`;
    progressBar.style.width = `${(currentQuestionIndex / TOTAL_QUESTIONS) * 100}%`;
    
    // Set Question Text
    questionTextEl.innerHTML = q.sentence.replace('［　　　］', '<span class="blank-space"></span>');
    
    // Generate 6 Choices (1 correct, 5 distractors)
    choicesContainer.innerHTML = '';
    
    const distractors = allIdioms.filter(item => item.idiom !== q.idiom)
                                 .sort(() => 0.5 - Math.random())
                                 .slice(0, CHOICES_COUNT - 1);
    
    const choices = [q, ...distractors].sort(() => 0.5 - Math.random());
    
    choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.classList.add('choice-btn');
        btn.innerHTML = `<ruby>${choice.idiom}<rt>${choice.reading}</rt></ruby>`;
        btn.onclick = () => checkAnswer(choice.idiom === q.idiom);
        choicesContainer.appendChild(btn);
    });
}

// Check Answer
function checkAnswer(isCorrect) {
    const q = currentQuestions[currentQuestionIndex];
    
    if (isCorrect) {
        score++;
        resultBadge.textContent = '正解！';
        resultBadge.className = 'result-badge correct';
    } else {
        resultBadge.textContent = 'ざんねん！';
        resultBadge.className = 'result-badge wrong';
    }
    
    idiomNameEl.innerHTML = `<ruby>${q.idiom}<rt>${q.reading}</rt></ruby>`;
    idiomMeaningEl.textContent = q.meaning;
    
    showScreen(explanationScreen);
}

// Next Question
function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < TOTAL_QUESTIONS) {
        loadQuestion();
        showScreen(playScreen);
    } else {
        showResults();
    }
}

// Show Results
function showResults() {
    scoreTextEl.textContent = score;
    
    if (score === TOTAL_QUESTIONS) {
        sealContainer.classList.remove('hidden');
        normalResultMessage.style.display = 'none';
    } else {
        sealContainer.classList.add('hidden');
        normalResultMessage.style.display = 'block';
    }
    
    showScreen(resultScreen);
}

// Utility: Show Specific Screen
function showScreen(screenEl) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screenEl.classList.add('active');
}

// Event Listeners
startBtn.addEventListener('click', initGame);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', () => {
    showScreen(startScreen);
});
