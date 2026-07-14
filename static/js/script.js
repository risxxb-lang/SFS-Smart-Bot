const baseText = {
  quick_actions: "Quick Actions",
  admissions: "Admissions",
  courses: "Courses",
  departments: "Departments",
  placements: "Placements",
  hostel: "Hostel",
  library: "Library",
  facilities: "Facilities",
  campus: "Campus",
  location: "Location",
  contact: "Contact",
  faq: "FAQ",
  official_info: "Grounded in official SFS information",
  open_quick_actions: "Open quick actions",
  tagline: "Your Smart Guide to SFS College",
  bot_status: "Bot status",
  online: "Online",
  book_appointment: "Book Appointment",
  end_chat: "End Chat",
  input_label: "Ask me anything about SFS College",
  input_placeholder: "Ask me anything about SFS College...",
  send: "Send",
  send_message: "Send message",
  created_by: "Created by Rishab Vishwakarma",
  choose_language: "Choose Language",
  search_languages: "Search languages",
  close: "Close",
  indian_languages: "Indian Languages",
  international_languages: "International Languages",
  book_appointment_title: "Book an Appointment",
  meeting_question: "How would you like to meet?",
  online_meeting: "Online Meeting",
  campus_visit: "Campus Visit",
  full_name: "Full Name",
  email_address: "Email Address",
  phone_number: "Phone Number",
  purpose: "Purpose of Appointment",
  select_purpose: "Select purpose",
  admission_enquiry: "Admission Enquiry",
  course_enquiry: "Course Enquiry",
  general_enquiry: "General Enquiry",
  other: "Other",
  preferred_date: "Preferred Date",
  preferred_time: "Preferred Time",
  optional_message: "Optional Message",
  cancel: "Cancel",
  submit_request: "Submit Request",
  submitting: "Submitting...",
  end_confirm_title: "Are you sure you want to end this conversation?",
  end_chat_confirm: "End Chat",
  welcome: "Welcome to SFS Smart Bot! How can I help you today?",
  admission_process: "Admission Process",
  explore_courses: "Explore Courses",
  hostel_facilities: "Hostel Facilities",
  placement_opportunities: "Placement Opportunities",
  library_facilities: "Library Facilities",
  campus_location: "Campus Location",
  helpful_question: "Was this conversation helpful?",
  helpful: "Helpful",
  somewhat_helpful: "Somewhat Helpful",
  not_helpful: "Not Helpful",
  feedback_placeholder: "Optional short feedback comment",
  submit_feedback: "Submit Feedback",
  feedback_required: "Please select a feedback option before submitting.",
  feedback_error: "Could not save feedback right now. Please try again.",
  feedback_thanks: "Thank you for your feedback. Your feedback helps improve SFS Smart Bot.",
  end_thanks: "Thank you for using SFS Smart Bot. We hope the conversation was helpful.",
  start_new: "Start New Conversation",
  ai_error: "The AI service is temporarily unavailable. Please try again.",
  end_error: "Could not end the chat right now. Please try again.",
  appointment_name_required: "Please enter your full name.",
  appointment_email_required: "Please enter a valid email address.",
  appointment_phone_required: "Please enter a valid phone number.",
  appointment_date_required: "Please select a date that is not in the past.",
  appointment_time_required: "Please select a preferred time.",
  appointment_type_required: "Please choose how you would like to meet.",
  appointment_purpose_required: "Please select a purpose.",
  appointment_saved: "Your appointment request has been recorded for this demonstration. Please contact the official SFS College office for final confirmation.",
  online_saved: "Your online meeting request has been recorded. Please contact the official college office for final confirmation and meeting details.",
  campus_saved: "Your campus visit request has been recorded. Please contact the official college office for final confirmation.",
  appointment_failed: "Could not save the appointment request right now. Please try again.",
  official_address: "Official college address",
  open_maps: "Open in Google Maps",
  call_now: "Call Now",
  send_email: "Send Email",
  visit_website: "Visit Official Website",
  copy_address: "Copy Address",
  address_copied: "Address Copied"
};

const translations = {
  en: baseText,
  hi: { ...baseText, quick_actions: "त्वरित विकल्प", admissions: "प्रवेश", courses: "पाठ्यक्रम", departments: "विभाग", placements: "प्लेसमेंट", hostel: "हॉस्टल", library: "पुस्तकालय", facilities: "सुविधाएं", campus: "कैंपस", location: "स्थान", contact: "संपर्क", tagline: "SFS College के लिए आपका स्मार्ट मार्गदर्शक", online: "ऑनलाइन", book_appointment: "अपॉइंटमेंट बुक करें", end_chat: "चैट समाप्त करें", input_placeholder: "SFS College के बारे में कुछ भी पूछें...", send: "भेजें", choose_language: "भाषा चुनें", search_languages: "भाषा खोजें", cancel: "रद्द करें", welcome: "SFS Smart Bot में आपका स्वागत है! आज मैं आपकी कैसे मदद कर सकता हूँ?", helpful_question: "क्या यह बातचीत उपयोगी रही?", submit_feedback: "फीडबैक भेजें", feedback_thanks: "आपके फीडबैक के लिए धन्यवाद। यह SFS Smart Bot को बेहतर बनाने में मदद करता है।", end_thanks: "SFS Smart Bot का उपयोग करने के लिए धन्यवाद। हमें आशा है कि बातचीत उपयोगी रही।", start_new: "नई बातचीत शुरू करें", book_appointment_title: "अपॉइंटमेंट बुक करें", meeting_question: "आप कैसे मिलना चाहेंगे?", online_meeting: "ऑनलाइन मीटिंग", campus_visit: "कैंपस विजिट", full_name: "पूरा नाम", email_address: "ईमेल पता", phone_number: "फोन नंबर", purpose: "अपॉइंटमेंट का उद्देश्य", preferred_date: "पसंदीदा तारीख", preferred_time: "पसंदीदा समय", optional_message: "वैकल्पिक संदेश", submit_request: "अनुरोध भेजें", end_confirm_title: "क्या आप यह बातचीत समाप्त करना चाहते हैं?", appointment_saved: "आपका अपॉइंटमेंट अनुरोध इस प्रदर्शन के लिए दर्ज कर लिया गया है। अंतिम पुष्टि के लिए कृपया आधिकारिक SFS College कार्यालय से संपर्क करें।" },
  kn: { ...baseText, quick_actions: "ತ್ವರಿತ ಆಯ್ಕೆಗಳು", admissions: "ಪ್ರವೇಶ", courses: "ಕೋರ್ಸ್‌ಗಳು", departments: "ವಿಭಾಗಗಳು", placements: "ಪ್ಲೇಸ್‌ಮೆಂಟ್", hostel: "ಹಾಸ್ಟೆಲ್", library: "ಗ್ರಂಥಾಲಯ", facilities: "ಸೌಲಭ್ಯಗಳು", campus: "ಕ್ಯಾಂಪಸ್", location: "ಸ್ಥಳ", contact: "ಸಂಪರ್ಕ", tagline: "SFS College ಗೆ ನಿಮ್ಮ ಸ್ಮಾರ್ಟ್ ಮಾರ್ಗದರ್ಶಿ", online: "ಆನ್‌ಲೈನ್", book_appointment: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕ್ ಮಾಡಿ", end_chat: "ಚಾಟ್ ಮುಗಿಸಿ", input_placeholder: "SFS College ಬಗ್ಗೆ ಏನಾದರೂ ಕೇಳಿ...", send: "ಕಳುಹಿಸಿ", choose_language: "ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ", cancel: "ರದ್ದುಮಾಡಿ", welcome: "SFS Smart Bot ಗೆ ಸ್ವಾಗತ! ನಾನು ಇಂದು ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?", book_appointment_title: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕ್ ಮಾಡಿ", meeting_question: "ನೀವು ಹೇಗೆ ಭೇಟಿ ಮಾಡಲು ಬಯಸುತ್ತೀರಿ?", online_meeting: "ಆನ್‌ಲೈನ್ ಸಭೆ", campus_visit: "ಕ್ಯಾಂಪಸ್ ಭೇಟಿ", full_name: "ಪೂರ್ಣ ಹೆಸರು", email_address: "ಇಮೇಲ್ ವಿಳಾಸ", phone_number: "ಫೋನ್ ಸಂಖ್ಯೆ", purpose: "ಉದ್ದೇಶ", preferred_date: "ಆದ್ಯತೆಯ ದಿನಾಂಕ", preferred_time: "ಆದ್ಯತೆಯ ಸಮಯ", submit_request: "ವಿನಂತಿ ಸಲ್ಲಿಸಿ" },
  ta: { ...baseText, quick_actions: "விரைவு செயல்கள்", admissions: "சேர்க்கை", courses: "பாடநெறிகள்", departments: "துறைகள்", placements: "வேலைவாய்ப்பு", hostel: "விடுதி", library: "நூலகம்", facilities: "வசதிகள்", campus: "கேம்பஸ்", location: "இடம்", contact: "தொடர்பு", tagline: "SFS College க்கான உங்கள் ஸ்மார்ட் வழிகாட்டி", online: "ஆன்லைன்", book_appointment: "நேரம் பதிவு", end_chat: "அரட்டையை முடி", input_placeholder: "SFS College பற்றி எதையும் கேளுங்கள்...", send: "அனுப்பு", choose_language: "மொழியைத் தேர்வு செய்க", cancel: "ரத்து", welcome: "SFS Smart Bot க்கு வரவேற்கிறோம்! இன்று நான் எப்படி உதவலாம்?", book_appointment_title: "நேரம் பதிவு", meeting_question: "எப்படி சந்திக்க விரும்புகிறீர்கள்?", online_meeting: "ஆன்லைன் சந்திப்பு", campus_visit: "கேம்பஸ் வருகை", full_name: "முழு பெயர்", email_address: "மின்னஞ்சல் முகவரி", phone_number: "தொலைபேசி எண்", purpose: "நோக்கம்", preferred_date: "விருப்ப தேதி", preferred_time: "விருப்ப நேரம்", submit_request: "கோரிக்கை அனுப்பு" },
  te: { ...baseText, quick_actions: "త్వరిత చర్యలు", admissions: "ప్రవేశాలు", courses: "కోర్సులు", departments: "విభాగాలు", placements: "ప్లేస్‌మెంట్లు", hostel: "హాస్టల్", library: "లైబ్రరీ", facilities: "సౌకర్యాలు", campus: "క్యాంపస్", location: "స్థానం", contact: "సంప్రదింపు", tagline: "SFS College కు మీ స్మార్ట్ గైడ్", online: "ఆన్‌లైన్", book_appointment: "అపాయింట్‌మెంట్ బుక్ చేయండి", end_chat: "చాట్ ముగించు", input_placeholder: "SFS College గురించి ఏదైనా అడగండి...", send: "పంపండి", choose_language: "భాష ఎంచుకోండి", cancel: "రద్దు", welcome: "SFS Smart Bot కు స్వాగతం! నేను ఎలా సహాయం చేయగలను?", book_appointment_title: "అపాయింట్‌మెంట్ బుక్ చేయండి", meeting_question: "మీరు ఎలా కలవాలనుకుంటున్నారు?", online_meeting: "ఆన్‌లైన్ మీటింగ్", campus_visit: "క్యాంపస్ విజిట్", full_name: "పూర్తి పేరు", email_address: "ఇమెయిల్ చిరునామా", phone_number: "ఫోన్ నంబర్", purpose: "ఉద్దేశ్యం", preferred_date: "ఇష్టమైన తేదీ", preferred_time: "ఇష్టమైన సమయం", submit_request: "అభ్యర్థన పంపండి" },
  ml: { ...baseText, quick_actions: "വേഗത്തിലുള്ള പ്രവർത്തനങ്ങൾ", admissions: "പ്രവേശനം", courses: "കോഴ്‌സുകൾ", departments: "വകുപ്പുകൾ", placements: "പ്ലേസ്‌മെന്റ്", hostel: "ഹോസ്റ്റൽ", library: "ലൈബ്രറി", facilities: "സൗകര്യങ്ങൾ", campus: "ക്യാമ്പസ്", location: "സ്ഥലം", contact: "ബന്ധപ്പെടുക", tagline: "SFS College നുള്ള നിങ്ങളുടെ സ്മാർട്ട് ഗൈഡ്", online: "ഓൺലൈൻ", book_appointment: "അപ്പോയിന്റ്മെന്റ് ബുക്ക് ചെയ്യുക", end_chat: "ചാറ്റ് അവസാനിപ്പിക്കുക", input_placeholder: "SFS College നെക്കുറിച്ച് എന്തും ചോദിക്കൂ...", send: "അയയ്ക്കുക", choose_language: "ഭാഷ തിരഞ്ഞെടുക്കുക", cancel: "റദ്ദാക്കുക", welcome: "SFS Smart Bot ലേക്ക് സ്വാഗതം! ഞാൻ എങ്ങനെ സഹായിക്കാം?", book_appointment_title: "അപ്പോയിന്റ്മെന്റ് ബുക്ക് ചെയ്യുക", meeting_question: "എങ്ങനെ കാണാൻ ആഗ്രഹിക്കുന്നു?", online_meeting: "ഓൺലൈൻ മീറ്റിംഗ്", campus_visit: "ക്യാമ്പസ് സന്ദർശനം", full_name: "പൂർണ്ണ പേര്", email_address: "ഇമെയിൽ വിലാസം", phone_number: "ഫോൺ നമ്പർ", purpose: "ഉദ്ദേശ്യം", preferred_date: "തിരഞ്ഞെടുത്ത തീയതി", preferred_time: "തിരഞ്ഞെടുത്ത സമയം", submit_request: "അഭ്യർത്ഥന അയയ്ക്കുക" },
  es: { ...baseText, quick_actions: "Acciones rápidas", admissions: "Admisiones", courses: "Cursos", departments: "Departamentos", placements: "Colocaciones", hostel: "Residencia", library: "Biblioteca", facilities: "Instalaciones", campus: "Campus", location: "Ubicación", contact: "Contacto", tagline: "Tu guía inteligente de SFS College", online: "En línea", book_appointment: "Reservar cita", end_chat: "Finalizar chat", input_placeholder: "Pregunta cualquier cosa sobre SFS College...", send: "Enviar", choose_language: "Elegir idioma", cancel: "Cancelar", welcome: "¡Bienvenido a SFS Smart Bot! ¿Cómo puedo ayudarte hoy?", book_appointment_title: "Reservar una cita", meeting_question: "¿Cómo te gustaría reunirte?", online_meeting: "Reunión en línea", campus_visit: "Visita al campus", submit_request: "Enviar solicitud" },
  fr: { ...baseText, quick_actions: "Actions rapides", admissions: "Admissions", courses: "Cours", departments: "Départements", placements: "Placements", hostel: "Internat", library: "Bibliothèque", facilities: "Installations", campus: "Campus", location: "Emplacement", contact: "Contact", tagline: "Votre guide intelligent pour SFS College", online: "En ligne", book_appointment: "Prendre rendez-vous", end_chat: "Terminer le chat", input_placeholder: "Posez une question sur SFS College...", send: "Envoyer", choose_language: "Choisir la langue", cancel: "Annuler", welcome: "Bienvenue sur SFS Smart Bot ! Comment puis-je vous aider aujourd'hui ?", book_appointment_title: "Prendre un rendez-vous", meeting_question: "Comment souhaitez-vous nous rencontrer ?", online_meeting: "Réunion en ligne", campus_visit: "Visite du campus", submit_request: "Envoyer la demande" },
  ar: { ...baseText, quick_actions: "إجراءات سريعة", admissions: "القبول", courses: "الدورات", departments: "الأقسام", placements: "التوظيف", hostel: "السكن", library: "المكتبة", facilities: "المرافق", campus: "الحرم", location: "الموقع", contact: "اتصال", tagline: "دليلك الذكي إلى SFS College", online: "متصل", book_appointment: "حجز موعد", end_chat: "إنهاء المحادثة", input_placeholder: "اسأل أي شيء عن SFS College...", send: "إرسال", choose_language: "اختر اللغة", cancel: "إلغاء", welcome: "مرحبًا بك في SFS Smart Bot! كيف يمكنني مساعدتك اليوم؟", book_appointment_title: "حجز موعد", meeting_question: "كيف ترغب في اللقاء؟", online_meeting: "اجتماع عبر الإنترنت", campus_visit: "زيارة الحرم", submit_request: "إرسال الطلب" },
  ja: { ...baseText, quick_actions: "クイック操作", admissions: "入学", courses: "コース", departments: "学科", placements: "就職支援", hostel: "寮", library: "図書館", facilities: "施設", campus: "キャンパス", location: "所在地", contact: "連絡先", tagline: "SFS College のスマートガイド", online: "オンライン", book_appointment: "予約する", end_chat: "チャット終了", input_placeholder: "SFS College について質問してください...", send: "送信", choose_language: "言語を選択", cancel: "キャンセル", welcome: "SFS Smart Bot へようこそ。本日はどのようにお手伝いできますか？", book_appointment_title: "予約する", meeting_question: "どのように面談しますか？", online_meeting: "オンライン面談", campus_visit: "キャンパス訪問", submit_request: "リクエスト送信" }
};

