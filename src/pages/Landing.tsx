import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import './MainPage.css';

export function Landing() {
  return (
    <Layout>
      <div className="landing">
        <div className="landing-hero">
          <div className="landing-logo">
            <div className="landing-dots">
              <span className="dot dot-pink" />
              <span className="dot dot-orange" />
              <span className="dot dot-cyan" />
            </div>
            <span className="landing-title">أثر</span>
          </div>
          <p className="landing-tagline">
            منصة تعليمية ذكية مبنية على دليل أثر لمهارات اليافعين.
            تجربة شخصية لكل طالب مدعومة بالذكاء الاصطناعي.
          </p>
          <div className="landing-actions">
            <Link to="/signup" className="btn btn-primary">ابدأ رحلتك</Link>
            <Link to="/signin" className="btn btn-secondary">تسجيل الدخول</Link>
          </div>
        </div>

        <div className="landing-features">
          <div className="feature-card pink">
            <div className="icon">🤖</div>
            مرشد ذكي يتكيف مع مستواك
          </div>
          <div className="feature-card orange">
            <div className="icon">📈</div>
            تتبع التقدم عبر محطات الدليل
          </div>
          <div className="feature-card cyan">
            <div className="icon">👨‍👩‍👦</div>
            تقارير للطالب وولي الأمر
          </div>
        </div>
      </div>
    </Layout>
  );
}
