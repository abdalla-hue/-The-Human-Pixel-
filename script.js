const questions = [
    // مواقف عبدالله ومحمد (15 موقف)
    { q: "رأيت صنبور مياه يسرب في دورة مياه المدرسة..", cat: "res", a1: "أغلقه فوراً وأبلغ المختص", a2: "أتركه، لست مسؤولاً عن صيانته", v1: "https://www.w3schools.com/html/mov_bbb.mp4", v2: "https://www.w3schools.com/html/movie.mp4", c1: "رائع! كل قطرة توفرها هي حياة للكوكب.", c2: "الهدر الصغير اليوم يصبح أزمة مياه غداً." },
    { q: "زميلك الجديد يشعر بالخجل والوحدة في الفسحة..", cat: "soc", a1: "أبادر بالترحيب به ودمجه معنا", a2: "أكتفي باللعب مع أصدقائي المعتادين", v1: "https://vjs.zencdn.net/v/oceans.mp4", v2: "https://www.w3schools.com/html/movie.mp4", c1: "أنت إنسان رائع! الذكاء الاجتماعي يبدأ بالتعاطف.", c2: "تذكر أن الكلمة الطيبة والترحيب يغيران حياة الآخرين." },
    { q: "تخييرك بين كيس بلاستيك أو حقيبة ورقية..", cat: "env", a1: "أختار الحقيبة الورقية المستدامة", a2: "أختار الكيس البلاستيكي للسهولة", v1: "https://vjs.zencdn.net/v/oceans.mp4", v2: "https://www.w3schools.com/html/movie.mp4", c1: "بطل بيئي! البلاستيك يلوث المحيطات لقرون.", c2: "حاول تقليل البلاستيك في حياتك لحماية السلاحف والأسماك." },
    { q: "انتهيت من شحن هاتفك المحمول.. هل تنزع الشاحن؟", cat: "res", a1: "نعم، لمنع هدر الطاقة 'الشبحية'", a2: "لا، أتركه في المقبس للاستخدام التالي", v1: "https://www.w3schools.com/html/mov_bbb.mp4", v2: "https://www.w3schools.com/html/movie.mp4", c1: "نزع الشواحن يوفر آلاف الواطات سنوياً.", c2: "بقاء الشواحن يستهلك كهرباء دون فائدة ويسخن المنزل." },
    { q: "بقي الكثير من الطعام في طبقك في مطعم..", cat: "res", a1: "أطلب تغليفه لأكله لاحقاً", a2: "أتركه ليتم التخلص منه في القمامة", v1: "https://www.w3schools.com/html/mov_bbb.mp4", v2: "https://www.w3schools.com/html/movie.mp4", c1: "حفظ النعمة هو أساس الوعي بالموارد.", c2: "هدر الطعام يساهم في زيادة انبعاثات الكربون." },
    { q: "وجدت محفظة نقود مفقودة في ممر المدرسة..", cat: "soc", a1: "أسلمها لمكتب الإدارة فوراً", a2: "أتجاهلها تماماً لكي لا أتورط", v1: "https://www.w3schools.com/html/mov_bbb.mp4", v2: "https://www.w3schools.com/html/movie.mp4", c1: "الأمانة هي ما يبني الثقة بين أفراد المجتمع.", c2: "الإيجابية هي أن تفعل الصواب حتى لو لم يرك أحد." },
    { q: "الإضاءة في غرفتك قوية والنهار ساطع..", cat: "res", a1: "أطفئ الأنوار وأفتح الستائر", a2: "أترك الأنوار مضاءة كما هي", v1: "https://vjs.zencdn.net/v/oceans.mp4", v2: "https://www.w3schools.com/html/movie.mp4", c1: "ضوء الشمس صحي ويوفر الطاقة الكهربائية.", c2: "توفير الكهرباء يبدأ بلمسة زر واحدة." },
    { q: "رأيت شخصاً يرمي علبة فارغة من نافذة السيارة..", cat: "soc", a1: "أنصحه بلطف بوضعها في المكان المخصص", a2: "لا أهتم، فالشارع ليس ملكي الشخصي", v1: "https://vjs.zencdn.net/v/oceans.mp4", v2: "https://www.w3schools.com/html/movie.mp4", c1: "النصيحة الراقية هي دليل على تحضر المجتمع.", c2: "المكان النظيف يعكس رقي السكان، كن حارساً له." },
    { q: "مبادرة لزراعة الأشجار في منطقتك..", cat: "env", a1: "أشارك بكل حماس كمتطوع", a2: "أعتذر، فالزراعة عمل متعب", v1: "https://www.w3schools.com/html/mov_bbb.mp4", v2: "https://vjs.zencdn.net/v/oceans.mp4", c1: "الأشجار هي رئتا الأرض التي نتنفس بها.", c2: "المساهمة في التشجير هي أعظم هدية للمستقبل." },
    { q: "دفترك القديم به أوراق كثيرة غير مستخدمة..", cat: "res", a1: "أستخدمها كمسودات للمذاكرة", a2: "أرمي الدفتر وأشتري واحداً جديداً", v1: "https://www.w3schools.com/html/mov_bbb.mp4", v2: "https://www.w3schools.com/html/movie.mp4", c1: "توفير الورق يعني حماية آلاف الغابات.", c2: "إعادة الاستخدام هي الخطوة الأولى في الاستدامة." },
    { q: "الحافلة مزدحمة وهناك سيدة مسنة واقفة..", cat: "soc", a1: "أقوم فوراً وأعرض عليها مقعدي", a2: "أتظاهر بالنظر من النافذة أو النوم", v1: "https://vjs.zencdn.net/v/oceans.mp4", v2: "https://www.w3schools.com/html/movie.mp4", c1: "الشهامة والاحترام هما جوهر الرقي الإنساني.", c2: "تقدير الكبار هو قيمة نبيلة تميز الشخص الواعي." },
    { q: "وجدت حاويات منفصلة (بلاستيك/ورق/عامة)..", cat: "env", a1: "أقوم بفرز نفاياتي ووضعها في مكانها", a2: "أضع كل شيء في أقرب سلة لي", v1: "https://www.w3schools.com/html/mov_bbb.mp4", v2: "https://www.w3schools.com/html/movie.mp4", c1: "الفرز الصحيح هو سر نجاح عملية إعادة التدوير.", c2: "الخلط يجعل إعادة التصنيع صعبة ومكلفة جداً." },
    { q: "جارك المسن يحتاج مساعدة في حمل الأكياس..", cat: "soc", a1: "أبادر بسؤاله ومساعدته بكل سرور", a2: "أمر بجانبه وكأنني لم ألاحظ شيئاً", v1: "https://vjs.zencdn.net/v/oceans.mp4", v2: "https://www.w3schools.com/html/movie.mp4", c1: "الجار للجار، وتصرفك يثبت نبل أخلاقك.", c2: "المبادرة في مساعدة الضعيف هي قمة الإنسانية." },
    { q: "البطاريات القديمة في منزلك فرغت تماماً..", cat: "env", a1: "أضعها في صندوق تجميع البطاريات الخاص", a2: "أرميها في كيس النفايات العادي", v1: "https://www.w3schools.com/html/mov_bbb.mp4", v2: "https://vjs.zencdn.net/v/oceans.mp4", c1: "أحسنت! البطاريات تحتوي مواد كيميائية خطيرة.", c2: "رمي البطاريات يلوث التربة والمياه الجوفية بالسموم." },
    { q: "زميل يطلب منك المساعدة في فهم مسألة صعبة..", cat: "soc", a1: "أشرح له ما فهمته بوضوح", a2: "أعتذر لضيق الوقت رغم أنني أستطيع", v1: "https://vjs.zencdn.net/v/oceans.mp4", v2: "https://www.w3schools.com/html/movie.mp4", c1: "زكاة العلم تعليمه، ومساعدتك تبني مجتمعاً ذكياً.", c2: "مساعدة الآخرين تزيد من مهاراتك الشخصية أيضاً." }
];