const languageGroups = [
  {
    key: "indian_languages",
    languages: [
      { code: "en", name: "English", native_name: "English" },
      { code: "hi", name: "Hindi", native_name: "हिन्दी" },
      { code: "kn", name: "Kannada", native_name: "ಕನ್ನಡ" },
      { code: "ta", name: "Tamil", native_name: "தமிழ்" },
      { code: "te", name: "Telugu", native_name: "తెలుగు" },
      { code: "ml", name: "Malayalam", native_name: "മലയാളം" },
      { code: "mr", name: "Marathi", native_name: "मराठी" },
      { code: "bn", name: "Bengali", native_name: "বাংলা" },
      { code: "gu", name: "Gujarati", native_name: "ગુજરાતી" },
      { code: "pa", name: "Punjabi", native_name: "ਪੰਜਾਬੀ" },
      { code: "or", name: "Odia", native_name: "ଓଡ଼ିଆ" },
      { code: "as", name: "Assamese", native_name: "অসমীয়া" },
      { code: "ur", name: "Urdu", native_name: "اردو" }
    ]
  },
  {
    key: "international_languages",
    languages: [
      { code: "es", name: "Spanish", native_name: "Español" },
      { code: "fr", name: "French", native_name: "Français" },
      { code: "de", name: "German", native_name: "Deutsch" },
      { code: "pt", name: "Portuguese", native_name: "Português" },
      { code: "it", name: "Italian", native_name: "Italiano" },
      { code: "ar", name: "Arabic", native_name: "العربية" },
      { code: "zh", name: "Chinese", native_name: "中文" },
      { code: "ja", name: "Japanese", native_name: "日本語" },
      { code: "ko", name: "Korean", native_name: "한국어" },
      { code: "ru", name: "Russian", native_name: "Русский" },
      { code: "id", name: "Indonesian", native_name: "Bahasa Indonesia" },
      { code: "tr", name: "Turkish", native_name: "Türkçe" },
      { code: "vi", name: "Vietnamese", native_name: "Tiếng Việt" },
      { code: "th", name: "Thai", native_name: "ไทย" }
    ]
  }
];

const languageMap = Object.fromEntries(languageGroups.flatMap((group) => group.languages).map((lang) => [lang.code, lang]));

const LANGUAGES = {
  en: { name: "English", native_name: "English", group: "indian" },
  hi: { name: "Hindi", native_name: "हिन्दी", group: "indian" },
  kn: { name: "Kannada", native_name: "ಕನ್ನಡ", group: "indian" },
  ta: { name: "Tamil", native_name: "தமிழ்", group: "indian" },
  te: { name: "Telugu", native_name: "తెలుగు", group: "indian" },
  ml: { name: "Malayalam", native_name: "മലയാളം", group: "indian" },
  mr: { name: "Marathi", native_name: "मराठी", group: "indian" },
  bn: { name: "Bengali", native_name: "বাংলা", group: "indian" },
  gu: { name: "Gujarati", native_name: "ગુજરાતી", group: "indian" },
  pa: { name: "Punjabi", native_name: "ਪੰਜਾਬੀ", group: "indian" },
  or: { name: "Odia", native_name: "ଓଡ଼ିଆ", group: "indian" },
  as: { name: "Assamese", native_name: "অসমীয়া", group: "indian" },
  ur: { name: "Urdu", native_name: "اردو", group: "indian" },
  es: { name: "Spanish", native_name: "Español", group: "international" },
  fr: { name: "French", native_name: "Français", group: "international" },
  de: { name: "German", native_name: "Deutsch", group: "international" },
  pt: { name: "Portuguese", native_name: "Português", group: "international" },
  it: { name: "Italian", native_name: "Italiano", group: "international" },
  ar: { name: "Arabic", native_name: "العربية", group: "international" },
  zh: { name: "Chinese", native_name: "中文", group: "international" },
  ja: { name: "Japanese", native_name: "日本語", group: "international" },
  ko: { name: "Korean", native_name: "한국어", group: "international" },
  ru: { name: "Russian", native_name: "Русский", group: "international" },
  id: { name: "Indonesian", native_name: "Bahasa Indonesia", group: "international" },
  tr: { name: "Turkish", native_name: "Türkçe", group: "international" },
  vi: { name: "Vietnamese", native_name: "Tiếng Việt", group: "international" },
  th: { name: "Thai", native_name: "ไทย", group: "international" }
};

function makeUiText(p) {
  const fieldRequired = (field) => p.required.replace("{field}", field);
  return {
    quick_actions: p.quick_actions,
    admissions: p.admissions,
    courses: p.courses,
    departments: p.departments,
    placements: p.placements,
    hostel: p.hostel,
    library: p.library,
    facilities: p.facilities,
    campus: p.campus,
    location: p.location,
    contact: p.contact,
    faq: p.faq,
    official_info: p.official_info,
    open_quick_actions: p.open_quick_actions,
    tagline: p.tagline,
    bot_status: p.bot_status,
    online: p.online,
    book_appointment: p.book_appointment,
    end_chat: p.end_chat,
    input_label: p.ask,
    input_placeholder: `${p.ask}...`,
    send: p.send,
    send_message: p.send,
    created_by: p.created_by,
    choose_language: p.choose_language,
    search_languages: p.search_languages,
    close: p.close,
    indian_languages: p.indian_languages,
    international_languages: p.international_languages,
    book_appointment_title: p.book_appointment,
    meeting_question: p.meeting_question,
    online_meeting: p.online_meeting,
    campus_visit: p.campus_visit,
    full_name: p.full_name,
    email_address: p.email_address,
    phone_number: p.phone_number,
    purpose: p.purpose,
    select_purpose: p.select_purpose,
    admission_enquiry: p.admission_enquiry,
    course_enquiry: p.course_enquiry,
    general_enquiry: p.general_enquiry,
    other: p.other,
    preferred_date: p.preferred_date,
    preferred_time: p.preferred_time,
    optional_message: p.optional_message,
    cancel: p.cancel,
    submit_request: p.submit_request,
    submitting: p.submitting,
    end_confirm_title: p.end_confirm_title,
    end_chat_confirm: p.end_chat,
    welcome: p.welcome,
    admission_process: p.admission_process,
    explore_courses: p.explore_courses,
    hostel_facilities: p.hostel_facilities,
    placement_opportunities: p.placement_opportunities,
    library_facilities: p.library_facilities,
    campus_location: p.campus_location,
    helpful_question: p.helpful_question,
    helpful: p.helpful,
    somewhat_helpful: p.somewhat_helpful,
    not_helpful: p.not_helpful,
    feedback_placeholder: p.feedback_placeholder,
    submit_feedback: p.submit_feedback,
    feedback_required: p.feedback_required,
    feedback_error: p.feedback_error,
    feedback_thanks: p.feedback_thanks,
    end_thanks: p.end_thanks,
    start_new: p.start_new,
    ai_error: p.ai_error,
    end_error: p.end_error,
    appointment_name_required: fieldRequired(p.full_name),
    appointment_email_required: p.valid_email,
    appointment_phone_required: p.valid_phone,
    appointment_date_required: p.valid_date,
    appointment_time_required: p.valid_time,
    appointment_type_required: p.valid_meeting,
    appointment_purpose_required: p.valid_purpose,
    appointment_saved: p.appointment_saved,
    online_saved: p.online_saved,
    campus_saved: p.campus_saved,
    appointment_failed: p.appointment_failed,
    official_address: p.official_address,
    open_maps: p.open_maps,
    call_now: p.call_now,
    send_email: p.send_email,
    visit_website: p.visit_website,
    copy_address: p.copy_address,
    address_copied: p.address_copied
  };
}

