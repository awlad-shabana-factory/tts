// مكتبة الأصوات المصرية — مُولّدة من مكتبة Google Gemini الصوتية (ar-EG)
const VOICES = [
 {
  "id": "ar-eg-advisor-11",
  "name": "باحثة — هادي ومشجّع",
  "desc": "ست، 60 سنة — هادي ومشجّع",
  "cat": "ستات كبيرة",
  "gender": "female",
  "age": 60,
  "pitch": "low"
 },
 {
  "id": "ar-eg-advisor-12",
  "name": "باحثة — مباشر وواضح",
  "desc": "ست، 37 سنة — مباشر وواضح",
  "cat": "نساء",
  "gender": "female",
  "age": 37,
  "pitch": "high"
 },
 {
  "id": "ar-eg-advisor-4",
  "name": "دكتورة — دافي ومريح",
  "desc": "ست، 35 سنة — دافي ومريح",
  "cat": "نساء",
  "gender": "female",
  "age": 35,
  "pitch": "low"
 },
 {
  "id": "ar-eg-advisor-5",
  "name": "مستشارة مالية — هادي ومشجّع",
  "desc": "ست، 37 سنة — هادي ومشجّع",
  "cat": "نساء",
  "gender": "female",
  "age": 37,
  "pitch": "high"
 },
 {
  "id": "ar-eg-advisor-6",
  "name": "دكتور — واثق وواضح",
  "desc": "راجل، 32 سنة — واثق وواضح",
  "cat": "رجال",
  "gender": "male",
  "age": 32,
  "pitch": "low"
 },
 {
  "id": "ar-eg-advisor-7",
  "name": "مستشار مالي — عميق وفيه خفة دم",
  "desc": "راجل، 57 سنة — عميق وفيه خفة دم",
  "cat": "كبار السن",
  "gender": "male",
  "age": 57,
  "pitch": "low"
 },
 {
  "id": "ar-eg-advisor-8",
  "name": "دكتور — واثق وواضح",
  "desc": "راجل، 41 سنة — واثق وواضح",
  "cat": "رجال",
  "gender": "male",
  "age": 41,
  "pitch": "high"
 },
 {
  "id": "ar-eg-advisor-9",
  "name": "محامية — هادي ومشجّع",
  "desc": "ست، 40 سنة — هادي ومشجّع",
  "cat": "نساء",
  "gender": "female",
  "age": 40,
  "pitch": "medium"
 },
 {
  "id": "ar-eg-assistant-1",
  "name": "قريبة من العيلة — دافي وجذّاب",
  "desc": "ست، 24 سنة — دافي وجذّاب",
  "cat": "شابات",
  "gender": "female",
  "age": 24,
  "pitch": "high"
 },
 {
  "id": "ar-eg-assistant-10",
  "name": "جدة — هادي ومطمّن",
  "desc": "ست، 69 سنة — هادي ومطمّن",
  "cat": "ستات كبيرة",
  "gender": "female",
  "age": 69,
  "pitch": "medium"
 },
 {
  "id": "ar-eg-assistant-11",
  "name": "أب — واثق وواضح",
  "desc": "راجل، 39 سنة — واثق وواضح",
  "cat": "رجال",
  "gender": "male",
  "age": 39,
  "pitch": "low"
 },
 {
  "id": "ar-eg-assistant-12",
  "name": "أم — Voice is comforting someone who is stressed.",
  "desc": "ست، 34 سنة — حنين ومطمّن",
  "cat": "نساء",
  "gender": "female",
  "age": 34,
  "pitch": "high"
 },
 {
  "id": "ar-eg-assistant-3",
  "name": "جد — عميق ومتأنّي",
  "desc": "راجل، 64 سنة — عميق ومتأنّي",
  "cat": "كبار السن",
  "gender": "male",
  "age": 64,
  "pitch": "low"
 },
 {
  "id": "ar-eg-assistant-5",
  "name": "قريبة من العيلة — واثق وواضح",
  "desc": "ست، 38 سنة — واثق وواضح",
  "cat": "نساء",
  "gender": "female",
  "age": 38,
  "pitch": "medium"
 },
 {
  "id": "ar-eg-assistant-6",
  "name": "أب — واثق وواضح",
  "desc": "راجل، 39 سنة — واثق وواضح",
  "cat": "رجال",
  "gender": "male",
  "age": 39,
  "pitch": "low"
 },
 {
  "id": "ar-eg-assistant-7",
  "name": "قريبة من العيلة — دافي وجذّاب",
  "desc": "ست، 24 سنة — دافي وجذّاب",
  "cat": "شابات",
  "gender": "female",
  "age": 24,
  "pitch": "high"
 },
 {
  "id": "ar-eg-assistant-8",
  "name": "جد — احترافي وقريب",
  "desc": "راجل، 73 سنة — احترافي وقريب",
  "cat": "كبار السن",
  "gender": "male",
  "age": 73,
  "pitch": "low"
 },
 {
  "id": "ar-eg-assistant-9",
  "name": "جد — Voice is comforting someone who is stressed.",
  "desc": "راجل، 69 سنة — حنين ومطمّن",
  "cat": "كبار السن",
  "gender": "male",
  "age": 69,
  "pitch": "medium"
 },
 {
  "id": "ar-eg-commercial-1",
  "name": "مستشار موضة — عميق وفيه خفة دم",
  "desc": "راجل، 29 سنة — عميق وفيه خفة دم",
  "cat": "شباب",
  "gender": "male",
  "age": 29,
  "pitch": "low"
 },
 {
  "id": "ar-eg-commercial-10",
  "name": "إنفلونسر — جذّاب ومتفهّم",
  "desc": "ست، 28 سنة — جذّاب ومتفهّم",
  "cat": "شابات",
  "gender": "female",
  "age": 28,
  "pitch": "high"
 },
 {
  "id": "ar-eg-commercial-11",
  "name": "إنفلونسر — مباشر وواضح",
  "desc": "راجل، 28 سنة — مباشر وواضح",
  "cat": "شباب",
  "gender": "male",
  "age": 28,
  "pitch": "low"
 },
 {
  "id": "ar-eg-commercial-13",
  "name": "مستشارة موضة — حيوي وسريع",
  "desc": "ست، 65 سنة — حيوي وسريع",
  "cat": "ستات كبيرة",
  "gender": "female",
  "age": 65,
  "pitch": "high"
 },
 {
  "id": "ar-eg-commercial-6",
  "name": "مستشارة موضة — واثق وواضح",
  "desc": "ست، 30 سنة — واثق وواضح",
  "cat": "شابات",
  "gender": "female",
  "age": 30,
  "pitch": "medium"
 },
 {
  "id": "ar-eg-commercial-8",
  "name": "مستشار موضة — شبابي وخفيف",
  "desc": "راجل، 53 سنة — شبابي وخفيف",
  "cat": "رجال",
  "gender": "male",
  "age": 53,
  "pitch": "low"
 },
 {
  "id": "ar-eg-commercial-9",
  "name": "إنفلونسر — شبابي وخفيف",
  "desc": "ست، 28 سنة — شبابي وخفيف",
  "cat": "شابات",
  "gender": "female",
  "age": 28,
  "pitch": "high"
 },
 {
  "id": "ar-eg-concierge-1",
  "name": "كونسيرج — شبابي وخفيف",
  "desc": "راجل، 22 سنة — شبابي وخفيف",
  "cat": "شباب",
  "gender": "male",
  "age": 22,
  "pitch": "low"
 },
 {
  "id": "ar-eg-concierge-10",
  "name": "منظّم مناسبات — واثق وواضح",
  "desc": "راجل، 53 سنة — واثق وواضح",
  "cat": "رجال",
  "gender": "male",
  "age": 53,
  "pitch": "low"
 },
 {
  "id": "ar-eg-concierge-12",
  "name": "منظّم مناسبات — دافي ومريح",
  "desc": "راجل، 40 سنة — دافي ومريح",
  "cat": "رجال",
  "gender": "male",
  "age": 40,
  "pitch": "low"
 },
 {
  "id": "ar-eg-concierge-3",
  "name": "منظّمة مناسبات — احترافي وقريب",
  "desc": "ست، 42 سنة — احترافي وقريب",
  "cat": "نساء",
  "gender": "female",
  "age": 42,
  "pitch": "low"
 },
 {
  "id": "ar-eg-concierge-4",
  "name": "كونسيرج فندق — دافي وجذّاب",
  "desc": "راجل، 26 سنة — دافي وجذّاب",
  "cat": "شباب",
  "gender": "male",
  "age": 26,
  "pitch": "low"
 },
 {
  "id": "ar-eg-concierge-5",
  "name": "منظّمة مناسبات — مباشر وواضح",
  "desc": "ست، 23 سنة — مباشر وواضح",
  "cat": "شابات",
  "gender": "female",
  "age": 23,
  "pitch": "high"
 },
 {
  "id": "ar-eg-concierge-6",
  "name": "مساعد تنفيذي — احترافي وقريب",
  "desc": "راجل، 45 سنة — احترافي وقريب",
  "cat": "رجال",
  "gender": "male",
  "age": 45,
  "pitch": "low"
 },
 {
  "id": "ar-eg-concierge-7",
  "name": "كونسيرج — احترافي وقريب",
  "desc": "ست، 23 سنة — احترافي وقريب",
  "cat": "شابات",
  "gender": "female",
  "age": 23,
  "pitch": "high"
 },
 {
  "id": "ar-eg-concierge-8",
  "name": "كونسيرج — سريع وواضح",
  "desc": "راجل، 62 سنة — سريع وواضح",
  "cat": "كبار السن",
  "gender": "male",
  "age": 62,
  "pitch": "low"
 },
 {
  "id": "ar-eg-concierge-9",
  "name": "كونسيرج — واثق وواضح",
  "desc": "ست، 36 سنة — واثق وواضح",
  "cat": "نساء",
  "gender": "female",
  "age": 36,
  "pitch": "high"
 },
 {
  "id": "ar-eg-csagent-1",
  "name": "موظف مبيعات — واثق وواضح",
  "desc": "راجل، 29 سنة — واثق وواضح",
  "cat": "شباب",
  "gender": "male",
  "age": 29,
  "pitch": "low"
 },
 {
  "id": "ar-eg-csagent-12",
  "name": "موظف مبيعات — دافي وجذّاب",
  "desc": "راجل، 53 سنة — دافي وجذّاب",
  "cat": "رجال",
  "gender": "male",
  "age": 53,
  "pitch": "high"
 },
 {
  "id": "ar-eg-csagent-2",
  "name": "أخصائية اجتماعية — واضح وودود",
  "desc": "ست، 36 سنة — واضح وودود",
  "cat": "نساء",
  "gender": "female",
  "age": 36,
  "pitch": "medium"
 },
 {
  "id": "ar-eg-csagent-3",
  "name": "موظفة مبيعات — دافي وجذّاب",
  "desc": "ست، 24 سنة — دافي وجذّاب",
  "cat": "شابات",
  "gender": "female",
  "age": 24,
  "pitch": "high"
 },
 {
  "id": "ar-eg-csagent-5",
  "name": "أخصائية اجتماعية — سريع وواضح",
  "desc": "ست، 49 سنة — سريع وواضح",
  "cat": "نساء",
  "gender": "female",
  "age": 49,
  "pitch": "medium"
 },
 {
  "id": "ar-eg-csagent-6",
  "name": "أخصائي اجتماعي — احترافي وقريب",
  "desc": "راجل، 41 سنة — احترافي وقريب",
  "cat": "رجال",
  "gender": "male",
  "age": 41,
  "pitch": "low"
 },
 {
  "id": "ar-eg-csagent-7",
  "name": "موظفة مبيعات — واثق وواضح",
  "desc": "ست، 42 سنة — واثق وواضح",
  "cat": "نساء",
  "gender": "female",
  "age": 42,
  "pitch": "low"
 },
 {
  "id": "ar-eg-csagent-9",
  "name": "موظف خدمة عملاء — ودود جدًا",
  "desc": "راجل، 40 سنة — ودود جدًا",
  "cat": "رجال",
  "gender": "male",
  "age": 40,
  "pitch": "low"
 },
 {
  "id": "ar-eg-podcaster-1",
  "name": "مقدّم بودكاست — واثق وواضح",
  "desc": "راجل، 58 سنة — واثق وواضح",
  "cat": "كبار السن",
  "gender": "male",
  "age": 58,
  "pitch": "low"
 },
 {
  "id": "ar-eg-podcaster-10",
  "name": "مقدّمة بودكاست — احترافي وقريب",
  "desc": "ست، 48 سنة — احترافي وقريب",
  "cat": "نساء",
  "gender": "female",
  "age": 48,
  "pitch": "high"
 },
 {
  "id": "ar-eg-podcaster-11",
  "name": "مقدّمة مسابقات — احترافي وقريب",
  "desc": "ست، 60 سنة — احترافي وقريب",
  "cat": "ستات كبيرة",
  "gender": "female",
  "age": 60,
  "pitch": "low"
 },
 {
  "id": "ar-eg-podcaster-12",
  "name": "مقدّم راديو — كلام قريب زي التوك شو",
  "desc": "راجل، 44 سنة — كلام قريب زي التوك شو",
  "cat": "رجال",
  "gender": "male",
  "age": 44,
  "pitch": "low"
 },
 {
  "id": "ar-eg-podcaster-2",
  "name": "صحفية — خفيف ودقيق",
  "desc": "ست، 39 سنة — خفيف ودقيق",
  "cat": "نساء",
  "gender": "female",
  "age": 39,
  "pitch": "high"
 },
 {
  "id": "ar-eg-podcaster-3",
  "name": "مقدّم بودكاست — عميق ومتأنّي",
  "desc": "راجل، 45 سنة — عميق ومتأنّي",
  "cat": "رجال",
  "gender": "male",
  "age": 45,
  "pitch": "low"
 },
 {
  "id": "ar-eg-podcaster-4",
  "name": "مقدّمة راديو — واثق وواضح",
  "desc": "ست، 44 سنة — واثق وواضح",
  "cat": "نساء",
  "gender": "female",
  "age": 44,
  "pitch": "medium"
 },
 {
  "id": "ar-eg-podcaster-5",
  "name": "مقدّم راديو — سريع وواضح",
  "desc": "راجل، 28 سنة — سريع وواضح",
  "cat": "شباب",
  "gender": "male",
  "age": 28,
  "pitch": "low"
 },
 {
  "id": "ar-eg-podcaster-6",
  "name": "صحفي — متحمس وممتع",
  "desc": "راجل، 59 سنة — متحمس وممتع",
  "cat": "كبار السن",
  "gender": "male",
  "age": 59,
  "pitch": "low"
 },
 {
  "id": "ar-eg-podcaster-7",
  "name": "مقدّمة راديو — دافي وجذّاب",
  "desc": "ست، 34 سنة — دافي وجذّاب",
  "cat": "نساء",
  "gender": "female",
  "age": 34,
  "pitch": "high"
 },
 {
  "id": "ar-eg-podcaster-8",
  "name": "مقدّم مسابقات — واضح ومتحمس",
  "desc": "راجل، 52 سنة — واضح ومتحمس",
  "cat": "رجال",
  "gender": "male",
  "age": 52,
  "pitch": "medium"
 },
 {
  "id": "ar-eg-podcaster-9",
  "name": "مقدّمة مسابقات — هادي ومطمّن",
  "desc": "ست، 38 سنة — هادي ومطمّن",
  "cat": "نساء",
  "gender": "female",
  "age": 38,
  "pitch": "medium"
 },
 {
  "id": "ar-eg-storyteller-1",
  "name": "حكّاءة — شبابي وخفيف",
  "desc": "ست، 42 سنة — شبابي وخفيف",
  "cat": "نساء",
  "gender": "female",
  "age": 42,
  "pitch": "high"
 },
 {
  "id": "ar-eg-storyteller-10",
  "name": "فيلسوف — واثق وواضح",
  "desc": "راجل، 49 سنة — واثق وواضح",
  "cat": "رجال",
  "gender": "male",
  "age": 49,
  "pitch": "low"
 },
 {
  "id": "ar-eg-storyteller-11",
  "name": "حكّاءة — خفيف ودقيق",
  "desc": "ست، 35 سنة — خفيف ودقيق",
  "cat": "نساء",
  "gender": "female",
  "age": 35,
  "pitch": "medium"
 },
 {
  "id": "ar-eg-storyteller-12",
  "name": "حكّاءة — واضح وودود",
  "desc": "ست، 62 سنة — واضح وودود",
  "cat": "ستات كبيرة",
  "gender": "female",
  "age": 62,
  "pitch": "high"
 },
 {
  "id": "ar-eg-storyteller-2",
  "name": "حكّاء — دافي وجذّاب",
  "desc": "راجل، 39 سنة — دافي وجذّاب",
  "cat": "رجال",
  "gender": "male",
  "age": 39,
  "pitch": "low"
 },
 {
  "id": "ar-eg-storyteller-3",
  "name": "حكّاء — احترافي وقريب",
  "desc": "راجل، 27 سنة — احترافي وقريب",
  "cat": "شباب",
  "gender": "male",
  "age": 27,
  "pitch": "low"
 },
 {
  "id": "ar-eg-storyteller-4",
  "name": "معلّقة وثائقية — مباشر وواضح",
  "desc": "ست، 38 سنة — مباشر وواضح",
  "cat": "نساء",
  "gender": "female",
  "age": 38,
  "pitch": "medium"
 },
 {
  "id": "ar-eg-storyteller-5",
  "name": "فيلسوف — شبابي وخفيف",
  "desc": "راجل، 46 سنة — شبابي وخفيف",
  "cat": "رجال",
  "gender": "male",
  "age": 46,
  "pitch": "low"
 },
 {
  "id": "ar-eg-storyteller-6",
  "name": "حكّاءة — هادي ومشجّع",
  "desc": "ست، 58 سنة — هادي ومشجّع",
  "cat": "ستات كبيرة",
  "gender": "female",
  "age": 58,
  "pitch": "low"
 },
 {
  "id": "ar-eg-storyteller-7",
  "name": "حكّاءة — احترافي وقريب",
  "desc": "ست، 37 سنة — احترافي وقريب",
  "cat": "نساء",
  "gender": "female",
  "age": 37,
  "pitch": "high"
 },
 {
  "id": "ar-eg-storyteller-8",
  "name": "حكّاء — ودّي وفضولي",
  "desc": "راجل، 34 سنة — ودّي وفضولي",
  "cat": "رجال",
  "gender": "male",
  "age": 34,
  "pitch": "low"
 },
 {
  "id": "ar-eg-storyteller-9",
  "name": "معلّق وثائقي — احترافي وقريب",
  "desc": "راجل، 38 سنة — احترافي وقريب",
  "cat": "رجال",
  "gender": "male",
  "age": 38,
  "pitch": "low"
 },
 {
  "id": "ar-eg-techagent-1",
  "name": "مهندس معماري — سريع وواضح",
  "desc": "راجل، 42 سنة — سريع وواضح",
  "cat": "رجال",
  "gender": "male",
  "age": 42,
  "pitch": "low"
 },
 {
  "id": "ar-eg-techagent-12",
  "name": "دعم فني — Tone is conversational, slightly dry humor, and warm",
  "desc": "راجل، 26 سنة — كلام ودّي وفيه خفة دم",
  "cat": "شباب",
  "gender": "male",
  "age": 26,
  "pitch": "low"
 },
 {
  "id": "ar-eg-techagent-3",
  "name": "دعم فني — مباشر وواضح",
  "desc": "راجل، 34 سنة — مباشر وواضح",
  "cat": "رجال",
  "gender": "male",
  "age": 34,
  "pitch": "low"
 },
 {
  "id": "ar-eg-techagent-5",
  "name": "مهندسة معمارية — واثق وهادي",
  "desc": "ست، 47 سنة — واثق وهادي",
  "cat": "نساء",
  "gender": "female",
  "age": 47,
  "pitch": "medium"
 },
 {
  "id": "ar-eg-techagent-6",
  "name": "مهندسة معمارية — طبيعي وواضح",
  "desc": "ست، 33 سنة — طبيعي وواضح",
  "cat": "نساء",
  "gender": "female",
  "age": 33,
  "pitch": "high"
 },
 {
  "id": "ar-eg-techagent-7",
  "name": "مهندسة معمارية — حيوي وسريع",
  "desc": "ست، 41 سنة — حيوي وسريع",
  "cat": "نساء",
  "gender": "female",
  "age": 41,
  "pitch": "high"
 },
 {
  "id": "ar-eg-techagent-8",
  "name": "مهندس معماري — سريع وواضح",
  "desc": "راجل، 42 سنة — سريع وواضح",
  "cat": "رجال",
  "gender": "male",
  "age": 42,
  "pitch": "low"
 },
 {
  "id": "ar-eg-techagent-9",
  "name": "مهندس معماري — احترافي وقريب",
  "desc": "محايد، 44 سنة — احترافي وقريب",
  "cat": "محايد",
  "gender": "neutral",
  "age": 44,
  "pitch": "low"
 },
 {
  "id": "ar-eg-training-10",
  "name": "مقدّم فيديو تعليمي — احترافي وقريب",
  "desc": "راجل، 56 سنة — احترافي وقريب",
  "cat": "كبار السن",
  "gender": "male",
  "age": 56,
  "pitch": "medium"
 },
 {
  "id": "ar-eg-training-11",
  "name": "مقدّمة فيديو تعليمي — شبابي وخفيف",
  "desc": "ست، 40 سنة — شبابي وخفيف",
  "cat": "نساء",
  "gender": "female",
  "age": 40,
  "pitch": "high"
 },
 {
  "id": "ar-eg-training-3",
  "name": "مقدّمة برنامج طبخ — طبيعي وواضح",
  "desc": "ست، 34 سنة — طبيعي وواضح",
  "cat": "نساء",
  "gender": "female",
  "age": 34,
  "pitch": "medium"
 },
 {
  "id": "ar-eg-training-4",
  "name": "مقدّم برنامج طبخ — دافي وجذّاب",
  "desc": "راجل، 54 سنة — دافي وجذّاب",
  "cat": "رجال",
  "gender": "male",
  "age": 54,
  "pitch": "low"
 },
 {
  "id": "ar-eg-training-5",
  "name": "مقدّمة برنامج طبخ — دافي وجذّاب",
  "desc": "ست، 28 سنة — دافي وجذّاب",
  "cat": "شابات",
  "gender": "female",
  "age": 28,
  "pitch": "medium"
 },
 {
  "id": "ar-eg-training-6",
  "name": "مقدّم برنامج طبخ — ودّي وفضولي",
  "desc": "راجل، 49 سنة — ودّي وفضولي",
  "cat": "رجال",
  "gender": "male",
  "age": 49,
  "pitch": "low"
 },
 {
  "id": "ar-eg-training-7",
  "name": "مقدّم برنامج طبخ — كلام قريب زي التوك شو",
  "desc": "محايد، 23 سنة — كلام قريب زي التوك شو",
  "cat": "محايد",
  "gender": "neutral",
  "age": 23,
  "pitch": "high"
 },
 {
  "id": "ar-eg-training-8",
  "name": "مقدّم فيديو تعليمي — دافي وجذّاب",
  "desc": "راجل، 30 سنة — دافي وجذّاب",
  "cat": "شباب",
  "gender": "male",
  "age": 30,
  "pitch": "low"
 },
 {
  "id": "ar-eg-training-9",
  "name": "مقدّمة فيديو تعليمي — ودود جدًا",
  "desc": "ست، 39 سنة — ودود جدًا",
  "cat": "نساء",
  "gender": "female",
  "age": 39,
  "pitch": "high"
 },
 {
  "id": "ar-eg-tutor-10",
  "name": "مدربة مواعدة — واثق وواضح",
  "desc": "ست، 39 سنة — واثق وواضح",
  "cat": "نساء",
  "gender": "female",
  "age": 39,
  "pitch": "medium"
 },
 {
  "id": "ar-eg-tutor-11",
  "name": "مدرّسة كتابة — جذّاب ومتفهّم",
  "desc": "ست، 46 سنة — جذّاب ومتفهّم",
  "cat": "نساء",
  "gender": "female",
  "age": 46,
  "pitch": "high"
 },
 {
  "id": "ar-eg-tutor-12",
  "name": "أمين مكتبة — دافي ومريح",
  "desc": "راجل، 59 سنة — دافي ومريح",
  "cat": "كبار السن",
  "gender": "male",
  "age": 59,
  "pitch": "high"
 },
 {
  "id": "ar-eg-tutor-5",
  "name": "أخصائي تغذية — واضح وودود",
  "desc": "راجل، 48 سنة — واضح وودود",
  "cat": "رجال",
  "gender": "male",
  "age": 48,
  "pitch": "low"
 },
 {
  "id": "ar-eg-tutor-6",
  "name": "معالج نفسي — دافي وجذّاب",
  "desc": "راجل، 49 سنة — دافي وجذّاب",
  "cat": "رجال",
  "gender": "male",
  "age": 49,
  "pitch": "low"
 },
 {
  "id": "ar-eg-tutor-7",
  "name": "مدربة رياضية — هادي ومطمّن",
  "desc": "ست، 31 سنة — هادي ومطمّن",
  "cat": "نساء",
  "gender": "female",
  "age": 31,
  "pitch": "low"
 },
 {
  "id": "ar-eg-tutor-8",
  "name": "مدرّس كتابة — احترافي وقريب",
  "desc": "راجل، 49 سنة — احترافي وقريب",
  "cat": "رجال",
  "gender": "male",
  "age": 49,
  "pitch": "low"
 },
 {
  "id": "ar-eg-tutor-9",
  "name": "مدرّس كتابة — احترافي وقريب",
  "desc": "راجل، 59 سنة — احترافي وقريب",
  "cat": "كبار السن",
  "gender": "male",
  "age": 59,
  "pitch": "low"
 },
 {
  "id": "voice_1ht9jdyc6sah",
  "name": "فلاح من الريف — دافي وقروي",
  "desc": "راجل، 55 سنة — دافي وقروي",
  "cat": "أصوات مبنية",
  "gender": "male",
  "age": 55,
  "pitch": "low"
 }
];

