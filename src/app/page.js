"use client"; // بنحطه فوق عشان الأزرار والتنقل يشتغلوا تمام

// دالة الـ Navbar (بشكل شفاف ومضمونة بدون ترحيل)
function Navbar() {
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
      left: 0,       // تضمن إنها تبدأ من أول الشاشة شمال
      right: 0,      // تضمن إنها تقفل في أول الشاشة يمين
      zIndex: 10000, // رقم كبير عشان مفيش كارت يغطي عليها
      direction: 'rtl', // تجبر المحتوى (لوجو يمين - زراير شمال) في كل الصفحات
      boxSizing: 'border-box' // تمنع الـ padding إنه يوسع الشريط بره الشاشة
    }}>
      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#00d1ff', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span>🚀</span> CodeWay
      </div>
      
      <div style={{ display: 'flex', gap: '30px', fontSize: '0.9rem' }}>
        <span style={{ cursor: 'pointer' }}>الرئيسية</span>
        <span style={{ cursor: 'pointer' }}>المحتوي</span>
        <span style={{ cursor: 'pointer' }}>الاختبارات</span>
      </div>
      
      <div style={{ display: 'flex', gap: '15px' }}>
        <a href="/about">
          <button style={{ 
            background: 'transparent', 
            color: 'white', 
            border: '1px solid #00d1ff', 
            padding: '8px 20px', 
            borderRadius: '50px', 
            cursor: 'pointer' 
          }}>
            معلومات
          </button>
        </a>
        
        {/* ⚡ التعديل هنا: حوطنا الزرار بلينك ذكي يبعت كلمة سر لصفحة المحتوى */}
        <a href="/content?tab=quizzes" style={{ textDecoration: 'none' }}>
          <button style={{ background: '#00d1ff', color: '#0d1117', border: 'none', padding: '8px 25px', borderRadius: '50px', fontWeight: 'bold', cursor: 'pointer' }}>
            بدء الاختبار
          </button>
        </a>
      </div>
    </nav>
  );
}