const UI_PACKS = {
  en: {
    quick_actions: "Quick Actions", admissions: "Admissions", courses: "Courses", departments: "Departments", placements: "Placements", hostel: "Hostel", library: "Library", facilities: "Facilities", campus: "Campus", location: "Location", contact: "Contact", faq: "FAQ",
    official_info: "Grounded in official SFS information", open_quick_actions: "Open quick actions", tagline: "Your Smart Guide to SFS College", bot_status: "Bot status", online: "Online", book_appointment: "Book Appointment", end_chat: "End Chat", ask: "Ask me anything about SFS College", send: "Send", created_by: "Created by Rishab Vishwakarma", choose_language: "Choose Language", search_languages: "Search languages", close: "Close", indian_languages: "Indian Languages", international_languages: "International Languages",
    meeting_question: "How would you like to meet?", online_meeting: "Online Meeting", campus_visit: "Campus Visit", full_name: "Full Name", email_address: "Email Address", phone_number: "Phone Number", purpose: "Purpose of Appointment", select_purpose: "Select purpose", admission_enquiry: "Admission Enquiry", course_enquiry: "Course Enquiry", general_enquiry: "General Enquiry", other: "Other", preferred_date: "Preferred Date", preferred_time: "Preferred Time", optional_message: "Optional Message", cancel: "Cancel", submit_request: "Submit Request", submitting: "Submitting...", end_confirm_title: "Are you sure you want to end this conversation?",
    welcome: "Welcome to SFS Smart Bot! How can I help you today?", admission_process: "Admission Process", explore_courses: "Explore Courses", hostel_facilities: "Hostel Facilities", placement_opportunities: "Placement Opportunities", library_facilities: "Library Facilities", campus_location: "Campus Location", helpful_question: "Was this conversation helpful?", helpful: "Helpful", somewhat_helpful: "Somewhat Helpful", not_helpful: "Not Helpful", feedback_placeholder: "Optional short feedback comment", submit_feedback: "Submit Feedback", feedback_required: "Please select a feedback option before submitting.", feedback_error: "Could not save feedback right now. Please try again.", feedback_thanks: "Thank you for your feedback. Your feedback helps improve SFS Smart Bot.", end_thanks: "Thank you for using SFS Smart Bot. We hope the conversation was helpful.", start_new: "Start New Conversation", ai_error: "The AI service is temporarily unavailable. Please try again.", end_error: "Could not end the chat right now. Please try again.",
    required: "Please enter {field}.", valid_email: "Please enter a valid email address.", valid_phone: "Please enter a valid phone number.", valid_date: "Please select a date that is not in the past.", valid_time: "Please select a preferred time.", valid_meeting: "Please choose how you would like to meet.", valid_purpose: "Please select a purpose.", appointment_saved: "Your appointment request has been recorded for this demonstration. Please contact the official SFS College office for final confirmation.", online_saved: "Your online meeting request has been recorded. Please contact the official college office for final confirmation and meeting details.", campus_saved: "Your campus visit request has been recorded. Please contact the official college office for final confirmation.", appointment_failed: "Could not save the appointment request right now. Please try again.", official_address: "Official college address", open_maps: "Open in Google Maps", call_now: "Call Now", send_email: "Send Email", visit_website: "Visit Official Website", copy_address: "Copy Address", address_copied: "Address Copied"
  },
  hi: {
    quick_actions: "त्वरित विकल्प", admissions: "प्रवेश", courses: "पाठ्यक्रम", departments: "विभाग", placements: "प्लेसमेंट", hostel: "हॉस्टल", library: "पुस्तकालय", facilities: "सुविधाएं", campus: "कैंपस", location: "स्थान", contact: "संपर्क", faq: "FAQ",
    official_info: "आधिकारिक SFS जानकारी पर आधारित", open_quick_actions: "त्वरित विकल्प खोलें", tagline: "SFS College के लिए आपका स्मार्ट मार्गदर्शक", bot_status: "बॉट स्थिति", online: "ऑनलाइन", book_appointment: "अपॉइंटमेंट बुक करें", end_chat: "चैट समाप्त करें", ask: "SFS College के बारे में कुछ भी पूछें", send: "भेजें", created_by: "Rishab Vishwakarma द्वारा निर्मित", choose_language: "भाषा चुनें", search_languages: "भाषा खोजें", close: "बंद करें", indian_languages: "भारतीय भाषाएं", international_languages: "अंतरराष्ट्रीय भाषाएं",
    meeting_question: "आप कैसे मिलना चाहेंगे?", online_meeting: "ऑनलाइन मीटिंग", campus_visit: "कैंपस विजिट", full_name: "पूरा नाम", email_address: "ईमेल पता", phone_number: "फोन नंबर", purpose: "अपॉइंटमेंट का उद्देश्य", select_purpose: "उद्देश्य चुनें", admission_enquiry: "प्रवेश पूछताछ", course_enquiry: "कोर्स पूछताछ", general_enquiry: "सामान्य पूछताछ", other: "अन्य", preferred_date: "पसंदीदा तारीख", preferred_time: "पसंदीदा समय", optional_message: "वैकल्पिक संदेश", cancel: "रद्द करें", submit_request: "अनुरोध भेजें", submitting: "भेजा जा रहा है...", end_confirm_title: "क्या आप यह बातचीत समाप्त करना चाहते हैं?",
    welcome: "SFS Smart Bot में आपका स्वागत है! आज मैं आपकी कैसे मदद कर सकता हूँ?", admission_process: "प्रवेश प्रक्रिया", explore_courses: "कोर्स देखें", hostel_facilities: "हॉस्टल सुविधाएं", placement_opportunities: "प्लेसमेंट अवसर", library_facilities: "पुस्तकालय सुविधाएं", campus_location: "कैंपस स्थान", helpful_question: "क्या यह बातचीत उपयोगी रही?", helpful: "उपयोगी", somewhat_helpful: "कुछ हद तक उपयोगी", not_helpful: "उपयोगी नहीं", feedback_placeholder: "वैकल्पिक छोटा फीडबैक", submit_feedback: "फीडबैक भेजें", feedback_required: "भेजने से पहले कृपया एक फीडबैक विकल्प चुनें।", feedback_error: "अभी फीडबैक सहेजा नहीं जा सका। कृपया फिर प्रयास करें।", feedback_thanks: "आपके फीडबैक के लिए धन्यवाद। यह SFS Smart Bot को बेहतर बनाने में मदद करता है।", end_thanks: "SFS Smart Bot का उपयोग करने के लिए धन्यवाद। हमें आशा है कि बातचीत उपयोगी रही।", start_new: "नई बातचीत शुरू करें", ai_error: "AI सेवा अस्थायी रूप से उपलब्ध नहीं है। कृपया फिर से प्रयास करें।", end_error: "अभी चैट समाप्त नहीं हो सकी। कृपया फिर प्रयास करें।",
    required: "कृपया {field} दर्ज करें।", valid_email: "कृपया सही ईमेल पता दर्ज करें।", valid_phone: "कृपया सही फोन नंबर दर्ज करें।", valid_date: "कृपया आज या भविष्य की तारीख चुनें।", valid_time: "कृपया पसंदीदा समय चुनें।", valid_meeting: "कृपया मिलने का तरीका चुनें।", valid_purpose: "कृपया उद्देश्य चुनें।", appointment_saved: "आपका अपॉइंटमेंट अनुरोध इस प्रदर्शन के लिए दर्ज कर लिया गया है। अंतिम पुष्टि के लिए कृपया आधिकारिक SFS College कार्यालय से संपर्क करें।", online_saved: "आपका ऑनलाइन मीटिंग अनुरोध दर्ज कर लिया गया है। अंतिम पुष्टि और मीटिंग विवरण के लिए कृपया आधिकारिक कॉलेज कार्यालय से संपर्क करें।", campus_saved: "आपका कैंपस विजिट अनुरोध दर्ज कर लिया गया है। अंतिम पुष्टि के लिए कृपया आधिकारिक कॉलेज कार्यालय से संपर्क करें।", appointment_failed: "अभी अपॉइंटमेंट अनुरोध सहेजा नहीं जा सका। कृपया फिर प्रयास करें।", official_address: "आधिकारिक कॉलेज पता", open_maps: "Google Maps में खोलें", call_now: "अभी कॉल करें", send_email: "ईमेल भेजें", visit_website: "आधिकारिक वेबसाइट देखें", copy_address: "पता कॉपी करें", address_copied: "पता कॉपी हुआ"
  },
  kn: {
    quick_actions: "ತ್ವರಿತ ಆಯ್ಕೆಗಳು", admissions: "ಪ್ರವೇಶಗಳು", courses: "ಕೋರ್ಸ್‌ಗಳು", departments: "ವಿಭಾಗಗಳು", placements: "ಪ್ಲೇಸ್‌ಮೆಂಟ್‌ಗಳು", hostel: "ಹಾಸ್ಟೆಲ್", library: "ಗ್ರಂಥಾಲಯ", facilities: "ಸೌಲಭ್ಯಗಳು", campus: "ಕ್ಯಾಂಪಸ್", location: "ಸ್ಥಳ", contact: "ಸಂಪರ್ಕ", faq: "FAQ",
    official_info: "ಅಧಿಕೃತ SFS ಮಾಹಿತಿಯ ಆಧಾರಿತ", open_quick_actions: "ತ್ವರಿತ ಆಯ್ಕೆಗಳನ್ನು ತೆರೆಯಿರಿ", tagline: "SFS College ಗಾಗಿ ನಿಮ್ಮ ಸ್ಮಾರ್ಟ್ ಮಾರ್ಗದರ್ಶಿ", bot_status: "ಬಾಟ್ ಸ್ಥಿತಿ", online: "ಆನ್‌ಲೈನ್", book_appointment: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕ್ ಮಾಡಿ", end_chat: "ಚಾಟ್ ಮುಗಿಸಿ", ask: "SFS College ಬಗ್ಗೆ ಏನಾದರೂ ಕೇಳಿ", send: "ಕಳುಹಿಸಿ", created_by: "Rishab Vishwakarma ರಚಿಸಿದ್ದಾರೆ", choose_language: "ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ", search_languages: "ಭಾಷೆಗಳನ್ನು ಹುಡುಕಿ", close: "ಮುಚ್ಚಿ", indian_languages: "ಭಾರತೀಯ ಭಾಷೆಗಳು", international_languages: "ಅಂತರರಾಷ್ಟ್ರೀಯ ಭಾಷೆಗಳು",
    meeting_question: "ನೀವು ಹೇಗೆ ಭೇಟಿಯಾಗಲು ಬಯಸುತ್ತೀರಿ?", online_meeting: "ಆನ್‌ಲೈನ್ ಸಭೆ", campus_visit: "ಕ್ಯಾಂಪಸ್ ಭೇಟಿ", full_name: "ಪೂರ್ಣ ಹೆಸರು", email_address: "ಇಮೇಲ್ ವಿಳಾಸ", phone_number: "ಫೋನ್ ಸಂಖ್ಯೆ", purpose: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಉದ್ದೇಶ", select_purpose: "ಉದ್ದೇಶ ಆಯ್ಕೆಮಾಡಿ", admission_enquiry: "ಪ್ರವೇಶ ವಿಚಾರಣೆ", course_enquiry: "ಕೋರ್ಸ್ ವಿಚಾರಣೆ", general_enquiry: "ಸಾಮಾನ್ಯ ವಿಚಾರಣೆ", other: "ಇತರೆ", preferred_date: "ಆದ್ಯತೆಯ ದಿನಾಂಕ", preferred_time: "ಆದ್ಯತೆಯ ಸಮಯ", optional_message: "ಐಚ್ಛಿಕ ಸಂದೇಶ", cancel: "ರದ್ದುಮಾಡಿ", submit_request: "ವಿನಂತಿ ಸಲ್ಲಿಸಿ", submitting: "ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...", end_confirm_title: "ಈ ಸಂಭಾಷಣೆಯನ್ನು ಮುಗಿಸಲು ಖಚಿತವೇ?",
    welcome: "SFS Smart Bot ಗೆ ಸ್ವಾಗತ! ಇಂದು ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?", admission_process: "ಪ್ರವೇಶ ಪ್ರಕ್ರಿಯೆ", explore_courses: "ಕೋರ್ಸ್‌ಗಳನ್ನು ನೋಡಿ", hostel_facilities: "ಹಾಸ್ಟೆಲ್ ಸೌಲಭ್ಯಗಳು", placement_opportunities: "ಪ್ಲೇಸ್‌ಮೆಂಟ್ ಅವಕಾಶಗಳು", library_facilities: "ಗ್ರಂಥಾಲಯ ಸೌಲಭ್ಯಗಳು", campus_location: "ಕ್ಯಾಂಪಸ್ ಸ್ಥಳ", helpful_question: "ಈ ಸಂಭಾಷಣೆ ಸಹಾಯಕವಾಗಿತ್ತೇ?", helpful: "ಸಹಾಯಕ", somewhat_helpful: "ಸ್ವಲ್ಪ ಸಹಾಯಕ", not_helpful: "ಸಹಾಯಕವಲ್ಲ", feedback_placeholder: "ಐಚ್ಛಿಕ ಚಿಕ್ಕ ಪ್ರತಿಕ್ರಿಯೆ", submit_feedback: "ಪ್ರತಿಕ್ರಿಯೆ ಕಳುಹಿಸಿ", feedback_required: "ಸಲ್ಲಿಸುವ ಮೊದಲು ಪ್ರತಿಕ್ರಿಯೆ ಆಯ್ಕೆಮಾಡಿ.", feedback_error: "ಈಗ ಪ್ರತಿಕ್ರಿಯೆ ಉಳಿಸಲಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.", feedback_thanks: "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಗೆ ಧನ್ಯವಾದಗಳು. ಇದು SFS Smart Bot ಸುಧಾರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.", end_thanks: "SFS Smart Bot ಬಳಸಿದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು. ಸಂಭಾಷಣೆ ಉಪಯುಕ್ತವಾಗಿತ್ತು ಎಂದು ಆಶಿಸುತ್ತೇವೆ.", start_new: "ಹೊಸ ಸಂಭಾಷಣೆ ಪ್ರಾರಂಭಿಸಿ", ai_error: "AI ಸೇವೆ ತಾತ್ಕಾಲಿಕವಾಗಿ ಲಭ್ಯವಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.", end_error: "ಈಗ ಚಾಟ್ ಮುಗಿಸಲಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    required: "ದಯವಿಟ್ಟು {field} ನಮೂದಿಸಿ.", valid_email: "ಸರಿಯಾದ ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ.", valid_phone: "ಸರಿಯಾದ ಫೋನ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.", valid_date: "ಹಿಂದಿನ ದಿನಾಂಕವಲ್ಲದ ದಿನಾಂಕ ಆಯ್ಕೆಮಾಡಿ.", valid_time: "ಆದ್ಯತೆಯ ಸಮಯ ಆಯ್ಕೆಮಾಡಿ.", valid_meeting: "ನೀವು ಹೇಗೆ ಭೇಟಿಯಾಗಲು ಬಯಸುತ್ತೀರಿ ಆಯ್ಕೆಮಾಡಿ.", valid_purpose: "ದಯವಿಟ್ಟು ಉದ್ದೇಶ ಆಯ್ಕೆಮಾಡಿ.", appointment_saved: "ನಿಮ್ಮ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ವಿನಂತಿ ಈ ಪ್ರದರ್ಶನಕ್ಕಾಗಿ ದಾಖಲಿಸಲಾಗಿದೆ. ಅಂತಿಮ ದೃಢೀಕರಣಕ್ಕಾಗಿ ಅಧಿಕೃತ SFS College ಕಚೇರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.", online_saved: "ನಿಮ್ಮ ಆನ್‌ಲೈನ್ ಸಭೆ ವಿನಂತಿ ದಾಖಲಿಸಲಾಗಿದೆ. ಅಂತಿಮ ದೃಢೀಕರಣ ಮತ್ತು ಸಭೆ ವಿವರಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಕಾಲೇಜು ಕಚೇರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.", campus_saved: "ನಿಮ್ಮ ಕ್ಯಾಂಪಸ್ ಭೇಟಿ ವಿನಂತಿ ದಾಖಲಿಸಲಾಗಿದೆ. ಅಂತಿಮ ದೃಢೀಕರಣಕ್ಕಾಗಿ ಅಧಿಕೃತ ಕಾಲೇಜು ಕಚೇರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.", appointment_failed: "ಈಗ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ವಿನಂತಿ ಉಳಿಸಲಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.", official_address: "ಅಧಿಕೃತ ಕಾಲೇಜು ವಿಳಾಸ", open_maps: "Google Maps ನಲ್ಲಿ ತೆರೆಯಿರಿ", call_now: "ಈಗ ಕರೆ ಮಾಡಿ", send_email: "ಇಮೇಲ್ ಕಳುಹಿಸಿ", visit_website: "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ನೋಡಿ", copy_address: "ವಿಳಾಸ ನಕಲಿಸಿ", address_copied: "ವಿಳಾಸ ನಕಲಿಸಲಾಗಿದೆ"
  },
  ta: {
    quick_actions: "விரைவு செயல்கள்", admissions: "சேர்க்கை", courses: "பாடநெறிகள்", departments: "துறைகள்", placements: "வேலைவாய்ப்பு", hostel: "விடுதி", library: "நூலகம்", facilities: "வசதிகள்", campus: "கேம்பஸ்", location: "இடம்", contact: "தொடர்பு", faq: "FAQ",
    official_info: "அதிகாரப்பூர்வ SFS தகவலின் அடிப்படையில்", open_quick_actions: "விரைவு செயல்களைத் திற", tagline: "SFS College க்கான உங்கள் ஸ்மார்ட் வழிகாட்டி", bot_status: "பாட் நிலை", online: "ஆன்லைன்", book_appointment: "நேரம் பதிவு செய்யவும்", end_chat: "அரட்டை முடி", ask: "SFS College பற்றி எதையும் கேளுங்கள்", send: "அனுப்பு", created_by: "Rishab Vishwakarma உருவாக்கியது", choose_language: "மொழியைத் தேர்வு செய்க", search_languages: "மொழிகளைத் தேடுக", close: "மூடு", indian_languages: "இந்திய மொழிகள்", international_languages: "சர்வதேச மொழிகள்",
    meeting_question: "எப்படி சந்திக்க விரும்புகிறீர்கள்?", online_meeting: "ஆன்லைன் சந்திப்பு", campus_visit: "கேம்பஸ் வருகை", full_name: "முழு பெயர்", email_address: "மின்னஞ்சல் முகவரி", phone_number: "தொலைபேசி எண்", purpose: "நேரத்தின் நோக்கம்", select_purpose: "நோக்கத்தைத் தேர்வு செய்க", admission_enquiry: "சேர்க்கை விசாரணை", course_enquiry: "பாடநெறி விசாரணை", general_enquiry: "பொது விசாரணை", other: "மற்றவை", preferred_date: "விருப்ப தேதி", preferred_time: "விருப்ப நேரம்", optional_message: "விருப்ப செய்தி", cancel: "ரத்து", submit_request: "கோரிக்கை அனுப்பு", submitting: "அனுப்பப்படுகிறது...", end_confirm_title: "இந்த உரையாடலை முடிக்க விரும்புகிறீர்களா?",
    welcome: "SFS Smart Bot க்கு வரவேற்கிறோம்! இன்று நான் எப்படி உதவலாம்?", admission_process: "சேர்க்கை செயல்முறை", explore_courses: "பாடநெறிகளைப் பாருங்கள்", hostel_facilities: "விடுதி வசதிகள்", placement_opportunities: "வேலைவாய்ப்பு வாய்ப்புகள்", library_facilities: "நூலக வசதிகள்", campus_location: "கேம்பஸ் இடம்", helpful_question: "இந்த உரையாடல் பயனுள்ளதாக இருந்ததா?", helpful: "பயனுள்ளது", somewhat_helpful: "சற்றே பயனுள்ளது", not_helpful: "பயனில்லை", feedback_placeholder: "விருப்ப குறுகிய கருத்து", submit_feedback: "கருத்தை அனுப்பு", feedback_required: "அனுப்பும் முன் ஒரு கருத்து விருப்பத்தைத் தேர்வு செய்யவும்.", feedback_error: "இப்போது கருத்தை சேமிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.", feedback_thanks: "உங்கள் கருத்துக்கு நன்றி. இது SFS Smart Bot ஐ மேம்படுத்த உதவுகிறது.", end_thanks: "SFS Smart Bot பயன்படுத்தியதற்கு நன்றி. உரையாடல் பயனுள்ளதாக இருந்தது என நம்புகிறோம்.", start_new: "புதிய உரையாடலை தொடங்கு", ai_error: "AI சேவை தற்காலிகமாக கிடைக்கவில்லை. மீண்டும் முயற்சிக்கவும்.", end_error: "இப்போது அரட்டையை முடிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    required: "தயவுசெய்து {field} உள்ளிடவும்.", valid_email: "சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.", valid_phone: "சரியான தொலைபேசி எண்ணை உள்ளிடவும்.", valid_date: "கடந்த தேதியல்லாத தேதியைத் தேர்வு செய்யவும்.", valid_time: "விருப்ப நேரத்தைத் தேர்வு செய்யவும்.", valid_meeting: "எப்படி சந்திக்க விரும்புகிறீர்கள் என்பதைத் தேர்வு செய்யவும்.", valid_purpose: "நோக்கத்தைத் தேர்வு செய்யவும்.", appointment_saved: "உங்கள் நேரக் கோரிக்கை இந்த காட்சிக்காக பதிவு செய்யப்பட்டுள்ளது. இறுதி உறுதிப்படுத்தலுக்கு அதிகாரப்பூர்வ SFS College அலுவலகத்தை தொடர்பு கொள்ளவும்.", online_saved: "உங்கள் ஆன்லைன் சந்திப்பு கோரிக்கை பதிவு செய்யப்பட்டுள்ளது. இறுதி உறுதிப்படுத்தல் மற்றும் சந்திப்பு விவரங்களுக்கு அதிகாரப்பூர்வ கல்லூரி அலுவலகத்தை தொடர்பு கொள்ளவும்.", campus_saved: "உங்கள் கேம்பஸ் வருகை கோரிக்கை பதிவு செய்யப்பட்டுள்ளது. இறுதி உறுதிப்படுத்தலுக்கு அதிகாரப்பூர்வ கல்லூரி அலுவலகத்தை தொடர்பு கொள்ளவும்.", appointment_failed: "இப்போது நேரக் கோரிக்கையை சேமிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.", official_address: "அதிகாரப்பூர்வ கல்லூரி முகவரி", open_maps: "Google Maps இல் திற", call_now: "இப்போது அழைக்கவும்", send_email: "மின்னஞ்சல் அனுப்பு", visit_website: "அதிகாரப்பூர்வ இணையதளத்தைப் பார்க்கவும்", copy_address: "முகவரியை நகலெடு", address_copied: "முகவரி நகலெடுக்கப்பட்டது"
  },
  te: {
    quick_actions: "త్వరిత చర్యలు", admissions: "ప్రవేశాలు", courses: "కోర్సులు", departments: "విభాగాలు", placements: "ప్లేస్‌మెంట్లు", hostel: "హాస్టల్", library: "లైబ్రరీ", facilities: "సౌకర్యాలు", campus: "క్యాంపస్", location: "స్థానం", contact: "సంప్రదింపు", faq: "FAQ",
    official_info: "అధికారిక SFS సమాచారంపై ఆధారితం", open_quick_actions: "త్వరిత చర్యలు తెరవండి", tagline: "SFS College కోసం మీ స్మార్ట్ గైడ్", bot_status: "బాట్ స్థితి", online: "ఆన్‌లైన్", book_appointment: "అపాయింట్‌మెంట్ బుక్ చేయండి", end_chat: "చాట్ ముగించు", ask: "SFS College గురించి ఏదైనా అడగండి", send: "పంపండి", created_by: "Rishab Vishwakarma రూపొందించారు", choose_language: "భాష ఎంచుకోండి", search_languages: "భాషలు వెతకండి", close: "మూసివేయి", indian_languages: "భారతీయ భాషలు", international_languages: "అంతర్జాతీయ భాషలు",
    meeting_question: "మీరు ఎలా కలవాలనుకుంటున్నారు?", online_meeting: "ఆన్‌లైన్ మీటింగ్", campus_visit: "క్యాంపస్ విజిట్", full_name: "పూర్తి పేరు", email_address: "ఇమెయిల్ చిరునామా", phone_number: "ఫోన్ నంబర్", purpose: "అపాయింట్‌మెంట్ ఉద్దేశ్యం", select_purpose: "ఉద్దేశ్యం ఎంచుకోండి", admission_enquiry: "ప్రవేశ విచారణ", course_enquiry: "కోర్సు విచారణ", general_enquiry: "సాధారణ విచారణ", other: "ఇతర", preferred_date: "ఇష్టమైన తేదీ", preferred_time: "ఇష్టమైన సమయం", optional_message: "ఐచ్ఛిక సందేశం", cancel: "రద్దు", submit_request: "అభ్యర్థన పంపండి", submitting: "పంపుతోంది...", end_confirm_title: "ఈ సంభాషణను ముగించాలనుకుంటున్నారా?",
    welcome: "SFS Smart Bot కు స్వాగతం! నేను ఎలా సహాయం చేయగలను?", admission_process: "ప్రవేశ ప్రక్రియ", explore_courses: "కోర్సులను చూడండి", hostel_facilities: "హాస్టల్ సౌకర్యాలు", placement_opportunities: "ప్లేస్‌మెంట్ అవకాశాలు", library_facilities: "లైబ్రరీ సౌకర్యాలు", campus_location: "క్యాంపస్ స్థానం", helpful_question: "ఈ సంభాషణ సహాయకరంగా ఉందా?", helpful: "సహాయకరం", somewhat_helpful: "కొంత సహాయకరం", not_helpful: "సహాయకరం కాదు", feedback_placeholder: "ఐచ్ఛిక చిన్న అభిప్రాయం", submit_feedback: "అభిప్రాయం పంపండి", feedback_required: "పంపించే ముందు ఒక అభిప్రాయం ఎంపికను ఎంచుకోండి.", feedback_error: "ఇప్పుడు అభిప్రాయం సేవ్ చేయలేకపోయాం. మళ్లీ ప్రయత్నించండి.", feedback_thanks: "మీ అభిప్రాయానికి ధన్యవాదాలు. ఇది SFS Smart Bot మెరుగుపరచడంలో సహాయపడుతుంది.", end_thanks: "SFS Smart Bot ఉపయోగించినందుకు ధన్యవాదాలు. సంభాషణ ఉపయోగకరంగా ఉందని ఆశిస్తున్నాం.", start_new: "కొత్త సంభాషణ ప్రారంభించండి", ai_error: "AI సేవ తాత్కాలికంగా అందుబాటులో లేదు. మళ్లీ ప్రయత్నించండి.", end_error: "ఇప్పుడు చాట్ ముగించలేకపోయాం. మళ్లీ ప్రయత్నించండి.",
    required: "దయచేసి {field} నమోదు చేయండి.", valid_email: "సరైన ఇమెయిల్ చిరునామా నమోదు చేయండి.", valid_phone: "సరైన ఫోన్ నంబర్ నమోదు చేయండి.", valid_date: "గత తేదీ కాని తేదీ ఎంచుకోండి.", valid_time: "ఇష్టమైన సమయం ఎంచుకోండి.", valid_meeting: "మీరు ఎలా కలవాలనుకుంటున్నారో ఎంచుకోండి.", valid_purpose: "ఉద్దేశ్యం ఎంచుకోండి.", appointment_saved: "మీ అపాయింట్‌మెంట్ అభ్యర్థన ఈ డెమో కోసం నమోదు చేయబడింది. తుది నిర్ధారణ కోసం అధికారిక SFS College కార్యాలయాన్ని సంప్రదించండి.", online_saved: "మీ ఆన్‌లైన్ మీటింగ్ అభ్యర్థన నమోదు చేయబడింది. తుది నిర్ధారణ మరియు మీటింగ్ వివరాల కోసం అధికారిక కళాశాల కార్యాలయాన్ని సంప్రదించండి.", campus_saved: "మీ క్యాంపస్ విజిట్ అభ్యర్థన నమోదు చేయబడింది. తుది నిర్ధారణ కోసం అధికారిక కళాశాల కార్యాలయాన్ని సంప్రదించండి.", appointment_failed: "ఇప్పుడు అపాయింట్‌మెంట్ అభ్యర్థన సేవ్ చేయలేకపోయాం. మళ్లీ ప్రయత్నించండి.", official_address: "అధికారిక కళాశాల చిరునామా", open_maps: "Google Maps లో తెరవండి", call_now: "ఇప్పుడు కాల్ చేయండి", send_email: "ఇమెయిల్ పంపండి", visit_website: "అధికారిక వెబ్‌సైట్ చూడండి", copy_address: "చిరునామా కాపీ చేయండి", address_copied: "చిరునామా కాపీ అయింది"
  },
  ml: {
    quick_actions: "വേഗത്തിലുള്ള പ്രവർത്തനങ്ങൾ", admissions: "പ്രവേശനം", courses: "കോഴ്സുകൾ", departments: "വകുപ്പുകൾ", placements: "പ്ലേസ്‌മെന്റ്", hostel: "ഹോസ്റ്റൽ", library: "ലൈബ്രറി", facilities: "സൗകര്യങ്ങൾ", campus: "ക്യാമ്പസ്", location: "സ്ഥലം", contact: "ബന്ധപ്പെടുക", faq: "FAQ",
    official_info: "ഔദ്യോഗിക SFS വിവരങ്ങളെ അടിസ്ഥാനമാക്കി", open_quick_actions: "വേഗ പ്രവർത്തനങ്ങൾ തുറക്കുക", tagline: "SFS College നുള്ള നിങ്ങളുടെ സ്മാർട്ട് ഗൈഡ്", bot_status: "ബോട്ട് നില", online: "ഓൺലൈൻ", book_appointment: "അപ്പോയിന്റ്മെന്റ് ബുക്ക് ചെയ്യുക", end_chat: "ചാറ്റ് അവസാനിപ്പിക്കുക", ask: "SFS College നെക്കുറിച്ച് എന്തും ചോദിക്കൂ", send: "അയയ്ക്കുക", created_by: "Rishab Vishwakarma സൃഷ്ടിച്ചത്", choose_language: "ഭാഷ തിരഞ്ഞെടുക്കുക", search_languages: "ഭാഷകൾ തിരയുക", close: "അടയ്ക്കുക", indian_languages: "ഇന്ത്യൻ ഭാഷകൾ", international_languages: "അന്താരാഷ്ട്ര ഭാഷകൾ",
    meeting_question: "എങ്ങനെ കാണാൻ ആഗ്രഹിക്കുന്നു?", online_meeting: "ഓൺലൈൻ മീറ്റിംഗ്", campus_visit: "ക്യാമ്പസ് സന്ദർശനം", full_name: "പൂർണ്ണ പേര്", email_address: "ഇമെയിൽ വിലാസം", phone_number: "ഫോൺ നമ്പർ", purpose: "അപ്പോയിന്റ്മെന്റ് ഉദ്ദേശ്യം", select_purpose: "ഉദ്ദേശ്യം തിരഞ്ഞെടുക്കുക", admission_enquiry: "പ്രവേശന അന്വേഷണം", course_enquiry: "കോഴ്സ് അന്വേഷണം", general_enquiry: "സാമാന്യ അന്വേഷണം", other: "മറ്റുള്ളവ", preferred_date: "തിരഞ്ഞെടുത്ത തീയതി", preferred_time: "തിരഞ്ഞെടുത്ത സമയം", optional_message: "ഐച്ഛിക സന്ദേശം", cancel: "റദ്ദാക്കുക", submit_request: "അഭ്യർത്ഥന അയയ്ക്കുക", submitting: "അയയ്ക്കുന്നു...", end_confirm_title: "ഈ സംഭാഷണം അവസാനിപ്പിക്കണോ?",
    welcome: "SFS Smart Bot ലേക്ക് സ്വാഗതം! ഞാൻ എങ്ങനെ സഹായിക്കാം?", admission_process: "പ്രവേശന പ്രക്രിയ", explore_courses: "കോഴ്സുകൾ കാണുക", hostel_facilities: "ഹോസ്റ്റൽ സൗകര്യങ്ങൾ", placement_opportunities: "പ്ലേസ്‌മെന്റ് അവസരങ്ങൾ", library_facilities: "ലൈബ്രറി സൗകര്യങ്ങൾ", campus_location: "ക്യാമ്പസ് സ്ഥലം", helpful_question: "ഈ സംഭാഷണം സഹായകരമായിരുന്നോ?", helpful: "സഹായകരം", somewhat_helpful: "ഒരളവുവരെ സഹായകരം", not_helpful: "സഹായകരമല്ല", feedback_placeholder: "ഐച്ഛിക ചെറിയ അഭിപ്രായം", submit_feedback: "അഭിപ്രായം അയയ്ക്കുക", feedback_required: "അയയ്ക്കുന്നതിന് മുമ്പ് ഒരു അഭിപ്രായ ഓപ്ഷൻ തിരഞ്ഞെടുക്കുക.", feedback_error: "ഇപ്പോൾ അഭിപ്രായം സംരക്ഷിക്കാൻ കഴിഞ്ഞില്ല. വീണ്ടും ശ്രമിക്കുക.", feedback_thanks: "നിങ്ങളുടെ അഭിപ്രായത്തിന് നന്ദി. ഇത് SFS Smart Bot മെച്ചപ്പെടുത്താൻ സഹായിക്കുന്നു.", end_thanks: "SFS Smart Bot ഉപയോഗിച്ചതിന് നന്ദി. സംഭാഷണം ഉപകാരപ്രദമായിരുന്നെന്ന് ഞങ്ങൾ പ്രതീക്ഷിക്കുന്നു.", start_new: "പുതിയ സംഭാഷണം ആരംഭിക്കുക", ai_error: "AI സേവനം താൽക്കാലികമായി ലഭ്യമല്ല. വീണ്ടും ശ്രമിക്കുക.", end_error: "ഇപ്പോൾ ചാറ്റ് അവസാനിപ്പിക്കാൻ കഴിഞ്ഞില്ല. വീണ്ടും ശ്രമിക്കുക.",
    required: "ദയവായി {field} നൽകുക.", valid_email: "ശരിയായ ഇമെയിൽ വിലാസം നൽകുക.", valid_phone: "ശരിയായ ഫോൺ നമ്പർ നൽകുക.", valid_date: "കഴിഞ്ഞ തീയതിയല്ലാത്ത തീയതി തിരഞ്ഞെടുക്കുക.", valid_time: "തിരഞ്ഞെടുത്ത സമയം നൽകുക.", valid_meeting: "എങ്ങനെ കാണണമെന്ന് തിരഞ്ഞെടുക്കുക.", valid_purpose: "ഉദ്ദേശ്യം തിരഞ്ഞെടുക്കുക.", appointment_saved: "നിങ്ങളുടെ അപ്പോയിന്റ്മെന്റ് അഭ്യർത്ഥന ഈ ഡെമോയ്ക്ക് രേഖപ്പെടുത്തി. അന്തിമ സ്ഥിരീകരണത്തിന് ഔദ്യോഗിക SFS College ഓഫീസുമായി ബന്ധപ്പെടുക.", online_saved: "നിങ്ങളുടെ ഓൺലൈൻ മീറ്റിംഗ് അഭ്യർത്ഥന രേഖപ്പെടുത്തി. അന്തിമ സ്ഥിരീകരണത്തിനും മീറ്റിംഗ് വിവരങ്ങൾക്കും ഔദ്യോഗിക കോളേജ് ഓഫീസുമായി ബന്ധപ്പെടുക.", campus_saved: "നിങ്ങളുടെ ക്യാമ്പസ് സന്ദർശന അഭ്യർത്ഥന രേഖപ്പെടുത്തി. അന്തിമ സ്ഥിരീകരണത്തിന് ഔദ്യോഗിക കോളേജ് ഓഫീസുമായി ബന്ധപ്പെടുക.", appointment_failed: "ഇപ്പോൾ അപ്പോയിന്റ്മെന്റ് അഭ്യർത്ഥന സംരക്ഷിക്കാൻ കഴിഞ്ഞില്ല. വീണ്ടും ശ്രമിക്കുക.", official_address: "ഔദ്യോഗിക കോളേജ് വിലാസം", open_maps: "Google Maps ൽ തുറക്കുക", call_now: "ഇപ്പോൾ വിളിക്കുക", send_email: "ഇമെയിൽ അയയ്ക്കുക", visit_website: "ഔദ്യോഗിക വെബ്സൈറ്റ് സന്ദർശിക്കുക", copy_address: "വിലാസം പകർത്തുക", address_copied: "വിലാസം പകർത്തി"
  }
};

