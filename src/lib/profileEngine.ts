import type { StudentProfile } from '../types';

/**
 * Simulates LLM profile summarization from signup answers.
 * In production, replace with an actual LLM API call.
 */
export async function buildProfileFromSignup(
  answers: Record<string, string>
): Promise<StudentProfile> {
  await delay(1200);

  const fullName = answers.fullName || 'طالب';
  const firstName = fullName.split(' ')[0];

  const learningStyle = answers.learningStyle || 'غير محدد';
  const copingStyle = answers.copingStyle || 'غير محدد';

  const strengths: string[] = [];
  const areasForGrowth: string[] = [];
  const tips: string[] = [];

  if (learningStyle.includes('قراءة')) {
    strengths.push('تفضيل التعلم بالقراءة والكتابة');
    tips.push('سنقدم لك ملخصات مكتوبة وتمارين كتابية في كل محطة');
  } else if (learningStyle.includes('استماع')) {
    strengths.push('تفضيل التعلم بالنقاش والاستماع');
    tips.push('سنركز على الحوار التفاعلي مع البوت والنقاش الجماعي');
  } else if (learningStyle.includes('تجربة')) {
    strengths.push('تفضيل التعلم بالممارسة');
    tips.push('سنوفر أنشطة تطبيقية عملية في كل درس');
  } else {
    strengths.push('تفضيل التعلم البصري');
    tips.push('سنستخدم الصور والرسوم التوضيحية في المحتوى');
  }

  if (copingStyle.includes('مساعدة')) {
    strengths.push('القدرة على طلب المساعدة');
  } else if (copingStyle.includes('وحدي')) {
    strengths.push('الاعتماد على الذات');
    areasForGrowth.push('طلب الدعم عند الحاجة');
    tips.push('تذكر أن طلب المساعدة من الأهل أو المعلم قوة وليست ضعفاً');
  } else if (copingStyle.includes('إحباط')) {
    areasForGrowth.push('إدارة الإحباط عند مواجهة الصعوبات');
    tips.push('سنبدأ بتمارين بسيطة لبناء الثقة تدريجياً');
  }

  if (answers.hobbies) {
    strengths.push(`اهتمام بـ: ${answers.hobbies}`);
  }

  const summary = `الطالب ${fullName} (${answers.grade || 'غير محدد'}) يتعلم بأسلوب ${learningStyle}. ` +
    `يتعامل مع التحديات بـ${copingStyle}. ` +
    `هدفه هذا العام: ${answers.yearGoal || 'غير محدد'}. ` +
    `المواد المفضلة: ${answers.favoriteSubjects || 'غير محدد'}.`;

  return {
    fullName,
    firstName,
    age: answers.age ? parseInt(answers.age) : undefined,
    grade: answers.grade,
    favoriteSubjects: answers.favoriteSubjects,
    learningStyle,
    hobbies: answers.hobbies,
    copingStyle,
    yearGoal: answers.yearGoal,
    summary,
    emotionalAwareness: 'متوسط',
    comprehensionLevel: 'مبتدئ',
    engagementLevel: 'متوسط',
    strengths,
    areasForGrowth,
    personalizedTips: tips,
    lastUpdated: new Date().toISOString(),
  };
}

/**
 * Updates student profile based on chatbot lesson answers.
 * Criteria: emotional_awareness, expression_style, comprehension, engagement
 */
export async function updateProfileFromChatbot(
  profile: StudentProfile,
  answers: Record<string, string>,
  criteriaMap: Record<string, string[]>
): Promise<StudentProfile> {
  await delay(800);

  const updated = { ...profile };
  let emotionalScore = 0;
  let expressionDetected = '';
  let engagementScore = 0;

  for (const [qId, answer] of Object.entries(answers)) {
    const criteria = criteriaMap[qId] || [];
    const len = answer.trim().length;

    if (criteria.includes('emotional_awareness') && len > 20) emotionalScore += 2;
    if (criteria.includes('emotional_vocabulary') && len > 10) emotionalScore += 1;
    if (criteria.includes('expression_style')) {
      expressionDetected = answer;
    }
    if (criteria.includes('support_network') && len > 15) emotionalScore += 1;
    if (criteria.includes('values') && len > 10) engagementScore += 2;
    if (criteria.includes('commitment') && len > 5) engagementScore += 1;
    if (len > 30) engagementScore += 1;
  }

  updated.emotionalAwareness =
    emotionalScore >= 4 ? 'مرتفع' : emotionalScore >= 2 ? 'متوسط' : 'منخفض';
  updated.expressionStyle = expressionDetected || profile.expressionStyle;
  updated.engagementLevel =
    engagementScore >= 4 ? 'مرتفع' : engagementScore >= 2 ? 'متوسط' : 'منخفض';
  updated.comprehensionLevel =
    emotionalScore >= 3 && engagementScore >= 3
      ? 'متقدم'
      : emotionalScore >= 1 || engagementScore >= 1
        ? 'متوسط'
        : 'مبتدئ';

  const newTips = [...(updated.personalizedTips || [])];
  if (updated.emotionalAwareness === 'مرتفع') {
    newTips.push('وعيك بمشاعرك ممتاز — سنقدم لك تحديات أعمق في المحطات القادمة');
  } else if (updated.emotionalAwareness === 'منخفض') {
    newTips.push('سنستخدم أمثلة بصرية أكثر لمساعدتك على التعرف على مشاعرك');
  }
  if (updated.expressionStyle?.includes('كتابة')) {
    newTips.push('تم تفعيل وضع التمارين الكتابية في محطة المدثر');
  }
  updated.personalizedTips = [...new Set(newTips)];
  updated.lastUpdated = new Date().toISOString();

  return updated;
}

function delay(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}
