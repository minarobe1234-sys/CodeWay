"use client"; // بنحطه فوق عشان الأنيميشن والتنقل بين الدروس
import { useState, useEffect } from 'react'; // ⚡ زودنا الـ useEffect عشان يراقب الرابط أول ما الصفحة تفتح
import { useSearchParams } from 'next/navigation'; // ⚡ الأداة الذكية اللي بتقرأ الرسالة السرية من الرابط

// دالة الـ Navbar الثابتة الموحدة
function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      padding: '20px 80px', 
      background: 'rgba(13, 17, 23, 0.8)', 
      backdropFilter: 'blur(10px)', 
      color: 'white', 
      alignItems: 'center', 
      position: 'fixed', 
      width: '100%', 
      top: 0, 
      left: 0, 
      right: 0, 
      zIndex: 10000, 
      direction: 'rtl', 
      boxSizing: 'border-box'
    }}>
      {/* اللوجو بيوديك للرئيسية لو ضغطت عليه */}
      <a href="/" style={{ textDecoration: 'none', color: '#00d1ff', fontSize: '24px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span>🚀</span> CodeWay
      </a>
      
      <div style={{ display: 'flex', gap: '30px', fontSize: '0.9rem' }}>
        <a href="/" style={{ textDecoration: 'none', color: 'white', opacity: 0.8 }}>الرئيسية</a>
        
        {/* كلمة المحتوى بتنور وتجيب الدروس لما تضغط عليها */}
        <span 
          onClick={() => setActiveTab('content')}
          style={{ 
            color: activeTab === 'content' ? '#00d1ff' : 'white', 
            fontWeight: activeTab === 'content' ? 'bold' : 'normal', 
            cursor: 'pointer', 
            opacity: activeTab === 'content' ? 1 : 0.8 
          }}
        >
          المحتوي
        </span>
        
        {/* كلمة الاختبارات بتنور وتجيب الكروت الثلاثة لما تضغط عليها */}
        <span 
          onClick={() => setActiveTab('quizzes')}
          style={{ 
            color: activeTab === 'quizzes' ? '#00d1ff' : 'white', 
            fontWeight: activeTab === 'quizzes' ? 'bold' : 'normal', 
            cursor: 'pointer', 
            opacity: activeTab === 'quizzes' ? 1 : 0.8 
          }}
        >
          الاختبارات
        </span>
      </div>
      
      <div style={{ display: 'flex', gap: '15px' }}>
        <button style={{ background: 'transparent', color: 'white', border: '1px solid #00d1ff', padding: '8px 20px', borderRadius: '50px', cursor: 'pointer' }}>
          معلومات
        </button>
        <button 
          onClick={() => setActiveTab('quizzes')}
          style={{ background: '#00d1ff', color: '#0d1117', border: 'none', padding: '8px 25px', borderRadius: '50px', fontWeight: 'bold', cursor: 'pointer' }}
        >
          بدء الاختبار
        </button>
      </div>
    </nav>
  );
}