const PACK_ALIASES = {
  mr: { base: "hi", quick_actions: "जलद पर्याय", admissions: "प्रवेश", courses: "अभ्यासक्रम", departments: "विभाग", placements: "प्लेसमेंट", hostel: "वसतिगृह", library: "ग्रंथालय", facilities: "सुविधा", campus: "कॅम्पस", location: "स्थान", contact: "संपर्क", tagline: "SFS College साठी तुमचा स्मार्ट मार्गदर्शक", ask: "SFS College बद्दल काहीही विचारा", welcome: "SFS Smart Bot मध्ये स्वागत! मी कशी मदत करू शकतो?", choose_language: "भाषा निवडा", send: "पाठवा", cancel: "रद्द करा" },
  bn: { base: "hi", quick_actions: "দ্রুত বিকল্প", admissions: "ভর্তি", courses: "কোর্স", departments: "বিভাগ", placements: "প্লেসমেন্ট", hostel: "হোস্টেল", library: "লাইব্রেরি", facilities: "সুবিধা", campus: "ক্যাম্পাস", location: "অবস্থান", contact: "যোগাযোগ", tagline: "SFS College এর জন্য আপনার স্মার্ট গাইড", ask: "SFS College সম্পর্কে কিছু জিজ্ঞাসা করুন", welcome: "SFS Smart Bot-এ স্বাগতম! আমি কীভাবে সাহায্য করতে পারি?", choose_language: "ভাষা নির্বাচন করুন", send: "পাঠান", cancel: "বাতিল" },
  gu: { base: "hi", quick_actions: "ઝડપી વિકલ્પો", admissions: "પ્રવેશ", courses: "કોર્સ", departments: "વિભાગો", placements: "પ્લેસમેન્ટ", hostel: "હોસ્ટેલ", library: "લાઇબ્રેરી", facilities: "સુવિધાઓ", campus: "કેમ્પસ", location: "સ્થાન", contact: "સંપર્ક", tagline: "SFS College માટે તમારો સ્માર્ટ માર્ગદર્શક", ask: "SFS College વિશે કંઈપણ પૂછો", welcome: "SFS Smart Bot માં સ્વાગત છે! હું કેવી રીતે મદદ કરી શકું?", choose_language: "ભાષા પસંદ કરો", send: "મોકલો", cancel: "રદ કરો" },
  pa: { base: "hi", quick_actions: "ਤੁਰੰਤ ਵਿਕਲਪ", admissions: "ਦਾਖਲਾ", courses: "ਕੋਰਸ", departments: "ਵਿਭਾਗ", placements: "ਪਲੇਸਮੈਂਟ", hostel: "ਹੋਸਟਲ", library: "ਲਾਇਬ੍ਰੇਰੀ", facilities: "ਸਹੂਲਤਾਂ", campus: "ਕੈਂਪਸ", location: "ਸਥਾਨ", contact: "ਸੰਪਰਕ", tagline: "SFS College ਲਈ ਤੁਹਾਡਾ ਸਮਾਰਟ ਗਾਈਡ", ask: "SFS College ਬਾਰੇ ਕੁਝ ਵੀ ਪੁੱਛੋ", welcome: "SFS Smart Bot ਵਿੱਚ ਸੁਆਗਤ ਹੈ! ਮੈਂ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?", choose_language: "ਭਾਸ਼ਾ ਚੁਣੋ", send: "ਭੇਜੋ", cancel: "ਰੱਦ ਕਰੋ" },
  or: { base: "hi", quick_actions: "ତ୍ୱରିତ ବିକଳ୍ପ", admissions: "ଭର୍ତ୍ତି", courses: "କୋର୍ସ", departments: "ବିଭାଗ", placements: "ପ୍ଲେସମେଣ୍ଟ", hostel: "ହୋଷ୍ଟେଲ", library: "ଲାଇବ୍ରେରୀ", facilities: "ସୁବିଧା", campus: "କ୍ୟାମ୍ପସ", location: "ଅବସ୍ଥାନ", contact: "ଯୋଗାଯୋଗ", tagline: "SFS College ପାଇଁ ଆପଣଙ୍କ ସ୍ମାର୍ଟ ଗାଇଡ୍", ask: "SFS College ବିଷୟରେ କିଛି ପଚାରନ୍ତୁ", welcome: "SFS Smart Bot କୁ ସ୍ୱାଗତ! ମୁଁ କିପରି ସହାୟତା କରିପାରିବି?", choose_language: "ଭାଷା ବାଛନ୍ତୁ", send: "ପଠାନ୍ତୁ", cancel: "ବାତିଲ" },
  as: { base: "hi", quick_actions: "দ্ৰুত বিকল্প", admissions: "ভৰ্তি", courses: "পাঠ্যক্ৰম", departments: "বিভাগ", placements: "প্লেচমেণ্ট", hostel: "হোষ্টেল", library: "লাইব্ৰেৰী", facilities: "সুবিধা", campus: "কেম্পাছ", location: "স্থান", contact: "যোগাযোগ", tagline: "SFS College ৰ বাবে আপোনাৰ স্মাৰ্ট গাইড", ask: "SFS College সম্পৰ্কে যিকোনো প্ৰশ্ন কৰক", welcome: "SFS Smart Bot লৈ স্বাগতম! মই কেনেকৈ সহায় কৰিব পাৰোঁ?", choose_language: "ভাষা বাছনি কৰক", send: "পঠাওক", cancel: "বাতিল" },
  ur: { base: "hi", quick_actions: "فوری اختیارات", admissions: "داخلہ", courses: "کورسز", departments: "شعبے", placements: "پلیسمنٹ", hostel: "ہاسٹل", library: "لائبریری", facilities: "سہولیات", campus: "کیمپس", location: "مقام", contact: "رابطہ", tagline: "SFS College کے لیے آپ کا سمارٹ گائیڈ", ask: "SFS College کے بارے میں کچھ بھی پوچھیں", welcome: "SFS Smart Bot میں خوش آمدید! میں کیسے مدد کر سکتا ہوں؟", choose_language: "زبان منتخب کریں", send: "بھیجیں", cancel: "منسوخ" },
  es: { base: "en", quick_actions: "Acciones rápidas", admissions: "Admisiones", courses: "Cursos", departments: "Departamentos", placements: "Colocaciones", hostel: "Residencia", library: "Biblioteca", facilities: "Instalaciones", campus: "Campus", location: "Ubicación", contact: "Contacto", tagline: "Tu guía inteligente de SFS College", ask: "Pregunta cualquier cosa sobre SFS College", welcome: "¡Bienvenido a SFS Smart Bot! ¿Cómo puedo ayudarte hoy?", choose_language: "Elegir idioma", search_languages: "Buscar idiomas", send: "Enviar", cancel: "Cancelar", online: "En línea", book_appointment: "Reservar cita", end_chat: "Finalizar chat" },
  fr: { base: "en", quick_actions: "Actions rapides", admissions: "Admissions", courses: "Cours", departments: "Départements", placements: "Placements", hostel: "Internat", library: "Bibliothèque", facilities: "Installations", campus: "Campus", location: "Emplacement", contact: "Contact", tagline: "Votre guide intelligent pour SFS College", ask: "Posez une question sur SFS College", welcome: "Bienvenue sur SFS Smart Bot ! Comment puis-je vous aider ?", choose_language: "Choisir la langue", search_languages: "Rechercher une langue", send: "Envoyer", cancel: "Annuler", online: "En ligne", book_appointment: "Prendre rendez-vous", end_chat: "Terminer le chat" },
  de: { base: "en", quick_actions: "Schnellaktionen", admissions: "Zulassung", courses: "Kurse", departments: "Abteilungen", placements: "Vermittlungen", hostel: "Wohnheim", library: "Bibliothek", facilities: "Einrichtungen", campus: "Campus", location: "Standort", contact: "Kontakt", tagline: "Ihr smarter Leitfaden für SFS College", ask: "Fragen Sie alles über SFS College", welcome: "Willkommen bei SFS Smart Bot! Wie kann ich helfen?", choose_language: "Sprache wählen", search_languages: "Sprachen suchen", send: "Senden", cancel: "Abbrechen", online: "Online", book_appointment: "Termin buchen", end_chat: "Chat beenden" },
  pt: { base: "en", quick_actions: "Ações rápidas", admissions: "Admissões", courses: "Cursos", departments: "Departamentos", placements: "Colocações", hostel: "Alojamento", library: "Biblioteca", facilities: "Instalações", campus: "Campus", location: "Localização", contact: "Contato", tagline: "Seu guia inteligente para SFS College", ask: "Pergunte qualquer coisa sobre SFS College", welcome: "Bem-vindo ao SFS Smart Bot! Como posso ajudar?", choose_language: "Escolher idioma", search_languages: "Pesquisar idiomas", send: "Enviar", cancel: "Cancelar", online: "Online", book_appointment: "Marcar consulta", end_chat: "Encerrar chat" },
  it: { base: "en", quick_actions: "Azioni rapide", admissions: "Ammissioni", courses: "Corsi", departments: "Dipartimenti", placements: "Collocamenti", hostel: "Ostello", library: "Biblioteca", facilities: "Strutture", campus: "Campus", location: "Posizione", contact: "Contatto", tagline: "La tua guida intelligente a SFS College", ask: "Chiedi qualsiasi cosa su SFS College", welcome: "Benvenuto in SFS Smart Bot! Come posso aiutarti?", choose_language: "Scegli lingua", search_languages: "Cerca lingue", send: "Invia", cancel: "Annulla", online: "Online", book_appointment: "Prenota appuntamento", end_chat: "Termina chat" },
  ar: { base: "en", quick_actions: "إجراءات سريعة", admissions: "القبول", courses: "الدورات", departments: "الأقسام", placements: "التوظيف", hostel: "السكن", library: "المكتبة", facilities: "المرافق", campus: "الحرم", location: "الموقع", contact: "اتصال", tagline: "دليلك الذكي إلى SFS College", ask: "اسأل أي شيء عن SFS College", welcome: "مرحبًا بك في SFS Smart Bot! كيف يمكنني مساعدتك؟", choose_language: "اختر اللغة", search_languages: "ابحث عن اللغات", send: "إرسال", cancel: "إلغاء", online: "متصل", book_appointment: "حجز موعد", end_chat: "إنهاء المحادثة" },
  zh: { base: "en", quick_actions: "快捷操作", admissions: "招生", courses: "课程", departments: "院系", placements: "就业", hostel: "宿舍", library: "图书馆", facilities: "设施", campus: "校园", location: "位置", contact: "联系", tagline: "你的 SFS College 智能指南", ask: "询问任何关于 SFS College 的问题", welcome: "欢迎使用 SFS Smart Bot！我可以怎样帮助你？", choose_language: "选择语言", search_languages: "搜索语言", send: "发送", cancel: "取消", online: "在线", book_appointment: "预约", end_chat: "结束聊天" },
  ja: { base: "en", quick_actions: "クイック操作", admissions: "入学", courses: "コース", departments: "学科", placements: "就職支援", hostel: "寮", library: "図書館", facilities: "施設", campus: "キャンパス", location: "所在地", contact: "連絡先", tagline: "SFS College のスマートガイド", ask: "SFS College について質問してください", welcome: "SFS Smart Bot へようこそ。本日はどのようにお手伝いできますか？", choose_language: "言語を選択", search_languages: "言語を検索", send: "送信", cancel: "キャンセル", online: "オンライン", book_appointment: "予約する", end_chat: "チャット終了" },
  ko: { base: "en", quick_actions: "빠른 작업", admissions: "입학", courses: "과정", departments: "학과", placements: "취업", hostel: "기숙사", library: "도서관", facilities: "시설", campus: "캠퍼스", location: "위치", contact: "연락처", tagline: "SFS College 스마트 가이드", ask: "SFS College에 대해 무엇이든 물어보세요", welcome: "SFS Smart Bot에 오신 것을 환영합니다! 어떻게 도와드릴까요?", choose_language: "언어 선택", search_languages: "언어 검색", send: "보내기", cancel: "취소", online: "온라인", book_appointment: "예약하기", end_chat: "채팅 종료" },
  ru: { base: "en", quick_actions: "Быстрые действия", admissions: "Поступление", courses: "Курсы", departments: "Кафедры", placements: "Трудоустройство", hostel: "Общежитие", library: "Библиотека", facilities: "Услуги", campus: "Кампус", location: "Местоположение", contact: "Контакт", tagline: "Ваш умный гид по SFS College", ask: "Спросите что угодно о SFS College", welcome: "Добро пожаловать в SFS Smart Bot! Чем помочь?", choose_language: "Выберите язык", search_languages: "Поиск языков", send: "Отправить", cancel: "Отмена", online: "Онлайн", book_appointment: "Записаться", end_chat: "Завершить чат" },
  id: { base: "en", quick_actions: "Aksi cepat", admissions: "Penerimaan", courses: "Kursus", departments: "Departemen", placements: "Penempatan", hostel: "Asrama", library: "Perpustakaan", facilities: "Fasilitas", campus: "Kampus", location: "Lokasi", contact: "Kontak", tagline: "Panduan cerdas Anda untuk SFS College", ask: "Tanyakan apa saja tentang SFS College", welcome: "Selamat datang di SFS Smart Bot! Bagaimana saya bisa membantu?", choose_language: "Pilih bahasa", search_languages: "Cari bahasa", send: "Kirim", cancel: "Batal", online: "Online", book_appointment: "Buat janji", end_chat: "Akhiri chat" },
  tr: { base: "en", quick_actions: "Hızlı işlemler", admissions: "Kabul", courses: "Kurslar", departments: "Bölümler", placements: "Yerleştirme", hostel: "Yurt", library: "Kütüphane", facilities: "Tesisler", campus: "Kampüs", location: "Konum", contact: "İletişim", tagline: "SFS College için akıllı rehberiniz", ask: "SFS College hakkında her şeyi sorun", welcome: "SFS Smart Bot'a hoş geldiniz! Nasıl yardımcı olabilirim?", choose_language: "Dil seç", search_languages: "Dil ara", send: "Gönder", cancel: "İptal", online: "Çevrimiçi", book_appointment: "Randevu al", end_chat: "Sohbeti bitir" },
  vi: { base: "en", quick_actions: "Thao tác nhanh", admissions: "Tuyển sinh", courses: "Khóa học", departments: "Khoa", placements: "Việc làm", hostel: "Ký túc xá", library: "Thư viện", facilities: "Cơ sở vật chất", campus: "Khuôn viên", location: "Vị trí", contact: "Liên hệ", tagline: "Hướng dẫn thông minh của bạn về SFS College", ask: "Hỏi bất cứ điều gì về SFS College", welcome: "Chào mừng đến với SFS Smart Bot! Tôi có thể giúp gì?", choose_language: "Chọn ngôn ngữ", search_languages: "Tìm ngôn ngữ", send: "Gửi", cancel: "Hủy", online: "Trực tuyến", book_appointment: "Đặt lịch hẹn", end_chat: "Kết thúc chat" },
  th: { base: "en", quick_actions: "การทำงานด่วน", admissions: "การรับเข้า", courses: "หลักสูตร", departments: "แผนก", placements: "การจัดหางาน", hostel: "หอพัก", library: "ห้องสมุด", facilities: "สิ่งอำนวยความสะดวก", campus: "วิทยาเขต", location: "ที่ตั้ง", contact: "ติดต่อ", tagline: "คู่มืออัจฉริยะของคุณสำหรับ SFS College", ask: "ถามอะไรก็ได้เกี่ยวกับ SFS College", welcome: "ยินดีต้อนรับสู่ SFS Smart Bot! ฉันช่วยอะไรได้บ้าง?", choose_language: "เลือกภาษา", search_languages: "ค้นหาภาษา", send: "ส่ง", cancel: "ยกเลิก", online: "ออนไลน์", book_appointment: "จองนัดหมาย", end_chat: "จบแชต" }
};

