"use client";

// دالة الـ Navbar الثابتة عشان شكل الموقع يفضل موحد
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
      left: 0, 
      right: 0, 
      zIndex: 10000, 
      direction: 'rtl', 
      boxSizing: 'border-box'
    }}>
      <a href="/" style={{ textDecoration: 'none', color: '#00d1ff', fontSize: '24px', fontWeight: 'bold' }}>
        🚀 CodeWay
      </a>
      <div style={{ display: 'flex', gap: '30px', fontSize: '0.9rem' }}>
        <a href="/" style={{ textDecoration: 'none', color: 'white', opacity: 0.8 }}>الرئيسية</a>
        <a href="/content" style={{ textDecoration: 'none', color: 'white', opacity: 0.8 }}>المحتوي</a>
        <span style={{ opacity: 0.8 }}>الاختبارات</span>
      </div>
      <div style={{ display: 'flex', gap: '15px' }}>
        <button style={{ background: '#00d1ff', color: '#0d1117', border: 'none', padding: '8px 25px', borderRadius: '50px', fontWeight: 'bold' }}>
          معلومات المنصة
        </button>
      </div>
    </nav>
  );
}

export default function AboutPage() {
  return (
    <main style={{ 
      background: 'radial-gradient(circle at center, #1b2735 0%, #090a0f 100%)', 
      minHeight: '100vh', 
      color: 'white', 
      direction: 'rtl', 
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
      padding: '120px 20px 40px 20px', 
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <Navbar />

      <div style={{
        background: 'rgba(255, 255, 255, 0.03)',
        border: '1px solid rgba(0, 209, 255, 0.2)',
        borderRadius: '24px',
        padding: '40px',
        maxWidth: '750px',
        width: '100%',
        backdropFilter: 'blur(15px)',
        boxShadow: '0 20px 50px rgba(0, 209, 255, 0.1)',
        textAlign: 'center'
      }}>
        <span style={{ fontSize: '3.5rem' }}>👨‍💻</span>
        <h1 style={{ color: '#00d1ff', fontSize: '2.2rem', fontWeight: '800', marginTop: '10px', marginBottom: '30px', textShadow: '0 0 15px #00d1ff' }}>
          بطاقة مطور المنصة
        </h1>

        {/* جدول البيانات الأنيق المرتب بمسطرة برمجة */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'right', marginBottom: '40px' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
            <span style={{ color: '#8b949e', fontWeight: 'bold' }}>اسم الطالب:</span>
            <span style={{ color: '#ffffff', fontSize: '1.1rem', fontWeight: '600' }}>مينا روماني فتحي</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
            <span style={{ color: '#8b949e', fontWeight: 'bold' }}>العمر:</span>
            <span style={{ color: '#ffffff', fontSize: '1.1rem', fontWeight: '600' }}>20 عاماً</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
            <span style={{ color: '#8b949e', fontWeight: 'bold' }}>المرحلة الدراسية:</span>
            <span style={{ color: '#ffffff', fontSize: '1.1rem', fontWeight: '600' }}>الفرقة الثالثة</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
            <span style={{ color: '#8b949e', fontWeight: 'bold' }}>الكلية والجامعة:</span>
            <span style={{ color: '#ffffff', fontSize: '1.1rem', fontWeight: '600' }}>كلية التربية النوعية - جامعة عين شمس</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
            <span style={{ color: '#8b949e', fontWeight: 'bold' }}>القسم والتخصص:</span>
            <span style={{ color: '#00d1ff', fontSize: '1.1rem', fontWeight: '600' }}>تكنولوجيا التعليم (إعداد معلم حاسب آلي)</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
            <span style={{ color: '#8b949e', fontWeight: 'bold' }}>المادة الدراسية:</span>
            <span style={{ color: '#ffffff', fontSize: '1.1rem', fontWeight: '600' }}>إنتاج مواقع الويب التعليمية</span>
          </div>

          {/* كلمة الشكر المضيئة والراقية */}
          <div style={{ 
            marginTop: '15px',
            background: 'rgba(0, 209, 255, 0.02)', 
            border: '1px solid rgba(0, 209, 255, 0.1)', 
            borderRadius: '12px', 
            padding: '20px',
            lineHeight: '1.8'
          }}>
            <h3 style={{ color: '#00d1ff', margin: '0 0 10px 0', fontSize: '1.1rem', fontWeight: 'bold' }}>🎓 إهداء وشكر تقدير:</h3>
            <p style={{ color: '#e5e7eb', margin: 0, fontSize: '0.98rem', textAlign: 'justify' }}>
              كل الشكر والتقدير والامتنان إلى القامات العلمية المشرفة على هذه المادة، 
              <span style={{ color: '#00d1ff', fontWeight: 'bold' }}> دكتور محمد عادل </span> و 
              <span style={{ color: '#00d1ff', fontWeight: 'bold' }}> دكتورة أمل </span>، 
              على دعمهم المستمر وتوجيهاتهم القيمة التي كانت دافعاً أساسياً لإنتاج وتطوير منصة 
              <span style={{ fontWeight: 'bold' }}> CodeWay </span> التعليمية التفاعلية لتخرج بهذا المظهر التكنولوجي المتميز.
            </p>
          </div>

        </div>

        <a href="/">
          <button style={{
            background: '#ffffff',
            color: '#05070c',
            border: 'none',
            padding: '12px 35px',
            borderRadius: '8px',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '1rem',
            boxShadow: '0 10px 25px rgba(255,255,255,0.1)',
            transition: 'all 0.2s ease'
          }}>
            العودة للصفحة الرئيسية 🏠
          </button>
        </a>

      </div>
    </main>
  );
}