export default function Home() {
  // ⚡ الدالة الذكية اللي بتخلي الشاشة تنزل تحت بسلاسة عند منطقة الفيديو
  const scrollToExploration = () => {
    const element = document.getElementById('exploration-zone');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main style={{ 
      background: 'radial-gradient(circle at center, #1b2735 0%, #090a0f 100%)', 
      minHeight: '100vh', 
      color: 'white', 
      direction: 'rtl', 
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
      overflowX: 'hidden' // يمنع أي هزة أو خط رمادي يظهر في الجنب
    }}>
      <Navbar />
      
      {/* Hero Section */}
      <section style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center', 
        minHeight: '100vh', 
        textAlign: 'center',
        padding: '80px 20px 20px 20px', // الـ 80px اللي فوق عشان نعمل حساب الـ Navbar
        boxSizing: 'border-box'
      }}>
        <h1 style={{ 
          fontSize: '5rem', 
          fontWeight: '900', 
          marginBottom: '20px',
          letterSpacing: '-2px',
          lineHeight: '1.2' // تمنع الحروف الكبيرة إنها تدخل في بعضها
        }}>
          عالم <span style={{ color: '#00d1ff', textShadow: '0 0 20px #00d1ff' }}>البرمجيات</span>
        </h1>
        
        <p style={{ 
          fontSize: '1.5rem', 
          color: '#8b949e', 
          maxWidth: '800px', 
          lineHeight: '1.6', 
          marginBottom: '50px' 
        }}>
          اكتشف أسرار الكود.. أبحر بين اللغات وتعرف على عجائب بناء الأنظمة من خلال تجربة تعليمية تفاعلية فريدة صممت خصيصاً لك.
        </p>
        
        <div style={{ display: 'flex', gap: '20px' }}>
          {/* ⚡ ربطنا الزرار بتاعك بالدالة السحرية عشان الـ Scroll Smooth */}
          <button 
            onClick={scrollToExploration}
            style={{ 
              padding: '18px 45px', 
              fontSize: '1.1rem', 
              backgroundColor: 'white', 
              color: 'black', 
              border: 'none', 
              borderRadius: '5px', 
              fontWeight: 'bold', 
              cursor: 'pointer' 
            }}
          >
            ابدأ الاستكشاف الآن 🚀
          </button>
          
          <a href="/content" style={{ textDecoration: 'none' }}>
            <button style={{ 
              padding: '18px 45px', 
              fontSize: '1.1rem', 
              backgroundColor: 'rgba(255,255,255,0.1)', 
              color: 'white', 
              border: '1px solid rgba(255,255,255,0.3)', 
              borderRadius: '5px', 
              fontWeight: 'bold', 
              cursor: 'pointer',
              backdropFilter: 'blur(5px)'
            }}>
              عرض المحتوي 🚀
            </button>
          </a>
        </div>
      </section>

      {/* ======= 🌌 القسم الجديد: منطقة الاستكشاف السينمائية المذهلة ======= */}
      <section 
        id="exploration-zone" // المفتاح البرمجي اللي الدالة بتنزل عليه
        style={{
          minHeight: '80vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '60px 40px',
          background: 'rgba(255, 255, 255, 0.01)',
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          boxSizing: 'border-box'
        }}
      >
        <div style={{
          maxWidth: '1100px',
          width: '100%',
          display: 'flex',
          flexDirection: 'row',
          gap: '50px',
          alignItems: 'center',
          flexWrap: 'wrap-reverse'
        }}>
          
          {/* الجانب الأيمن: مشغل الفيديو الزجاجي الفخم */}
          <div style={{
            flex: 1,
            minWidth: '320px',
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '20px',
            padding: '15px',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.4)'
          }}>
            <div style={{
              position: 'relative',
              paddingBottom: '56.25%', // أبعاد الفيديو 16:9 عشان يفضل مظبوط وميخربش
              height: 0,
              overflow: 'hidden',
              borderRadius: '12px'
            }}>
              {/* فيديو يوتيوب تعليمي ملهم عن سحر البرمجة */}
              <iframe
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  border: 0
                }}
                src="https://www.youtube.com/embed/nKIu9yen5nc" 
                title="What is Programming?"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          {/* الجانب الأيسر: المحتوى الكتابي والإحصائيات المضيئة */}
          <div style={{ flex: 1, minWidth: '320px', textAlign: 'right' }}>
            <span style={{ color: '#00d1ff', fontWeight: 'bold', fontSize: '0.9rem', textShadow: '0 0 10px #00d1ff' }}>
              🌌 لماذا نتعلم البرمجة؟
            </span>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginTop: '10px', marginBottom: '20px', lineHeight: '1.4' }}>
              البرمجة هي القوة الخارقة <br />في العصر الحديث ⚡
            </h2>
            <p style={{ color: '#8b949e', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '30px' }}>
              البرمجة مش مجرد كتابة أكواد وحفظ سطور معقدة، البرمجة هي أسلوب حياة لابتكار حلول ذكية بتسهل حياة البشر وتغير المستقبل. من خلال الفيديو التمهيدي ده، هتشوف إزاي الفكرة البسيطة بتتحول لتطبيق وموقع بيستخدمه الملايين حول الكوكب.
            </p>

            {/* أرقام تبهج الدكتور وتوضح إن المنصة مدروسة */}
            <div style={{ display: 'flex', gap: '40px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '25px' }}>
              <div>
                <h3 style={{ color: '#00d1ff', fontSize: '2rem', margin: 0, fontWeight: 'bold', textShadow: '0 0 10px #00d1ff' }}>+25M</h3>
                <p style={{ color: '#8b949e', fontSize: '0.9rem', margin: '5px 0 0 0' }}>مطور برمجيات حول العالم</p>
              </div>
              <div>
                <h3 style={{ color: '#00d1ff', fontSize: '2rem', margin: 0, fontWeight: 'bold', textShadow: '0 0 10px #00d1ff' }}>%100</h3>
                <p style={{ color: '#8b949e', fontSize: '0.9rem', margin: '5px 0 0 0' }}>اعتماد على التكنولوجيا الرقمية</p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}