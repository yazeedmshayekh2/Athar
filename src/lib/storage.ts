import type { StudentAccount, StudentProfile, StudentProgress } from '../types';

const USERS_KEY = 'athar_users';
const SESSION_KEY = 'athar_session';
const CLASS_CHAT_KEY = 'athar_class_chat';

export function getUsers(): StudentAccount[] {
  const raw = localStorage.getItem(USERS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveUsers(users: StudentAccount[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getUserByEmail(email: string): StudentAccount | undefined {
  return getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function createUser(account: StudentAccount): void {
  const users = getUsers();
  users.push(account);
  saveUsers(users);
}

export function updateUser(account: StudentAccount): void {
  const users = getUsers();
  const idx = users.findIndex((u) => u.id === account.id);
  if (idx >= 0) {
    users[idx] = account;
    saveUsers(users);
  }
}

export function setSession(userId: string): void {
  localStorage.setItem(SESSION_KEY, userId);
}

export function getSessionUser(): StudentAccount | null {
  const userId = localStorage.getItem(SESSION_KEY);
  if (!userId) return null;
  return getUsers().find((u) => u.id === userId) ?? null;
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}

export function createDefaultProgress(): StudentProgress {
  return {
    currentStationId: '1-1',
    currentLessonIndex: 0,
    stationProgress: { '1-1': 0 },
    completedStations: [],
    chatbotAnswers: {},
    totalXp: 0,
  };
}

export function getClassChat(): import('../types').ClassChatMessage[] {
  const raw = localStorage.getItem(CLASS_CHAT_KEY);
  if (raw) return JSON.parse(raw);
  const seed: import('../types').ClassChatMessage[] = [
    { id: '1', senderName: 'سارة', text: 'السلام عليكم! من بدأ محطة المدثر؟', timestamp: new Date(Date.now() - 3600000).toISOString() },
    { id: '2', senderName: 'عمر', text: 'وعليكم السلام، أنا بدأت اليوم والبوت سألني عن مشاعري 😊', timestamp: new Date(Date.now() - 1800000).toISOString() },
    { id: '3', senderName: 'نور', text: 'جميل! أحب فكرة القاموس الذاتي', timestamp: new Date(Date.now() - 900000).toISOString() },
  ];
  localStorage.setItem(CLASS_CHAT_KEY, JSON.stringify(seed));
  return seed;
}

export function addClassChatMessage(msg: import('../types').ClassChatMessage): void {
  const messages = getClassChat();
  messages.push(msg);
  localStorage.setItem(CLASS_CHAT_KEY, JSON.stringify(messages));
}

export function updateProfile(user: StudentAccount, profile: Partial<StudentProfile>): StudentAccount {
  const updated = {
    ...user,
    profile: { ...user.profile, ...profile, lastUpdated: new Date().toISOString() },
  };
  updateUser(updated);
  return updated;
}

export function updateProgress(user: StudentAccount, progress: Partial<StudentProgress>): StudentAccount {
  const updated = {
    ...user,
    progress: { ...user.progress, ...progress },
  };
  updateUser(updated);
  return updated;
}