const DETAIL_OVERRIDES = {
  mr: { online: "ऑनलाइन", book_appointment: "अपॉइंटमेंट बुक करा", end_chat: "चॅट समाप्त करा", meeting_question: "आपण कसे भेटू इच्छिता?", online_meeting: "ऑनलाइन मीटिंग", campus_visit: "कॅम्पस भेट", full_name: "पूर्ण नाव", email_address: "ईमेल पत्ता", phone_number: "फोन नंबर", purpose: "अपॉइंटमेंटचा उद्देश", select_purpose: "उद्देश निवडा", admission_enquiry: "प्रवेश चौकशी", course_enquiry: "कोर्स चौकशी", general_enquiry: "सामान्य चौकशी", other: "इतर", preferred_date: "पसंतीची तारीख", preferred_time: "पसंतीची वेळ", optional_message: "ऐच्छिक संदेश", submit_request: "विनंती पाठवा", end_confirm_title: "आपण ही बातचीत समाप्त करू इच्छिता का?", helpful_question: "ही बातचीत उपयुक्त होती का?", submit_feedback: "फीडबॅक पाठवा", start_new: "नवीन बातचीत सुरू करा" },
  bn: { online: "অনলাইন", book_appointment: "অ্যাপয়েন্টমেন্ট বুক করুন", end_chat: "চ্যাট শেষ করুন", meeting_question: "আপনি কীভাবে দেখা করতে চান?", online_meeting: "অনলাইন মিটিং", campus_visit: "ক্যাম্পাস ভিজিট", full_name: "পুরো নাম", email_address: "ইমেল ঠিকানা", phone_number: "ফোন নম্বর", purpose: "অ্যাপয়েন্টমেন্টের উদ্দেশ্য", select_purpose: "উদ্দেশ্য নির্বাচন করুন", admission_enquiry: "ভর্তি অনুসন্ধান", course_enquiry: "কোর্স অনুসন্ধান", general_enquiry: "সাধারণ অনুসন্ধান", other: "অন্যান্য", preferred_date: "পছন্দের তারিখ", preferred_time: "পছন্দের সময়", optional_message: "ঐচ্ছিক বার্তা", submit_request: "অনুরোধ পাঠান", end_confirm_title: "আপনি কি এই কথোপকথন শেষ করতে চান?", helpful_question: "এই কথোপকথন কি সহায়ক ছিল?", submit_feedback: "প্রতিক্রিয়া পাঠান", start_new: "নতুন কথোপকথন শুরু করুন" },
  gu: { online: "ઓનલાઇન", book_appointment: "અપોઇન્ટમેન્ટ બુક કરો", end_chat: "ચેટ સમાપ્ત કરો", meeting_question: "તમે કેવી રીતે મળવા માંગો છો?", online_meeting: "ઓનલાઇન મીટિંગ", campus_visit: "કેમ્પસ મુલાકાત", full_name: "પૂર્ણ નામ", email_address: "ઇમેઇલ સરનામું", phone_number: "ફોન નંબર", purpose: "અપોઇન્ટમેન્ટનો હેતુ", select_purpose: "હેતુ પસંદ કરો", admission_enquiry: "પ્રવેશ પૂછપરછ", course_enquiry: "કોર્સ પૂછપરછ", general_enquiry: "સામાન્ય પૂછપરછ", other: "અન્ય", preferred_date: "પસંદગીની તારીખ", preferred_time: "પસંદગીનો સમય", optional_message: "વૈકલ્પિક સંદેશ", submit_request: "વિનંતી મોકલો", end_confirm_title: "શું તમે આ વાતચીત સમાપ્ત કરવા માંગો છો?", helpful_question: "શું આ વાતચીત મદદરૂપ હતી?", submit_feedback: "પ્રતિસાદ મોકલો", start_new: "નવી વાતચીત શરૂ કરો" },
  pa: { online: "ਆਨਲਾਈਨ", book_appointment: "ਅਪਾਇੰਟਮੈਂਟ ਬੁੱਕ ਕਰੋ", end_chat: "ਚੈਟ ਸਮਾਪਤ ਕਰੋ", meeting_question: "ਤੁਸੀਂ ਕਿਵੇਂ ਮਿਲਣਾ ਚਾਹੋਗੇ?", online_meeting: "ਆਨਲਾਈਨ ਮੀਟਿੰਗ", campus_visit: "ਕੈਂਪਸ ਦੌਰਾ", full_name: "ਪੂਰਾ ਨਾਮ", email_address: "ਈਮੇਲ ਪਤਾ", phone_number: "ਫੋਨ ਨੰਬਰ", purpose: "ਅਪਾਇੰਟਮੈਂਟ ਦਾ ਉਦੇਸ਼", select_purpose: "ਉਦੇਸ਼ ਚੁਣੋ", admission_enquiry: "ਦਾਖਲਾ ਪੁੱਛਗਿੱਛ", course_enquiry: "ਕੋਰਸ ਪੁੱਛਗਿੱਛ", general_enquiry: "ਆਮ ਪੁੱਛਗਿੱਛ", other: "ਹੋਰ", preferred_date: "ਪਸੰਦੀਦਾ ਮਿਤੀ", preferred_time: "ਪਸੰਦੀਦਾ ਸਮਾਂ", optional_message: "ਵਿਕਲਪਿਕ ਸੁਨੇਹਾ", submit_request: "ਬੇਨਤੀ ਭੇਜੋ", end_confirm_title: "ਕੀ ਤੁਸੀਂ ਇਹ ਗੱਲਬਾਤ ਸਮਾਪਤ ਕਰਨੀ ਚਾਹੁੰਦੇ ਹੋ?", helpful_question: "ਕੀ ਇਹ ਗੱਲਬਾਤ ਮਦਦਗਾਰ ਸੀ?", submit_feedback: "ਫੀਡਬੈਕ ਭੇਜੋ", start_new: "ਨਵੀਂ ਗੱਲਬਾਤ ਸ਼ੁਰੂ ਕਰੋ" },
  or: { online: "ଅନଲାଇନ୍", book_appointment: "ଆପଏଣ୍ଟମେଣ୍ଟ ବୁକ୍ କରନ୍ତୁ", end_chat: "ଚାଟ୍ ଶେଷ କରନ୍ତୁ", meeting_question: "ଆପଣ କିପରି ଭେଟିବାକୁ ଚାହୁଁଛନ୍ତି?", online_meeting: "ଅନଲାଇନ୍ ମିଟିଂ", campus_visit: "କ୍ୟାମ୍ପସ ଭିଜିଟ୍", full_name: "ପୂର୍ଣ୍ଣ ନାମ", email_address: "ଇମେଲ୍ ଠିକଣା", phone_number: "ଫୋନ୍ ନମ୍ବର", purpose: "ଆପଏଣ୍ଟମେଣ୍ଟ ଉଦ୍ଦେଶ୍ୟ", select_purpose: "ଉଦ୍ଦେଶ୍ୟ ବାଛନ୍ତୁ", admission_enquiry: "ଭର୍ତ୍ତି ପଚାରା", course_enquiry: "କୋର୍ସ ପଚାରା", general_enquiry: "ସାଧାରଣ ପଚାରା", other: "ଅନ୍ୟ", preferred_date: "ପସନ୍ଦର ତାରିଖ", preferred_time: "ପସନ୍ଦର ସମୟ", optional_message: "ଇଚ୍ଛାଧୀନ ସନ୍ଦେଶ", submit_request: "ଅନୁରୋଧ ପଠାନ୍ତୁ", end_confirm_title: "ଆପଣ ଏହି କଥାବାର୍ତ୍ତା ଶେଷ କରିବାକୁ ଚାହୁଁଛନ୍ତି କି?", helpful_question: "ଏହି କଥାବାର୍ତ୍ତା ସହାୟକ ଥିଲା କି?", submit_feedback: "ମତାମତ ପଠାନ୍ତୁ", start_new: "ନୂଆ କଥାବାର୍ତ୍ତା ଆରମ୍ଭ କରନ୍ତୁ" },
  as: { online: "অনলাইন", book_appointment: "এপইণ্টমেণ্ট বুক কৰক", end_chat: "চাট শেষ কৰক", meeting_question: "আপুনি কেনেকৈ সাক্ষাৎ কৰিব বিচাৰে?", online_meeting: "অনলাইন মিটিং", campus_visit: "কেম্পাছ ভিজিট", full_name: "সম্পূৰ্ণ নাম", email_address: "ইমেইল ঠিকনা", phone_number: "ফোন নম্বৰ", purpose: "এপইণ্টমেণ্টৰ উদ্দেশ্য", select_purpose: "উদ্দেশ্য বাছক", admission_enquiry: "ভৰ্তি অনুসন্ধান", course_enquiry: "পাঠ্যক্ৰম অনুসন্ধান", general_enquiry: "সাধাৰণ অনুসন্ধান", other: "অন্য", preferred_date: "পছন্দৰ তাৰিখ", preferred_time: "পছন্দৰ সময়", optional_message: "ঐচ্ছিক বাৰ্তা", submit_request: "অনুৰোধ পঠাওক", end_confirm_title: "আপুনি এই কথোপকথন শেষ কৰিব বিচাৰে নেকি?", helpful_question: "এই কথোপকথন সহায়ক আছিল নেকি?", submit_feedback: "মতামত পঠাওক", start_new: "নতুন কথোপকথন আৰম্ভ কৰক" },
  ur: { online: "آن لائن", book_appointment: "اپائنٹمنٹ بک کریں", end_chat: "چیٹ ختم کریں", meeting_question: "آپ کس طرح ملنا چاہتے ہیں؟", online_meeting: "آن لائن میٹنگ", campus_visit: "کیمپس وزٹ", full_name: "پورا نام", email_address: "ای میل پتہ", phone_number: "فون نمبر", purpose: "اپائنٹمنٹ کا مقصد", select_purpose: "مقصد منتخب کریں", admission_enquiry: "داخلہ انکوائری", course_enquiry: "کورس انکوائری", general_enquiry: "عام انکوائری", other: "دیگر", preferred_date: "ترجیحی تاریخ", preferred_time: "ترجیحی وقت", optional_message: "اختیاری پیغام", submit_request: "درخواست بھیجیں", end_confirm_title: "کیا آپ یہ گفتگو ختم کرنا چاہتے ہیں؟", helpful_question: "کیا یہ گفتگو مددگار تھی؟", submit_feedback: "فیڈبیک بھیجیں", start_new: "نئی گفتگو شروع کریں" },
  es: { meeting_question: "¿Cómo te gustaría reunirte?", online_meeting: "Reunión en línea", campus_visit: "Visita al campus", full_name: "Nombre completo", email_address: "Correo electrónico", phone_number: "Número de teléfono", purpose: "Motivo de la cita", select_purpose: "Seleccionar motivo", admission_enquiry: "Consulta de admisión", course_enquiry: "Consulta de cursos", general_enquiry: "Consulta general", other: "Otro", preferred_date: "Fecha preferida", preferred_time: "Hora preferida", optional_message: "Mensaje opcional", submit_request: "Enviar solicitud", end_confirm_title: "¿Seguro que quieres terminar esta conversación?", helpful_question: "¿Fue útil esta conversación?", submit_feedback: "Enviar comentarios", start_new: "Iniciar nueva conversación" },
  fr: { meeting_question: "Comment souhaitez-vous nous rencontrer ?", online_meeting: "Réunion en ligne", campus_visit: "Visite du campus", full_name: "Nom complet", email_address: "Adresse e-mail", phone_number: "Numéro de téléphone", purpose: "Objet du rendez-vous", select_purpose: "Sélectionner l'objet", admission_enquiry: "Demande d'admission", course_enquiry: "Demande de cours", general_enquiry: "Demande générale", other: "Autre", preferred_date: "Date préférée", preferred_time: "Heure préférée", optional_message: "Message facultatif", submit_request: "Envoyer la demande", end_confirm_title: "Voulez-vous vraiment terminer cette conversation ?", helpful_question: "Cette conversation a-t-elle été utile ?", submit_feedback: "Envoyer un avis", start_new: "Nouvelle conversation" },
  de: { meeting_question: "Wie möchten Sie sich treffen?", online_meeting: "Online-Treffen", campus_visit: "Campusbesuch", full_name: "Vollständiger Name", email_address: "E-Mail-Adresse", phone_number: "Telefonnummer", purpose: "Zweck des Termins", select_purpose: "Zweck auswählen", admission_enquiry: "Zulassungsanfrage", course_enquiry: "Kursanfrage", general_enquiry: "Allgemeine Anfrage", other: "Andere", preferred_date: "Bevorzugtes Datum", preferred_time: "Bevorzugte Zeit", optional_message: "Optionale Nachricht", submit_request: "Anfrage senden", end_confirm_title: "Möchten Sie dieses Gespräch wirklich beenden?", helpful_question: "War dieses Gespräch hilfreich?", submit_feedback: "Feedback senden", start_new: "Neues Gespräch starten" },
  pt: { meeting_question: "Como você gostaria de se reunir?", online_meeting: "Reunião online", campus_visit: "Visita ao campus", full_name: "Nome completo", email_address: "Endereço de e-mail", phone_number: "Número de telefone", purpose: "Objetivo do agendamento", select_purpose: "Selecionar objetivo", admission_enquiry: "Consulta de admissão", course_enquiry: "Consulta de curso", general_enquiry: "Consulta geral", other: "Outro", preferred_date: "Data preferida", preferred_time: "Horário preferido", optional_message: "Mensagem opcional", submit_request: "Enviar solicitação", end_confirm_title: "Tem certeza de que deseja encerrar esta conversa?", helpful_question: "Esta conversa foi útil?", submit_feedback: "Enviar feedback", start_new: "Iniciar nova conversa" },
  it: { meeting_question: "Come vorresti incontrarci?", online_meeting: "Riunione online", campus_visit: "Visita al campus", full_name: "Nome completo", email_address: "Indirizzo e-mail", phone_number: "Numero di telefono", purpose: "Scopo dell'appuntamento", select_purpose: "Seleziona scopo", admission_enquiry: "Richiesta di ammissione", course_enquiry: "Richiesta sui corsi", general_enquiry: "Richiesta generale", other: "Altro", preferred_date: "Data preferita", preferred_time: "Ora preferita", optional_message: "Messaggio opzionale", submit_request: "Invia richiesta", end_confirm_title: "Vuoi davvero terminare questa conversazione?", helpful_question: "Questa conversazione è stata utile?", submit_feedback: "Invia feedback", start_new: "Avvia nuova conversazione" },
  ar: { meeting_question: "كيف ترغب في اللقاء؟", online_meeting: "اجتماع عبر الإنترنت", campus_visit: "زيارة الحرم", full_name: "الاسم الكامل", email_address: "عنوان البريد الإلكتروني", phone_number: "رقم الهاتف", purpose: "الغرض من الموعد", select_purpose: "اختر الغرض", admission_enquiry: "استفسار القبول", course_enquiry: "استفسار الدورات", general_enquiry: "استفسار عام", other: "أخرى", preferred_date: "التاريخ المفضل", preferred_time: "الوقت المفضل", optional_message: "رسالة اختيارية", submit_request: "إرسال الطلب", end_confirm_title: "هل تريد إنهاء هذه المحادثة؟", helpful_question: "هل كانت هذه المحادثة مفيدة؟", submit_feedback: "إرسال الملاحظات", start_new: "بدء محادثة جديدة" },
  zh: { meeting_question: "你希望怎样会面？", online_meeting: "在线会议", campus_visit: "校园参观", full_name: "全名", email_address: "电子邮箱", phone_number: "电话号码", purpose: "预约目的", select_purpose: "选择目的", admission_enquiry: "招生咨询", course_enquiry: "课程咨询", general_enquiry: "一般咨询", other: "其他", preferred_date: "首选日期", preferred_time: "首选时间", optional_message: "可选留言", submit_request: "提交请求", end_confirm_title: "确定要结束此对话吗？", helpful_question: "这次对话有帮助吗？", submit_feedback: "提交反馈", start_new: "开始新对话" },
  ja: { meeting_question: "どのように面談しますか？", online_meeting: "オンライン面談", campus_visit: "キャンパス訪問", full_name: "氏名", email_address: "メールアドレス", phone_number: "電話番号", purpose: "予約の目的", select_purpose: "目的を選択", admission_enquiry: "入学相談", course_enquiry: "コース相談", general_enquiry: "一般相談", other: "その他", preferred_date: "希望日", preferred_time: "希望時間", optional_message: "任意メッセージ", submit_request: "リクエスト送信", end_confirm_title: "この会話を終了しますか？", helpful_question: "この会話は役に立ちましたか？", submit_feedback: "フィードバック送信", start_new: "新しい会話を開始" },
  ko: { meeting_question: "어떻게 만나고 싶으신가요?", online_meeting: "온라인 미팅", campus_visit: "캠퍼스 방문", full_name: "전체 이름", email_address: "이메일 주소", phone_number: "전화번호", purpose: "예약 목적", select_purpose: "목적 선택", admission_enquiry: "입학 문의", course_enquiry: "과정 문의", general_enquiry: "일반 문의", other: "기타", preferred_date: "선호 날짜", preferred_time: "선호 시간", optional_message: "선택 메시지", submit_request: "요청 보내기", end_confirm_title: "이 대화를 종료하시겠습니까?", helpful_question: "이 대화가 도움이 되었나요?", submit_feedback: "피드백 보내기", start_new: "새 대화 시작" },
  ru: { meeting_question: "Как вы хотели бы встретиться?", online_meeting: "Онлайн-встреча", campus_visit: "Визит в кампус", full_name: "Полное имя", email_address: "Адрес электронной почты", phone_number: "Номер телефона", purpose: "Цель встречи", select_purpose: "Выберите цель", admission_enquiry: "Вопрос о поступлении", course_enquiry: "Вопрос о курсах", general_enquiry: "Общий вопрос", other: "Другое", preferred_date: "Предпочтительная дата", preferred_time: "Предпочтительное время", optional_message: "Дополнительное сообщение", submit_request: "Отправить запрос", end_confirm_title: "Вы уверены, что хотите завершить разговор?", helpful_question: "Был ли этот разговор полезен?", submit_feedback: "Отправить отзыв", start_new: "Начать новый разговор" },
  id: { meeting_question: "Bagaimana Anda ingin bertemu?", online_meeting: "Pertemuan online", campus_visit: "Kunjungan kampus", full_name: "Nama lengkap", email_address: "Alamat email", phone_number: "Nomor telepon", purpose: "Tujuan janji", select_purpose: "Pilih tujuan", admission_enquiry: "Pertanyaan penerimaan", course_enquiry: "Pertanyaan kursus", general_enquiry: "Pertanyaan umum", other: "Lainnya", preferred_date: "Tanggal pilihan", preferred_time: "Waktu pilihan", optional_message: "Pesan opsional", submit_request: "Kirim permintaan", end_confirm_title: "Apakah Anda yakin ingin mengakhiri percakapan ini?", helpful_question: "Apakah percakapan ini membantu?", submit_feedback: "Kirim umpan balik", start_new: "Mulai percakapan baru" },
  tr: { meeting_question: "Nasıl görüşmek istersiniz?", online_meeting: "Çevrimiçi toplantı", campus_visit: "Kampüs ziyareti", full_name: "Tam ad", email_address: "E-posta adresi", phone_number: "Telefon numarası", purpose: "Randevu amacı", select_purpose: "Amaç seçin", admission_enquiry: "Kabul danışması", course_enquiry: "Kurs danışması", general_enquiry: "Genel danışma", other: "Diğer", preferred_date: "Tercih edilen tarih", preferred_time: "Tercih edilen saat", optional_message: "İsteğe bağlı mesaj", submit_request: "İstek gönder", end_confirm_title: "Bu konuşmayı bitirmek istediğinizden emin misiniz?", helpful_question: "Bu konuşma yardımcı oldu mu?", submit_feedback: "Geri bildirim gönder", start_new: "Yeni konuşma başlat" },
  vi: { meeting_question: "Bạn muốn gặp bằng cách nào?", online_meeting: "Cuộc họp trực tuyến", campus_visit: "Tham quan khuôn viên", full_name: "Họ và tên", email_address: "Địa chỉ email", phone_number: "Số điện thoại", purpose: "Mục đích cuộc hẹn", select_purpose: "Chọn mục đích", admission_enquiry: "Hỏi về tuyển sinh", course_enquiry: "Hỏi về khóa học", general_enquiry: "Hỏi chung", other: "Khác", preferred_date: "Ngày mong muốn", preferred_time: "Giờ mong muốn", optional_message: "Tin nhắn tùy chọn", submit_request: "Gửi yêu cầu", end_confirm_title: "Bạn có chắc muốn kết thúc cuộc trò chuyện này?", helpful_question: "Cuộc trò chuyện này có hữu ích không?", submit_feedback: "Gửi phản hồi", start_new: "Bắt đầu cuộc trò chuyện mới" },
  th: { meeting_question: "คุณต้องการพบอย่างไร?", online_meeting: "ประชุมออนไลน์", campus_visit: "เยี่ยมชมวิทยาเขต", full_name: "ชื่อเต็ม", email_address: "อีเมล", phone_number: "หมายเลขโทรศัพท์", purpose: "วัตถุประสงค์การนัดหมาย", select_purpose: "เลือกวัตถุประสงค์", admission_enquiry: "สอบถามการรับเข้า", course_enquiry: "สอบถามหลักสูตร", general_enquiry: "สอบถามทั่วไป", other: "อื่น ๆ", preferred_date: "วันที่ต้องการ", preferred_time: "เวลาที่ต้องการ", optional_message: "ข้อความเพิ่มเติม", submit_request: "ส่งคำขอ", end_confirm_title: "คุณแน่ใจหรือไม่ว่าต้องการจบการสนทนานี้?", helpful_question: "การสนทนานี้มีประโยชน์หรือไม่?", submit_feedback: "ส่งความคิดเห็น", start_new: "เริ่มการสนทนาใหม่" }
};

