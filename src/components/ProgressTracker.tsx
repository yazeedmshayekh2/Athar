import { getAllStations, getAxisForStation, getCurrentStationProgress } from '../lib/course';
import type { StudentProgress } from '../types';
import './ProgressTracker.css';

interface ProgressTrackerProps {
  progress: StudentProgress;
  onBotClick: () => void;
}

function BotMascot({ onClick }: { onClick: () => void }) {
  return (
    <button className="bot-mascot" onClick={onClick} aria-label="افتح البوت التعليمي">
      <span className="bot-hint">اضغط للتعلم!</span>
      <div className="bot-pulse" />
      <div className="bot-body">
        <div className="bot-head">
          <span className="bot-antenna left" />
          <span className="bot-antenna right" />
          <span className="bot-face">🤖</span>
        </div>
      </div>
    </button>
  );
}

export function ProgressTracker({ progress, onBotClick }: ProgressTrackerProps) {
  const stations = getAllStations();
  const currentIdx = stations.findIndex((s) => s.id === progress.currentStationId);
  const axis = getAxisForStation(progress.currentStationId);
  const visibleStations = stations.slice(
    Math.max(0, currentIdx - 1),
    Math.min(stations.length, currentIdx + 4)
  );

  const currentPct = getCurrentStationProgress(
    progress.currentStationId,
    progress.currentLessonIndex,
    progress.stationProgress
  );

  const lineFillPct = currentIdx > 0
    ? ((currentIdx + currentPct / 100) / stations.length) * 100
    : currentPct / stations.length * 100;

  return (
    <section className="progress-tracker">
      <div className="tracker-header">
        <h2>{axis?.title ?? 'مسار التعلم'}</h2>
        <span className="tracker-level">المحطة {currentIdx + 1} من {stations.length}</span>
      </div>

      <div className="tracker-line-container">
        <div className="tracker-line">
          <div className="tracker-line-fill" style={{ width: `${lineFillPct}%` }} />
        </div>

        <div className="tracker-stations">
          {visibleStations.map((station) => {
            const globalIdx = stations.findIndex((s) => s.id === station.id);
            const isCurrent = station.id === progress.currentStationId;
            const isCompleted = progress.completedStations.includes(station.id);
            const isLocked = globalIdx > currentIdx && !isCompleted;
            const pct = progress.stationProgress[station.id] ?? 0;

            return (
              <div key={station.id} className="station-node" style={{ position: 'relative' }}>
                {isCurrent && <BotMascot onClick={onBotClick} />}
                <div
                  className={[
                    'station-checkpoint',
                    isCompleted ? 'completed' : '',
                    isCurrent ? 'current' : '',
                    isLocked ? 'locked' : '',
                  ].filter(Boolean).join(' ')}
                >
                  {isCompleted ? '✓' : globalIdx + 1}
                </div>
                <span className={`station-label ${isCurrent ? 'active' : ''}`}>
                  {station.title}
                </span>
                {isCurrent && <span className="station-pct">{Math.round(currentPct)}%</span>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
