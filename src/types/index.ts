export interface Lesson {
  id: string;
  title: string;
  summary: string;
}

export interface Station {
  id: string;
  title: string;
  subtitle: string;
  lessons: Lesson[];
}

export interface Axis {
  id: number;
  title: string;
  color: string;
  stations: Station[];
}

export interface Course {
  title: string;
  subtitle: string;
  axes: Axis[];
}

export interface SignupQuestion {
  id: string;
  text: string;
  type: 'text' | 'number' | 'choice';
  field: string;
  options?: string[];
}

export interface ChatbotQuestion {
  id: string;
  text: string;
  type: 'open' | 'choice';
  lessonId: string;
  criteria: string[];
  options?: string[];
}

export interface StudentProfile {
  fullName: string;
  firstName: string;
  age?: number;
  grade?: string;
  favoriteSubjects?: string;
  learningStyle?: string;
  hobbies?: string;
  copingStyle?: string;
  yearGoal?: string;
  summary?: string;
  emotionalAwareness?: 'منخفض' | 'متوسط' | 'مرتفع';
  expressionStyle?: string;
  supportNetwork?: string;
  comprehensionLevel?: 'مبتدئ' | 'متوسط' | 'متقدم';
  engagementLevel?: 'منخفض' | 'متوسط' | 'مرتفع';
  strengths?: string[];
  areasForGrowth?: string[];
  personalizedTips?: string[];
  lastUpdated?: string;
}

export interface StudentProgress {
  currentStationId: string;
  currentLessonIndex: number;
  stationProgress: Record<string, number>;
  completedStations: string[];
  chatbotAnswers: Record<string, string>;
  totalXp: number;
}

export interface ParentInfo {
  name: string;
  phone: string;
  relation: string;
}

export interface StudentAccount {
  id: string;
  email: string;
  parentEmail: string;
  password: string;
  parentInfo: ParentInfo;
  profile: StudentProfile;
  progress: StudentProgress;
  classId: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
  isBot?: boolean;
}

export interface ClassChatMessage {
  id: string;
  senderName: string;
  text: string;
  timestamp: string;
}