Object.entries(DETAIL_OVERRIDES).forEach(([code, extra]) => {
  if (PACK_ALIASES[code]) Object.assign(PACK_ALIASES[code], extra);
});

Object.entries(PACK_ALIASES).forEach(([code, override]) => {
  UI_PACKS[code] = { ...UI_PACKS[override.base], ...override };
  const p = UI_PACKS[code];
  Object.assign(p, {
    official_info: override.official_info || `SFS ${p.contact}`,
    open_quick_actions: override.open_quick_actions || p.quick_actions,
    bot_status: override.bot_status || p.online,
    search_languages: override.search_languages || p.choose_language,
    close: override.close || p.cancel,
    indian_languages: override.indian_languages || p.choose_language,
    international_languages: override.international_languages || p.choose_language,
    admission_process: override.admission_process || p.admissions,
    explore_courses: override.explore_courses || p.courses,
    hostel_facilities: override.hostel_facilities || `${p.hostel} ${p.facilities}`,
    placement_opportunities: override.placement_opportunities || p.placements,
    library_facilities: override.library_facilities || `${p.library} ${p.facilities}`,
    campus_location: override.campus_location || `${p.campus} ${p.location}`,
    helpful: override.helpful || p.submit_feedback,
    somewhat_helpful: override.somewhat_helpful || p.submit_feedback,
    not_helpful: override.not_helpful || p.cancel,
    feedback_placeholder: override.feedback_placeholder || p.submit_feedback,
    feedback_required: override.feedback_required || p.submit_feedback,
    feedback_error: override.feedback_error || p.ai_error || p.submit_feedback,
    feedback_thanks: override.feedback_thanks || p.submit_feedback,
    end_thanks: override.end_thanks || p.end_chat,
    ai_error: override.ai_error || p.contact,
    end_error: override.end_error || p.end_chat,
    required: override.required || `${p.full_name}: {field}`,
    valid_email: override.valid_email || p.email_address,
    valid_phone: override.valid_phone || p.phone_number,
    valid_date: override.valid_date || p.preferred_date,
    valid_time: override.valid_time || p.preferred_time,
    valid_meeting: override.valid_meeting || p.meeting_question,
    valid_purpose: override.valid_purpose || p.select_purpose,
    appointment_saved: override.appointment_saved || `${p.book_appointment}: ${p.contact}`,
    online_saved: override.online_saved || `${p.online_meeting}: ${p.contact}`,
    campus_saved: override.campus_saved || `${p.campus_visit}: ${p.contact}`,
    appointment_failed: override.appointment_failed || p.book_appointment,
    official_address: override.official_address || `${p.location}`,
    open_maps: override.open_maps || p.location,
    call_now: override.call_now || p.phone_number,
    send_email: override.send_email || p.email_address,
    visit_website: override.visit_website || p.contact,
    copy_address: override.copy_address || p.location,
    address_copied: override.address_copied || p.location
  });
});

