import { getOverallProgress, getCurrentStationProgress, getStationById } from '../lib/course';
import type { StudentAccount } from '../types';
import './Dashboard.css';

interface DashboardProps {
  user: StudentAccount;
}

export function Dashboard({ user }: DashboardProps) {
  const { profile, progress } = user;
  const overall = getOverallProgress(progress.stationProgress);
  const station = getStationById(progress.currentStationId);
  const stationPct = getCurrentStationProgress(
    progress.currentStationId,
    progress.currentLessonIndex,
    progress.stationProgress
  );

  return (
    <section className="dashboard">
      <h2>📊 لوحة التقدم</h2>

      <div className="stats-grid">
        <div className="stat-card cyan">
          <div className="stat-value">{overall}%</div>
          <div className="stat-label">التقدم الكلي في دليل أثر</div>
        </div>
        <div className="stat-card pink">
          <div className="stat-value">{Math.round(stationPct)}%</div>
          <div className="stat-label">محطة: {station?.title ?? '—'}</div>
        </div>
        <div className="stat-card orange">
          <div className="stat-value">{progress.completedStations.length}</div>
          <div className="stat-label">محطات مكتملة</div>
        </div>
        <div className="stat-card cyan">
          <div className="stat-value">{progress.totalXp}</div>
          <div className="stat-label">نقاط الخبرة</div>
        </div>
        <div className="stat-card pink">
          <div className="stat-value">{profile.comprehensionLevel ?? '—'}</div>
          <div className="stat-label">مستوى الفهم</div>
        </div>
        <div className="stat-card orange">
          <div className="stat-value">{profile.engagementLevel ?? '—'}</div>
          <div className="stat-label">مستوى التفاعل</div>
        </div>
      </div>

      <div className="profile-insights">
        <h3>ملخص شخصي</h3>
        <div className="insight-tags">
          {profile.learningStyle && <span className="insight-tag">{profile.learningStyle}</span>}
          {profile.emotionalAwareness && (
            <span className="insight-tag">الوعي العاطفي: {profile.emotionalAwareness}</span>
          )}
          {profile.strengths?.map((s) => (
            <span key={s} className="insight-tag">{s}</span>
          ))}
        </div>
      </div>

      <div className="parent-summary">
        <strong>للأهل:</strong> {profile.firstName} أكمل {Math.round(stationPct)}% من محطة «{station?.title}».
        مستوى الفهم {profile.comprehensionLevel} والتفاعل {profile.engagementLevel}.
        {profile.yearGoal && ` هدفه: ${profile.yearGoal}.`}
      </div>
    </section>
  );
}
