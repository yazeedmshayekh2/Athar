"""Build structured course JSON from دليل أثر table of contents."""
import json
import os

COURSE = {
    "title": "دليل أثر",
    "subtitle": "مهارات اليافعين",
    "axes": [
        {
            "id": 1,
            "title": "المهارات النفسية لليافعين",
            "color": "#E91E63",
            "stations": [
                {"id": "1-1", "title": "يا أيها المدثر", "subtitle": "التعامل مع المشاعر", "lessons": [
                    {"id": "1-1-1", "title": "دثروني دثروني", "summary": "التعبير عن المشاعر كحالة إنسانية طبيعية، واختيار شخص تثق به للدعم."},
                    {"id": "1-1-2", "title": "فن الانعكاس", "summary": "طرق التعبير عن المشاعر: الحديث، الكتابة، الرسم والفن."},
                    {"id": "1-1-3", "title": "قاموسي الذاتي", "summary": "بناء قاموس شخصي من وحي سورة المدثر للتغيير الإيجابي."},
                ]},
                {"id": "1-2", "title": "قم فأنذر", "subtitle": "رسالتك في الحياة", "lessons": [
                    {"id": "1-2-1", "title": "المشاعر محفز للعمل", "summary": "تحويل المشاعر إلى مبادرة وعمل فعّال في المجتمع."},
                ]},
                {"id": "1-3", "title": "وربّك فكبّر", "subtitle": "مفهوم التوكل", "lessons": []},
                {"id": "1-4", "title": "وثيابك فطهّر", "subtitle": "تغيير الظاهر", "lessons": []},
                {"id": "1-5", "title": "والرجز فاهجر", "subtitle": "تغيير الباطن", "lessons": []},
                {"id": "1-6", "title": "ولا تمنن تستكثر", "subtitle": "قوة العادة", "lessons": []},
                {"id": "1-7", "title": "ولربّك فاصبر", "subtitle": "دائرة التغيير", "lessons": []},
            ],
        },
        {
            "id": 2,
            "title": "مهارات التفكير وحل المشكلات",
            "color": "#FFB300",
            "stations": [
                {"id": "2-1", "title": "مهارة التفكير الإبداعي", "subtitle": "", "lessons": []},
                {"id": "2-2", "title": "التفكير الإبداعي", "subtitle": "الطلاقة، الأصالة", "lessons": []},
                {"id": "2-3", "title": "التفكير الإبداعي", "subtitle": "المرونة، الحساسية، الإفاضة", "lessons": []},
                {"id": "2-4", "title": "مهارة التفكير الناقد", "subtitle": "", "lessons": []},
                {"id": "2-5", "title": "التفكير الناقد", "subtitle": "التفسير، التحليل", "lessons": []},
                {"id": "2-6", "title": "التفكير الناقد", "subtitle": "الاستدلال، التقييم", "lessons": []},
                {"id": "2-7", "title": "التفكير في حل المشكلات", "subtitle": "", "lessons": []},
                {"id": "2-8", "title": "تحديد المشكلة وتحليلها", "subtitle": "", "lessons": []},
                {"id": "2-9", "title": "توليد الحلول وتطبيقها", "subtitle": "تقييم النتائج", "lessons": []},
            ],
        },
        {
            "id": 3,
            "title": "مهارات الوعي المهني",
            "color": "#26C6DA",
            "stations": [
                {"id": "3-1", "title": "محطة تمهيدية", "subtitle": "", "lessons": []},
                {"id": "3-2", "title": "الأحلام", "subtitle": "", "lessons": []},
                {"id": "3-3", "title": "من أنا؟", "subtitle": "الجزء الأول", "lessons": []},
                {"id": "3-4", "title": "من أنا؟", "subtitle": "الجزء الثاني", "lessons": []},
                {"id": "3-5", "title": "ميولي المهنية", "subtitle": "", "lessons": []},
                {"id": "3-6", "title": "قدراتي", "subtitle": "", "lessons": []},
                {"id": "3-7", "title": "اتخاذ قراري المهني", "subtitle": "", "lessons": []},
                {"id": "3-8", "title": "مساراتي", "subtitle": "", "lessons": []},
                {"id": "3-9", "title": "سوق العمل", "subtitle": "", "lessons": []},
                {"id": "3-10", "title": "المحطة الأخيرة", "subtitle": "", "lessons": []},
            ],
        },
        {
            "id": 4,
            "title": "مهارات التواصل مع الأهل والأقران",
            "color": "#E91E63",
            "stations": [
                {"id": "4-1", "title": "التواصل اللفظي", "subtitle": "", "lessons": []},
                {"id": "4-2", "title": "التواصل غير اللفظي", "subtitle": "", "lessons": []},
                {"id": "4-3", "title": "التعبير عن المشاعر", "subtitle": "", "lessons": []},
                {"id": "4-4", "title": "معوقات الاتصال", "subtitle": "", "lessons": []},
                {"id": "4-5", "title": "التواصل مع الأهل", "subtitle": "", "lessons": []},
                {"id": "4-6", "title": "التواصل مع الأقران", "subtitle": "", "lessons": []},
                {"id": "4-7", "title": "التنمّر", "subtitle": "", "lessons": []},
            ],
        },
        {
            "id": 5,
            "title": "مهارات استخدام التكنولوجيا",
            "color": "#FFB300",
            "stations": [
                {"id": "5-1", "title": "أهمية وسائل التواصل", "subtitle": "للفرد والمجتمع", "lessons": []},
                {"id": "5-2", "title": "التواصل الفعال", "subtitle": "عبر الإنترنت", "lessons": []},
                {"id": "5-3", "title": "حماية الخصوصية", "subtitle": "في العالم الرقمي", "lessons": []},
                {"id": "5-4", "title": "الأخبار الكاذبة", "subtitle": "في العالم الرقمي", "lessons": []},
                {"id": "5-5", "title": "إنشاء المحتوى الرقمي", "subtitle": "", "lessons": []},
                {"id": "5-6", "title": "المواطنة الرقمية", "subtitle": "", "lessons": []},
                {"id": "5-7", "title": "المحافظة على الأدوات", "subtitle": "", "lessons": []},
                {"id": "5-8", "title": "العادات الصحية", "subtitle": "في استخدام التكنولوجيا", "lessons": []},
            ],
        },
        {
            "id": 6,
            "title": "مهارات التخطيط وإدارة المبادرات",
            "color": "#26C6DA",
            "stations": [
                {"id": "6-1", "title": "مقدمة التخطيط", "subtitle": "وإدارة المبادرات", "lessons": []},
                {"id": "6-2", "title": "التخطيط لطموحاتي", "subtitle": "", "lessons": []},
                {"id": "6-3", "title": "تحليل الاحتياجات", "subtitle": "وتحديد الأهداف", "lessons": []},
                {"id": "6-4", "title": "التخطيط الاستراتيجي", "subtitle": "", "lessons": []},
                {"id": "6-5", "title": "تنفيذ الخطط", "subtitle": "والعمل الجماعي", "lessons": []},
                {"id": "6-6", "title": "تقييم الأداء", "subtitle": "وتحليل النتائج", "lessons": []},
            ],
        },
    ],
}