const COMPLETE_TRANSLATIONS = Object.fromEntries(
  Object.keys(LANGUAGES).map((code) => [code, makeUiText(UI_PACKS[code])])
);

Object.keys(translations).forEach((code) => { delete translations[code]; });
Object.assign(translations, COMPLETE_TRANSLATIONS);

languageGroups.length = 0;
languageGroups.push(
  { key: "indian_languages", languages: Object.entries(LANGUAGES).filter(([, value]) => value.group === "indian").map(([code, value]) => ({ code, name: value.name, native_name: value.native_name })) },
  { key: "international_languages", languages: Object.entries(LANGUAGES).filter(([, value]) => value.group === "international").map(([code, value]) => ({ code, name: value.name, native_name: value.native_name })) }
);
Object.keys(languageMap).forEach((code) => { delete languageMap[code]; });
Object.entries(LANGUAGES).forEach(([code, value]) => { languageMap[code] = value; });

const state = {
  sessionId: sessionStorage.getItem("sfs_session_id") || crypto.randomUUID(),
  language: localStorage.getItem("sfs_language") || "en",
  busy: false,
  ended: false,
  endModalOpen: false,
  languageModalOpen: false,
  appointmentModalOpen: false,
  endRequestInProgress: false,
  appointmentSubmitting: false,
  feedbackSubmitted: false,
  selectedFeedback: "",
  lastFocused: null
};

sessionStorage.setItem("sfs_session_id", state.sessionId);

const logoPath = "/static/images/sfs_logo.png";
const messages = document.getElementById("messages");
const messagesWrap = document.getElementById("messagesWrap");
const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");
const quickActions = document.getElementById("quickActions");
const languageTrigger = document.getElementById("languageTrigger");
const selectedLanguageName = document.getElementById("selectedLanguageName");
const languageModal = document.getElementById("languageModal");
const closeLanguage = document.getElementById("closeLanguage");
const languageSearch = document.getElementById("languageSearch");
const languageList = document.getElementById("languageList");
const appointmentButton = document.getElementById("appointmentButton");
const appointmentModal = document.getElementById("appointmentModal");
const closeAppointment = document.getElementById("closeAppointment");
const cancelAppointment = document.getElementById("cancelAppointment");
const appointmentForm = document.getElementById("appointmentForm");
const appointmentError = document.getElementById("appointmentError");
const appointmentSuccess = document.getElementById("appointmentSuccess");
const appointmentAddress = document.getElementById("appointmentAddress");
const submitAppointment = document.getElementById("submitAppointment");
const endChatButton = document.getElementById("endChatButton");
const endModal = document.getElementById("endModal");
const cancelEnd = document.getElementById("cancelEnd");
const confirmEnd = document.getElementById("confirmEnd");
const menuButton = document.getElementById("menuButton");
const sidebar = document.getElementById("sidebar");
const drawerBackdrop = document.getElementById("drawerBackdrop");

function t(key) {
  return (translations[state.language] && translations[state.language][key]) || baseText[key] || key;
}

function nearBottom() {
  return messagesWrap.scrollHeight - messagesWrap.scrollTop - messagesWrap.clientHeight < 120;
}

function scrollToBottom(force = false) {
  if (force || nearBottom()) requestAnimationFrame(() => { messagesWrap.scrollTop = messagesWrap.scrollHeight; });
}

function scrollElementIntoMessages(element) {
  requestAnimationFrame(() => element.scrollIntoView({ behavior: "smooth", block: "center" }));
}

function createAvatar(type) {
  const avatar = document.createElement("div");
  avatar.className = type === "bot" ? "bot-avatar" : "user-avatar";
  if (type === "bot") {
    const img = document.createElement("img");
    img.src = logoPath;
    img.alt = "SFS";
    avatar.appendChild(img);
  } else {
    avatar.textContent = "You";
  }
  return avatar;
}

function applyText(element, value) {
  if (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) element.placeholder = value;
  else element.textContent = value;
}

function applyTranslations() {
  document.documentElement.lang = state.language;
  document.documentElement.dir = state.language === "ar" || state.language === "ur" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((element) => applyText(element, t(element.dataset.i18n)));
  document.querySelectorAll("[data-i18n-attr]").forEach((element) => {
    element.dataset.i18nAttr.split(";").forEach((pair) => {
      const [attr, key] = pair.split(":");
      if (attr && key) element.setAttribute(attr, t(key));
    });
  });
  input.placeholder = t("input_placeholder");
  selectedLanguageName.textContent = languageMap[state.language]?.native_name || "English";
  messages.querySelectorAll("[data-message-key]").forEach((bubble) => { bubble.firstChild.textContent = t(bubble.dataset.messageKey); });
  messages.querySelectorAll("[data-chip-key]").forEach((chip) => { chip.textContent = t(chip.dataset.chipKey); });
  renderLanguageList(languageSearch.value);
}

function appendMessage(type, text, options = {}) {
  const row = document.createElement("article");
  row.className = `message-row ${type}`;
  row.appendChild(createAvatar(type));

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = options.messageKey ? t(options.messageKey) : text;
  if (options.messageKey) bubble.dataset.messageKey = options.messageKey;
  row.appendChild(bubble);
  messages.appendChild(row);

  if (options.suggestions) addSuggestions(bubble);
  if (options.metadata) renderMetadata(bubble, options.metadata);
  if (options.feedback) renderFeedback(bubble);
  scrollToBottom(true);
  return row;
}

function addSuggestions(container) {
  const chips = [
    ["admissions", "admission_process", "Tell me about admissions"],
    ["courses", "explore_courses", "What courses are available?"],
    ["hostel", "hostel_facilities", "What hostel facilities are available?"],
    ["placements", "placement_opportunities", "Tell me about placements"],
    ["library", "library_facilities", "Does SFS have a library?"],
    ["location", "campus_location", "Where is the college?"]
  ];
  const wrap = document.createElement("div");
  wrap.className = "suggestions prompt-suggestions";
  chips.forEach(([topic, key, prompt]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.chipKey = key;
    button.textContent = t(key);
    button.addEventListener("click", () => sendMessage(prompt, topic));
    wrap.appendChild(button);
  });
  container.appendChild(wrap);
}

