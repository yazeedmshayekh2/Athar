import { useState } from 'react';
import { Layout } from '../components/Layout';
import { ProgressTracker } from '../components/ProgressTracker';
import { Dashboard } from '../components/Dashboard';
import { ClassChat } from '../components/ClassChat';
import { ChatbotModal } from '../components/ChatbotModal';
import { useAuth } from '../context/AuthContext';
import './MainPage.css';

export function MainPage() {
  const { user, logout, setUser } = useAuth();
  const [showBot, setShowBot] = useState(false);

  if (!user) return null;

  return (
    <Layout>
      <div className="main-page">
        <div className="main-header">
          <div>
            <h1>مرحباً، {user.profile.firstName} 👋</h1>
            <p className="main-subtitle">دليل أثر — {user.profile.grade ? `الصف ${user.profile.grade}` : 'مسار التعلم'}</p>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={logout}>خروج</button>
        </div>

        <ProgressTracker progress={user.progress} onBotClick={() => setShowBot(true)} />
        <Dashboard user={user} />
        <ClassChat userName={user.profile.firstName} />

        {showBot && (
          <ChatbotModal
            user={user}
            onClose={() => setShowBot(false)}
            onComplete={(updated) => setUser(updated)}
          />
        )}
      </div>
    </Layout>
  );
}