# Chatbot questions for first station first lesson (from PDF exercises)
CHATBOT_QUESTIONS = {
    "1-1": [
        {
            "id": "q1",
            "text": "أهلاً! لنبدأ بمحطة «يا أيها المدثر». هل يمكنك أن تحدثني عن موقف صعب مررت به وتصف مشاعرك فيه؟",
            "type": "open",
            "lessonId": "1-1-1",
            "criteria": ["emotional_awareness", "expression_style"],
        },
        {
            "id": "q2",
            "text": "رائع! خلال يومك، ما المشاعر التي تلاحظها أكثر في نفسك؟ (مثل: الفرح، الخوف، الحزن، الغضب...)",
            "type": "open",
            "lessonId": "1-1-2",
            "criteria": ["emotional_vocabulary", "self_reflection"],
        },
        {
            "id": "q3",
            "text": "ما الطريقة التي تفضلها للتعبير عن مشاعرك: الحديث مع شخص تثق به، الكتابة، أم الرسم والفن؟",
            "type": "choice",
            "options": ["الحديث مع شخص أثق به", "الكتابة", "الرسم والفن", "الدعاء والعبادة"],
            "lessonId": "1-1-2",
            "criteria": ["learning_style", "expression_style"],
        },
        {
            "id": "q4",
            "text": "من الشخص الذي تختاره للتحدث معه عندما تشعر بالضيق؟ ولماذا تثق به؟",
            "type": "open",
            "lessonId": "1-1-1",
            "criteria": ["support_network", "trust"],
        },
        {
            "id": "q5",
            "text": "اكتب رسالة واحدة تضيفها إلى «قاموسك الذاتي» من وحي سورة المدثر تساعدك على التغيير الإيجابي.",
            "type": "open",
            "lessonId": "1-1-3",
            "criteria": ["values", "commitment"],
        },
    ],
}

SIGNUP_QUESTIONS = [
    {"id": "sq1", "text": "ما اسمك الكامل؟", "type": "text", "field": "fullName"},
    {"id": "sq2", "text": "كم عمرك؟", "type": "number", "field": "age"},
    {"id": "sq3", "text": "ما صفك الدراسي؟", "type": "choice", "field": "grade", "options": ["الخامس", "السادس", "السابع", "الثامن", "التاسع"]},
    {"id": "sq4", "text": "ما المواد التي تحبها أكثر في المدرسة؟", "type": "text", "field": "favoriteSubjects"},
    {"id": "sq5", "text": "كيف تصف أسلوب تعلمك المفضل؟", "type": "choice", "field": "learningStyle", "options": ["بالقراءة والكتابة", "بالاستماع والنقاش", "بالتجربة والممارسة", "بالصور والفيديو"]},
    {"id": "sq6", "text": "ما هوايتك أو نشاطك المفضل خارج المدرسة؟", "type": "text", "field": "hobbies"},
    {"id": "sq7", "text": "عندما تواجه صعوبة، ماذا تفعل عادةً؟", "type": "choice", "field": "copingStyle", "options": ["أطلب المساعدة من أحد", "أحاول وحدي أولاً", "أتوقف وأفكر", "أشعر بالإحباط"]},
    {"id": "sq8", "text": "ما هدفك الذي تطمح لتحقيقه هذا العام؟", "type": "text", "field": "yearGoal"},
]

out_dir = os.path.join(os.path.dirname(__file__), "..", "src", "data")
os.makedirs(out_dir, exist_ok=True)

with open(os.path.join(out_dir, "course.json"), "w", encoding="utf-8") as f:
    json.dump(COURSE, f, ensure_ascii=False, indent=2)

with open(os.path.join(out_dir, "chatbotQuestions.json"), "w", encoding="utf-8") as f:
    json.dump(CHATBOT_QUESTIONS, f, ensure_ascii=False, indent=2)

with open(os.path.join(out_dir, "signupQuestions.json"), "w", encoding="utf-8") as f:
    json.dump(SIGNUP_QUESTIONS, f, ensure_ascii=False, indent=2)

print("Course data written to src/data/")
