(() => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const DB = window.OBD_DB;

  // ==================== TRANSLATIONS (HE / AR / EN) ====================
  const T = {
    he: {
      title: 'OBD Pro למוסך', offlineReady: 'זמין אופליין', onlineReady: 'מחובר • זמין אופליין',
      installApp: 'התקן באנדרואיד', installNow: 'התקן עכשיו על מסך הבית',
      mcode: 'יש לי קוד OBD', mdesc: 'תיאור תקלה / תסמין',
      hint: 'הקלידו קוד אחד או כמה (למשל P0171, P0300) או חפשו בעברית',
      dhint: 'תארו מה הרכב עושה (רעידות, עשן, בלמים, גיר, לא מניע...)',
      descph: 'למשל: רעידות בסרק וחוסר סחיבה בעלייה, או רעש חריקה מהבלם הקדמי',
      shoot: 'צילום מסך סורק', gallery: 'מהגלריה',
      plate: 'מספר רישוי', km: 'ק"מ (אופציונלי)', car: 'רכב (יצרן, דגם, שנה, מנוע)',
      sym: 'תסמינים בנהיגה (אופציונלי)', go: '🔍 אבחון מיידי', newCar: 'רכב חדש', stop: 'עצירה',
      bad: 'קוד תקין נראה כך: P0301 (אפשר להפריד כמה קודים בפסיק)',
      baddesc: 'תארו את התקלה בכמה מילים (לפחות 4 תווים)',
      reading: 'מנתח את הצילום עם AI…', thinking: 'מייצר אבחון AI מעמיק…',
      photoLoaded: 'התמונה צורפה! הקלידו את הקוד המופיע בתמונה (או הוסיפו מפתח Gemini בהגדרות לזיהוי אוטומטי).',
      found: 'הקוד זוהה אוטומטית מהצילום! ודאו שהוא מדויק ולחצו אבחון מיידי.',
      nocode: 'לא זוהה קוד ברור בצילום. הקלידו ידנית או צלמו תמונה חדה יותר.',
      stopd: '⛔ עצירה מיידית — סיכון לנזק או בטיחות', careful: '⚠️ נסיעה בזהירות עד לטיפול', ok: '✅ אפשר לנסוע, לטפל בקרוב',
      corrTitle: '⚡ זיהוי דפוס מוסך (שילוב קודים):',
      causes: 'סיבות אפשריות', high: 'סבירות גבוהה', medium: 'סבירות בינונית', low: 'סבירות נמוכה',
      steps: 'צ\'קליסט בדיקה למכונאי', tools: 'כלי נדרש', pro: '💡 טיפ מוסך / מתי להסלים',
      notesTitle: 'הערות מכונאי וסטטוס כרטיס', notesPh: 'רשמו מדידות (מתח, לחץ דלק, קומפרסיה), חלקים נדרשים או הערות ללקוח...',
      stAll: 'הכל', stOpen: 'בבדיקה', stParts: 'ממתין לחלקים', stDone: 'טופל',
      waShare: '💬 שלח בוואטסאפ', copy: '📋 העתק סיכום', copied: 'הועתק!', printPdf: '🖨️ הדפס / PDF',
      web: '🔎 חיפוש גוגל', yt: '▶️ סרטוני YouTube', cq: '🤖 העתק פרומפט AI', aiDeep: '✨ אבחון AI לדגם זה',
      example: 'דוגמה לאבחון מוסך — הקלידו קוד למעלה לאבחון רכב אמיתי.',
      offlineBadge: '⚡ אבחון אופליין מיידי', aiBadge: '✨ אבחון AI מעמיק',
      ask: 'שאלת המשך ל-AI על הרכב הזה', askph: 'למשל: החלפתי סליל ומצת והקוד חזר, מה לבדוק עכשיו?', send: 'שליחה',
      navDiag: 'אבחון', navTools: 'כלי מוסך', navHist: 'כרטיסים', navSet: 'הגדרות',
      toolTrim: '⛽ טרים דלק', toolBatt: '🔋 מצבר וטעינה', toolPinout: '🔌 שקע OBD', toolDash: '⚠️ נורות לוח',
      trimTitle: 'מנתח Fuel Trim (STFT / LTFT)', trimSub: 'הזינו ערכי טרים בסרק וב-2500 סל"ד כדי להפריד מיד בין דליפת וואקום לבעיית דלק/MAF.',
      stftIdle: 'STFT בסרק (%)', ltftIdle: 'LTFT בסרק (%)', stftRpm: 'STFT ב-2500 סל"ד (%)', ltftRpm: 'LTFT ב-2500 סל"ד (%)',
      analyzeBtn: 'נתח תוצאות',
      battTitle: 'בודק מצבר ואלטרנטור (12V)', battSub: 'הזינו קריאות מולטימטר לקבלת אבחנה מיידית של המצבר והטעינה.',
      vOff: 'מתח מנוע כבוי (V)', vCrank: 'מתח מינימלי בסטרטר (V)', vIdle: 'מתח מנוע עובד בסרק (V)', vLoad: 'מתח תחת עומס (אורות+מזגן) (V)',
      pinTitle: 'פינאאוט שקע OBD-II (16 פינים — J1962)', pinSub: 'לחצו על כל פין בתרשים לקבלת תפקיד, מתח תקין וטיפ לבדיקה.',
      dashTitle: 'מקרא נורות אזהרה בלוח המחוונים', dashSub: 'לחצו על נורה לקבלת משמעות, דחיפות והמלצת מוסך.',
      hist: 'כרטיסי עבודה והיסטוריה', exportJson: 'ייצוא גיבוי', importJson: 'ייבוא',
      emptyHist: 'אין עדיין כרטיסי עבודה שמורים. כל אבחון שתבצעו יישמר כאן אוטומטית!',
      openCard: 'פתח כרטיס', del: 'מחיקה',
      setAndroid: '📲 התקנה כאפליקציה באנדרואיד',
      installHow: 'התקנה ידנית מ-Chrome באנדרואיד: לחצו על תפריט 3 הנקודות (⋮) למעלה → בחרו "התקן אפליקציה" או "הוסף למסך הבית". האפליקציה תיפתח במסך מלא ותעבוד גם אופליין!',
      setShop: '🔧 פרטי המוסך (לדוחות וואטסאפ והדפסה)', shopName: 'שם המוסך', mechName: 'שם המכונאי / מאבחן', saveSettings: 'שמור הגדרות',
      setAi: '🤖 שדרוג AI אופציונלי (צילום קוד אוטומטי וקודים נדירים)',
      setAiDesc: 'האפליקציה עובדת 100% אופליין בלי מפתח. הזנת מפתח Gemini API (חינמי מ-Google AI Studio) מאפשרת זיהוי קודים אוטומטי מתמונה ואבחון AI מותאם לדגם הרכב. המפתח נשמר רק במכשיר.',
      saveKey: 'שמור מפתח', clearKey: 'מחק מפתח', setStats: '📊 נתוני האפליקציה',
      foot: 'המידע מהווה כלי עזר מקצועי לעובדי המוסך ואינו מחליף בדיקות מדידה, בטיחות והנחיות יצרן.',
      savedOk: 'נשמר בהצלחה!', noKeyMsg: 'להפעלת AI חי יש להזין מפתח Gemini API בלשונית הגדרות (או להשתמש בכפתור העתק פרומפט AI).',
      noMic: 'הכתבה קולית אינה נתמכת בדפדפן זה.',
      pwaInstalled: '✅ האפליקציה מותקנת ופועלת במצב אפליקציה מלא (Standalone)!',
      pwaReady: '✅ המכשיר מוכן להתקנה! לחצו על הכפתור הירוק למטה להתקנה מיידית.',
      pwaManual: 'ℹ️ פתחו קישור זה בדפדפן Chrome באנדרואיד ולחצו בתפריט (⋮) על "התקן אפליקציה".'
    },
    ar: {
      title: 'OBD Pro للكراج', offlineReady: 'يعمل بدون إنترنت', onlineReady: 'متصل • يعمل أوفلاين',
      installApp: 'تثبيت على أندرويد', installNow: 'تثبيت الآن على الشاشة الرئيسية',
      mcode: 'لديّ رمز OBD', mdesc: 'وصف المشكلة / الأعراض',
      hint: 'اكتب رمزًا أو عدة رموز (مثل P0171, P0300) أو ابحث بالكلمات',
      dhint: 'صِف المشكلة (اهتزاز، دخان، فرامل، قير، لا تعمل...)',
      descph: 'مثلًا: اهتزاز في السكون وضعف عزم، أو صرير من العجلة الأمامية عند الفرملة',
      shoot: 'تصوير شاشة الفحص', gallery: 'من المعرض',
      plate: 'رقم اللوحة', km: 'العداد (كم)', car: 'السيارة (الشركة، الطراز، السنة)',
      sym: 'أعراض القيادة (اختياري)', go: '🔍 تشخيص فوري', newCar: 'سيارة جديدة', stop: 'إيقاف',
      bad: 'الرمز الصحيح يبدو هكذا: P0301 (افصل الرموز بفاصلة)',
      baddesc: 'صِف المشكلة ببضع كلمات (4 أحرف على الأقل)',
      reading: 'جارٍ قراءة الصورة بالذكاء الاصطناعي…', thinking: 'جارٍ توليد تشخيص AI متقدم…',
      photoLoaded: 'تم إرفاق الصورة! اكتب الرمز الظاهر (أو أضف مفتاح Gemini في الإعدادات للقراءة التلقائية).',
      found: 'تم استخراج الرمز من الصورة! تأكد منه ثم اضغط تشخيص فوري.',
      nocode: 'لم يُعثر على رمز واضح في الصورة. اكتبه يدويًا.',
      stopd: '⛔ توقف فورًا — خطر على السلامة أو المحرك', careful: '⚠️ قُد بحذر حتى الإصلاح', ok: '✅ يمكن القيادة، يُفضّل الإصلاح قريبًا',
      corrTitle: '⚡ ترابط أعطال الكراج:',
      causes: 'الأسباب المحتملة', high: 'احتمال مرتفع', medium: 'احتمال متوسط', low: 'احتمال منخفض',
      steps: 'قائمة فحص الميكانيكي', tools: 'الأداة المطلوبة', pro: '💡 نصيحة الكراج',
      notesTitle: 'ملاحظات الميكانيكي وحالة البطاقة', notesPh: 'سجّل القياسات والقطع المطلوبة أو ملاحظات للعميل...',
      stAll: 'الكل', stOpen: 'قيد الفحص', stParts: 'بانتظار قطع', stDone: 'تم الإصلاح',
      waShare: '💬 إرسال عبر واتساب', copy: '📋 نسخ الملخص', copied: 'تم النسخ!', printPdf: '🖨️ طباعة / PDF',
      web: '🔎 بحث جوجل', yt: '▶️ فيديوهات YouTube', cq: '🤖 نسخ سؤال AI', aiDeep: '✨ تشخيص AI لهذا الطراز',
      example: 'مثال تشخيص — اكتب رمزًا أعلاه لفحص سيارة حقيقية.',
      offlineBadge: '⚡ تشخيص فوري أوفلاين', aiBadge: '✨ تشخيص AI متقدم',
      ask: 'سؤال متابعة للذكاء الاصطناعي', askph: 'مثلًا: بدّلت الكويل وعاد العطل، ما الخطوة التالية؟', send: 'إرسال',
      navDiag: 'تشخيص', navTools: 'أدوات', navHist: 'البطاقات', navSet: 'الإعدادات',
      toolTrim: '⛽ Fuel Trim', toolBatt: '🔋 البطارية', toolPinout: '🔌 فيشة OBD', toolDash: '⚠️ اللمبات',
      trimTitle: 'محلل Fuel Trim (STFT / LTFT)', trimSub: 'أدخل القيم في السكون وعند 2500 دورة للفصل فورًا بين تسريب الهواء ونقص الوقود.',
      stftIdle: 'STFT في السكون (%)', ltftIdle: 'LTFT في السكون (%)', stftRpm: 'STFT عند 2500 دورة (%)', ltftRpm: 'LTFT عند 2500 دورة (%)',
      analyzeBtn: 'تحليل النتائج',
      battTitle: 'فاحص البطارية والدينمو (12V)', battSub: 'أدخل قراءات الملتيمتر للحصول على تشخيص فوري.',
      vOff: 'المحرك مطفأ (V)', vCrank: 'أثناء التشغيل (V)', vIdle: 'شغال بدون حمل (V)', vLoad: 'تحت الحمل (أضواء+مكيف) (V)',
      pinTitle: 'مخطط فيشة OBD-II (16 طرفًا)', pinSub: 'اضغط على أي طرف لمعرفة وظيفته والجهد السليم.',
      dashTitle: 'دليل لمبات التحذير في الطبلون', dashSub: 'اضغط على أي لمبة لمعرفة المعنى والإجراء المطلوب.',
      hist: 'بطاقات العمل والسجل', exportJson: 'تصدير نسخة', importJson: 'استيراد',
      emptyHist: 'لا توجد بطاقات محفوظة بعد. كل فحص يُحفظ هنا تلقائيًا!',
      openCard: 'فتح البطاقة', del: 'حذف',
      setAndroid: '📲 التثبيت كتطبيق على أندرويد',
      installHow: 'التثبيت اليدوي من Chrome على أندرويد: اضغط القائمة (⋮) بالأعلى ← اختر "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية".',
      setShop: '🔧 بيانات الكراج (لتقارير واتساب والطباعة)', shopName: 'اسم الكراج', mechName: 'اسم الميكانيكي', saveSettings: 'حفظ الإعدادات',
      setAi: '🤖 ترقية AI اختيارية (قراءة الصور والأكواد النادرة)',
      setAiDesc: 'التطبيق يعمل 100% بدون إنترنت. يمكنك إضافة مفتاح Gemini API مجاني لتفعيل قراءة الصور بالذكاء الاصطناعي والتشخيص المتعمق.',
      saveKey: 'حفظ المفتاح', clearKey: 'حذف المفتاح', setStats: '📊 بيانات التطبيق',
      foot: 'المعلومات أداة مساعدة للفنيين ولا تغني عن القياس المباشر وإرشادات الشركة المصنعة.',
      savedOk: 'تم الحفظ بنجاح!', noKeyMsg: 'لتفعيل AI المباشر أضف مفتاح Gemini في الإعدادات (أو استخدم زر نسخ سؤال AI).',
      noMic: 'الإملاء الصوتي غير مدعوم في هذا المتصفح.',
      pwaInstalled: '✅ التطبيق مثبّت ويعمل بوضع التطبيق الكامل!',
      pwaReady: '✅ الجهاز جاهز للتثبيت! اضغط الزر الأخضر أدناه.',
      pwaManual: 'ℹ️ افتح الرابط في Chrome على أندرويد واضغط القائمة (⋮) ← "تثبيت التطبيق".'
    },
    en: {
      title: 'OBD Garage Pro', offlineReady: 'Offline Ready', onlineReady: 'Online • Offline Ready',
      installApp: 'Install Android App', installNow: 'Install to Home Screen',
      mcode: 'I have an OBD code', mdesc: 'Describe symptom',
      hint: 'Type one or more codes (e.g. P0171, P0300) or search by keyword',
      dhint: 'Describe what happens (misfire, smoke, brakes, trans, no-start...)',
      descph: 'e.g. Rough idle and hesitation on hills, or front brake squeal when cold',
      shoot: 'Photo Scanner', gallery: 'Gallery',
      plate: 'License Plate', km: 'Mileage (km)', car: 'Vehicle (Make, Model, Year, Engine)',
      sym: 'Driving symptoms (optional)', go: '🔍 Diagnose Now', newCar: 'New Car', stop: 'Stop',
      bad: 'Valid code format: P0301 (separate multiple codes with commas)',
      baddesc: 'Please describe the problem (at least 4 characters)',
      reading: 'Reading scanner photo with AI…', thinking: 'Running AI vehicle deep-dive…',
      photoLoaded: 'Photo attached! Type the code shown above (or add a free Gemini key in Settings for auto-OCR).',
      found: 'Code extracted from photo! Verify it and tap Diagnose Now.',
      nocode: 'No clear code detected in photo. Type manually or try a sharper shot.',
      stopd: '⛔ Stop Driving — Safety / Engine Risk', careful: '⚠️ Drive Carefully Until Repaired', ok: '✅ Safe to Drive, Repair Soon',
      corrTitle: '⚡ Workshop Pattern Detected (Multi-Code):',
      causes: 'Likely Causes', high: 'High likelihood', medium: 'Possible', low: 'Less likely',
      steps: 'Mechanic Inspection Checklist', tools: 'Tool needed', pro: '💡 Shop Pro Tip / Escalation',
      notesTitle: 'Mechanic Notes & Job Status', notesPh: 'Log readings (voltage, fuel pressure, compression), needed parts, or customer notes...',
      stAll: 'All', stOpen: 'Inspecting', stParts: 'Waiting Parts', stDone: 'Fixed',
      waShare: '💬 Send via WhatsApp', copy: '📋 Copy Summary', copied: 'Copied!', printPdf: '🖨️ Print / PDF',
      web: '🔎 Google Search', yt: '▶️ YouTube Fixes', cq: '🤖 Copy AI Prompt', aiDeep: '✨ AI Deep-Dive',
      example: 'Sample workshop diagnosis — enter a code above to diagnose a real vehicle.',
      offlineBadge: '⚡ Instant Offline Diagnosis', aiBadge: '✨ AI Vehicle Deep-Dive',
      ask: 'Ask AI follow-up about this vehicle', askph: 'e.g. Swapped coil and plug, misfire stayed on Cyl 1 — next check?', send: 'Send',
      navDiag: 'Diagnose', navTools: 'Tools', navHist: 'Job Cards', navSet: 'Settings',
      toolTrim: '⛽ Fuel Trim', toolBatt: '🔋 Battery', toolPinout: '🔌 OBD Pinout', toolDash: '⚠️ Dash Lights',
      trimTitle: 'Fuel Trim Analyzer (STFT / LTFT)', trimSub: 'Enter Idle vs 2500 RPM trims to instantly separate vacuum leaks from fuel/MAF faults.',
      stftIdle: 'Idle STFT (%)', ltftIdle: 'Idle LTFT (%)', stftRpm: '2500 RPM STFT (%)', ltftRpm: '2500 RPM LTFT (%)',
      analyzeBtn: 'Analyze Readings',
      battTitle: '12V Battery & Alternator Tester', battSub: 'Enter multimeter readings for an instant charging system verdict.',
      vOff: 'Engine Off (V)', vCrank: 'Cranking Min (V)', vIdle: 'Running Idle (V)', vLoad: 'Under Load (A/C+Lights) (V)',
      pinTitle: 'OBD-II 16-Pin DLC Pinout (J1962)', pinSub: 'Tap any pin for function, expected voltage/resistance, and no-comm test tips.',
      dashTitle: 'Dashboard Warning Lights Guide', dashSub: 'Tap any warning icon for meaning, severity, and shop action.',
      hist: 'Workshop Job Cards', exportJson: 'Export Backup', importJson: 'Import',
      emptyHist: 'No saved job cards yet. Every diagnosis is logged here automatically!',
      openCard: 'Open Card', del: 'Delete',
      setAndroid: '📲 Install as an Android App',
      installHow: 'Manual install in Android Chrome: tap the 3-dot menu (⋮) → choose "Install app" or "Add to Home screen". Runs full-screen and 100% offline!',
      setShop: '🔧 Workshop Info (for WhatsApp & Print Reports)', shopName: 'Shop Name', mechName: 'Mechanic Name', saveSettings: 'Save Settings',
      setAi: '🤖 Optional AI Boost (Photo OCR & Rare OEM Codes)',
      setAiDesc: 'Works 100% offline with no API key. Adding a free Gemini API key (Google AI Studio) unlocks automatic scanner photo OCR and model-specific AI deep-dives. Stored locally only.',
      saveKey: 'Save Key', clearKey: 'Remove Key', setStats: '📊 App Info',
      foot: 'Professional workshop aid — always verify with physical measurements and OEM service manuals.',
      savedOk: 'Saved!', noKeyMsg: 'Add a free Gemini API key in Settings for live AI (or use Copy AI Prompt).',
      noMic: 'Voice dictation is not supported in this browser.',
      pwaInstalled: '✅ Installed and running in standalone Android app mode!',
      pwaReady: '✅ Ready to install! Tap the green button below.',
      pwaManual: 'ℹ️ Open this page in Android Chrome and tap Menu (⋮) → "Install app".'
    }
  };

  // ==================== STATE ====================
  let lang = 'he';
  let theme = 'dark';
  let mode = 'code';
  let activeView = 'diag';
  let histFilter = 'all';
  let hist = [];
  let settings = { shopName: '', mechName: '', geminiKey: '' };
  let cur = null;
  let ctl = null;
  let deferredInstall = null;
  let currentPhotoData = '';

  const t = k => T[lang]?.[k] ?? T.he[k] ?? k;

  // Load persisted state
  try {
    const savedLang = localStorage.getItem('obdProLang');
    if (savedLang && T[savedLang]) lang = savedLang;
    const savedTheme = localStorage.getItem('obdProTheme');
    if (savedTheme === 'light' || savedTheme === 'dark') theme = savedTheme;
    const savedHist = JSON.parse(localStorage.getItem('obdProHist') || '[]');
    if (Array.isArray(savedHist)) hist = savedHist.filter(x => x && x.id);
    const savedSet = JSON.parse(localStorage.getItem('obdProSet') || '{}');
    if (savedSet && typeof savedSet === 'object') settings = { ...settings, ...savedSet };
  } catch {}

  const saveState = () => {
    try {
      localStorage.setItem('obdProLang', lang);
      localStorage.setItem('obdProTheme', theme);
      localStorage.setItem('obdProHist', JSON.stringify(hist.slice(0, 120)));
      localStorage.setItem('obdProSet', JSON.stringify(settings));
    } catch {}
    updateBadges();
  };

  const makeExample = () => ({
    id: 'ex',
    isExample: true,
    codes: 'P0301',
    plate: '',
    km: '',
    car: '',
    sym: '',
    desc: '',
    notes: '',
    status: 'open',
    done: [],
    ts: Date.now(),
    aiBy: {},
    ans: ''
  });
  cur = makeExample();

  // Toast helper
  let toastTimer = null;
  function toast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  function say(keyOrText, spinning = false, isRaw = false) {
    $('stat').hidden = !keyOrText;
    $('msg').textContent = keyOrText ? (isRaw ? keyOrText : t(keyOrText)) : '';
    $('stop').hidden = !spinning;
    $('stat').classList.toggle('on', !!spinning);
  }

  // Format Israeli license plate nicely (7 or 8 digits)
  function formatPlate(val) {
    const d = String(val || '').replace(/\D/g, '').slice(0, 8);
    if (d.length === 8) return `${d.slice(0, 3)}-${d.slice(3, 5)}-${d.slice(5)}`;
    if (d.length === 7) return `${d.slice(0, 2)}-${d.slice(2, 5)}-${d.slice(5)}`;
    return d;
  }

  // ==================== DIAGNOSIS RESOLUTION ====================
  function getDiag(entry, L) {
    if (entry.aiBy && entry.aiBy[L]) return entry.aiBy[L];
    if (entry.codes) {
      const arr = DB.normalizeCodes(entry.codes);
      if (arr.length) return DB.diagnoseCodes(arr, L);
    }
    return DB.diagnoseSymptom(entry.desc || entry.sym || '', L);
  }

  function buildPromptText(entry) {
    const L = lang;
    const Q = {
      he: ['אתה מכונאי ומאבחן רכב בכיר. עזור לי לאבחן תקלה במוסך.', 'קודי תקלה', 'רכב', 'ק"מ', 'תסמינים', 'הערות/מדידות שכבר בוצעו', 'תן הסבר מדויק לדגם הזה (כולל מחלות ילדות/TSB מוכרות), האם בטוח לנסוע, סיבות מדורגות מהסבירה ביותר, וצעדי בדיקה מעשיים עם ערכי מדידה (וולט/אוהם/בר/טרים).', 'פתרון תקלה'],
      ar: ['أنت فني تشخيص سيارات خبير. ساعدني في تشخيص عطل بالكراج.', 'رموز الأعطال', 'السيارة', 'العداد', 'الأعراض', 'ملاحظات/قياسات', 'اشرح السبب الدقيق لهذا الطراز، الأسباب المحتملة مرتبة، وخطوات الفحص العملية مع قيم القياس.', 'حل العطل'],
      en: ['You are a master automotive diagnostic technician. Help diagnose this shop vehicle.', 'Fault codes', 'Vehicle', 'Mileage', 'Symptoms', 'Existing measurements/notes', 'Give model-specific known issues/TSBs, driveability safety, ranked likely causes, and step-by-step diagnostic tests with expected specs (volts/ohms/bar/fuel trims).', 'fix']
    }[L];
    return [
      Q[0],
      entry.codes && `${Q[1]}: ${entry.codes}`,
      entry.car && `${Q[2]}: ${entry.car}`,
      entry.km && `${Q[3]}: ${entry.km}`,
      (entry.desc || entry.sym) && `${Q[4]}: ${entry.desc || entry.sym}`,
      entry.notes && `${Q[5]}: ${entry.notes}`,
      Q[6]
    ].filter(Boolean).join('\n');
  }

  function buildSummaryText(entry, r) {
    const shopLine = [settings.shopName, settings.mechName].filter(Boolean).join(' • ');
    const header = [
      shopLine ? `🔧 ${shopLine}` : '🔧 OBD Garage Pro',
      entry.plate ? `🚗 ${t('plate')}: ${entry.plate}` : '',
      entry.car ? `🚘 ${entry.car}${entry.km ? ` (${entry.km} km)` : ''}` : '',
      entry.codes ? `📟 ${entry.codes}` : (entry.desc ? `📝 ${entry.desc}` : '')
    ].filter(Boolean).join('\n');

    const sev = r.severity === 'stop' ? t('stopd') : t(r.severity);
    const stepsTxt = r.steps.map((s, i) => `${entry.done?.includes(i) ? '☑' : '☐'} ${i + 1}. ${s.title}`).join('\n');
    const notesTxt = entry.notes ? `\n📝 ${t('notesTitle')}:\n${entry.notes}` : '';

    return `${header}\n\n📌 ${r.title}\n${sev}\n${r.drive}\n\n${t('causes')}:\n${r.causes.map(c => `• ${c.name}`).join('\n')}\n\n${t('steps')}:\n${stepsTxt}${notesTxt}\n\n${t('pro')}: ${r.pro}`;
  }

  // ==================== RENDERING ====================
  function applyThemeAndLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    document.documentElement.dataset.theme = theme;
    $('themeBtn').textContent = theme === 'dark' ? '☀️' : '🌙';
    document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
    document.querySelectorAll('[data-l]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === lang)));
    document.querySelectorAll('[data-m]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.m === mode)));
    $('dev').classList.toggle('d', mode === 'desc');
    $('symbox').hidden = mode === 'desc';
    $('desc').placeholder = t('descph');
    $('histSearch').placeholder = lang === 'he' ? 'חיפוש לפי מספר רישוי, קוד, דגם רכב או הערות...'
      : lang === 'ar' ? 'ابحث برقم اللوحة أو الرمز أو الطراز أو الملاحظات...'
      : 'Search by plate, code, vehicle or notes...';
    updateOnlinePill();
    updatePwaStatus();
    renderQuickChips();
    renderResult();
    renderHistory();
    renderPinout();
    renderDashLights();
  }

  function renderQuickChips() {
    $('quickChips').innerHTML = DB.QUICK_CODES.map(c =>
      `<button type="button" class="chip" data-chip="${c}">${c}</button>`
    ).join('');
  }

  function renderResult() {
    if (!cur) return;
    const r = getDiag(cur, lang);
    const W = { high: 90, medium: 55, low: 25 };
    const doneSet = new Set(cur.done || []);
    const totalSteps = r.steps.length;
    const doneCount = r.steps.filter((_, i) => doneSet.has(i)).length;
    const labelTxt = cur.codes || cur.desc || '';
    const qStr = encodeURIComponent([cur.codes, cur.car, cur.desc || cur.sym, lang === 'he' ? 'תקלה פתרון' : lang === 'ar' ? 'حل عطل' : 'fix diagnosis'].filter(Boolean).join(' '));
    const ytStr = encodeURIComponent([cur.codes, cur.car, 'fix diagnosis'].filter(Boolean).join(' '));
    const badgeTxt = r.offline ? t('offlineBadge') : t('aiBadge');

    $('out').innerHTML = `
      ${cur.isExample ? `<p class="meta">${esc(t('example'))}</p>` : ''}

      ${r.alerts && r.alerts.length ? `
        <div class="alert-banner">
          <strong>${esc(t('corrTitle'))}</strong>
          ${r.alerts.map(a => `<p>• ${esc(a)}</p>`).join('')}
        </div>` : ''}

      <div class="card sec">
        <div class="sec-head" style="flex-wrap:wrap">
          <div class="h-badges">
            ${cur.plate ? `<span class="plate-mini">${esc(cur.plate)}</span>` : ''}
            ${labelTxt ? `<span class="code-mini"><bdi>${esc(labelTxt)}</bdi></span>` : ''}
            ${cur.car ? `<span class="meta">${esc(cur.car)}${cur.km ? ` • ${esc(cur.km)} km` : ''}</span>` : ''}
          </div>
          <span class="progress-pill">${esc(badgeTxt)}</span>
        </div>
        <h2>${esc(r.title)}</h2>
        <p>${esc(r.meaning)}</p>
        ${r.suggestedCodes ? `<p class="meta">OBD: <bdi>${esc(r.suggestedCodes)}</bdi></p>` : ''}
        ${r.breakdown && r.breakdown.length > 1 ? `
          <div class="breakdown">
            ${r.breakdown.map(b => `<span class="code-pill ${esc(b.severity)}"><bdi>${esc(b.code)}</bdi> ${esc(b.title)}</span>`).join('')}
          </div>` : ''}
      </div>

      <div class="verd ${esc(r.severity)}">
        <strong>${esc(t(r.severity === 'stop' ? 'stopd' : r.severity))}</strong>
        ${esc(r.drive)}
      </div>

      <div class="card sec">
        <h2>${esc(t('causes'))}</h2>
        ${r.causes.map(c => {
          const lk = W[c.likelihood] ? c.likelihood : 'medium';
          return `<div class="cause"><div><span>${esc(c.name)}</span><small>${esc(t(lk))}</small></div><i><u style="width:${W[lk]}%"></u></i></div>`;
        }).join('')}
      </div>

      <div class="card sec">
        <div class="sec-head">
          <h2>${esc(t('steps'))}</h2>
          <span class="progress-pill" id="stepProg">${doneCount}/${totalSteps}</span>
        </div>
        ${r.steps.map((s, i) => `
          <label class="step${doneSet.has(i) ? ' done' : ''}">
            <input type="checkbox" data-step="${i}" ${doneSet.has(i) ? 'checked' : ''}>
            <span>
              <h3>${i + 1}. ${esc(s.title)}</h3>
              <p>${esc(s.detail)}</p>
              ${s.tools ? `<span class="tool-tag">🔧 ${esc(t('tools'))}: ${esc(s.tools)}</span>` : ''}
            </span>
          </label>`).join('')}
      </div>

      <div class="pro-box sec">
        <h3>${esc(t('pro'))}</h3>
        <p>${esc(r.pro)}</p>
      </div>

      ${!cur.isExample ? `
      <div class="card sec">
        <div class="sec-head">
          <h3>📝 ${esc(t('notesTitle'))}</h3>
          <button type="button" id="micNotes" class="btn-mini">🎙️</button>
        </div>
        <div class="status-bar">
          <button type="button" class="st-btn${cur.status === 'open' ? ' active' : ''}" data-jst="open">${esc(t('stOpen'))}</button>
          <button type="button" class="st-btn${cur.status === 'parts' ? ' active' : ''}" data-jst="parts">${esc(t('stParts'))}</button>
          <button type="button" class="st-btn${cur.status === 'done' ? ' active' : ''}" data-jst="done">${esc(t('stDone'))}</button>
        </div>
        <textarea id="jobNotes" rows="3" placeholder="${esc(t('notesPh'))}">${esc(cur.notes || '')}</textarea>
      </div>` : ''}

      <div class="card sec">
        <div class="action-grid">
          <button type="button" id="waBtn" class="btn-wa">${esc(t('waShare'))}</button>
          <button type="button" id="copyBtn" class="btn-sec">${esc(t('copy'))}</button>
          <button type="button" id="printBtn" class="btn-sec">${esc(t('printPdf'))}</button>
          <button type="button" id="aiDeepBtn" class="btn-sec">${esc(t('aiDeep'))}</button>
          <button type="button" id="copyPromptBtn" class="btn-sec">${esc(t('cq'))}</button>
          <a class="btn-sec" href="https://www.google.com/search?q=${qStr}" target="_blank" rel="noopener">${esc(t('web'))}</a>
          <a class="btn-sec" href="https://www.youtube.com/results?search_query=${ytStr}" target="_blank" rel="noopener">${esc(t('yt'))}</a>
        </div>
      </div>

      ${settings.geminiKey ? `
      <form id="askForm" class="card sec">
        <h3>💬 ${esc(t('ask'))}</h3>
        <input id="askQ" placeholder="${esc(t('askph'))}" maxlength="300">
        <button type="submit" class="btn-sec" style="justify-self:start">${esc(t('send'))}</button>
        ${cur.ans ? `<div class="ans">${esc(cur.ans)}</div>` : ''}
      </form>` : ''}
    `;
  }

  // ==================== DIAGNOSE ACTION ====================
  function runDiagnosis() {
    $('acList').hidden = true;
    const isDesc = mode === 'desc';
    const rawDesc = $('desc').value.trim();
    const rawCode = $('code').value.trim();
    const codesArr = isDesc ? [] : DB.normalizeCodes(rawCode);

    if (isDesc) {
      if (rawDesc.length < 4) { say('baddesc'); $('desc').focus(); return; }
    } else {
      if (!codesArr.length || !codesArr.every(DB.isValidCode)) {
        say('bad');
        $('code').focus();
        return;
      }
      $('code').value = codesArr.join(', ');
    }

    say('');
    const plate = formatPlate($('plate').value);
    $('plate').value = plate;
    const km = $('km').value.trim();
    const car = $('car').value.trim();
    const sym = isDesc ? '' : $('sym').value.trim();

    const entry = {
      id: 'j_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      isExample: false,
      codes: codesArr.join(', '),
      desc: isDesc ? rawDesc : '',
      plate,
      km,
      car,
      sym,
      notes: '',
      status: 'open',
      done: [],
      ts: Date.now(),
      aiBy: {},
      ans: ''
    };

    cur = entry;
    hist.unshift(entry);
    saveState();
    renderResult();
    renderHistory();
    $('res').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ==================== AUTOCOMPLETE ====================
  function updateAutocomplete() {
    const val = $('code').value;
    const parts = val.split(/[,;،]+/);
    const last = parts[parts.length - 1].trim();
    if (last.length < 2) { $('acList').hidden = true; return; }
    const hits = DB.searchCatalog(last, lang, 8);
    if (!hits.length) { $('acList').hidden = true; return; }
    $('acList').innerHTML = hits.map(h =>
      `<button type="button" class="ac-item" data-ac="${esc(h.code)}"><bdi>${esc(h.code)}</bdi><span>${esc(h.title)}</span></button>`
    ).join('');
    $('acList').hidden = false;
  }

  $('code').addEventListener('input', updateAutocomplete);
  $('code').addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); runDiagnosis(); }
    if (e.key === 'Escape') { $('acList').hidden = true; }
  });
  $('acList').addEventListener('click', e => {
    const btn = e.target.closest('[data-ac]');
    if (!btn) return;
    const picked = btn.dataset.ac;
    const parts = $('code').value.split(/[,;،]+/).map(s => s.trim()).filter(Boolean);
    if (parts.length > 1) {
      parts[parts.length - 1] = picked;
      $('code').value = parts.join(', ');
    } else {
      $('code').value = picked;
    }
    $('acList').hidden = true;
    runDiagnosis();
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.code-box')) $('acList').hidden = true;
  });

  // Quick chips
  $('quickChips').addEventListener('click', e => {
    const chip = e.target.closest('[data-chip]');
    if (!chip) return;
    const existing = DB.normalizeCodes($('code').value).filter(DB.isValidCode);
    const code = chip.dataset.chip;
    if (existing.length && !existing.includes(code) && $('code').value.trim().endsWith(',')) {
      $('code').value = [...existing, code].join(', ');
    } else {
      $('code').value = code;
    }
    runDiagnosis();
  });

  // Plate auto-format on blur
  $('plate').addEventListener('blur', () => { $('plate').value = formatPlate($('plate').value); });

  // ==================== CAMERA & OPTIONAL GEMINI AI ====================
  async function callGemini(promptText, base64Jpeg = null, signal = null) {
    if (!settings.geminiKey) throw new Error('NO_KEY');
    const parts = [{ text: promptText }];
    if (base64Jpeg) {
      parts.push({ inline_data: { mime_type: 'image/jpeg', data: base64Jpeg } });
    }
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(settings.geminiKey)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts }] }),
      signal
    });
    if (!res.ok) throw new Error('API_' + res.status);
    const data = await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  }

  async function handlePhoto(input) {
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;

    try {
      const bmp = await createImageBitmap(file);
      const scale = Math.min(1, 1400 / Math.max(bmp.width, bmp.height));
      const c = document.createElement('canvas');
      c.width = Math.round(bmp.width * scale);
      c.height = Math.round(bmp.height * scale);
      c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
      const dataUrl = c.toDataURL('image/jpeg', 0.85);
      currentPhotoData = dataUrl.split(',')[1];
      $('pic').src = dataUrl;
      $('picWrap').hidden = false;

      if (!settings.geminiKey) {
        say('photoLoaded');
        $('code').focus();
        return;
      }

      ctl = new AbortController();
      say('reading', true);
      const raw = await callGemini(
        'This photo shows an OBD-II scanner, app, or paper with vehicle trouble codes (P, B, C, or U followed by 4 hex chars, e.g. P0301). Read ONLY clearly visible codes. Also read vehicle make/model/year if visible. Reply ONLY valid JSON: {"codes":["P0301"],"vehicle":""}',
        currentPhotoData,
        ctl.signal
      );
      const match = raw.match(/\{[\s\S]*\}/);
      const parsed = match ? JSON.parse(match[0]) : {};
      const found = DB.normalizeCodes((parsed.codes || []).join(',')).filter(DB.isValidCode);
      if (found.length) {
        $('code').value = found.join(', ');
        if (parsed.vehicle && !$('car').value) $('car').value = String(parsed.vehicle).slice(0, 120);
        say('found');
      } else {
        say('nocode');
      }
    } catch (err) {
      if (err?.name !== 'AbortError') say('photoLoaded');
    } finally {
      ctl = null;
    }
  }

  $('shot').addEventListener('change', e => handlePhoto(e.target));
  $('gal').addEventListener('change', e => handlePhoto(e.target));
  $('picClear').addEventListener('click', () => {
    $('pic').src = '';
    $('picWrap').hidden = true;
    currentPhotoData = '';
  });

  async function runAiDeepDive() {
    if (!settings.geminiKey) {
      toast(t('noKeyMsg'));
      switchView('settings');
      return;
    }
    if (ctl) return;
    ctl = new AbortController();
    say('thinking', true);
    $('stat').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    const LN = { he: 'Hebrew', ar: 'Arabic', en: 'English' }[lang];
    const shape = '{"title":string,"meaning":string,"severity":"stop"|"careful"|"ok","drive":string,"causes":[{"name":string,"likelihood":"high"|"medium"|"low"}],"steps":[{"title":string,"detail":string,"tools":string}],"pro":string}';
    const prompt = `${buildPromptText(cur)}\n\nRespond ONLY with valid JSON in ${LN} matching this exact schema (keep severity & likelihood enum values in English): ${shape}`;
    try {
      const raw = await callGemini(prompt, null, ctl.signal);
      const m = raw.match(/\{[\s\S]*\}/);
      if (!m) throw new Error('PARSE');
      const r = JSON.parse(m[0]);
      cur.aiBy = cur.aiBy || {};
      cur.aiBy[lang] = {
        title: r.title || cur.codes,
        meaning: r.meaning || '',
        severity: ['stop', 'careful', 'ok'].includes(r.severity) ? r.severity : 'careful',
        drive: r.drive || '',
        causes: Array.isArray(r.causes) ? r.causes : [],
        steps: Array.isArray(r.steps) ? r.steps : [],
        pro: r.pro || '',
        alerts: [],
        breakdown: [],
        offline: false
      };
      say('');
      saveState();
      renderResult();
      toast(t('aiBadge'));
    } catch (err) {
      if (err?.name !== 'AbortError') say('AI Error — בדקו חיבור אינטרנט ומפתח API בהגדרות.', false, true);
    } finally {
      ctl = null;
    }
  }

  // ==================== VOICE DICTATION ====================
  function startVoice(targetEl, btnEl) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast(t('noMic')); return; }
    const rec = new SR();
    rec.lang = lang === 'he' ? 'he-IL' : lang === 'ar' ? 'ar-IL' : 'en-US';
    rec.interimResults = false;
    btnEl.classList.add('rec');
    rec.onresult = ev => {
      const txt = ev.results?.[0]?.[0]?.transcript || '';
      if (txt) {
        targetEl.value = (targetEl.value ? targetEl.value + ' ' : '') + txt;
        targetEl.dispatchEvent(new Event('input', { bubbles: true }));
      }
    };
    rec.onerror = () => btnEl.classList.remove('rec');
    rec.onend = () => btnEl.classList.remove('rec');
    rec.start();
  }

  $('micDesc').addEventListener('click', () => startVoice($('desc'), $('micDesc')));
  $('micSym').addEventListener('click', () => startVoice($('sym'), $('micSym')));

  // ==================== OUTPUT INTERACTIONS ====================
  $('out').addEventListener('click', async e => {
    const id = e.target.id;
    const r = getDiag(cur, lang);

    if (id === 'copyBtn') {
      const txt = buildSummaryText(cur, r);
      try { await navigator.clipboard.writeText(txt); toast(t('copied')); }
      catch { toast(t('copied')); }
    } else if (id === 'copyPromptBtn') {
      const txt = buildPromptText(cur);
      try { await navigator.clipboard.writeText(txt); toast(t('copied')); }
      catch {}
    } else if (id === 'waBtn') {
      const txt = buildSummaryText(cur, r);
      const url = 'https://wa.me/?text=' + encodeURIComponent(txt);
      window.open(url, '_blank', 'noopener');
    } else if (id === 'printBtn') {
      window.print();
    } else if (id === 'aiDeepBtn') {
      runAiDeepDive();
    } else if (id === 'micNotes') {
      const ta = $('jobNotes');
      if (ta) startVoice(ta, e.target);
    } else if (e.target.dataset.jst) {
      cur.status = e.target.dataset.jst;
      saveState();
      renderResult();
      renderHistory();
    }
  });

  $('out').addEventListener('change', e => {
    if (e.target.dataset.step !== undefined) {
      const idx = Number(e.target.dataset.step);
      cur.done = cur.done || [];
      if (e.target.checked) {
        if (!cur.done.includes(idx)) cur.done.push(idx);
      } else {
        cur.done = cur.done.filter(x => x !== idx);
      }
      e.target.closest('.step').classList.toggle('done', e.target.checked);
      const r = getDiag(cur, lang);
      const p = $('stepProg');
      if (p) p.textContent = `${cur.done.length}/${r.steps.length}`;
      saveState();
      renderHistory();
    }
  });

  $('out').addEventListener('input', e => {
    if (e.target.id === 'jobNotes' && cur && !cur.isExample) {
      cur.notes = e.target.value;
      saveState();
    }
  });

  $('out').addEventListener('submit', async e => {
    if (e.target.id !== 'askForm') return;
    e.preventDefault();
    const q = $('askQ')?.value.trim();
    if (!q || !settings.geminiKey || ctl) return;
    ctl = new AbortController();
    say('thinking', true);
    const LN = { he: 'Hebrew', ar: 'Arabic', en: 'English' }[lang];
    const r = getDiag(cur, lang);
    try {
      const ans = await callGemini(
        `Master automotive technician follow-up.\n${buildPromptText(cur)}\nDiagnosis: ${r.title}\nQuestion: ${q}\nAnswer concisely in ${LN} (plain text, max 130 words) with exact next diagnostic test.`,
        null,
        ctl.signal
      );
      cur.ans = ans.trim();
      saveState();
      say('');
      renderResult();
    } catch (err) {
      if (err?.name !== 'AbortError') say('AI Error', false, true);
    } finally {
      ctl = null;
    }
  });

  // ==================== WORKSHOP TOOL 1: FUEL TRIM ANALYZER ====================
  function analyzeFuelTrim() {
    const sI = parseFloat($('ftStftIdle').value) || 0;
    const lI = parseFloat($('ftLtftIdle').value) || 0;
    const sR = parseFloat($('ftStftRpm').value) || 0;
    const lR = parseFloat($('ftLtftRpm').value) || 0;
    const totIdle = +(sI + lI).toFixed(1);
    const totRpm = +(sR + lR).toFixed(1);

    let cls = 'ok', title = '', desc = '';
    if (Math.abs(totIdle) <= 10 && Math.abs(totRpm) <= 10) {
      cls = 'ok';
      title = lang === 'he' ? '✅ תערובת דלק תקינה (בתוך ±10%)'
        : lang === 'ar' ? '✅ خليط الوقود سليم (ضمن ±10%)'
        : '✅ Fuel Trims Normal (within ±10%)';
      desc = lang === 'he' ? `סרק: ${totIdle}% | 2500 סל"ד: ${totRpm}%. מערכת הדלק והאוויר מאוזנת.`
        : lang === 'ar' ? `السكون: ${totIdle}% | 2500 دورة: ${totRpm}%. نظام الوقود والهواء متوازن.`
        : `Idle: ${totIdle}% | 2500 RPM: ${totRpm}%. Air/fuel metering is balanced.`;
    } else if (totIdle > 10 && totRpm < totIdle - 7) {
      cls = 'warn';
      title = lang === 'he' ? '💨 דליפת וואקום / אוויר לא מדוד (Vacuum Leak)!'
        : lang === 'ar' ? '💨 تسريب هواء / فاكيوم (Vacuum Leak)!'
        : '💨 Vacuum / Unmetered Air Leak!';
      desc = lang === 'he' ? `טרים גבוה בסרק (${totIdle}%) שצונח ב-2500 סל"ד (${totRpm}%) הוא סימן קלאסי לדליפת וואקום! בצעו Smoke Test לצינורות יניקה, PCV, דיאפרגמת מכסה שסתומים ואטם סעפת.`
        : lang === 'ar' ? `ارتفاع القراءة في السكون (${totIdle}%) وانخفاضها عند 2500 دورة (${totRpm}%) يدل على تسريب هواء! افحص خراطيم السحب وPCV بالدخان.`
        : `High positive trim at idle (${totIdle}%) dropping at 2500 RPM (${totRpm}%) is textbook vacuum leak! Smoke-test intake boots, PCV diaphragm, and manifold gaskets.`;
    } else if (totIdle > 10 || totRpm > 10) {
      cls = 'stop';
      title = lang === 'he' ? '⛽ בעיית אספקת דלק או חיישן MAF (Lean Under Load)!'
        : lang === 'ar' ? '⛽ ضعف ضخ الوقود أو عطل حساس MAF!'
        : '⛽ Fuel Delivery Issue or Skewed MAF Sensor!';
      desc = lang === 'he' ? `הטרים נשאר גבוה או עולה בסל"ד (סרק ${totIdle}% → 2500 סל"ד ${totRpm}%). בדקו לחץ דלק בעומס, משאבת דלק, פילטר דלק, ניקוי/בדיקת MAF ודליפת אגזוז לפני O2.`
        : lang === 'ar' ? `القراءة بقيت مرتفعة عند 2500 دورة (${totIdle}% → ${totRpm}%). افحص ضغط الوقود والطرمبة وحساس MAF.`
        : `Trim stays high or climbs under RPM (Idle ${totIdle}% → 2500 RPM ${totRpm}%). Check fuel pressure under load, pump/filter, MAF readings, or upstream exhaust leak.`;
    } else {
      cls = 'warn';
      title = lang === 'he' ? '🔥 תערובת עשירה מדי (Rich Condition — טרים שלילי)!'
        : lang === 'ar' ? '🔥 خليط غني جدًا بالوقود (Rich)!'
        : '🔥 Running Too Rich (Negative Trims)!';
      desc = lang === 'he' ? `סרק: ${totIdle}% | 2500 סל"ד: ${totRpm}%. בדקו: שסתום EVAP Purge תפוס פתוח, מזרק דולף, דלק בשמן (HPFP ב-GDI), לחץ דלק גבוה או פילטר אוויר סתום.`
        : lang === 'ar' ? `السكون: ${totIdle}% | 2500 دورة: ${totRpm}%. افحص صمام EVAP والبخاخات ورائحة البنزين في الزيت.`
        : `Idle: ${totIdle}% | 2500 RPM: ${totRpm}%. Check stuck-open EVAP purge valve, leaking injector, HPFP fuel-in-oil (GDI), or high fuel pressure.`;
    }

    const box = $('trimResult');
    box.className = `tool-result ${cls}`;
    box.innerHTML = `<strong>${esc(title)}</strong><p>${esc(desc)}</p>`;
  }
  $('calcTrim').addEventListener('click', analyzeFuelTrim);

  // ==================== WORKSHOP TOOL 2: BATTERY & ALTERNATOR ====================
  function analyzeBattery() {
    const vOff = parseFloat($('vOff').value) || 0;
    const vCrank = parseFloat($('vCrank').value) || 0;
    const vIdle = parseFloat($('vIdle').value) || 0;
    const vLoad = parseFloat($('vLoad').value) || 0;
    const notes = [];
    let worst = 'ok';
    const escalate = lvl => { if (lvl === 'stop' || (lvl === 'warn' && worst === 'ok')) worst = lvl; };

    if (vOff < 12.0) {
      escalate('stop');
      notes.push(lang === 'he' ? `🔴 מצבר פרוק מאוד במנוחה (${vOff}V — תקין 12.4–12.7V). לטעון ולבצע בדיקת עומס/CCA.`
        : lang === 'ar' ? `🔴 البطارية فارغة جدًا (${vOff}V — السليم 12.4-12.7V).`
        : `🔴 Battery deeply discharged (${vOff}V — healthy 12.4–12.7V). Charge & load-test.`);
    } else if (vOff < 12.4) {
      escalate('warn');
      notes.push(lang === 'he' ? `🟡 מצבר טעון חלקית (${vOff}V ≈ 50-70%). מומלץ לטעון ולבדוק צריכה פרזיטית.`
        : lang === 'ar' ? `🟡 شحن البطارية متوسط (${vOff}V).`
        : `🟡 Partially charged (${vOff}V ≈ 50–70%). Charge and check parasitic draw.`);
    } else {
      notes.push(lang === 'he' ? `🟢 מתח מנוחה תקין (${vOff}V).` : lang === 'ar' ? `🟢 جهد السكون سليم (${vOff}V).` : `🟢 Resting voltage healthy (${vOff}V).`);
    }

    if (vCrank < 9.6) {
      escalate('stop');
      notes.push(lang === 'he' ? `🔴 צניחת מתח חריפה בסטרטר (${vCrank}V — חייב להישאר מעל 9.8V)! מצבר גמור או סטרטר צורך זרם חריג.`
        : lang === 'ar' ? `🔴 هبوط شديد أثناء التشغيل (${vCrank}V — يجب فوق 9.8V)! البطارية تالفة أو السلف يسحب تيارًا عاليًا.`
        : `🔴 Severe cranking drop (${vCrank}V — must stay >9.8V)! Failed battery or heavy starter draw.`);
    } else {
      notes.push(lang === 'he' ? `🟢 מתח סטרטר תקין (${vCrank}V).` : lang === 'ar' ? `🟢 جهد التشغيل سليم (${vCrank}V).` : `🟢 Cranking voltage strong (${vCrank}V).`);
    }

    if (vIdle > 15.1 || vLoad > 15.1) {
      escalate('stop');
      notes.push(lang === 'he' ? `🔴 טעינת יתר מסוכנת (${Math.max(vIdle, vLoad)}V)! ווסת מתח באלטרנטור תקול — סכנה למצבר ולמחשבים!`
        : lang === 'ar' ? `🔴 شحن زائد خطر (${Math.max(vIdle, vLoad)}V)! منظم الدينمو تالف.`
        : `🔴 Dangerous overcharging (${Math.max(vIdle, vLoad)}V)! Failed alternator regulator — risks frying modules!`);
    } else if (vIdle < 13.3 || vLoad < 13.0) {
      escalate('stop');
      notes.push(lang === 'he' ? `🔴 אלטרנטור לא טוען מספיק (סרק ${vIdle}V / עומס ${vLoad}V — תקין 13.5–14.6V)! בדקו רצועה, קלאץ' אלטרנטור, מפל מתח באדמות ודיודות.`
        : lang === 'ar' ? `🔴 ضعف شحن الدينمو (سكون ${vIdle}V / حمل ${vLoad}V)! افحص السير والدينمو والأرضي.`
        : `🔴 Undercharging (Idle ${vIdle}V / Load ${vLoad}V — spec 13.5–14.6V)! Inspect belt, voltage drop, and alternator.`);
    } else {
      notes.push(lang === 'he' ? `🟢 מערכת טעינה תקינה (סרק ${vIdle}V / תחת עומס ${vLoad}V).`
        : lang === 'ar' ? `🟢 نظام الشحن سليم (${vIdle}V / ${vLoad}V).`
        : `🟢 Charging output healthy (Idle ${vIdle}V / Load ${vLoad}V).`);
    }

    const box = $('battResult');
    box.className = `tool-result ${worst}`;
    box.innerHTML = notes.map(n => `<p>${esc(n)}</p>`).join('');
  }
  $('calcBatt').addEventListener('click', analyzeBattery);

  // ==================== WORKSHOP TOOL 3: 16-PIN OBD-II PINOUT ====================
  const PINS = [
    { n: 1, tag: 'OEM', cls: '', he: 'פין יצרן (OEM) — משמש בחלק מהרכבים ל-SW-CAN או הזנת סוויץ\' (IGN).', ar: 'طرف خاص بالشركة المصنعة (OEM).', en: 'Manufacturer discretionary (used for SW-CAN or IG+ on some OEMs).' },
    { n: 2, tag: 'J1850+', cls: 'p-sig', he: 'SAE J1850 Bus+ (רכבים אמריקאים ישנים — GM/Ford/Chrysler).', ar: 'خط J1850+ (السيارات الأمريكية القديمة).', en: 'SAE J1850 Bus+ (older GM/Ford/Chrysler).' },
    { n: 3, tag: 'OEM', cls: '', he: 'פין יצרן (למשל MS-CAN High בפורד/מאזדה).', ar: 'طرف خاص بالمصنع (MS-CAN+ في فورد/مازدا).', en: 'OEM specific (e.g. MS-CAN High on Ford/Mazda).' },
    { n: 4, tag: 'GND', cls: 'p-gnd', he: 'מינוס שלדה (Chassis Ground) — חובה לבדוק התנגדות <0.5Ω ומפל מתח <0.1V למצבר.', ar: 'أرضي الشاصيه (Chassis Ground) — تأكد من التوصيل السليم.', en: 'Chassis Ground — verify <0.1V drop to battery negative.' },
    { n: 5, tag: 'SGND', cls: 'p-gnd', he: 'מינוס אותות (Signal Ground) — המינוס האלקטרוני של הסורק. נתק בו מונע תקשורת!', ar: 'أرضي الإشارة (Signal Ground) — انقطاعه يمنع الاتصال.', en: 'Signal Ground — scanner logic ground; open circuit blocks communication.' },
    { n: 6, tag: 'CAN-H', cls: 'p-can', he: 'CAN High (ISO 15765) — הקו הראשי ברוב הרכבים מ-2008! סוויץ\' פתוח: ~2.6–2.8V. בין פין 6 ל-14 (ללא מתח): 60Ω!', ar: 'CAN High — الجهد ~2.6-2.8V، والمقاومة مع طرف 14 بدون بطارية = 60Ω.', en: 'CAN High (ISO 15765) — KOEO ~2.6–2.8V; resistance to Pin 14 (unpowered) = 60Ω!' },
    { n: 7, tag: 'K-Line', cls: 'p-sig', he: 'ISO 9141-2 / KWP2000 K-Line — קו אבחון ברכבים אירופאיים/אסיאתיים ישנים (עד ~2008) ומודולים מסוימים.', ar: 'خط K-Line للسيارات الأوروبية والآسيوية الأقدم.', en: 'ISO 9141 / KWP2000 K-Line — older European/Asian vehicles & legacy modules.' },
    { n: 8, tag: 'OEM', cls: '', he: 'פין יצרן (בחלק מרכבי BMW/רנו משמש להזנת סוויץ\' או קו אבחון נוסף).', ar: 'طرف خاص بالمصنع.', en: 'Manufacturer discretionary (ignition sense or secondary K-line on some OEMs).' },
    { n: 9, tag: 'OEM', cls: '', he: 'פין יצרן (OEM).', ar: 'طرف خاص بالمصنع.', en: 'Manufacturer discretionary.' },
    { n: 10, tag: 'J1850-', cls: 'p-sig', he: 'SAE J1850 Bus- (פורד ישנים).', ar: 'خط J1850- (فورد القديمة).', en: 'SAE J1850 Bus- (older Ford PWM).' },
    { n: 11, tag: 'OEM', cls: '', he: 'פין יצרן (MS-CAN Low בפורד/מאזדה).', ar: 'طرف خاص بالمصنع (MS-CAN- في فورد/مازدا).', en: 'OEM specific (e.g. MS-CAN Low on Ford/Mazda).' },
    { n: 12, tag: 'OEM', cls: '', he: 'פין יצרן (לעיתים CAN משני).', ar: 'طرف خاص بالمصنع.', en: 'Manufacturer discretionary.' },
    { n: 13, tag: 'OEM', cls: '', he: 'פין יצרן (בסובארו/טויוטה משמש גם לקיצור איפוס/הבהוב).', ar: 'طرف خاص بالمصنع.', en: 'Manufacturer discretionary (flash/sync on some Toyota/Subaru).' },
    { n: 14, tag: 'CAN-L', cls: 'p-can', he: 'CAN Low (ISO 15765) — סוויץ\' פתוח: ~2.2–2.4V. סכום מתחי פין 6 + פין 14 חייב להיות ~5.0V! התנגדות מול פין 6 = 60Ω.', ar: 'CAN Low — الجهد ~2.2-2.4V، ومجموع 6+14 يساوي ~5.0V.', en: 'CAN Low (ISO 15765) — KOEO ~2.2–2.4V; Pin 6 + Pin 14 sum ≈ 5.0V; resistance = 60Ω.' },
    { n: 15, tag: 'L-Line', cls: 'p-sig', he: 'ISO 9141-2 / KWP2000 L-Line (הערת קו ישן).', ar: 'خط L-Line للأنظمة القديمة.', en: 'ISO 9141 / KWP2000 L-Line (legacy wake-up).' },
    { n: 16, tag: '+12V', cls: 'p-pwr', he: 'מתח מצבר קבוע (+12V Battery) — אם הסורק לא נדלק, בדקו כאן 12V! ברוב הרכבים יושב על אותו פיוז של שקע המצת (Cigarette Lighter)!', ar: 'تغذية بطارية دائمة +12V — إذا لم يعمل جهاز الفحص افحص فيوز الولاعة/OBD!', en: 'Constant Battery +12V — if scanner won\'t power on, check here! Often shares the cigarette lighter fuse!' }
  ];
  let selectedPin = 6;

  function renderPinout() {
    const mk = p => `<button type="button" class="pin ${p.cls}${p.n === selectedPin ? ' selected' : ''}" data-pin="${p.n}"><span>${p.n}</span><small>${p.tag}</small></button>`;
    $('dlcTop').innerHTML = PINS.slice(0, 8).map(mk).join('');
    $('dlcBot').innerHTML = PINS.slice(8, 16).map(mk).join('');
    const curPin = PINS.find(p => p.n === selectedPin) || PINS[5];
    $('pinInfo').innerHTML = `<strong>Pin ${curPin.n} (${curPin.tag})</strong><p style="margin-top:4px">${esc(curPin[lang] || curPin.en)}</p>`;
  }

  $('tool-pinout').addEventListener('click', e => {
    const btn = e.target.closest('[data-pin]');
    if (!btn) return;
    selectedPin = Number(btn.dataset.pin);
    renderPinout();
  });

  // ==================== WORKSHOP TOOL 4: DASHBOARD WARNING LIGHTS ====================
  const DASH_LIGHTS = [
    { id: 'mil_on', ico: '⚠️', col: 'amber', he: ['נורת מנוע קבועה', 'תקלת פליטה/חיישן/מנוע שמורה במחשב. לסרוק קודי OBD ולבדוק Live Data.'], ar: ['لمبة المحرك ثابتة', 'يوجد عطل مسجل بالكمبيوتر — افحص بجهاز OBD.'], en: ['Check Engine (Steady)', 'Stored emissions/engine fault — scan OBD codes and check Live Data.'] },
    { id: 'mil_fl', ico: '🔥', col: 'red', he: ['נורת מנוע מהבהבת!', 'עצור מיד! החטאת הצתה חמורה (Misfire) — דלק לא שרוף הורס את הממיר הקטליטי תוך דקות!'], ar: ['لمبة المحرك تومض!', 'توقف فورًا! خلل اشتعال خطير يتلف المحول الحفاز بسرعة!'], en: ['Check Engine (Flashing!)', 'STOP IMMEDIATELY! Severe misfire dumping raw fuel into catalytic converter!'] },
    { id: 'oil', ico: '🛢️', col: 'red', he: ['לחץ שמן אדום', 'דומם מנוע מיד! בדקו מפלס שמן ומדדו לחץ עם שעון מכני לפני נסיעה!'], ar: ['ضغط الزيت أحمر', 'أطفئ المحرك فورًا! افحص الزيت وقِس الضغط بساعة ميكانيكية.'], en: ['Oil Pressure (Red)', 'SHUT ENGINE OFF! Verify oil level and test with mechanical gauge.'] },
    { id: 'temp', ico: '🌡️', col: 'red', he: ['חום מנוע אדום', 'התחממות יתר! עצרו ודוממו, אל תפתחו פקק רדיאטור חם. בדקו נזילה/מאוורר/תרמוסטט.'], ar: ['حرارة المحرك حمراء', 'سخونة زائدة! توقف فورًا ولا تفتح الغطاء وهو ساخن.'], en: ['Coolant Overheat (Red)', 'Overheating! Stop engine, never open hot cap. Check leaks, fans, thermostat.'] },
    { id: 'batt', ico: '🔋', col: 'red', he: ['טעינה / מצבר', 'אין טעינה מהאלטרנטור! הרכב נוסע רק על המצבר וייכבה בקרוב. בדקו רצועה ומתח טעינה.'], ar: ['البطارية / الشحن', 'الدينمو لا يشحن! افحص السير وجهد الشحن فورًا.'], en: ['Battery / Charging', 'Alternator not charging! Check belt and charging voltage immediately.'] },
    { id: 'brake', ico: '🛑', col: 'red', he: ['מערכת בלמים אדומה', 'בלם יד משוך, חוסר נוזל בלמים או תקלת לחץ בלימה — בדיקת בטיחות מיידית!'], ar: ['الفرامل حمراء', 'الجلنط مرفوع أو نقص زيت فرامل أو عطل خطير بالفرملة!'], en: ['Brake System (Red)', 'Parking brake on, low brake fluid, or hydraulic failure — inspect immediately!'] },
    { id: 'abs', ico: '🛞', col: 'amber', he: ['נורת ABS', 'בלמים רגילים פועלים אך מניעת נעילה מושבתת. לסרוק מודול ABS (לרוב חיישן גלגל C0035-C0050).'], ar: ['لمبة ABS', 'نظام منع الانغلاق معطّل — افحص حساسات سرعة العجلات.'], en: ['ABS Warning', 'Base brakes work; anti-lock disabled. Scan ABS module (often wheel speed sensor).'] },
    { id: 'esp', ico: '〰️', col: 'amber', he: ['בקרת יציבות ESP', 'תקלה ב-ABS, חיישן זווית הגה (SAS) או תקלת מנוע שגרמה לנטרול ESP.'], ar: ['مانع الانزلاق ESP', 'عطل في ABS أو حساس زاوية المقود أو عطل محرك مرافق.'], en: ['ESP / Traction Control', 'Fault in ABS, Steering Angle Sensor (SAS), or engine fault disabling ESP.'] },
    { id: 'srs', ico: '🎈', col: 'red', he: ['כרית אוויר SRS', 'מערכת כריות אוויר מושבתת! לבדוק קונקטור צהוב מתחת למושב או סליל הגה (Clock Spring).'], ar: ['الإيرباق SRS', 'الوسائد معطلة — افحص الفيشة الصفراء تحت المقعد وشريط المقود.'], en: ['Airbag / SRS', 'Airbags disabled! Check under-seat yellow plug or steering clock spring.'] },
    { id: 'dpf', ico: '💨', col: 'amber', he: ['מסנן חלקיקים DPF', 'מסנן פיח מלא — דורש נסיעה בינעירונית קבועה או בדיקת לחץ דיפרנציאלי ורגנרציה במוסך.'], ar: ['فلتر البيئة DPF', 'الفلتر ممتلئ بالسخام — افحص الضغط التفاضلي وكتلة السخام.'], en: ['DPF Filter', 'Soot load high — check differential pressure & soot mass before forced regen.'] },
    { id: 'glow', ico: '➰', col: 'amber', he: ['סליל להט (דיזל)', 'כשהוא מהבהב בנסיעה (במיוחד ב-VAG) = מצב חירום מנוע! לסרוק קודים (טורבו/EGR/דלק).'], ar: ['شمعات التسخين (ديزل)', 'الوميض أثناء السير يعني وضع الطوارئ! افحص التيربو والـ EGR والوقود.'], en: ['Glow Plug (Diesel)', 'Flashing while driving (esp. VAG) = Engine Limp Mode! Scan boost/EGR/fuel codes.'] },
    { id: 'tpms', ico: '⭕', col: 'amber', he: ['לחץ אוויר TPMS', 'לחץ נמוך באחד הצמיגים (או סוללת חיישן TPMS מתה אם הנורה מהבהבת 60 שניות ואז קבועה).'], ar: ['ضغط الإطارات TPMS', 'نقص هواء بإطار أو بطارية حساس TPMS منتهية.'], en: ['Tire Pressure TPMS', 'Low tire pressure (if flashing 60s then steady = dead TPMS sensor battery).'] }
  ];

  function renderDashLights() {
    $('dashGrid').innerHTML = DASH_LIGHTS.map(d => {
      const [name] = d[lang] || d.en;
      return `<button type="button" class="dash-btn ${d.col}" data-dash="${d.id}"><span class="d-ico">${d.ico}</span><span>${esc(name)}</span></button>`;
    }).join('');
  }

  $('dashGrid').addEventListener('click', e => {
    const btn = e.target.closest('[data-dash]');
    if (!btn) return;
    $('dashGrid').querySelectorAll('.dash-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const item = DASH_LIGHTS.find(d => d.id === btn.dataset.dash);
    if (!item) return;
    const [name, detail] = item[lang] || item.en;
    const box = $('dashDetail');
    box.hidden = false;
    box.className = `tool-result ${item.col === 'red' ? 'stop' : 'warn'}`;
    box.innerHTML = `<strong>${item.ico} ${esc(name)}</strong><p>${esc(detail)}</p>`;
  });

  // ==================== HISTORY / JOB CARDS ====================
  function updateBadges() {
    const openCount = hist.filter(h => h.status !== 'done').length;
    const badge = $('histBadge');
    badge.textContent = String(openCount);
    badge.hidden = openCount === 0;
    const stats = $('dbStats');
    if (stats) {
      stats.textContent = lang === 'he'
        ? `מאגר אופליין: ${DB.count} קודי תקלה מפורטים + מפענח אוניברסלי לכל קוד OBD-II • כרטיסי עבודה שמורים: ${hist.length}`
        : lang === 'ar'
        ? `قاعدة أوفلاين: ${DB.count} رمز عطل مفصّل + فاك رموز شامل • البطاقات المحفوظة: ${hist.length}`
        : `Offline DB: ${DB.count} detailed fault codes + universal SAE J2012 decoder • Saved job cards: ${hist.length}`;
    }
  }

  function renderHistory() {
    const q = ($('histSearch').value || '').trim().toLowerCase();
    const filtered = hist.filter(h => {
      if (histFilter !== 'all' && h.status !== histFilter) return false;
      if (!q) return true;
      const blob = [h.plate, h.codes, h.car, h.desc, h.sym, h.notes].join(' ').toLowerCase();
      return blob.includes(q);
    });

    if (!filtered.length) {
      $('list').innerHTML = `<div class="card"><p class="meta">${esc(t('emptyHist'))}</p></div>`;
      return;
    }

    $('list').innerHTML = filtered.map(h => {
      const r = getDiag(h, lang);
      const dt = new Date(h.ts || Date.now());
      const dateStr = dt.toLocaleDateString(lang === 'en' ? 'en-GB' : 'he-IL', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
      const stLabel = h.status === 'done' ? t('stDone') : h.status === 'parts' ? t('stParts') : t('stOpen');
      return `
        <div class="h-card">
          <div class="h-top">
            <div class="h-badges">
              ${h.plate ? `<span class="plate-mini">${esc(h.plate)}</span>` : ''}
              ${h.codes ? `<span class="code-mini"><bdi>${esc(h.codes)}</bdi></span>` : ''}
              <span class="st-tag ${esc(h.status || 'open')}">${esc(stLabel)}</span>
            </div>
            <span class="meta">${esc(dateStr)}</span>
          </div>
          <div>
            <strong>${esc(r.title)}</strong>
            ${h.car ? `<p class="meta">${esc(h.car)}${h.km ? ` • ${esc(h.km)} km` : ''}</p>` : ''}
            ${h.notes ? `<p class="meta">📝 ${esc(h.notes.slice(0, 90))}${h.notes.length > 90 ? '…' : ''}</p>` : ''}
          </div>
          <div class="h-actions">
            <button type="button" class="btn-sec" data-open="${esc(h.id)}" style="flex:1">${esc(t('openCard'))}</button>
            <button type="button" class="btn-danger" data-del="${esc(h.id)}">${esc(t('del'))}</button>
          </div>
        </div>`;
    }).join('');
  }

  $('histSearch').addEventListener('input', renderHistory);
  $('histFilters').addEventListener('click', e => {
    const btn = e.target.closest('[data-st]');
    if (!btn) return;
    histFilter = btn.dataset.st;
    $('histFilters').querySelectorAll('.f-pill').forEach(b => b.classList.toggle('active', b === btn));
    renderHistory();
  });

  $('list').addEventListener('click', e => {
    const openId = e.target.dataset.open;
    const delId = e.target.dataset.del;
    if (openId) {
      const h = hist.find(x => x.id === openId);
      if (!h) return;
      cur = h;
      mode = h.codes ? 'code' : 'desc';
      $('code').value = h.codes || '';
      $('desc').value = h.desc || '';
      $('plate').value = h.plate || '';
      $('km').value = h.km || '';
      $('car').value = h.car || '';
      $('sym').value = h.sym || '';
      applyThemeAndLang();
      switchView('diag');
      $('res').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (delId) {
      hist = hist.filter(x => x.id !== delId);
      if (cur && cur.id === delId) cur = makeExample();
      saveState();
      renderHistory();
      renderResult();
    }
  });

  // Export / Import JSON backup
  $('exportBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ app: 'OBD-Garage-Pro', exportedAt: new Date().toISOString(), hist }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `obd-garage-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  });

  $('importFile').addEventListener('change', async e => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    try {
      const parsed = JSON.parse(await f.text());
      const incoming = Array.isArray(parsed) ? parsed : parsed?.hist;
      if (!Array.isArray(incoming)) throw new Error('BAD');
      const existingIds = new Set(hist.map(x => x.id));
      for (const item of incoming) {
        if (item && item.id && !existingIds.has(item.id)) hist.push(item);
      }
      hist.sort((a, b) => (b.ts || 0) - (a.ts || 0));
      saveState();
      renderHistory();
      toast(t('savedOk'));
    } catch {
      toast('JSON Error');
    }
  });

  // ==================== NAVIGATION & CONTROLS ====================
  function switchView(viewName) {
    activeView = viewName;
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === `view-${viewName}`));
    document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.view === viewName));
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  document.querySelector('.bottom-nav').addEventListener('click', e => {
    const btn = e.target.closest('[data-view]');
    if (btn) switchView(btn.dataset.view);
  });

  document.querySelector('.tool-tabs').addEventListener('click', e => {
    const btn = e.target.closest('[data-tool]');
    if (!btn) return;
    document.querySelectorAll('.t-tab').forEach(b => b.classList.toggle('active', b === btn));
    document.querySelectorAll('.tool-panel').forEach(p => p.classList.toggle('active', p.id === `tool-${btn.dataset.tool}`));
  });

  document.querySelector('.langs').addEventListener('click', e => {
    const l = e.target.dataset.l;
    if (!l || !T[l]) return;
    lang = l;
    saveState();
    applyThemeAndLang();
  });

  document.querySelector('.mode').addEventListener('click', e => {
    const m = e.target.dataset.m;
    if (!m) return;
    mode = m;
    say('');
    applyThemeAndLang();
  });

  $('themeBtn').addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyThemeAndLang();
  });

  $('go').addEventListener('click', runDiagnosis);
  $('stop').addEventListener('click', () => { ctl?.abort(); say(''); });

  $('newCar').addEventListener('click', () => {
    $('code').value = '';
    $('desc').value = '';
    $('plate').value = '';
    $('km').value = '';
    $('car').value = '';
    $('sym').value = '';
    $('pic').src = '';
    $('picWrap').hidden = true;
    currentPhotoData = '';
    say('');
    cur = makeExample();
    renderResult();
    $('code').focus();
  });

  // Settings form
  $('setShopName').value = settings.shopName || '';
  $('setMechName').value = settings.mechName || '';
  $('setGeminiKey').value = settings.geminiKey || '';

  $('saveShop').addEventListener('click', () => {
    settings.shopName = $('setShopName').value.trim();
    settings.mechName = $('setMechName').value.trim();
    saveState();
    toast(t('savedOk'));
  });
  $('saveAi').addEventListener('click', () => {
    settings.geminiKey = $('setGeminiKey').value.trim();
    saveState();
    renderResult();
    toast(t('savedOk'));
  });
  $('clearAi').addEventListener('click', () => {
    settings.geminiKey = '';
    $('setGeminiKey').value = '';
    saveState();
    renderResult();
    toast(t('savedOk'));
  });

  // ==================== PWA & ANDROID INSTALL ====================
  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }

  function updatePwaStatus() {
    const el = $('pwaStatusText');
    if (!el) return;
    if (isStandalone()) {
      el.textContent = t('pwaInstalled');
      $('installBtn').hidden = true;
      $('installBtn2').hidden = true;
    } else if (deferredInstall) {
      el.textContent = t('pwaReady');
      $('installBtn').hidden = false;
      $('installBtn2').hidden = false;
    } else {
      el.textContent = t('pwaManual');
    }
  }

  function updateOnlinePill() {
    const pill = $('offline-pill');
    if (!pill) return;
    pill.textContent = navigator.onLine ? t('onlineReady') : t('offlineReady');
  }
  window.addEventListener('online', updateOnlinePill);
  window.addEventListener('offline', updateOnlinePill);

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredInstall = e;
    updatePwaStatus();
  });

  window.addEventListener('appinstalled', () => {
    deferredInstall = null;
    updatePwaStatus();
    toast(t('pwaInstalled'));
  });

  async function triggerInstall() {
    if (!deferredInstall) return;
    deferredInstall.prompt();
    const { outcome } = await deferredInstall.userChoice;
    if (outcome === 'accepted') deferredInstall = null;
    updatePwaStatus();
  }
  $('installBtn').addEventListener('click', triggerInstall);
  $('installBtn2').addEventListener('click', triggerInstall);

  // Register Service Worker for 100% offline Android caching
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Handle manifest shortcut hashes (#diag, #tools, #history)
  const initHash = location.hash.replace('#', '');
  if (['diag', 'tools', 'history', 'settings'].includes(initHash)) {
    switchView(initHash);
  }

  // Initial render
  applyThemeAndLang();
  updateBadges();
  analyzeFuelTrim();
  analyzeBattery();
})();