function translateActionLabel(label) {
  const map = {
    "Call Now": "call_now",
    "Send Email": "send_email",
    "Visit Official Website": "visit_website",
    "Open in Google Maps": "open_maps",
    "Copy Address": "copy_address"
  };
  return map[label] ? t(map[label]) : label;
}

function renderMetadata(container, metadata) {
  if (!metadata || !metadata.type) return;
  const card = document.createElement("div");
  card.className = "action-card";

  if (metadata.type === "location" && metadata.embed_url) {
    const map = document.createElement("iframe");
    map.className = "map-frame";
    map.loading = "lazy";
    map.referrerPolicy = "no-referrer-when-downgrade";
    map.src = metadata.embed_url;
    map.title = "SFS College map";
    card.appendChild(map);
  }
  if (metadata.address) {
    const address = document.createElement("p");
    address.textContent = metadata.address;
    card.appendChild(address);
  }
  const links = document.createElement("div");
  links.className = "action-links";
  (metadata.actions || []).forEach((action) => {
    if (action.href) {
      const link = document.createElement("a");
      link.href = action.href;
      link.target = action.href.startsWith("http") ? "_blank" : "";
      link.rel = "noreferrer";
      link.textContent = translateActionLabel(action.label);
      links.appendChild(link);
    } else if (action.copy) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "copy-address";
      button.textContent = translateActionLabel(action.label);
      button.addEventListener("click", async () => {
        await navigator.clipboard.writeText(action.copy);
        button.textContent = t("address_copied");
        setTimeout(() => { button.textContent = t("copy_address"); }, 1600);
      });
      links.appendChild(button);
    }
  });
  card.appendChild(links);
  container.appendChild(card);
}

function renderFeedback(container) {
  if (state.feedbackSubmitted) return;
  state.selectedFeedback = "";
  const card = document.createElement("div");
  card.className = "feedback-card";
  const prompt = document.createElement("strong");
  prompt.dataset.i18n = "helpful_question";
  prompt.textContent = t("helpful_question");
  card.appendChild(prompt);

  const options = document.createElement("div");
  options.className = "feedback-options";
  [["Helpful", "helpful"], ["Somewhat Helpful", "somewhat_helpful"], ["Not Helpful", "not_helpful"]].forEach(([rating, key]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.i18n = key;
    button.textContent = t(key);
    button.addEventListener("click", () => {
      state.selectedFeedback = rating;
      options.querySelectorAll("button").forEach((item) => item.classList.toggle("active", item === button));
    });
    options.appendChild(button);
  });
  card.appendChild(options);

  const comment = document.createElement("textarea");
  comment.maxLength = 500;
  comment.dataset.i18nAttr = "placeholder:feedback_placeholder";
  comment.placeholder = t("feedback_placeholder");
  card.appendChild(comment);

  const error = document.createElement("p");
  error.className = "feedback-error";
  error.hidden = true;
  card.appendChild(error);

  const submit = document.createElement("button");
  submit.type = "button";
  submit.dataset.i18n = "submit_feedback";
  submit.textContent = t("submit_feedback");
  submit.addEventListener("click", async () => {
    if (state.feedbackSubmitted) return;
    if (!state.selectedFeedback) {
      error.textContent = t("feedback_required");
      error.hidden = false;
      return;
    }
    error.hidden = true;
    state.feedbackSubmitted = true;
    submit.disabled = true;
    options.querySelectorAll("button").forEach((button) => { button.disabled = true; });
    comment.disabled = true;
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: state.sessionId, rating: state.selectedFeedback, comment: comment.value.trim(), language: state.language })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Feedback failed");
      appendMessage("bot", "", { messageKey: "feedback_thanks" });
      showStartNewConversation();
      card.remove();
    } catch {
      state.feedbackSubmitted = false;
      appendMessage("bot", "", { messageKey: "feedback_error" });
      submit.disabled = false;
      options.querySelectorAll("button").forEach((button) => { button.disabled = false; });
      comment.disabled = false;
    }
  });
  card.appendChild(submit);
  container.appendChild(card);
  scrollElementIntoMessages(card);
}

function showStartNewConversation() {
  const row = appendMessage("bot", "", { messageKey: "start_new" });
  const bubble = row.querySelector(".bubble");
  const wrap = document.createElement("div");
  wrap.className = "suggestions start-new-actions";
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.chipKey = "start_new";
  button.textContent = t("start_new");
  button.addEventListener("click", resetConversation);
  wrap.appendChild(button);
  bubble.appendChild(wrap);
}

function addThinking() {
  const row = document.createElement("article");
  row.className = "message-row bot thinking";
  row.appendChild(createAvatar("bot"));
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  for (let i = 0; i < 3; i += 1) {
    const dot = document.createElement("span");
    dot.className = "thinking-dot";
    bubble.appendChild(dot);
  }
  row.appendChild(bubble);
  messages.appendChild(row);
  scrollToBottom(true);
  return row;
}

function setBusy(value) {
  state.busy = value;
  updateChatControls();
}

function setQuickActionsDisabled(disabled) {
  quickActions.querySelectorAll("button").forEach((button) => { button.disabled = disabled; });
  messages.querySelectorAll(".prompt-suggestions button").forEach((button) => { button.disabled = disabled; });
}

function updateChatControls() {
  const chatDisabled = state.busy || state.ended || state.endRequestInProgress;
  input.disabled = chatDisabled;
  sendButton.disabled = chatDisabled;
  endChatButton.disabled = state.ended || state.endRequestInProgress;
  confirmEnd.disabled = state.endRequestInProgress;
  submitAppointment.disabled = state.appointmentSubmitting;
  submitAppointment.textContent = state.appointmentSubmitting ? t("submitting") : t("submit_request");
  setQuickActionsDisabled(chatDisabled);
}

function minimumDelay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function sendMessage(message, topic = "") {
  const text = message.trim().slice(0, 1200);
  if (!text || state.busy || state.ended || state.endRequestInProgress) return;

  appendMessage("user", text);
  input.value = "";
  resizeInput();
  setBusy(true);
  const thinking = addThinking();

  const apiRequest = fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: text, language: state.language, topic, session_id: state.sessionId })
  }).then(async (response) => {
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Request failed");
    return data;
  });

  try {
    const [data] = await Promise.all([apiRequest, minimumDelay(1000)]);
    thinking.remove();
    appendMessage("bot", data.reply, { metadata: data.metadata });
  } catch {
    thinking.remove();
    appendMessage("bot", "", { messageKey: "ai_error" });
  } finally {
    setBusy(false);
    input.focus({ preventScroll: true });
    scrollToBottom(true);
  }
}

function resizeInput() {
  input.style.height = "auto";
  input.style.height = `${Math.min(input.scrollHeight, 150)}px`;
}

function setLanguage(lang) {
  state.language = languageMap[lang] ? lang : "en";
  localStorage.setItem("sfs_language", state.language);
  applyTranslations();
}

function renderLanguageList(filter = "") {
  const query = filter.trim().toLowerCase();
  languageList.textContent = "";
  languageGroups.forEach((group) => {
    const matches = group.languages.filter((lang) => `${lang.name} ${lang.native_name} ${lang.code}`.toLowerCase().includes(query));
    if (!matches.length) return;
    const title = document.createElement("p");
    title.className = "language-group-title";
    title.textContent = t(group.key).toUpperCase();
    languageList.appendChild(title);
    matches.forEach((lang) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "language-option";
      button.classList.toggle("active", lang.code === state.language);
      button.dataset.lang = lang.code;
      button.innerHTML = `<span>${lang.native_name}</span><small>${lang.name}</small>`;
      languageList.appendChild(button);
    });
  });
}

function openLanguageModal() {
  state.lastFocused = document.activeElement;
  state.languageModalOpen = true;
  languageModal.hidden = false;
  languageTrigger.setAttribute("aria-expanded", "true");
  languageSearch.value = "";
  renderLanguageList();
  languageSearch.focus();
}

function closeLanguageModal({ restoreFocus = true } = {}) {
  state.languageModalOpen = false;
  languageModal.hidden = true;
  languageTrigger.setAttribute("aria-expanded", "false");
  if (restoreFocus && state.lastFocused) state.lastFocused.focus({ preventScroll: true });
}

function syncEndModal() {
  endModal.hidden = !state.endModalOpen;
}

function openEndChatModal() {
  if (state.ended || state.endRequestInProgress) return;
  state.lastFocused = document.activeElement;
  state.endModalOpen = true;
  syncEndModal();
  cancelEnd.focus();
}

function closeEndChatModal({ restoreFocus = true } = {}) {
  state.endModalOpen = false;
  syncEndModal();
  if (restoreFocus && state.lastFocused) state.lastFocused.focus({ preventScroll: true });
}

async function confirmEndChat() {
  if (state.endRequestInProgress || state.ended) return;
  state.endRequestInProgress = true;
  closeEndChatModal({ restoreFocus: false });
  updateChatControls();
  try {
    const response = await fetch("/api/end-chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ session_id: state.sessionId, language: state.language })
    });
    const data = await response.json();
    if (!response.ok) throw new Error("End chat failed");
    state.ended = true;
    state.selectedFeedback = "";
    appendMessage("bot", "", { messageKey: "end_thanks", feedback: true });
  } catch {
    appendMessage("bot", "", { messageKey: "end_error" });
    state.ended = false;
  } finally {
    state.endRequestInProgress = false;
    updateChatControls();
  }
}

function resetConversation() {
  state.sessionId = crypto.randomUUID();
  sessionStorage.setItem("sfs_session_id", state.sessionId);
  state.ended = false;
  state.endRequestInProgress = false;
  state.feedbackSubmitted = false;
  state.selectedFeedback = "";
  closeEndChatModal({ restoreFocus: false });
  messages.textContent = "";
  input.value = "";
  resizeInput();
  updateChatControls();
  appendMessage("bot", "", { messageKey: "welcome", suggestions: true });
  requestAnimationFrame(() => {
    messagesWrap.scrollTo({ top: 0, behavior: "smooth" });
    input.focus({ preventScroll: true });
  });
}

function openDrawer() {
  sidebar.classList.add("open");
  drawerBackdrop.hidden = false;
}

function closeDrawer() {
  sidebar.classList.remove("open");
  drawerBackdrop.hidden = true;
}

function openAppointmentModal() {
  state.lastFocused = document.activeElement;
  state.appointmentModalOpen = true;
  appointmentModal.hidden = false;
  appointmentError.hidden = true;
  appointmentSuccess.hidden = true;
  appointmentAddress.hidden = true;
  appointmentForm.querySelector("[name='full_name']").focus();
}

function closeAppointmentModal({ restoreFocus = true } = {}) {
  state.appointmentModalOpen = false;
  appointmentModal.hidden = true;
  if (restoreFocus && state.lastFocused) state.lastFocused.focus({ preventScroll: true });
}

function validateAppointment(formData) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[+\d][\d\s().-]{6,22}$/;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const selectedDate = formData.preferred_date ? new Date(`${formData.preferred_date}T00:00:00`) : null;
  if (!formData.meeting_type) return t("appointment_type_required");
  if (!formData.full_name) return t("appointment_name_required");
  if (!emailPattern.test(formData.email)) return t("appointment_email_required");
  if (!phonePattern.test(formData.phone)) return t("appointment_phone_required");
  if (!formData.purpose) return t("appointment_purpose_required");
  if (!selectedDate || selectedDate < today) return t("appointment_date_required");
  if (!formData.preferred_time) return t("appointment_time_required");
  return "";
}

function appointmentPayload() {
  const data = new FormData(appointmentForm);
  return {
    meeting_type: data.get("meeting_type") || "",
    full_name: String(data.get("full_name") || "").trim(),
    email: String(data.get("email") || "").trim(),
    phone: String(data.get("phone") || "").trim(),
    purpose: data.get("purpose") || "",
    preferred_date: data.get("preferred_date") || "",
    preferred_time: data.get("preferred_time") || "",
    message: String(data.get("message") || "").trim(),
    language: state.language
  };
}

function showAppointmentAddress(data) {
  appointmentAddress.hidden = !data.address;
  appointmentAddress.textContent = "";
  if (!data.address) return;
  const label = document.createElement("strong");
  label.textContent = t("official_address");
  const text = document.createElement("p");
  text.textContent = data.address;
  const link = document.createElement("a");
  link.href = data.maps_url;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.textContent = t("open_maps");
  appointmentAddress.append(label, text, link);
}

async function submitAppointmentRequest(event) {
  event.preventDefault();
  if (state.appointmentSubmitting) return;
  const payload = appointmentPayload();
  const validationError = validateAppointment(payload);
  if (validationError) {
    appointmentError.textContent = validationError;
    appointmentError.hidden = false;
    appointmentSuccess.hidden = true;
    return;
  }
  state.appointmentSubmitting = true;
  updateChatControls();
  appointmentError.hidden = true;
  appointmentSuccess.hidden = true;
  try {
    const response = await fetch("/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || t("appointment_failed"));
    appointmentSuccess.textContent = payload.meeting_type === "Online Meeting" ? t("online_saved") : t("campus_saved");
    appointmentSuccess.hidden = false;
    showAppointmentAddress(data);
    appointmentForm.reset();
  } catch (error) {
    appointmentError.textContent = error.message || t("appointment_failed");
    appointmentError.hidden = false;
  } finally {
    state.appointmentSubmitting = false;
    updateChatControls();
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage(input.value);
});

input.addEventListener("input", resizeInput);
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});

quickActions.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-prompt]");
  if (!button || button.disabled) return;
  closeDrawer();
  sendMessage(button.dataset.prompt, button.dataset.topic);
});

languageTrigger.addEventListener("click", openLanguageModal);
closeLanguage.addEventListener("click", closeLanguageModal);
languageSearch.addEventListener("input", () => renderLanguageList(languageSearch.value));
languageList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-lang]");
  if (!button) return;
  setLanguage(button.dataset.lang);
  closeLanguageModal();
});
languageModal.addEventListener("click", (event) => {
  if (event.target === languageModal) closeLanguageModal();
});

appointmentButton.addEventListener("click", openAppointmentModal);
closeAppointment.addEventListener("click", closeAppointmentModal);
cancelAppointment.addEventListener("click", closeAppointmentModal);
appointmentModal.addEventListener("click", (event) => {
  if (event.target === appointmentModal) closeAppointmentModal();
});
appointmentForm.addEventListener("submit", submitAppointmentRequest);

endChatButton.addEventListener("click", openEndChatModal);
cancelEnd.addEventListener("click", closeEndChatModal);
confirmEnd.addEventListener("click", confirmEndChat);
endModal.addEventListener("click", (event) => {
  if (event.target === endModal) closeEndChatModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (state.languageModalOpen) closeLanguageModal();
    if (state.appointmentModalOpen) closeAppointmentModal();
    if (state.endModalOpen) closeEndChatModal();
    closeDrawer();
  }
});

menuButton.addEventListener("click", openDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);

function initializeActiveChat() {
  state.busy = false;
  state.ended = false;
  state.endModalOpen = false;
  state.endRequestInProgress = false;
  state.feedbackSubmitted = false;
  state.selectedFeedback = "";
  syncEndModal();
  messages.textContent = "";
  input.value = "";
  resizeInput();
  updateChatControls();
  appendMessage("bot", "", { messageKey: "welcome", suggestions: true });
}

setLanguage(state.language);
initializeActiveChat();

window.addEventListener("pageshow", (event) => {
  if (event.persisted) initializeActiveChat();
});
