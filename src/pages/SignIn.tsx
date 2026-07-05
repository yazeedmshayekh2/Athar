import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { getUserByEmail } from '../lib/storage';
import './Auth.css';

export function SignIn() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = getUserByEmail(email);
    if (!user || user.password !== password) {
      setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
      return;
    }
    login(user);
    navigate('/');
  };

  return (
    <Layout>
      <div className="auth-page">
        <div className="auth-card">
          <h1>تسجيل الدخول</h1>
          <p className="auth-subtitle">مرحباً بعودتك إلى أثر</p>

          {error && <div className="error-msg">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>البريد الإلكتروني</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>كلمة المرور</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-primary btn-full">دخول</button>
          </form>

          <div className="auth-footer">
            ليس لديك حساب؟ <Link to="/signup">إنشاء حساب جديد</Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