export default function ContentPage() {
  // مفتاح عشان نعرف أنهي شابتر مفتوح في الشاشة المنبثقة دلوقتي
  const [activeChapter, setActiveChapter] = useState(null);

  // المفتاح السحري لفتح الوحدة الثانية تلقائيًا
  const [isUnit2Unlocked, setIsUnit2Unlocked] = useState(false);

  // المفتاح السحري للتبديل بين صفحة المحتوى وصفحة الاختبارات
  const [activeTab, setActiveTab] = useState('content'); // 'content' أو 'quizzes'

  // ⚡ الحاسة السادسة: لقط الإشارة المخفية من الرابط
  const searchParams = useSearchParams();

  useEffect(() => {
    const tab = searchParams.get('tab'); // بيبص في الرابط يشوف لو مكتوب فيه quizzes
    if (tab === 'quizzes') {
      setActiveTab('quizzes'); // بيقلب الشاشة على تابة الاختبارات علطول أول ما الصفحة تفتح
    }
  }, [searchParams]);

  // مفاتيح ذكية عشان نراقب الماوس واقف على أنهي زرار دلوقتي (عشان الـ Hover للدروس)
  const [hoveredBtn1, setHoveredBtn1] = useState(false);
  const [hoveredBtn2, setHoveredBtn2] = useState(false);
  const [hoveredBtn3, setHoveredBtn3] = useState(false);

  // ⚡ مفاتيح الـ Hover الجديدة لثلاثة أزرار بتوع "بدء التحدي"
  const [hoveredQuizBtn1, setHoveredQuizBtn1] = useState(false);
  const [hoveredQuizBtn2, setHoveredQuizBtn2] = useState(false);
  const [hoveredQuizBtn3, setHoveredQuizBtn3] = useState(false);

  // ⚡ مفاتيح لإدارة نظام الاختبار التفاعلي الحالي
  const [activeQuizId, setActiveQuizId] = useState(null); // الرقم ده هيكون (1 أو 2 أو 3) على حسب الشابتر
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0); // واقفين في السؤال رقم كام
  const [score, setScore] = useState(0); // نتيجة الطالب الحالية
  const [quizFinished, setQuizFinished] = useState(false); // هل الطالب خلص الأسئلة كلها؟

  // الكلام الفني التقيل والدسم للشوابتر مع الأمثلة
  const chaptersData = {
    1: {
      title: "كيف يعمل الإنترنت؟ 🌐",
      content: "الإنترنت عبارة عن شبكة ضخمة من أجهزة الكمبيوتر المتصلة ببعضها حول العالم. عندما تكتب اسم موقع مثل CodeWay في متصفحك، يقوم جهازك بإرسال رسالة مشفرة تُسمى (Request) إلى كمبيوتر بعيد وضخم ومستمر العمل يُسمى الخادم (Server). هذا الخادم يقوم بمعالجة طلبك وفهمه، ثم يرد بإرسال ملفات الموقع إليك (Response). المتصفح الخاص بك (مثل كروم أو إيدج) يستقبل هذه الملفات ويفك تشفيرها ليحولها إلى الشاشة الجميلة والتفاعلية التي تراها أمامك الآن!"
    },
    2: {
      title: "لغة HTML وبناء الهيكل العظمي للموقع 🧱",
      content: "لغة HTML هي اختصار لـ HyperText Markup Language (لغة توصيف النص الفائق). هي ليست لغة برمجة تحتوي على عمليات حسابية ومعادلات معقدة، بل هي لغة 'تنسيق وبناء وتخطيط'. تخيلها تماماً مثل الأعمدة الخرسانية والطوب الأحمر لأي مبنى فريد قبل مرحلة المحارة والدهان والديكور. في HTML نستخدم عناصر تُسمى الوسوم (Tags) لإخبار المتصفح بنوع المحتوى; على سبيل المثال: الوسم <h1> يُستخدم لكتابة العناوين الرئيسية الضخمة والمضيئة، والوسم <p> لكتابة الفقرات والنصوص الطويلة، والوسم <button> لإنشاء الأزرار التفاعلية، والوسم <a> لربط الصفحات ببعضها البعض، والوسم <img> لإدراج الصور الفضائية والسينمائية داخل الموقع."
    },
    3: {
      title: "مقدمة في عالم الـ JavaScript ⚡",
      content: "مرحباً بك في لغة الذكاء والتفاعل! إذا كانت لغة HTML هي الهيكل العظمي للموقع، فالـ JavaScript هي العقل والمخ. باستخدامها يمكنك جعل الأزرار تتفاعل عند الضغط عليها، وعمل تأثيرات حركية، والتحكم في البيانات, تماماً مثل المفتاح السحري الذي برمجته بنفسك لفتح هذه الوحدة!"
    }
  };

  // ⚡ بنك الأسئلة الذكي: 5 أسئلة اختيار من متعدد لكل شابتر
  const quizzesData = {
    1: [
      { q: "ما هي الرسالة المشفرة التي يرسلها جهازك للمتصفح لطلب موقع؟", options: ["Response", "Request", "Server", "HTML"], answer: "Request" },
      { q: "الكمبيوتر الضخم المستمر العمل والمخزن عليه ملفات الموقع يسمى؟", options: ["Browser", "Client", "Server", "Wi-Fi"], answer: "Server" },
      { q: "ما هو الكيان المسؤول عن فك تشفير الملفات وعرض التصميم لك؟", options: ["المتصفح (Browser)", "الخادم (Server)", "قاعدة البيانات", "لغة البرمجة"], answer: "المتصفح (Browser)" },
      { q: "الإنترنت في أصله عبارة عن شبكة ضخمة متصلة من...؟", options: ["أجهزة الكمبيوتر", "الأقمار الصناعية فقط", "الكتب والورق", "الأزرار"], answer: "أجهزة الكمبيوتر" },
      { q: "عندما يفهم السيرفر طلبك، فإنه يرد بإرسال ملفات الموقع وتسمى هذه العملية؟", options: ["Request", "Coding", "Response", "Download"], answer: "Response" }
    ],
    2: [
      { q: "اختصار لغة HTML يعبر عن؟", options: ["HyperText Markup Language", "HighTechnical Modern Language", "Home Tool Market Language", "Hidden Text Management"], answer: "HyperText Markup Language" },
      { q: "لغة HTML تعتبر لغة...؟", options: ["برمجة وحسابات ذكية", "تنسيق وبناء وتخطيط للهيكل", "تعديل صور وفيديوهات", "قواعد بيانات ضخمة"], answer: "تنسيق وبناء وتخطيط للهيكل" }
      ,{ q: "أي من الوسوم (Tags) التالية يُستخدم لإنشاء الفقرات والنصوص الطويلة؟", options: ["<h1>", "<img>", "<a>", "<p>"], answer: "<p>" },
      { q: "إذا أردت إنشاء زر تفاعلي مضيء، أي وسم تستخدم？", options: ["<button>", "<h1>", "<a>", "<img>"], answer: "<button>" },
      { q: "الوسم المسؤول عن إدراج الصور الفضائية داخل الموقع هو؟", options: ["<a>", "<img>", "<p>", "<h1>"], answer: "<img>" }
    ],
    3: [
      { q: "إذا كانت HTML هي الهيكل العظمي للموقع، فالـ JavaScript تعتبر؟", options: ["الدهان والألوان", "العقل والمخ المفكر للموقع", "الأساس الخرساني", "لوحة التحكم الخارجية"], answer: "العقل والمخ المفكر للموقع" },
      { q: "تُستخدم لغة JavaScript في...؟", options: ["جعل الأزرار تتفاعل عند الضغط عليها", "بناء الطوب الأحمر للموقع فقط", "كتابة فقرات نصية ثابتة", "تغيير اسم النطاق"], answer: "جعل الأزرار تتفاعل عند الضغط عليها" },
      { q: "باستخدام الجافا سكريبت يمكنك التحكم في...؟", options: ["البيانات والتأثيرات الحركية", "أعمدة المبنى الخرسانية", "الوسم <p> فقط", "سلك الإنترنت الأرضي"], answer: "البيانات والتأثيرات الحركية" },
      { q: "لغة الذكاء والتفاعل في صفحات الويب هي لغة؟", options: ["HTML", "CSS", "JavaScript", "C++"], answer: "JavaScript" },
      { q: "تعتبر الـ JavaScript المفتاح السحري لـ...؟", options: ["إضافة الحيوية والبرمجة الفعلية للموقع", "رسم اللوجو فقط", "مسح المتصفح", "إغلاق السيرفرات"], answer: "إضافة الحيوية والبرمجة الفعلية للموقع" }
    ]
  };

  // ⚡ دالة التعامل مع إجابة الطالب والاطلاع على السؤال التالي
  const handleOptionClick = (selectedOption) => {
    const currentQuizQuestions = quizzesData[activeQuizId];
    
    // لو الإجابة صح زود السكور
    if (selectedOption === currentQuizQuestions[currentQuestionIndex].answer) {
      setScore(score + 1);
    }

    // الانتقال للسؤال التالي أو إنهاء التحدي
    if (currentQuestionIndex + 1 < currentQuizQuestions.length) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizFinished(true);
    }
  };

  // ⚡ دالة لتشغيل وافتتاح أي اختبار من الصفر
  const startQuiz = (id) => {
    setActiveQuizId(id);
    setCurrentQuestionIndex(0);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <main style={{ 
      background: 'radial-gradient(circle at center, #1b2735 0%, #090a0f 100%)', // نفس الخلفية الكونية الموحدة
      minHeight: '100vh', 
      color: 'white', 
      direction: 'rtl', 
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
      padding: '120px 20px 40px 20px', // الـ 120px عشان ننزل تحت الـ Navbar براحتنا
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* عنوان الصفحة الرئيسي */}
      <header style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '10px' }}>
          مسار تعلم <span style={{ color: '#00d1ff', textShadow: '0 0 15px #00d1ff' }}>البرمجيات</span>
        </h1>
        <p style={{ color: '#8b949e', fontSize: '1.2rem' }}>اختر المحطة وابدأ رحلة التحدي والكود 🌌</p>
      </header>

      {/* ======= عرض منطقة الوحدات والشوابتر (فقط لو التبويب المختار هو المحتوى) ======= */}
      {activeTab === 'content' && (
        <section style={{ width: '100%', maxWidth: '900px', display: 'flex', flexDirection: 'column', gap: '40px' }}>
          
          {/* الكارت الزجاجي للوحدة الأولى */}
          <div style={{ 
            background: 'rgba(255, 255, 255, 0.03)', 
            border: '1px solid rgba(255, 255, 255, 0.08)', 
            borderRadius: '16px', 
            padding: '30px', 
            backdropFilter: 'blur(10px)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
          }}>
            <h2 style={{ color: '#00d1ff', marginBottom: '5px', fontSize: '1.6rem' }}>الوحدة الأولى: أساسيات الويب 🌐</h2>
            <p style={{ color: '#8b949e', fontSize: '1rem', marginBottom: '25px' }}>مدخلك لعالم بناء المواقع والصفحات من الصفر.</p>
            
            {/* الشوابتر (المحطات) ورا بعضها */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              
              {/* الشابتر 1 */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)', padding: '15px 20px', borderRadius: '10px', borderRight: '4px solid #00d1ff' }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.1rem' }}>الشابتر 1: مقدمة في الويب وكيف يعمل الانترنت ؟ </h3>
                  <span style={{ fontSize: '0.85rem', color: '#8b949e' }}>الوقت المقدر: 10 دقائق</span>
                </div>
                <button 
                  onClick={() => setActiveChapter(1)}
                  onMouseEnter={() => setHoveredBtn1(true)}
                  onMouseLeave={() => setHoveredBtn1(false)}
                  style={{ 
                    background: hoveredBtn1 ? '#ffffff' : '#00d1ff', 
                    color: '#0d1117', 
                    border: 'none', 
                    padding: '8px 18px', 
                    borderRadius: '6px', 
                    fontWeight: 'bold', 
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: hoveredBtn1 ? '0 0 20px #ffffff, 0 0 30px #00d1ff' : 'none'
                  }}
                >
                  دخول الدرس 📖
                </button>
              </div>

              {/* الشابتر 2 */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)', padding: '15px 20px', borderRadius: '10px', borderRight: '4px solid #00d1ff' }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.1rem' }}>الشابتر 2: لغة HTML وبناء الهيكل العظمي للموقع</h3>
                  <span style={{ fontSize: '0.85rem', color: '#8b949e' }}>الوقت المقدر: 20 دقيقة</span>
                </div>
                <button 
                  onClick={() => setActiveChapter(2)}
                  onMouseEnter={() => setHoveredBtn2(true)}
                  onMouseLeave={() => setHoveredBtn2(false)}
                  style={{ 
                    background: hoveredBtn2 ? '#ffffff' : '#00d1ff', 
                    color: '#0d1117', 
                    border: 'none', 
                    padding: '8px 18px', 
                    borderRadius: '6px', 
                    fontWeight: 'bold', 
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: hoveredBtn2 ? '0 0 20px #ffffff, 0 0 30px #00d1ff' : 'none'
                  }}
                >
                  دخول الدرس 📖
                </button>
              </div>

            </div>
          </div>

          {/* الكارت الزجاجي للوحدة الثانية */}
          <div style={{ 
            background: 'rgba(255, 255, 255, 0.03)', 
            border: isUnit2Unlocked ? '1px solid rgba(0, 209, 255, 0.4)' : '1px solid rgba(255, 255, 255, 0.08)', 
            borderRadius: '16px', 
            padding: '30px', 
            backdropFilter: 'blur(10px)',
            opacity: isUnit2Unlocked ? 1 : 0.6, 
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
            transition: 'all 0.5s ease'
          }}>
            <h2 style={{ color: isUnit2Unlocked ? '#00d1ff' : '#8b949e', marginBottom: '5px', fontSize: '1.6rem', transition: 'color 0.5s ease' }}>
              الوحدة الثانية: البرمجة بـ JavaScript ⚡ {isUnit2Unlocked ? '(مفتوحة الآن) 🔓' : '(مغلق) 🔒'}
            </h2>
            <p style={{ color: isUnit2Unlocked ? '#ffffff' : '#8b949e', fontSize: '1rem', marginBottom: '25px', transition: 'color 0.5s ease' }}>
              أضف الحيوية والذكاء لموقعك من خلال الكود الفعلي.
            </p>

            {/* الدروس اللي جوه الوحدة الثانية */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              
              {/* الشابتر 3 */}
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                background: 'rgba(255,255,255,0.02)', 
                padding: '15px 20px', 
                borderRadius: '10px', 
                borderRight: isUnit2Unlocked ? '4px solid #00d1ff' : '4px solid #444',
                transition: 'all 0.5s ease'
              }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.1rem', color: isUnit2Unlocked ? '#ffffff' : '#8b949e' }}>الشابتر 3: مقدمة في لغة JavaScript التفاعلية</h3>
                  <span style={{ fontSize: '0.85rem', color: '#8b949e' }}>الوقت المقدر: 15 دقيقة</span>
                </div>
                <button 
                  disabled={!isUnit2Unlocked} 
                  onClick={() => setActiveChapter(3)}
                  onMouseEnter={() => isUnit2Unlocked && setHoveredBtn3(true)}
                  onMouseLeave={() => isUnit2Unlocked && setHoveredBtn3(false)}
                  style={{ 
                    background: !isUnit2Unlocked ? '#333' : (hoveredBtn3 ? '#ffffff' : '#00d1ff'), 
                    color: !isUnit2Unlocked ? '#666' : '#0d1117', 
                    border: 'none', 
                    padding: '8px 18px', 
                    borderRadius: '6px', 
                    fontWeight: 'bold', 
                    cursor: isUnit2Unlocked ? 'pointer' : 'not-allowed',
                    transition: 'all 0.3s ease',
                    boxShadow: (isUnit2Unlocked && hoveredBtn3) ? '0 0 20px #ffffff, 0 0 30px #00d1ff' : 'none'
                  }}
                >
                  دخول الدرس 📖
                </button>
              </div>

            </div>
          </div>

        </section>
      )}

      {/* ======= عرض صفحة الاختبارات الثلاثة (فقط لو التبويب المختار هو الاختبارات) ======= */}
      {activeTab === 'quizzes' && (
        <section style={{ 
          width: '100%', 
          maxWidth: '900px', 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', 
          gap: '25px', 
          direction: 'rtl' 
        }}>
          
          {/* كارت اختبار شابتر 1 */}
          <div style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '25px', backdropFilter: 'blur(10px)', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '220px' }}>
            <div>
              <h2 style={{ color: '#00d1ff', fontSize: '1.4rem', marginBottom: '10px', fontWeight: 'bold' }}>🏆 اختبار الشابتر 1</h2>
              <p style={{ color: '#8b949e', fontSize: '0.95rem', lineHeight: '1.6' }}>تحدي سريع لقياس فهمك لـ كيف يعمل الإنترنت والـ Requests والـ Responses.</p>
            </div>
            <button 
              onClick={() => startQuiz(1)}
              onMouseEnter={() => setHoveredQuizBtn1(true)}
              onMouseLeave={() => setHoveredQuizBtn1(false)}
              style={{ 
                background: hoveredQuizBtn1 ? '#ffffff' : '#00d1ff', 
                color: '#0d1117', 
                border: 'none', 
                padding: '12px', 
                borderRadius: '8px', 
                fontWeight: 'bold', 
                cursor: 'pointer', 
                marginTop: '20px', 
                transition: 'all 0.3s ease',
                boxShadow: hoveredQuizBtn1 ? '0 0 20px #ffffff, 0 0 30px #00d1ff' : 'none'
              }}
            >
              بدء التحدي 📝
            </button>
          </div>

          {/* كارت اختبار شابتر 2 */}
          <div style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '25px', backdropFilter: 'blur(10px)', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '220px' }}>
            <div>
              <h2 style={{ color: '#00d1ff', fontSize: '1.4rem', marginBottom: '10px', fontWeight: 'bold' }}>🧱 اختبار الشابتر 2</h2>
              <p style={{ color: '#8b949e', fontSize: '0.95rem', lineHeight: '1.6' }}>اختبر مهاراتك الفنية في أوسمة الـ HTML والـ Tags الأساسية لبناء هيكل المواقع.</p>
            </div>
            <button 
              onClick={() => startQuiz(2)}
              onMouseEnter={() => setHoveredQuizBtn2(true)}
              onMouseLeave={() => setHoveredQuizBtn2(false)}
              style={{ 
                background: hoveredQuizBtn2 ? '#ffffff' : '#00d1ff', 
                color: '#0d1117', 
                border: 'none', 
                padding: '12px', 
                borderRadius: '8px', 
                fontWeight: 'bold', 
                cursor: 'pointer', 
                marginTop: '20px', 
                transition: 'all 0.3s ease',
                boxShadow: hoveredQuizBtn2 ? '0 0 20px #ffffff, 0 0 30px #00d1ff' : 'none'
              }}
            >
              بدء التحدي 📝
            </button>
          </div>

          {/* كارت اختبار شابتر 3 */}
          <div style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '25px', backdropFilter: 'blur(10px)', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '220px' }}>
            <div>
              <h2 style={{ color: '#00d1ff', fontSize: '1.4rem', marginBottom: '10px', fontWeight: 'bold' }}>⚡ اختبار الشابتر 3</h2>
              <p style={{ color: '#8b949e', fontSize: '0.95rem', lineHeight: '1.6' }}>تحدي الذكاء والتفاعل الخاص بأساسيات لغة JavaScript والعمليات الحركية.</p>
            </div>
            <button 
              onClick={() => startQuiz(3)}
              onMouseEnter={() => setHoveredQuizBtn3(true)}
              onMouseLeave={() => setHoveredQuizBtn3(false)}
              style={{ 
                background: hoveredQuizBtn3 ? '#ffffff' : '#00d1ff', 
                color: '#0d1117', 
                border: 'none', 
                padding: '12px', 
                borderRadius: '8px', 
                fontWeight: 'bold', 
                cursor: 'pointer', 
                marginTop: '20px', 
                transition: 'all 0.3s ease',
                boxShadow: hoveredQuizBtn3 ? '0 0 20px #ffffff, 0 0 30px #00d1ff' : 'none'
              }}
            >
              بدء التحدي 📝
            </button>
          </div>

        </section>
      )}

      {/* 🌌 الشاشة المنبثقة السينمائية للدروس */}
      {activeChapter && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(5, 7, 12, 0.85)', 
          backdropFilter: 'blur(20px)', 
          display: 'flex', justifyContent: 'center', alignItems: 'center', 
          zIndex: 20000,
          animation: 'fadeIn 0.3s ease'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, rgba(27, 39, 53, 0.98) 0%, rgba(9, 10, 15, 0.98) 100%)',
            border: '1px solid rgba(0, 209, 255, 0.3)', 
            borderRadius: '24px', 
            padding: '40px',
            maxWidth: '950px', 
            width: '90%', 
            display: 'flex', 
            flexDirection: 'row-reverse', 
            gap: '40px',
            alignItems: 'center',
            boxShadow: '0 30px 70px rgba(0, 209, 255, 0.3)',
            boxSizing: 'border-box',
            direction: 'rtl' 
          }}>
            
            <div style={{ flex: 1.2, display: 'flex', flexDirection: 'column', textAlign: 'right' }}>
              <h2 style={{ color: '#00d1ff', fontSize: '1.8rem', fontWeight: '800', marginBottom: '15px' }}>
                {chaptersData[activeChapter].title}
              </h2>
              
              <p style={{ color: '#e5e7eb', fontSize: '1.05rem', lineHeight: '1.8', marginBottom: '25px' }}>
                {chaptersData[activeChapter].content}
              </p>
              
              <button 
                onClick={() => {
                  if (activeChapter === 2) {
                    setIsUnit2Unlocked(true); 
                  }
                  setActiveChapter(null); 
                }} 
                style={{
                  alignSelf: 'flex-start',
                  background: '#ffffff', color: '#05070c', border: 'none', 
                  padding: '12px 30px', borderRadius: '8px', fontWeight: 'bold', 
                  cursor: 'pointer', fontSize: '0.95rem',
                  boxShadow: '0 10px 25px rgba(255,255,255,0.2)',
                  transition: 'transform 0.2s ease'
                }}
              >
                قرأت وفهمت المحطة، إغلاق الدرس ✖️
              </button>
            </div>

            <div style={{ 
              flex: 0.8, 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center',
              background: 'rgba(255,255,255,0.02)',
              borderRadius: '16px',
              padding: '10px',
              border: '1px solid rgba(255,255,255,0.05)'
            }}>
              <img 
                src={
                  activeChapter === 1 
                    ? "https://i.postimg.cc/85M28dfH/network.jpg" 
                    : activeChapter === 2
                    ? "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=500&q=80"
                    : "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?auto=format&fit=crop&w=500&q=80" 
                }
                alt="Lesson Graphic" 
                style={{ 
                  width: '100%', 
                  maxHeight: '300px', 
                  borderRadius: '12px',
                  objectFit: 'cover',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.4)'
                }} 
                onError={(e) => { e.target.src = "https://picsum.photos/400/300"; }}
              />
            </div>

          </div>
        </div>
      )}

      {/* 🌌 ⚡ الشاشة المنبثقة السينمائية الجديدة الكونية للاختبارات والتحديات التفاعلية */}
      {activeQuizId && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(5, 7, 12, 0.9)', 
          backdropFilter: 'blur(20px)', 
          display: 'flex', justifyContent: 'center', alignItems: 'center', 
          zIndex: 30000,
        }}>
          <div style={{
            background: 'linear-gradient(135deg, rgba(27, 39, 53, 0.98) 0%, rgba(9, 10, 15, 0.98) 100%)',
            border: '1px solid rgba(0, 209, 255, 0.3)', 
            borderRadius: '24px', 
            padding: '40px',
            maxWidth: '650px', 
            width: '90%', 
            boxShadow: '0 30px 70px rgba(0, 209, 255, 0.3)',
            boxSizing: 'border-box',
            direction: 'rtl',
            textAlign: 'right'
          }}>
            
            {/* حالة: التحدي شغال لسه ما خلص */}
            {!quizFinished ? (
              <div>
                {/* رأس المودال: اسم الشابتر والعداد الذكي */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '15px' }}>
                  <h2 style={{ color: '#00d1ff', fontSize: '1.4rem', margin: 0, fontWeight: 'bold' }}>🎯 تحدي الشابتر {activeQuizId}</h2>
                  <span style={{ background: 'rgba(0, 209, 255, 0.1)', color: '#00d1ff', padding: '5px 12px', borderRadius: '50px', fontSize: '0.85rem', fontWeight: 'bold' }}>
                    السؤال {currentQuestionIndex + 1} من 5
                  </span>
                </div>

                {/* نص السؤال المضيء */}
                <p style={{ color: '#ffffff', fontSize: '1.2rem', fontWeight: '600', lineHeight: '1.6', marginBottom: '25px' }}>
                  {quizzesData[activeQuizId][currentQuestionIndex].q}
                </p>

                {/* الاختيارات الأربعة كأزرار زجاجية تفاعلية */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '25px' }}>
                  {quizzesData[activeQuizId][currentQuestionIndex].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleOptionClick(option)}
                      style={{
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        color: '#e5e7eb',
                        padding: '14px 20px',
                        borderRadius: '10px',
                        cursor: 'pointer',
                        textAlign: 'right',
                        fontSize: '1rem',
                        transition: 'all 0.2s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = 'rgba(0, 209, 255, 0.08)';
                        e.target.style.borderColor = '#00d1ff';
                        e.target.style.color = '#ffffff';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = 'rgba(255, 255, 255, 0.02)';
                        e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                        e.target.style.color = '#e5e7eb';
                      }}
                    >
                      {option}
                    </button>
                  ))}
                </div>

                {/* زرار الانسحاب والخروج المبدئي */}
                <button 
                  onClick={() => setActiveQuizId(null)}
                  style={{ background: 'transparent', color: '#8b949e', border: 'none', cursor: 'pointer', fontSize: '0.9rem' }}
                >
                  إلغاء التحدي والعودة للخلف ✖️
                </button>
              </div>
            ) : (
              /* حالة: الطالب خلص الـ 5 أسئلة وبيعرض النتيجة النهائية */
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <span style={{ fontSize: '4rem' }}>{score >= 3 ? "🎉" : "💪"}</span>
                <h2 style={{ color: '#ffffff', fontSize: '1.8rem', marginTop: '15px', marginBottom: '10px', fontWeight: 'bold' }}>
                  {score >= 3 ? "عمل رائع يا بطل!" : "محاولة جيدة!"}
                </h2>
                <p style={{ color: '#8b949e', fontSize: '1.1rem', marginBottom: '25px' }}>
                  لقد حصلت على <span style={{ color: '#00d1ff', fontWeight: 'bold', fontSize: '1.4rem' }}>{score}</span> من <span style={{ color: '#ffffff', fontWeight: 'bold' }}>5</span> في هذا التحدي البرمجي.
                </p>

                {/* زرار إغلاق التحدي والرجوع لكروت الاختبارات */}
                <button
                  onClick={() => setActiveQuizId(null)}
                  style={{
                    background: '#ffffff',
                    color: '#05070c',
                    border: 'none',
                    padding: '12px 35px',
                    borderRadius: '8px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    boxShadow: '0 10px 25px rgba(255,255,255,0.2)',
                  }}
                >
                  إغلاق التحدي ✖️
                </button>
              </div>
            )}

          </div>
        </div>
      )}
    </main>
  );
}