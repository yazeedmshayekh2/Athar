import courseData from '../data/course.json';
import chatbotQuestions from '../data/chatbotQuestions.json';
import type { Course, Station, ChatbotQuestion } from '../types';

export const course = courseData as Course;
export const chatbotQs = chatbotQuestions as Record<string, ChatbotQuestion[]>;

export function getAllStations(): Station[] {
  return course.axes.flatMap((axis) => axis.stations);
}

export function getStationById(id: string): Station | undefined {
  return getAllStations().find((s) => s.id === id);
}

export function getAxisForStation(stationId: string) {
  return course.axes.find((a) => a.stations.some((s) => s.id === stationId));
}

export function getStationIndex(stationId: string): number {
  return getAllStations().findIndex((s) => s.id === stationId);
}

export function getOverallProgress(stationProgress: Record<string, number>): number {
  const stations = getAllStations();
  if (stations.length === 0) return 0;
  const total = stations.reduce((sum, s) => sum + (stationProgress[s.id] ?? 0), 0);
  return Math.round(total / stations.length);
}

export function getCurrentStationProgress(
  stationId: string,
  lessonIndex: number,
  stationProgress: Record<string, number>
): number {
  const station = getStationById(stationId);
  if (!station) return 0;
  const lessonCount = Math.max(station.lessons.length, 1);
  const lessonPct = ((lessonIndex + 1) / lessonCount) * 100;
  const stored = stationProgress[stationId] ?? 0;
  return Math.max(stored, Math.min(lessonPct, 100));
}

export function getChatbotQuestionsForStation(stationId: string): ChatbotQuestion[] {
  return chatbotQs[stationId] ?? [];
}