let idx = 0, scores = { res: 0, soc: 0, env: 0 };

function startApp() {
    const name = document.getElementById('userName').value;
    if(!name) return alert("من فضلك أدخل اسمك لبدء المحاكاة");
    showSec('quiz'); loadQ();
}

function loadQ() {
    window.scrollTo({top: 0, behavior: 'smooth'});
    const q = questions[idx];
    document.getElementById('q-status').innerText = `الموقف ${idx + 1} من 15`;
    document.getElementById('q-text').innerText = q.q;
    document.getElementById('options').innerHTML = `
        <button onclick="handle(true)">${q.a1}</button>
        <button onclick="handle(false)">${q.a2}</button>`;
    document.getElementById('progress-fill').style.width = ((idx+1)/15*100) + "%";
}

function handle(good) {
    const q = questions[idx];
    if(good) scores[q.cat] += 20;
    const player = document.getElementById('player');
    player.src = good ? q.v1 : q.v2;
    document.getElementById('v-overlay').classList.remove('hidden');
    player.play();
    document.getElementById('commentary').innerText = good ? q.c1 : q.c2;
}

function nextQ() {
    document.getElementById('v-overlay').classList.add('hidden');
    document.getElementById('player').pause();
    idx++;
    if(idx < questions.length) loadQ(); else showFinal();
}

function showFinal() {
    window.scrollTo({top: 0, behavior: 'smooth'});
    showSec('result');
    const total = scores.res + scores.soc + scores.env;
    document.getElementById('rank').innerText = total > 200 ? "سفير الاستدامة الذهبي 🏆" : "مواطن واعد 🌱";
    document.getElementById('rank-desc').innerText = `أهلاً بك يا ${document.getElementById('userName').value}، تم تحليل أثرك بواسطة المطورين عبدالله ومحمد.`;
    
    const challenges = ["وفر 5 لتر مياه اليوم", "ساعد جاراً محتاجاً", "تجنب البلاستيك لـ 24 ساعة"];
    document.getElementById('challenge-text').innerText = challenges[Math.floor(Math.random()*challenges.length)];

    new Chart(document.getElementById('chart'), {
        type: 'radar',
        data: {
            labels: ['الموارد', 'المجتمع', 'البيئة'],
            datasets: [{
                label: 'مؤشر وعي عبدالله ومحمد',
                data: [scores.res, scores.soc, scores.env],
                backgroundColor: 'rgba(16, 185, 129, 0.2)', borderColor: '#10b981', borderWidth: 3
            }]
        },
        options: { scales: { r: { min: 0, max: 100, ticks: { display: false } } } }
    });
}

function showSec(id) {
    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function toggleDarkMode() { document.body.classList.toggle('dark-mode'); }
function toggleCredits() { document.getElementById('credits-modal').classList.toggle('hidden'); }