const PREBUILT = [
 {
  "id": "Zephyr",
  "name": "زفير",
  "desc": "مشرق وحيوي (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Puck",
  "name": "باك",
  "desc": "مرح وخفيف (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Charon",
  "name": "كارون",
  "desc": "معلوماتي وواثق (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Kore",
  "name": "كوري",
  "desc": "حازم وواضح (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Fenrir",
  "name": "فنرير",
  "desc": "متحمس (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Leda",
  "name": "ليدا",
  "desc": "شبابي (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Orus",
  "name": "أوروس",
  "desc": "حازم (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Aoede",
  "name": "أويد",
  "desc": "خفيف (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Callirrhoe",
  "name": "كاليرو",
  "desc": "بسيط (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Autonoe",
  "name": "أوتونوي",
  "desc": "مشرق (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Enceladus",
  "name": "إنسيلادوس",
  "desc": "نفسي هادي (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Iapetus",
  "name": "يابيتوس",
  "desc": "واضح (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Umbriel",
  "name": "أومبريل",
  "desc": "بسيط (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Algieba",
  "name": "ألجيبة",
  "desc": "ناعم (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Despina",
  "name": "ديسبينا",
  "desc": "ناعم (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Erinome",
  "name": "إرينومي",
  "desc": "واضح (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Algenib",
  "name": "ألجينيب",
  "desc": "أجشّ (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Rasalgethi",
  "name": "راسالجيثي",
  "desc": "معلوماتي (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Laomedeia",
  "name": "لاوميديا",
  "desc": "حيوي (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Achernar",
  "name": "أكرنار",
  "desc": "ناعم (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Alnilam",
  "name": "النيلام",
  "desc": "حازم (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Schedar",
  "name": "شيدار",
  "desc": "متساوي (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Gacrux",
  "name": "جاكروكس",
  "desc": "ناضج (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Pulcherrima",
  "name": "بولشريما",
  "desc": "جسور (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Achird",
  "name": "أتشيرد",
  "desc": "ودود (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Zubenelgenubi",
  "name": "زوبينالجينوبي",
  "desc": "عفوي (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Vindemiatrix",
  "name": "فينديمياتريكس",
  "desc": "لطيف (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Sadachbia",
  "name": "ساداكبيا",
  "desc": "حيوي (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Sadaltager",
  "name": "سادالتاجر",
  "desc": "واسع المعرفة (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 },
 {
  "id": "Sulafat",
  "name": "سولافات",
  "desc": "دافي (صوت أساسي)",
  "cat": "أصوات أساسية",
  "gender": "",
  "age": null,
  "pitch": ""
 }
];
