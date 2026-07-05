import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { getUserByEmail, createUser, createDefaultProgress } from '../lib/storage';
import { buildProfileFromSignup } from '../lib/profileEngine';
import signupQuestions from '../data/signupQuestions.json';
import type { SignupQuestion } from '../types';
import './Auth.css';

const STEPS = ['account', 'personal', 'profile'] as const;
type Step = (typeof STEPS)[number];

const questions = signupQuestions as SignupQuestion[];

export function SignUp() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [step, setStep] = useState<Step>('account');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [qIndex, setQIndex] = useState(0);

  const [account, setAccount] = useState({
    email: '',
    parentEmail: '',
    password: '',
    confirmPassword: '',
    parentName: '',
    parentPhone: '',
    parentRelation: 'ولي أمر',
  });

  const [answers, setAnswers] = useState<Record<string, string>>({});

  const stepIdx = STEPS.indexOf(step);

  const validateAccount = () => {
    if (!account.email || !account.password || !account.parentEmail) {
      setError('يرجى ملء جميع الحقول المطلوبة');
      return false;
    }
    if (account.password !== account.confirmPassword) {
      setError('كلمتا المرور غير متطابقتين');
      return false;
    }
    if (getUserByEmail(account.email)) {
      setError('البريد الإلكتروني مسجل مسبقاً');
      return false;
    }
    setError('');
    return true;
  };

  const handleAccountNext = () => {
    if (validateAccount()) setStep('personal');
  };

  const handleAnswer = (value: string) => {
    const q = questions[qIndex];
    setAnswers({ ...answers, [q.field]: value });
  };

  const handlePersonalNext = () => {
    const q = questions[qIndex];
    if (!answers[q.field]?.trim()) {
      setError('يرجى الإجابة على السؤال');
      return;
    }
    setError('');
    if (qIndex < questions.length - 1) {
      setQIndex(qIndex + 1);
    } else {
      finishSignup();
    }
  };

  const finishSignup = async () => {
    setStep('profile');
    setLoading(true);
    const profile = await buildProfileFromSignup(answers);
    const user = {
      id: crypto.randomUUID(),
      email: account.email,
      parentEmail: account.parentEmail,
      password: account.password,
      parentInfo: {
        name: account.parentName,
        phone: account.parentPhone,
        relation: account.parentRelation,
      },
      profile,
      progress: createDefaultProgress(),
      classId: 'class-5a',
      createdAt: new Date().toISOString(),
    };
    createUser(user);
    login(user);
    setLoading(false);
    navigate('/');
  };

  const currentQ = questions[qIndex];

  return (
    <Layout>
      <div className="auth-page">
        <div className="auth-card">
          <h1>إنشاء حساب</h1>
          <p className="auth-subtitle">انضم إلى منصة أثر للتعلم الذكي</p>

          <div className="step-indicator">
            {STEPS.map((s, i) => (
              <div
                key={s}
                className={['step-dot', i === stepIdx ? 'active' : '', i < stepIdx ? 'done' : ''].filter(Boolean).join(' ')}
              />
            ))}
          </div>

          {error && <div className="error-msg">{error}</div>}

          {step === 'account' && (
            <>
              <div className="form-group">
                <label>البريد الإلكتروني</label>
                <input type="email" value={account.email} onChange={(e) => setAccount({ ...account, email: e.target.value })} />
              </div>
              <div className="form-group">
                <label>بريد ولي الأمر</label>
                <input type="email" value={account.parentEmail} onChange={(e) => setAccount({ ...account, parentEmail: e.target.value })} />
              </div>
              <div className="form-group">
                <label>كلمة المرور</label>
                <input type="password" value={account.password} onChange={(e) => setAccount({ ...account, password: e.target.value })} />
              </div>
              <div className="form-group">
                <label>تأكيد كلمة المرور</label>
                <input type="password" value={account.confirmPassword} onChange={(e) => setAccount({ ...account, confirmPassword: e.target.value })} />
              </div>
              <div className="form-group">
                <label>اسم ولي الأمر</label>
                <input type="text" value={account.parentName} onChange={(e) => setAccount({ ...account, parentName: e.target.value })} />
              </div>
              <div className="form-group">
                <label>هاتف ولي الأمر</label>
                <input type="tel" value={account.parentPhone} onChange={(e) => setAccount({ ...account, parentPhone: e.target.value })} />
              </div>
              <button className="btn btn-primary btn-full" onClick={handleAccountNext}>التالي</button>
            </>
          )}

          {step === 'personal' && currentQ && (
            <>
              <p className="question-text">{currentQ.text}</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                سؤال {qIndex + 1} من {questions.length}
              </p>
              {currentQ.type === 'choice' ? (
                <div className="choice-options">
                  {currentQ.options?.map((opt) => (
                    <button
                      key={opt}
                      className={`choice-btn ${answers[currentQ.field] === opt ? 'selected' : ''}`}
                      style={{
                        background: answers[currentQ.field] === opt ? 'rgba(38, 198, 218, 0.25)' : undefined,
                        borderColor: answers[currentQ.field] === opt ? 'var(--accent-cyan)' : undefined,
                      }}
                      onClick={() => handleAnswer(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="form-group">
                  <input
                    type={currentQ.type === 'number' ? 'number' : 'text'}
                    value={answers[currentQ.field] || ''}
                    onChange={(e) => handleAnswer(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handlePersonalNext()}
                  />
                </div>
              )}
              <div className="btn-row">
                <button className="btn btn-secondary" onClick={() => qIndex > 0 ? setQIndex(qIndex - 1) : setStep('account')}>
                  السابق
                </button>
                <button className="btn btn-primary" onClick={handlePersonalNext}>
                  {qIndex < questions.length - 1 ? 'التالي' : 'إنهاء'}
                </button>
              </div>
            </>
          )}

          {step === 'profile' && (
            <div className="loading-overlay">
              <div className="loading-spinner" />
              <p>جاري بناء ملفك الشخصي بالذكاء الاصطناعي...</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                نحلل إجاباتك لتخصيص تجربتك
              </p>
            </div>
          )}

          <div className="auth-footer">
            لديك حساب؟ <Link to="/signin">تسجيل الدخول</Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
