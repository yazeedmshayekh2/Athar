import { useState, useEffect } from 'react';
import { getChatbotQuestionsForStation, getStationById } from '../lib/course';
import { updateProfileFromChatbot } from '../lib/profileEngine';
import type { StudentAccount, ChatbotQuestion } from '../types';
import './ChatbotModal.css';

interface ChatbotModalProps {
  user: StudentAccount;
  onClose: () => void;
  onComplete: (user: StudentAccount) => void;
}

interface Message {
  role: 'bot' | 'user';
  text: string;
}

export function ChatbotModal({ user, onClose, onComplete }: ChatbotModalProps) {
  const stationId = user.progress.currentStationId;
  const questions = getChatbotQuestionsForStation(stationId);
  const station = getStationById(stationId);

  const [step, setStep] = useState(0);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [answers, setAnswers] = useState<Record<string, string>>({ ...user.progress.chatbotAnswers });
  const [isTyping, setIsTyping] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const currentQ: ChatbotQuestion | undefined = questions[step];

  useEffect(() => {
    const welcome = `أهلاً يا ${user.profile.firstName}! 👋`;
    setMessages([{ role: 'bot', text: welcome }]);
    if (questions.length > 0) {
      setTimeout(() => {
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          setMessages((m) => [...m, { role: 'bot', text: questions[0].text }]);
        }, 800);
      }, 600);
    }
  }, []);

  const submitAnswer = async (answer: string) => {
    if (!currentQ || !answer.trim()) return;

    const newAnswers = { ...answers, [currentQ.id]: answer.trim() };
    setAnswers(newAnswers);
    setMessages((m) => [...m, { role: 'user', text: answer.trim() }]);
    setInput('');

    const nextStep = step + 1;
    if (nextStep < questions.length) {
      setIsTyping(true);
      setStep(nextStep);
      setTimeout(() => {
        setIsTyping(false);
        setMessages((m) => [...m, { role: 'bot', text: questions[nextStep].text }]);
      }, 1000);
    } else {
      setIsProcessing(true);
      setIsTyping(true);

      const criteriaMap: Record<string, string[]> = {};
      questions.forEach((q) => { criteriaMap[q.id] = q.criteria; });

      const updatedProfile = await updateProfileFromChatbot(user.profile, newAnswers, criteriaMap);
      const lessonCount = station?.lessons.length || 3;
      const newLessonIndex = Math.min(user.progress.currentLessonIndex + 1, lessonCount - 1);
      const stationPct = Math.round(((newLessonIndex + 1) / lessonCount) * 100);

      const updatedUser: StudentAccount = {
        ...user,
        profile: updatedProfile,
        progress: {
          ...user.progress,
          chatbotAnswers: newAnswers,
          currentLessonIndex: newLessonIndex,
          stationProgress: {
            ...user.progress.stationProgress,
            [stationId]: stationPct,
          },
          totalXp: user.progress.totalXp + 50,
          ...(stationPct >= 100
            ? {
                completedStations: [...new Set([...user.progress.completedStations, stationId])],
              }
            : {}),
        },
      };

      setIsTyping(false);
      setIsProcessing(false);
      setIsComplete(true);
      setMessages((m) => [
        ...m,
        {
          role: 'bot',
          text: `أحسنت يا ${user.profile.firstName}! 🎉 أكملت دروس محطة «${station?.title}». تم تحديث ملفك الشخصي بناءً على إجاباتك.`,
        },
      ]);
      onComplete(updatedUser);
    }
  };

  return (
    <div className="chatbot-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="chatbot-modal">
        <div className="chatbot-header">
          <button className="chatbot-close" onClick={onClose}>×</button>
          <div className="chatbot-avatar">🤖</div>
          <div className="chatbot-welcome">مرشد أثر الذكي</div>
          <div className="chatbot-station">{station?.title} — {station?.subtitle}</div>
        </div>

        <div className="chatbot-messages">
          {messages.map((m, i) => (
            <div key={i} className={m.role === 'bot' ? 'bot-bubble' : 'user-bubble'}>
              {m.text}
            </div>
          ))}
          {isTyping && (
            <div className="typing-indicator">
              <span /><span /><span />
            </div>
          )}
        </div>

        {!isComplete && currentQ && !isTyping && (
          <div className="chatbot-input-area">
            {currentQ.type === 'choice' && currentQ.options && (
              <div className="choice-options">
                {currentQ.options.map((opt) => (
                  <button key={opt} className="choice-btn" onClick={() => submitAnswer(opt)}>
                    {opt}
                  </button>
                ))}
              </div>
            )}
            {currentQ.type === 'open' && (
              <div className="chatbot-input-row">
                <textarea
                  rows={2}
                  placeholder="اكتب إجابتك..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      submitAnswer(input);
                    }
                  }}
                />
                <button className="btn btn-primary" onClick={() => submitAnswer(input)} disabled={isProcessing}>
                  إرسال
                </button>
              </div>
            )}
          </div>
        )}

        {isComplete && (
          <div className="chatbot-complete">
            <h3>+50 نقطة خبرة!</h3>
            <p>تم تحديث ملفك الشخصي. يمكنك متابعة التقدم في لوحة الإحصائيات.</p>
            <button className="btn btn-primary" onClick={onClose}>العودة للرئيسية</button>
          </div>
        )}
      </div>
    </div>
  );
}
