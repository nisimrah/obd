// OBD Garage Pro — Comprehensive Offline OBD-II Diagnostic Database,
// SAE J2012 Universal Decoder, Multi-Code Correlator & Symptom Matcher.
// Languages: he (Hebrew), ar (Arabic), en (English)

window.OBD_DB = (() => {
  // Reusable diagnostic profiles (so 120+ codes share rich, accurate workshop procedures cleanly)
  const PROFILES = {
    vvt_timing: {
      cat: 'engine', severity: 'careful',
      he: {
        drive: 'אפשר לנסוע בזהירות למוסך, אך אם יש נקישות מהמנוע או ירידת לחץ שמן — יש לעצור מיד.',
        causes: [
          ['שמן מנוע מלוכלך, מפלס נמוך או צמיגות לא נכונה', 'high'],
          ['סולנואיד VVT (OCV) תפוס או מסנן רשת סתום', 'high'],
          ['שרשרת תזמון מתוחה או מותחן חלש', 'medium'],
          ['חיישן קאמשאפט / חיווט פגום', 'low']
        ],
        steps: [
          ['בדיקת מפלס ואיכות שמן מנוע', 'בדקו מדיד שמן — מחסור שמן או בוצה גורמים ישירות לתקלת VVT. בדקו גם לחץ שמן אם יש רעש.', 'מדיד שמן / שעון לחץ שמן'],
          ['בדיקת סולנואיד VVT (OCV)', 'פרקו את הסולנואיד, בדקו שאין בוצה על המסנן, מדדו התנגדות (לרוב 7-12Ω) והפעילו עם 12V או בבדיקת אקטואטורים בסורק.', 'מולטימטר / סורק OBD'],
          ['בדיקת Live Data של זווית קאמשאפט', 'השוו Target vs Actual Cam Angle בסל"ד סרק וב-2500 סל"ד.', 'סורק OBD (Live Data)'],
          ['בדיקת סימני תזמון', 'אם הקוד משולב עם P0016/P0017 או יש רעש בהתנעה קרה — בדקו מתיחות שרשרת תזמון.', 'כלי נעילת תזמון']
        ],
        pro: 'אם יש קפיצת שן בשרשרת או פייזר (Cam Phaser) נעול — נדרש פירוק טיימינג כדי למנוע מפגש שסתומים.'
      },
      ar: {
        drive: 'يمكن القيادة بحذر إلى الكراج، لكن إذا سمعت طرقًا من المحرك أو انخفض ضغط الزيت توقف فورًا.',
        causes: [
          ['زيت محرك متسخ أو ناقص أو لزوجة غير مناسبة', 'high'],
          ['صمام VVT (OCV) عالق أو مصفاته مسدودة', 'high'],
          ['تمدد سلسلة التوقيت أو ضعف الشداد', 'medium'],
          ['عطل حساس عمود الكامات أو الأسلاك', 'low']
        ],
        steps: [
          ['فحص مستوى وجودة زيت المحرك', 'افحص مقياس الزيت؛ نقص الزيت أو الرواسب يسبب أعطال VVT مباشرة.', 'مقياس الزيت'],
          ['فحص صمام VVT (OCV)', 'فك الصمام وتأكد من نظافة المصفاة، قِس المقاومة (عادة 7-12Ω) واختبره بـ 12V أو عبر جهاز الفحص.', 'ملتيمتر / جهاز OBD'],
          ['مراقبة البيانات الحية لزاوية الكامات', 'قارن الزاوية المطلوبة مع الفعلية في السكون وعند 2500 دورة.', 'جهاز فحص OBD'],
          ['فحص علامات التوقيت', 'إذا ترافق مع P0016/P0017 أو صوت عند التشغيل البارد، افحص سلسلة التوقيت.', 'أدوات ضبط التوقيت']
        ],
        pro: 'إذا كانت السلسلة متمددة أو قفزت سنًا فيجب استبدال طقم التوقيت فورًا لحماية المحرك.'
      },
      en: {
        drive: 'Drive carefully to the shop; stop immediately if you hear chain rattle or see low oil pressure.',
        causes: [
          ['Low, dirty, or wrong-viscosity engine oil', 'high'],
          ['Sticking VVT solenoid (OCV) or clogged oil screen', 'high'],
          ['Stretched timing chain or weak tensioner', 'medium'],
          ['Faulty camshaft sensor or wiring', 'low']
        ],
        steps: [
          ['Check oil level & condition', 'Low or sludged oil is the #1 cause of VVT faults. Verify oil pressure if noisy.', 'Dipstick / Oil pressure gauge'],
          ['Test VVT solenoid (OCV)', 'Remove solenoid, inspect mesh screen for debris, measure coil resistance (~7–12Ω) and actuate via scanner.', 'Multimeter / Bi-directional scanner'],
          ['Compare Target vs Actual Cam Angle', 'Watch Live Data PIDs at idle and 2500 RPM to see if phaser responds.', 'OBD Live Data'],
          ['Inspect timing marks', 'If paired with P0016/P0017 or cold-start rattle, check timing chain stretch.', 'Timing tools']
        ],
        pro: 'If timing jumped a tooth or the cam phaser is stuck, perform timing service before valve damage occurs.'
      }
    },

    timing_corr: {
      cat: 'engine', severity: 'stop',
      he: {
        drive: 'לא מומלץ להמשיך לנסוע! חוסר סנכרון בין גל הארכובה לגל הזיזים עלול להעיד על שרשרת/רצועת תזמון שמתחה או קפצה שן.',
        causes: [
          ['שרשרת תזמון מתוחה / רצועת תזמון שקפצה שן', 'high'],
          ['מותחן תזמון או מוביל שבור', 'high'],
          ['גלגל תזמון (VVT Phaser) תקוע או שמן נמוך', 'medium'],
          ['חיישן קראנק/קאמשאפט או טבעת טון פגומה', 'low']
        ],
        steps: [
          ['בדיקה ויזואלית ושמיעתית לפני התנעה חוזרת', 'הקשיבו לרעש מתכתי/שקשוק בהתנעה. אל תאמצו את המנוע בסל"ד גבוה.', 'בדיקה חזותית'],
          ['בדיקת מפלס שמן וסולנואיד VVT', 'ודאו שיש שמן נקי ושסולנואיד VVT אינו תקוע פתוח.', 'מדיד שמן / מולטימטר'],
          ['בדיקת סנכרון באוסילוסקופ או פירוק מכסה תזמון', 'השוו גל קראנק מול קאמשאפט בסקופ, או בדקו יישור סימני TDC פיזית.', 'אוסילוסקופ / כלי טיימינג']
        ],
        pro: 'במנועי Interference קפיצה נוספת של השרשרת תגרום לעיקום שסתומים — לטפל לפני מסירה.'
      },
      ar: {
        drive: 'لا يُنصح بمتابعة القيادة! عدم التزامن بين الكرنك والكامات قد يعني تمدد أو قفز سلسلة/سير التوقيت.',
        causes: [
          ['تمدد سلسلة التوقيت أو قفز سن في السير', 'high'],
          ['تلف شداد التوقيت أو الكسارات', 'high'],
          ['تعليق بكرة VVT أو نقص زيت', 'medium'],
          ['عطل حساس الكرنك/الكامات', 'low']
        ],
        steps: [
          ['فحص صوت المحرك وعدم الضغط عليه', 'تجنب رفع دورات المحرك إذا كان هناك صوت طقطقة من جهة التوقيت.', 'فحص نظري'],
          ['فحص الزيت وصمام VVT', 'تأكد من مستوى الزيت ونظافة صمام VVT.', 'ملتيمتر'],
          ['فحص علامات التوقيت TDC', 'قارن الإشارة بالراسم أو افحص علامات التوقيت ميكانيكيًا.', 'أوسيلوسكوب / أدوات توقيت']
        ],
        pro: 'أي قفزة إضافية في التوقيت قد تتلف الصمامات — يجب ضبط أو استبدال طقم التوقيت.'
      },
      en: {
        drive: 'Stop driving! Crank/cam correlation errors often mean a stretched or jumped timing chain/belt.',
        causes: [
          ['Stretched timing chain or jumped timing belt', 'high'],
          ['Failed timing tensioner or broken guide', 'high'],
          ['Stuck VVT cam phaser or oil starvation', 'medium'],
          ['Damaged reluctor wheel or crank/cam sensor', 'low']
        ],
        steps: [
          ['Avoid revving or repeated cranking', 'Listen for chain slap on startup; avoid stressing the engine.', 'Visual/audio check'],
          ['Verify oil & VVT solenoid', 'Confirm clean oil at full level and verify OCV is not stuck open.', 'Dipstick / Multimeter'],
          ['Scope crank/cam waveforms or check TDC marks', 'Compare cam-to-crank correlation on an oscilloscope or physically check timing marks.', 'Oscilloscope / Timing kit']
        ],
        pro: 'On interference engines, further chain slip causes bent valves — verify physical timing before road testing.'
      }
    },

    maf: {
      cat: 'fuel', severity: 'careful',
      he: {
        drive: 'אפשר לנסוע בזהירות למוסך. תיתכן צריכת דלק מוגברת, חוסר סחיבה או מצב חירום.',
        causes: [
          ['חיישן MAF מלוכלך (אבק / שמן מפילטר אוויר)', 'high'],
          ['דליפת אוויר אחרי ה-MAF (צינור יניקה סדוק / בנד משוחרר)', 'high'],
          ['פילטר אוויר סתום מאוד או בית פילטר פתוח', 'medium'],
          ['חיישן MAF תקול או נתק/קצר בחיווט (5V / 12V / מינוס)', 'medium']
        ],
        steps: [
          ['בדיקת צינור יניקה ופילטר אוויר', 'חפשו קרעים בגרמושקה שבין ה-MAF למצערת ובדקו פילטר אוויר.', 'פנס / מכונת עשן'],
          ['בדיקת קריאת MAF ב-Live Data', 'במנוע חם בסרק (ללא מזגן) קריאת MAF ב-g/s צריכה להיות בערך כנפח המנוע בליטרים (למשל 1.6L ≈ 1.6–2.3 g/s).', 'סורק OBD'],
          ['ניקוי עם ספריי ייעודי ל-MAF', 'נקו בעדינות עם MAF Cleaner בלבד (לא ספריי קרבורטור!) ותנו להתייבש.', 'ספריי MAF'],
          ['בדיקת מתחים בקונקטור', 'ודאו הזנת 12V/5V, מינוס תקין, ושינוי אות/תדר בלחיצה על גז.', 'מולטימטר']
        ],
        pro: 'אם קריאת ה-MAF קופאת על 0 או ערך מקסימלי והמתחים בקונקטור תקינים — החליפו לחיישן מקורי (OEM).'
      },
      ar: {
        drive: 'يمكن القيادة بحذر إلى الكراج. قد يرتفع استهلاك الوقود أو يضعف العزم.',
        causes: [
          ['اتساخ حساس تدفق الهواء MAF', 'high'],
          ['تسريب هواء بعد الحساس (خرطوم السحب متشقق)', 'high'],
          ['انسداد فلتر الهواء', 'medium'],
          ['تلف حساس MAF أو قطع في الأسلاك', 'medium']
        ],
        steps: [
          ['فحص خرطوم السحب وفلتر الهواء', 'ابحث عن تشققات بين حساس MAF وبوابة الخانق.', 'مصباح / جهاز دخان'],
          ['فحص قراءة MAF في البيانات الحية', 'في السكون والمحرك ساخن يجب أن تقارب القراءة (g/s) سعة المحرك باللتر تقريبًا.', 'جهاز OBD'],
          ['تنظيف الحساس بمنظف MAF مخصص', 'استخدم بخاخ MAF فقط (لا تستخدم منظف كربراتير).', 'بخاخ MAF'],
          ['فحص الفولتية والتأريض في الفيشة', 'تأكد من وجود 12V/5V والأرضي السليم.', 'ملتيمتر']
        ],
        pro: 'إذا كانت التغذية والأسلاك سليمة والقراءة غير منطقية فاستبدل الحساس بأصلي (OEM).'
      },
      en: {
        drive: 'Safe to drive carefully to the shop; expect poor fuel economy, hesitation, or limp mode.',
        causes: [
          ['Dirty MAF sensing element (dust or oiled filter residue)', 'high'],
          ['Unmetered air leak after MAF (cracked intake boot / loose clamp)', 'high'],
          ['Severely clogged air filter or loose airbox', 'medium'],
          ['Failed MAF sensor or wiring/ground fault', 'medium']
        ],
        steps: [
          ['Inspect intake ducting & air filter', 'Check accordion boot between MAF and throttle body for splits; smoke-test intake.', 'Flashlight / Smoke machine'],
          ['Check MAF Live Data (g/s)', 'Warm idle (A/C off) should roughly equal engine displacement in liters (e.g. 2.0L ≈ 2.0–2.8 g/s).', 'OBD Live Data'],
          ['Clean with dedicated MAF cleaner', 'Use MAF-safe cleaner only (never carb/brake cleaner) and allow to dry completely.', 'MAF Cleaner'],
          ['Verify connector power & ground', 'Check 12V/5V supply, sensor ground, and signal response on snap throttle.', 'Multimeter']
        ],
        pro: 'If wiring/supply checks good and readings stay flat or skewed, replace with an OEM-grade MAF sensor.'
      }
    },

    map_sensor: {
      cat: 'fuel', severity: 'careful',
      he: {
        drive: 'אפשר לנסוע בזהירות למוסך. תיתכן עבודה לא יציבה בסרק או חוסר סחיבה.',
        causes: [
          ['דליפת וואקום בסעפת היניקה או צינורית MAP מנותקת', 'high'],
          ['חיישן MAP מלוכלך משמן/פיח (נפוץ בדיזל וטורבו)', 'high'],
          ['נתק בקו 5V Reference או קצר בחיווט', 'medium'],
          ['חיישן MAP תקול', 'medium']
        ],
        steps: [
          ['בדיקת KOEO (סוויץ\' פתוח, מנוע כבוי)', 'קריאת MAP צריכה להיות שווה ללחץ אטמוספרי (~98–102 kPa בגובה פני הים) ותואמת ל-BARO.', 'סורק OBD'],
          ['בדיקת וואקום בסרק', 'במנוע בנזין תקין בסרק MAP צריך לרדת ל-28–40 kPa. ערך גבוה מ-50 kPa מעיד על דליפת וואקום או טיימינג.', 'סורק OBD / שעון וואקום'],
          ['בדיקת 5V, מינוס וניקוי חיישן', 'בדקו 5.0V בקו הייחוס, מינוס תקין, ונקו פיח מקצה החיישן.', 'מולטימטר']
        ],
        pro: 'אם קיים גם קוד P0641 (5V Reference) בדקו קצר בחיישן אחר שמשתף את אותו קו 5V.'
      },
      ar: {
        drive: 'يمكن القيادة بحذر إلى الكراج. قد تلاحظ تفتفة أو ضعف سحب.',
        causes: [
          ['تسريب فاكيوم في مشعب السحب', 'high'],
          ['اتساخ حساس MAP بالزيت أو السخام', 'high'],
          ['خلل في خط 5V المرجعي أو الأسلاك', 'medium'],
          ['تلف حساس MAP', 'medium']
        ],
        steps: [
          ['فحص القراءة والمحرك مطفأ (KOEO)', 'يجب أن تكون القراءة قريبة من الضغط الجوي (~100 kPa) ومطابقة لحساس BARO.', 'جهاز OBD'],
          ['فحص القراءة في السكون', 'في محرك البنزين السليم تنخفض إلى 28-40 kPa.', 'جهاز OBD'],
          ['فحص 5V والأرضي وتنظيف الحساس', 'تحقق من تغذية 5V والأرضي ونظّف الحساس.', 'ملتيمتر']
        ],
        pro: 'إذا ظهرت أعطال متعددة مع 5V، افصل الحساسات بالتناوب لتحديد الحساس الذي يسبب القصر.'
      },
      en: {
        drive: 'Drive carefully to the shop; expect rough idle, rich running, or limp mode.',
        causes: [
          ['Intake manifold vacuum leak or cracked MAP hose', 'high'],
          ['Oil/soot fouled MAP sensor (common on diesel/GDI)', 'high'],
          ['5V reference or ground wiring issue', 'medium'],
          ['Faulty MAP sensor', 'medium']
        ],
        steps: [
          ['KOEO barometric comparison', 'With key on, engine off, MAP should match BARO (~98–102 kPa at sea level).', 'OBD Live Data'],
          ['Check idle vacuum reading', 'Healthy petrol idle reads ~28–40 kPa. High kPa suggests vacuum leak or timing issue.', 'OBD Live Data'],
          ['Verify 5V reference & ground', 'Measure 5.0V reference and clean soot from sensor port.', 'Multimeter']
        ],
        pro: 'If paired with P0641, check other sensors sharing the same 5V reference circuit for shorts.'
      }
    },

    coolant_temp: {
      cat: 'engine', severity: 'careful',
      he: {
        drive: 'בדקו מיד מפלס נוזל קירור ומד חום! אם המנוע מתחמם — עצרו מיד. אם זה רק תרמוסטט פתוח (P0128) אפשר לנסוע למוסך.',
        causes: [
          ['תרמוסטט תקוע פתוח (במיוחד ב-P0128)', 'high'],
          ['חוסר נוזל קירור או כיס אוויר במערכת', 'high'],
          ['חיישן טמפרטורת נוזל קירור (ECT) תקול', 'medium'],
          ['נתק או קורוזיה בקונקטור חיישן ECT', 'medium']
        ],
        steps: [
          ['בדיקת מפלס נוזל קירור כשהמנוע קר', 'ודאו שאין נזילות ושמערכת הקירור מלאה ומנוקזת מאוויר.', 'בדיקה חזותית / משאבת לחץ'],
          ['השוואת ECT ב-Live Data מול טמפ\' סביבה (קר)', 'בבוקר לפני התנעה ECT צריך להיות שווה לטמפ\' אוויר IAT (±3°C). קריאה של -40°C = נתק; +140°C = קצר.', 'סורק OBD / מדחום אינפרא'],
          ['בדיקת התחממות ותרמוסטט', 'אם הטמפרטורה נעצרת ב-65-75°C בנסיעה והצינור העליון מתחמם מוקדם — התרמוסטט תפוס פתוח.', 'מדחום אינפרא / סורק']
        ],
        pro: 'אם החיישן מראה תקין והמנוע אכן מתחמם (P0217) — בדקו מאווררים, משאבת מים ואטם ראש (בדיקת CO2).'
      },
      ar: {
        drive: 'افحص مستوى سائل التبريد ومؤشر الحرارة فورًا! إذا ارتفعت الحرارة توقف فورًا.',
        causes: [
          ['تعلق الثرموستات مفتوحًا (خاصة P0128)', 'high'],
          ['نقص سائل التبريد أو وجود هواء في الدورة', 'high'],
          ['عطل حساس حرارة سائل التبريد ECT', 'medium'],
          ['قطع أو تآكل في أسلاك الحساس', 'medium']
        ],
        steps: [
          ['فحص مستوى سائل التبريد والمحرك بارد', 'تأكد من عدم وجود تسريب وتفريغ الهواء.', 'فحص نظري'],
          ['مقارنة ECT مع حرارة الجو صباحًا', 'قراءة -40°C تعني قطعًا في الدائرة، و+140°C تعني قصرًا.', 'جهاز OBD'],
          ['فحص عمل الثرموستات', 'إذا بقيت الحرارة تحت 75°C أثناء السير فالثرموستات عالق مفتوح.', 'ميزان حرارة بالأشعة']
        ],
        pro: 'في حال السخونة الحقيقية افحص المراوح ومضخة الماء وجوان الرأس.'
      },
      en: {
        drive: 'Check coolant level and temp gauge immediately! Stop if overheating; stuck-open thermostat (P0128) can be driven to the shop.',
        causes: [
          ['Thermostat stuck open (especially P0128)', 'high'],
          ['Low coolant level or trapped air pocket', 'high'],
          ['Faulty Engine Coolant Temp (ECT) sensor', 'medium'],
          ['Open/shorted ECT connector or wiring', 'medium']
        ],
        steps: [
          ['Check coolant level when cold', 'Inspect for leaks and pressure-test cooling system if low.', 'Coolant pressure tester'],
          ['Compare cold ECT vs ambient/IAT', 'Cold soak ECT should match IAT (±3°C). -40°C = open circuit; +140°C = shorted.', 'OBD Live Data / IR thermometer'],
          ['Verify thermostat warm-up', 'If coolant stalls at 65–75°C while driving and upper hose warms early, thermostat is stuck open.', 'IR thermometer / Scanner']
        ],
        pro: 'If overheating is genuine (P0217), verify cooling fans, water pump flow, and test for head gasket combustion gases.'
      }
    },

    o2_sensor: {
      cat: 'emissions', severity: 'ok',
      he: {
        drive: 'אפשר לנסוע, אך כדאי לטפל בקרוב — צריכת הדלק עולה והממיר עלול להיפגע לאורך זמן.',
        causes: [
          ['חיישן חמצן (למבדה) בלוי או גוף חימום פנימי שרוף', 'high'],
          ['פיוז חימום חיישני חמצן שרוף או נתק בחיווט/אגזוז', 'medium'],
          ['דליפת אגזוז לפני החיישן', 'medium'],
          ['תקלת תערובת דלק (עשירה/ענייה) שמטעה את החיישן', 'low']
        ],
        steps: [
          ['בדיקת התנגדות גוף חימום (לקודי Heater P0135/P0141)', 'בדקו התנגדות בין שני חוטי החימום (לרוב שני חוטים לבנים או שחורים זהים): תקין בדרך כלל 3–15Ω. נתק (OL) = חיישן שרוף.', 'מולטימטר'],
          ['בדיקת הזנת 12V ופולס מינוס (PWM) לחימום', 'בדקו פיוז משותף לחימום O2 וודאו 12V עם סוויץ\' פתוח.', 'נורת ביקורת / מולטימטר'],
          ['גרף O2 ב-Live Data', 'חיישן קדמי (B1S1 צר-פס) צריך להתנדנד מהר בין 0.1V ל-0.9V; חיישן אחורי (B1S2) צריך להיות יציב סביב 0.6–0.7V.', 'סורק OBD (גרפים)'],
          ['בדיקת דליפות אגזוז', 'דליפה בסעפת או בגמיש מכניסה חמצן ומזייפת קריאה ענייה.', 'בדיקה חזותית / עשן']
        ],
        pro: 'השתמשו בחיישן OEM או Bosch/Denso/NTK תואם מק"ט — חיישנים אוניברסליים זולים חוזרים עם קוד חימום.'
      },
      ar: {
        drive: 'يمكن القيادة، لكن يُفضّل الإصلاح قريبًا لتفادي زيادة استهلاك الوقود وتلف المحول الحفاز.',
        causes: [
          ['تلف حساس الأكسجين أو احتراق سخانه الداخلي', 'high'],
          ['احتراق فيوز السخان أو قطع بالأسلاك', 'medium'],
          ['تسريب عادم قبل الحساس', 'medium'],
          ['خلل في خليط الوقود', 'low']
        ],
        steps: [
          ['قياس مقاومة سخان الحساس (P0135/P0141)', 'المقاومة السليمة عادة 3-15Ω. إذا كانت مفتوحة (OL) فالحساس تالف.', 'ملتيمتر'],
          ['فحص تغذية 12V والفيوز', 'تأكد من وصول 12V لفيشة الحساس عند فتح السويتش.', 'ملتيمتر'],
          ['مراقبة رسم الحساس بالبيانات الحية', 'الحساس الأمامي يتذبذب بين 0.1V و0.9V، والخلفي يبقى ثابتًا نسبيًا.', 'جهاز OBD']
        ],
        pro: 'استخدم حساسًا أصليًا (OEM / Denso / Bosch / NTK) لتفادي عودة كود السخان.'
      },
      en: {
        drive: 'Safe to drive, repair soon — fuel consumption rises and catalytic converter life can suffer.',
        causes: [
          ['Aged O2 sensor or burned-out internal heater element', 'high'],
          ['Blown O2 heater fuse or damaged exhaust wiring', 'medium'],
          ['Exhaust leak upstream of the sensor', 'medium'],
          ['Underlying rich/lean fuel system fault', 'low']
        ],
        steps: [
          ['Measure heater resistance (for P0135/P0141)', 'Check the two matching heater wires: typical spec is 3–15Ω. Open circuit (OL) confirms dead heater.', 'Multimeter'],
          ['Verify 12V heater power & ECU ground control', 'Check O2 heater fuse and confirm 12V with key on under load.', 'Test light / Multimeter'],
          ['Graph O2 sensors in Live Data', 'Upstream narrowband (B1S1) should switch briskly 0.1–0.9V; downstream (B1S2) should hold steady ~0.6–0.7V.', 'OBD Graphing'],
          ['Inspect for exhaust leaks', 'A cracked manifold or flex pipe draws in outside O2 and skews readings lean.', 'Visual / Smoke test']
        ],
        pro: 'Use OEM-spec Bosch/Denso/NTK sensors — cheap universal splices frequently re-trigger heater codes.'
      }
    },

    lean: {
      cat: 'fuel', severity: 'careful',
      he: {
        drive: 'אפשר לנסוע בזהירות למוסך. תערובת ענייה ממושכת מעלה טמפרטורת תא בעירה ועלולה לגרום לרעידות וצלצולים.',
        causes: [
          ['דליפת וואקום (צינור PCV, צינור יניקה, אטם סעפת, בוסטר בלם)', 'high'],
          ['חיישן MAF מלוכלך או מזייף כלפי מטה', 'high'],
          ['לחץ דלק נמוך (משאבת דלק חלשה / פילטר דלק סתום / וסת לחץ)', 'medium'],
          ['שסתום קניסטר EVAP תקוע פתוח או דליפת אגזוז לפני O2', 'medium']
        ],
        steps: [
          ['בדיקת Fuel Trims בסרק מול 2500 סל"ד (הבדיקה הכי חשובה!)', 'אם LTFT+STFT גבוה (+15% ומעלה) בסרק ויורד קרוב ל-0% ב-2500 סל"ד → כמעט בוודאות דליפת וואקום! אם נשאר גבוה או עולה ב-2500 סל"ד → בעיית אספקת דלק או MAF.', 'סורק OBD (או מחשבון הטרים באפליקציה)'],
          ['בדיקת עשן (Smoke Test) ליניקה', 'הזרימו עשן לסעפת היניקה וחפשו יציאה מצינורות PCV, דיאפרגמת מכסה שסתומים (נפוץ ב-VAG/BMW/GM) ואטמים.', 'מכונת עשן'],
          ['בדיקת לחץ דלק ו-MAF', 'מדדו לחץ דלק במצערת מלאה והשוו למפרט יצרן; נקו/בדקו MAF.', 'שעון לחץ דלק'],
          ['בדיקת שסתום EVAP Purge', 'נתקו צינור משסתום הקניסטר ובדקו שאינו מושך וואקום כשהשסתום אמור להיות סגור.', 'משאבת וואקום ידנית']
        ],
        pro: 'אם מופיעים גם P0171 וגם P0174 יחד (שני בנקים) — הבעיה משותפת לשניהם (MAF, משאבת דלק, דליפת יניקה מרכזית).'
      },
      ar: {
        drive: 'يمكن القيادة بحذر إلى الكراج. الخليط الفقير يرفع حرارة الاحتراق ويسبب تفتفة.',
        causes: [
          ['تسريب فاكيوم (خرطوم PCV، خرطوم السحب، جوان المشعب)', 'high'],
          ['اتساخ حساس MAF', 'high'],
          ['انخفاض ضغط الوقود (طرمبة ضعيفة أو فلتر مسدود)', 'medium'],
          ['تعلق صمام EVAP مفتوحًا أو تسريب عادم', 'medium']
        ],
        steps: [
          ['فحص Fuel Trim في السكون وعند 2500 دورة', 'إذا كان مرتفعًا في السكون وينخفض عند 2500 دورة = تسريب فاكيوم. إذا بقي مرتفعًا = ضعف وقود أو MAF.', 'جهاز OBD'],
          ['اختبار الدخان (Smoke Test)', 'ابحث عن تسريب من خراطيم السحب وغطاء البلوف (PCV).', 'جهاز دخان'],
          ['فحص ضغط الوقود وحساس MAF', 'قِس ضغط الوقود تحت الحمل ونظّف MAF.', 'ساعة ضغط وقود']
        ],
        pro: 'ظهور P0171 وP0174 معًا يعني أن العطل مشترك (MAF أو طرمبة وقود أو تسريب رئيسي).'
      },
      en: {
        drive: 'Drive carefully to the shop; prolonged lean running raises combustion heat and causes misfires.',
        causes: [
          ['Vacuum / unmetered air leak (PCV valve/diaphragm, intake boot, manifold gasket)', 'high'],
          ['Dirty or under-reporting MAF sensor', 'high'],
          ['Low fuel pressure (weak pump, clogged filter, regulator)', 'medium'],
          ['Stuck-open EVAP purge valve or upstream exhaust leak', 'medium']
        ],
        steps: [
          ['Compare Fuel Trims at idle vs 2500 RPM (key test!)', 'High positive trim (+15%+) at idle that drops toward 0% at 2500 RPM = vacuum leak. Trim staying high or climbing at 2500 RPM = fuel delivery or MAF.', 'OBD Live Data / App Trim Tool'],
          ['Smoke-test the intake system', 'Check PCV diaphragms (very common on VAG/BMW/Cruze), intake boots, and brake booster hose.', 'Smoke machine'],
          ['Test fuel pressure & MAF g/s', 'Verify fuel pressure under load and inspect/clean MAF sensor.', 'Fuel pressure gauge'],
          ['Check EVAP purge valve', 'Ensure purge valve holds vacuum when unpowered.', 'Hand vacuum pump']
        ],
        pro: 'P0171 + P0174 together always points to a component shared by both banks (MAF, fuel supply, central intake leak).'
      }
    },

    rich: {
      cat: 'fuel', severity: 'careful',
      he: {
        drive: 'אפשר לנסוע בזהירות למוסך. עודף דלק שוטף שמן מהצילינדרים ופוגע בממיר הקטליטי.',
        causes: [
          ['מזרק דלק דולף (טפטוף) או לחץ דלק גבוה מדי', 'high'],
          ['שסתום EVAP Purge תפוס פתוח (מכניס אדי דלק מוגזמים)', 'high'],
          ['חיישן MAF/MAP או חיישן טמפרטורה ECT מזייף', 'medium'],
          ['דליפה ממשאבת לחץ גבוה (HPFP) לתוך השמן במנועי GDI', 'medium']
        ],
        steps: [
          ['בדיקת שמן מנוע לריח דלק', 'במנועי הזרקה ישירה (GDI), משאבת HPFP דולפת ממלאת את השמן בבנזין ומעלה את המפלס!', 'בדיקת מדיד שמן'],
          ['בדיקת Fuel Trims (שלילי מ--15%)', 'בדקו אם בניתוק צינור EVAP Purge הטרים מתאזן.', 'סורק OBD'],
          ['בדיקת נפילת לחץ דלק (Leak-down)', 'כבו מנוע ובדקו אם לחץ המסילה צונח מהר (מזרק דולף).', 'שעון לחץ דלק / סורק'],
          ['בדיקת פילטר אוויר וחיישני MAF/ECT', 'ודאו ש-ECT מראה 85–95°C בחום ושפילטר האוויר לא חנוק.', 'סורק OBD']
        ],
        pro: 'אל תתעלמו מריח דלק בשמן במנועי GDI — יש להחליף שמן + לטפל ב-HPFP/מזרק מיד.'
      },
      ar: {
        drive: 'يمكن القيادة بحذر إلى الكراج. زيادة الوقود تتلف المحول الحفاز وتخفف زيت المحرك.',
        causes: [
          ['تسريب بخاخ وقود أو ارتفاع ضغط الوقود', 'high'],
          ['تعلق صمام EVAP مفتوحًا', 'high'],
          ['قراءة خاطئة من MAF أو حساس الحرارة ECT', 'medium'],
          ['تسريب مضخة الضغط العالي HPFP إلى الزيت', 'medium']
        ],
        steps: [
          ['شم زيت المحرك للتأكد من عدم اختلاطه بالبنزين', 'في محركات الحقن المباشر GDI قد تسرب مضخة HPFP البنزين إلى الزيت.', 'مقياس الزيت'],
          ['فحص Fuel Trim وفصل صمام EVAP مؤقتًا', 'راقب إن تحسنت القراءات السالبة.', 'جهاز OBD'],
          ['اختبار هبوط ضغط الوقود بعد إطفاء المحرك', 'الهبوط السريع يدل على بخاخ يسرب.', 'ساعة ضغط وقود']
        ],
        pro: 'إذا وجدت رائحة بنزين في الزيت فغيّر الزيت وعالج التسريب فورًا.'
      },
      en: {
        drive: 'Drive carefully to the shop; excess fuel dilutes engine oil and overheats the catalytic converter.',
        causes: [
          ['Leaking fuel injector or excessive fuel pressure', 'high'],
          ['EVAP purge valve stuck open flooding intake with vapors', 'high'],
          ['Skewed MAF, MAP, or cold-stuck ECT sensor', 'medium'],
          ['Leaking High Pressure Fuel Pump (HPFP) into crankcase (GDI)', 'medium']
        ],
        steps: [
          ['Smell engine oil for fuel dilution', 'On GDI engines, a leaking HPFP seal pumps raw gasoline into the oil pan!', 'Dipstick check'],
          ['Pinch/disconnect EVAP purge line while watching STFT', 'If negative trims jump back toward 0%, purge valve is leaking.', 'OBD Live Data'],
          ['Fuel pressure leak-down test', 'Key off and watch rail pressure — rapid drop points to a dripping injector.', 'Fuel pressure gauge'],
          ['Verify ECT & MAF readings', 'Ensure warm ECT reads 85–95°C and air filter is unobstructed.', 'OBD Live Data']
        ],
        pro: 'Change engine oil immediately if fuel dilution is found to protect bearings.'
      }
    },

    injector: {
      cat: 'fuel', severity: 'careful',
      he: {
        drive: 'אם המנוע רועד מאוד או נורת המנוע מהבהבת — עצרו כדי להגן על הממיר הקטליטי.',
        causes: [
          ['סליל מזרק דלק שרוף / נתק פנימי', 'high'],
          ['קונקטור מזרק משוחרר, קורוזיה או חוט חתוך (כולל נזק ממכרסמים)', 'high'],
          ['קצר לחשמל / מינוס בצמת המזרקים', 'medium'],
          ['דרייבר מזרק תקול במחשב המנוע (ECM)', 'low']
        ],
        steps: [
          ['מדידת התנגדות המזרק', 'נתקו קונקטור ומדדו התנגדות (בנזין PFI לרוב 11–16Ω; בדיזל פיאזו/סולנואיד לפי יצרן). השוו למזרק שכן!', 'מולטימטר'],
          ['בדיקת הזנת 12V ופולס הפעלה', 'בדקו 12V בחוט ההזנה ושימו נורת Noid / לד בקונקטור בזמן סטרטר.', 'Noid Light / אוסילוסקופ'],
          ['בדיקת צמה וקונקטור', 'נענעו צמה ובדקו פינים מורחבים או חוטים חרוכים.', 'בדיקה חזותית']
        ],
        pro: 'במנועי דיזל Common Rail — זהירות ממתח גבוה (עד 100V+ במזרקי פיאזו) ולחץ סולר מסוכן!'
      },
      ar: {
        drive: 'إذا كان المحرك يهتز بشدة أو تومض لمبة المحرك فتوقف لحماية المحول الحفاز.',
        causes: [
          ['تلف ملف البخاخ داخليًا', 'high'],
          ['رخاوة الفيشة أو قطع في الأسلاك', 'high'],
          ['قصر في ضفيرة البخاخات', 'medium'],
          ['عطل دارة التحكم في كمبيوتر المحرك', 'low']
        ],
        steps: [
          ['قياس مقاومة البخاخ', 'قارن المقاومة مع بخاخ مجاور سليم (عادة 11-16Ω لبخاخات البنزين العادية).', 'ملتيمتر'],
          ['فحص تغذية 12V ونبضة التشغيل', 'استخدم لمبة Noid Light للتأكد من وصول النبضة من الكمبيوتر.', 'Noid Light'],
          ['فحص الضفيرة والفيشة', 'ابحث عن أسلاك مقطوعة أو تآكل بالفيشة.', 'فحص نظري']
        ],
        pro: 'في محركات الديزل Common Rail احذر من الضغط العالي وفولتية بخاخات البيزو.'
      },
      en: {
        drive: 'Stop if the engine shakes heavily or Check Engine light flashes, to protect the catalytic converter.',
        causes: [
          ['Open or shorted fuel injector coil', 'high'],
          ['Loose connector, corrosion, or chewed/broken wire', 'high'],
          ['Injector harness short to power/ground', 'medium'],
          ['Faulty ECM injector driver', 'low']
        ],
        steps: [
          ['Measure injector resistance', 'Compare against an adjacent good injector (port petrol typically 11–16Ω).', 'Multimeter'],
          ['Check 12V feed & ECM pulse', 'Verify 12V feed and connect a Noid light or scope while cranking.', 'Noid light / Scope'],
          ['Inspect harness & pins', 'Perform wiggle test for backed-out terminals or heat-damaged insulation.', 'Visual check']
        ],
        pro: 'Caution on Common Rail Diesel: piezo injectors use high voltage (100V+) and extreme rail pressure!'
      }
    },

    turbo_boost: {
      cat: 'turbo', severity: 'careful',
      he: {
        drive: 'אפשר לנסוע בזהירות למוסך — הרכב לרוב ייכנס למצב חירום (Limp Mode) עם חוסר סחיבה.',
        causes: [
          ['דליפת גדישה (צינור אינטרקולר קרוע, אינטרקולר סדוק, בנד משוחרר)', 'high'],
          ['שסתום בקרת גדישה (N75 / Wastegate / Diverter Valve) תקול או צינור וואקום קרוע', 'high'],
          ['גיאומטריה משתנה (VGT) תפוסה מפיח או אקטואטור חשמלי תקול', 'medium'],
          ['מגדש טורבו בלוי / ציר תקוע או DPF סתום שחונק גזי פליטה', 'medium']
        ],
        steps: [
          ['בדיקת אטימות מערכת גדישה (Boost Leak / Smoke Test)', 'חפשו סימני הזעת שמן על צינורות האינטרקולר — שם כמעט תמיד יש סדק!', 'מכונת עשן / בודק לחץ גדישה'],
          ['בדיקת אקטואטור וואסטגייט / VGT', 'בדקו תנועה חלקה של הזרוע בעזרת משאבת וואקום או בדיקת אקטואטורים בסורק; בדקו קרע בדיאפרגמה.', 'משאבת וואקום / סורק'],
          ['השוואת Boost Target vs Actual ב-Live Data', 'בנסיעת מבחן בהילוך 3-4 בעומס, השוו לחץ מטרה מול לחץ בפועל (MAP).', 'סורק OBD'],
          ['בדיקת חיישן לחץ גדישה (MAP) ו-DPF', 'בדקו ש-MAP לא סתום בפיח ושאין לחץ נגדי חריג ב-DPF.', 'סורק OBD']
        ],
        pro: 'ב-P0234 (גדישת יתר) — בדקו VGT תפוס או שסתום N75 לפני שהמנוע נכנס למצב חירום חוזר.'
      },
      ar: {
        drive: 'يمكن القيادة بحذر إلى الكراج؛ قد يدخل المحرك في وضع الطوارئ مع ضعف عزم واضح.',
        causes: [
          ['تسريب هواء تيربو (خرطوم إنتركولر مشقوق أو قفيز مرتخٍ)', 'high'],
          ['تلف صمام التحكم بالتيربو N75 أو Wastegate أو خراطيم الفاكيوم', 'high'],
          ['تعليق ريش التيربو المتغيرة VGT بسبب السخام', 'medium'],
          ['تلف التيربو أو انسداد فلتر البيئة DPF', 'medium']
        ],
        steps: [
          ['فحص تسريب هواء التيربو', 'ابحث عن آثار زيت على خراطيم الإنتركولر — غالبًا يوجد شق هناك.', 'جهاز دخان'],
          ['فحص ذراع التيربو والأكتيويتور', 'تأكد من حركة الذراع بسلاسة باستخدام مضخة فاكيوم أو جهاز الفحص.', 'مضخة فاكيوم / OBD'],
          ['مقارنة ضغط التيربو المطلوب والفعلي', 'راقب القيم أثناء التسارع في البيانات الحية.', 'جهاز OBD']
        ],
        pro: 'في كود P0234 (ضغط زائد) افحص ريش VGT وصمام N75 أولًا.'
      },
      en: {
        drive: 'Drive carefully to the shop; vehicle will likely enter limp mode with reduced power.',
        causes: [
          ['Boost leak (split intercooler hose, cracked intercooler, loose clamp)', 'high'],
          ['Faulty boost control solenoid (N75), diverter valve, or torn vacuum line', 'high'],
          ['Sticking VGT turbo vanes (soot) or failed electronic actuator', 'medium'],
          ['Worn turbocharger or restricted DPF/exhaust backpressure', 'medium']
        ],
        steps: [
          ['Boost leak / smoke test', 'Look for oil mist/residue around intercooler hoses and joints — classic crack indicator.', 'Boost leak / Smoke tester'],
          ['Test wastegate / VGT actuator movement', 'Use a hand vacuum pump or bi-directional scanner test to verify smooth full travel.', 'Vacuum pump / Scanner'],
          ['Log Desired vs Actual Boost', 'Under load in 3rd gear, compare boost target vs MAP actual reading.', 'OBD Live Data'],
          ['Inspect MAP sensor & DPF backpressure', 'Clean soot-caked MAP sensor and confirm exhaust is not choked.', 'OBD Live Data']
        ],
        pro: 'On P0234 (overboost), prioritize stuck VGT vanes and boost solenoid before condemning the turbo.'
      }
    },

    misfire: {
      cat: 'ignition', severity: 'careful',
      he: {
        drive: 'אם נורת המנוע דולקת קבוע — נסיעה קצרה וזהירה למוסך. אם הנורה מהבהבת — לעצור מיד כדי לא לשרוף את הממיר הקטליטי!',
        causes: [
          ['מצת (פלאג) בלוי, מרווח שגוי או רטוב משמן', 'high'],
          ['סליל הצתה (קויל) תקול או גומייה פרוצה', 'high'],
          ['מזרק דלק סתום/תקול או דליפת וואקום', 'medium'],
          ['דחיסה נמוכה בצילינדר (שסתום שרוף / רינגים / אטם ראש)', 'low']
        ],
        steps: [
          ['בדיקת מצת ובית המצת', 'פרקו מצת, בדקו מרווח אלקטרודה, צבע פיח, סדק בחרסינה ושמן בבית הפלאג (אטם מכסה שסתומים).', 'מפתח מצתים'],
          ['הצלבת סלילים (Coil Swap Test)', 'העבירו סליל לצילינדר שכן (למשל 1↔2), אפסו קודים ובדקו Misfire Counters. אם התקלה עברה צילינדר → הסליל תקול!', 'סורק OBD'],
          ['בדיקת מזרק וטרים דלק', 'אם התקלה נשארה באותו צילינדר אחרי החלפת מצת וסליל — בדקו מזרק (התנגדות, פולס, איזון צילינדרים).', 'מולטימטר / סורק'],
          ['בדיקת דחיסה (Compression / Leak-down)', 'בצעו בדיקת קומפרסיה והשוו בין כל הצילינדרים (הפרש מותר עד 10-15%).', 'שעון קומפרסיה']
        ],
        pro: 'ב-P0300 (החטאה אקראית בכמה צילינדרים) חפשו קודם גורם משותף: דליפת וואקום, לחץ דלק, טיימינג או דלק מהול!'
      },
      ar: {
        drive: 'إذا كانت لمبة المحرك ثابتة فَقُد بحذر إلى الكراج. إذا كانت تومض فتوقف فورًا لحماية المحول الحفاز!',
        causes: [
          ['شمعة إشعال (بوجي) مستهلكة أو مبللة بالزيت', 'high'],
          ['ملف إشعال (كويل) تالف', 'high'],
          ['بخاخ وقود مسدود أو تسريب فاكيوم', 'medium'],
          ['انخفاض ضغط الأسطوانة (كومبريشن)', 'low']
        ],
        steps: [
          ['فحص شمعة الإشعال', 'افحص التآكل والمسافة ووجود زيت في بيت البوجي.', 'مفتاح بواجي'],
          ['تبديل الكويلات بين الأسطوانات', 'انقل الكويل لأسطوانة مجاورة وامسح الكود؛ إذا انتقل العطل فالكويل تالف.', 'جهاز OBD'],
          ['فحص البخاخ وبيانات Fuel Trim', 'إذا بقي العطل في نفس الأسطوانة فافحص البخاخ.', 'ملتيمتر / OBD'],
          ['فحص ضغط الأسطوانات (كومبريشن)', 'قارن الضغط بين جميع الأسطوانات.', 'ساعة قياس الضغط']
        ],
        pro: 'في P0300 (خلل عشوائي) ابحث أولًا عن سبب مشترك: تسريب هواء، ضغط وقود، أو وقود رديء.'
      },
      en: {
        drive: 'Steady CEL: drive gently to the shop. Flashing CEL: stop immediately to prevent catalytic converter meltdown!',
        causes: [
          ['Worn, fouled, or oil-soaked spark plug', 'high'],
          ['Faulty ignition coil or carbon-tracked boot', 'high'],
          ['Clogged/dead fuel injector or vacuum leak', 'medium'],
          ['Low cylinder compression (burnt valve / rings / head gasket)', 'low']
        ],
        steps: [
          ['Inspect spark plug & plug well', 'Check gap, ceramic cracks, carbon fouling, or oil in well (valve cover gasket).', 'Spark plug socket'],
          ['Swap ignition coils', 'Move coil to an adjacent cylinder, clear codes, and watch misfire counters. If fault follows coil → bad coil.', 'OBD Live Data'],
          ['Test injector & fuel trims', 'If misfire stays on the same cylinder with known-good plug & coil, check injector balance/pulse.', 'Multimeter / Scope'],
          ['Run compression / leak-down test', 'Compare all cylinders (variance should be under 10–15%).', 'Compression gauge']
        ],
        pro: 'For P0300 (random/multiple misfires), check shared causes first: vacuum leak, fuel pressure, timing, or bad fuel.'
      }
    },

    crank_cam_sensor: {
      cat: 'ignition', severity: 'stop',
      he: {
        drive: 'הרכב עלול להיכבות באמצע נסיעה או לא להניע כלל — יש לטפל מיד.',
        causes: [
          ['חיישן קראנק (CKP) או קאמשאפט (CMP) תקול (נפוץ כשחם)', 'high'],
          ['נתק, קצר או מגע רופף בקונקטור / חיווט', 'high'],
          ['שבבי מתכת על החיישן או גלגל שיניים (Reluctor) פגום', 'medium'],
          ['בעיית תזמון (שרשרת מתוחה)', 'medium']
        ],
        steps: [
          ['בדיקת קריאת סל"ד (RPM) בסטרטר', 'אם בסריקת Live Data הסל"ד נשאר על 0 RPM בזמן סטרטר → חשד חזק לחיישן קראנק/חיווט.', 'סורק OBD'],
          ['בדיקת הזנה (5V/12V), מינוס ואות', 'בדקו מתחים בקונקטור (בחיישן 3 חוטים Hall) או התנגדות (בחיישן 2 חוטים מגנטי, לרוב 500–1200Ω).', 'מולטימטר / אוסילוסקופ'],
          ['בדיקת קצה החיישן משבבים ושמן', 'פרקו חיישן ובדקו שאין שפשוף, שבבים או חדירת שמן לקונקטור.', 'בדיקה חזותית']
        ],
        pro: 'מומלץ תמיד להרכיב חיישן קראנק/קאמשאפט מקורי (OEM) — תחליפים זולים גורמים להתנעה ארוכה וכיבויים.'
      },
      ar: {
        drive: 'قد ينطفئ المحرك أثناء القيادة أو لا يعمل إطلاقًا — يجب الإصلاح فورًا.',
        causes: [
          ['تلف حساس الكرنك CKP أو الكامات CMP (خصوصًا عند السخونة)', 'high'],
          ['قطع أو تلامس ضعيف في الفيشة أو الأسلاك', 'high'],
          ['برادة حديد على الحساس أو تلف المسنن', 'medium'],
          ['خلل في التوقيت', 'medium']
        ],
        steps: [
          ['فحص قراءة RPM أثناء التشغيل', 'إذا بقيت القراءة 0 RPM أثناء الدوران فحساس الكرنك أو أسلاكه مشتبه بهما بقوة.', 'جهاز OBD'],
          ['فحص الفولتية والإشارة', 'تحقق من 5V/12V والأرضي (3 أسلاك) أو المقاومة 500-1200Ω (سلكين).', 'ملتيمتر / أوسيلوسكوب'],
          ['تنظيف وفحص رأس الحساس', 'تأكد من عدم وجود خدوش أو برادة أو زيت.', 'فحص نظري']
        ],
        pro: 'احرص على تركيب حساس أصلي OEM لأن التجاري يسبب تأخر تشغيل وتقطيع.'
      },
      en: {
        drive: 'Engine may stall unexpectedly or refuse to start — repair immediately.',
        causes: [
          ['Failed Crankshaft (CKP) or Camshaft (CMP) sensor (often heat-sensitive)', 'high'],
          ['Open/shorted wiring or loose connector pins', 'high'],
          ['Metal debris on magnetic pickup or damaged reluctor ring', 'medium'],
          ['Timing chain stretch / mechanical misalignment', 'medium']
        ],
        steps: [
          ['Check RPM during cranking', 'If Live Data shows 0 RPM while cranking, strongly suspect CKP sensor or circuit.', 'OBD Live Data'],
          ['Test power, ground & waveform', 'Verify 5V/12V + ground on 3-wire Hall sensors, or 500–1200Ω on 2-wire VR sensors; scope signal if possible.', 'Multimeter / Oscilloscope'],
          ['Inspect sensor tip', 'Check for metallic shavings, impact marks, or oil intrusion in the plug.', 'Visual check']
        ],
        pro: 'Always install OEM crank/cam sensors — aftermarket units commonly cause extended cranking and repeat stalls.'
      }
    },

    egr: {
      cat: 'emissions', severity: 'careful',
      he: {
        drive: 'אפשר לנסוע בזהירות. אם ה-EGR תקוע פתוח המנוע ירעד, יעשן שחור או ייכבה בסרק.',
        causes: [
          ['שסתום EGR תפוס מפיח (נפוץ מאוד בדיזל ובנסיעות עירוניות)', 'high'],
          ['מעברי EGR או מצנן (EGR Cooler) סתומים בפיח', 'high'],
          ['מנוע חשמלי / חיישן מיקום EGR תקול או צינור וואקום קרוע', 'medium'],
          ['חיישן לחץ דיפרנציאלי EGR (DPFE) מזייף', 'low']
        ],
        steps: [
          ['בדיקת פעולת EGR בסורק (Actuator Test)', 'הפעילו את ה-EGR בסרק — ברגע שהוא נפתח, המנוע אמור לרעוד/לשנות צליל וקריאת MAF אמורה לרדת!', 'סורק OBD'],
          ['פירוק ובדיקת הצטברות פיח', 'בדקו אם הציר זז בחופשיות ונקו פיח מהשסתום והמעבר.', 'ספריי ניקוי פיח / מברשת'],
          ['איפוס לימוד (EGR Adaptation)', 'לאחר ניקוי או החלפה, בצעו לימוד מיקום בסורק.', 'סורק OBD']
        ],
        pro: 'בדקו גם איבוד נוזל קירור — EGR Cooler דולף יוצר בוץ דביק שסותם מחדש שסתום חדש.'
      },
      ar: {
        drive: 'يمكن القيادة بحذر. إذا علق صمام EGR مفتوحًا سيحدث اهتزاز ودخان أسود أو انطفاء.',
        causes: [
          ['تراكم السخام وتعليق صمام EGR', 'high'],
          ['انسداد مجاري أو مبرد EGR', 'high'],
          ['عطل المحرك الكهربائي أو حساس موضع EGR', 'medium'],
          ['عطل حساس الضغط التفاضلي', 'low']
        ],
        steps: [
          ['اختبار الصمام عبر جهاز الفحص', 'عند فتح الصمام في السكون يجب أن يتغير صوت المحرك وتنخفض قراءة MAF.', 'جهاز OBD'],
          ['فك وتنظيف الصمام والمجاري', 'تأكد من حرية حركة الصمام ونظّفه من السخام.', 'منظف كربون'],
          ['إعادة برمجة / معايرة EGR', 'أجرِ المعايرة بعد التنظيف أو الاستبدال.', 'جهاز OBD']
        ],
        pro: 'افحص مبرد EGR للتأكد من عدم تسريب سائل تبريد يسبب طينًا كربونيًا.'
      },
      en: {
        drive: 'Drive carefully; if stuck open, engine may stall at idle, hesitate, or emit black smoke.',
        causes: [
          ['Carbon-clogged / sticking EGR valve (very common on diesels)', 'high'],
          ['Plugged EGR passages or EGR cooler', 'high'],
          ['Faulty EGR actuator motor, position sensor, or vacuum line', 'medium'],
          ['Faulty DPFE / differential pressure sensor', 'low']
        ],
        steps: [
          ['Command EGR open via scanner at idle', 'Engine should stumble and MAF g/s should drop sharply if passages are clear.', 'Bi-directional scanner'],
          ['Remove & inspect for carbon buildup', 'Check valve pintle movement and clear blocked intake passages.', 'Carbon cleaner'],
          ['Perform EGR adaptation/relearn', 'Run baseline learning procedure after cleaning or replacement.', 'OBD Scanner']
        ],
        pro: 'Check for coolant loss — a leaking EGR cooler creates sticky sludge that jams replacement valves.'
      }
    },

    cat_eff: {
      cat: 'emissions', severity: 'ok',
      he: {
        drive: 'אפשר להמשיך לנסוע, אך הרכב עלול להיכשל בטסט זיהום אוויר. בדקו קודם שאין החטאות הצתה!',
        causes: [
          ['ממיר קטליטי בלוי (יעילות אחסון חמצן ירדה)', 'high'],
          ['דליפת אגזוז בין הממיר לחיישן החמצן האחורי', 'high'],
          ['חיישן חמצן אחורי (B1S2) איטי/תקול או קדמי מזייף', 'medium'],
          ['תקלה קודמת של צריכת שמן / החטאות הצתה שהרסה את הממיר', 'medium']
        ],
        steps: [
          ['טפלו קודם בכל קוד אחר (Misfire / Lean / Rich / O2)!', 'לעולם אל תחליפו ממיר קטליטי לפני שפתרתם תקלות תערובת והצתה.', 'סורק OBD'],
          ['השוואת גרפי O2 קדמי מול אחורי בחום', 'ב-2000 סל"ד יציב: אם החיישן האחורי (S2) מחקה את הגלים של הקדמי (S1) → הממיר איבד יעילות. אם S2 יציב סביב 0.6–0.7V → הממיר תקין!', 'סורק OBD (גרפים)'],
          ['בדיקת דליפת אגזוז וטמפרטורת ממיר', 'בדקו אטימות בגמיש ובאטמים; במדחום אינפרא היציאה מהממיר צריכה להיות חמה יותר מהכניסה ב-30–60°C.', 'מדחום אינפרא']
        ],
        pro: 'זכרו לומר ללקוח: ממיר קטליטי לרוב לא "מת מעצמו" — בדקו צריכת שמן, דלק והצתה כדי שהחדש לא יישרף.'
      },
      ar: {
        drive: 'يمكن القيادة، لكن السيارة قد ترسب في فحص الانبعاثات. تأكد أولًا من عدم وجود خلل اشتعال.',
        causes: [
          ['تلف المحول الحفاز (دبة البيئة)', 'high'],
          ['تسريب عادم بين الحساسين', 'high'],
          ['تلف حساس الأكسجين الخلفي أو الأمامي', 'medium'],
          ['استهلاك زيت أو خلل اشتعال سابق أتلف البيئة', 'medium']
        ],
        steps: [
          ['عالج أي أكواد أخرى أولًا (اشتعال أو وقود)', 'لا تستبدل المحول الحفاز قبل إصلاح أعطال المحرك.', 'جهاز OBD'],
          ['مقارنة رسم حساس O2 الأمامي والخلفي', 'إذا تذبذب الخلفي مثل الأمامي عند 2000 دورة فالمحول الحفاز ضعيف.', 'جهاز OBD'],
          ['فحص تسريب العادم وحرارة الدبة', 'تأكد من عدم وجود تسريب قبل الحساس الخلفي.', 'ميزان حرارة بالأشعة']
        ],
        pro: 'ابحث عن السبب الجذري (زيت/وقود) قبل تركيب محول حفاز جديد.'
      },
      en: {
        drive: 'Safe to drive, but will fail emissions testing. Resolve any misfire or fuel codes first!',
        causes: [
          ['Degraded catalytic converter (low oxygen storage)', 'high'],
          ['Exhaust leak between front and rear O2 sensors', 'high'],
          ['Faulty downstream (S2) or upstream (S1) O2 sensor', 'medium'],
          ['Prior oil burning or misfires that poisoned the substrate', 'medium']
        ],
        steps: [
          ['Fix all other engine/O2/misfire codes first', 'Never condemn a catalytic converter while fuel trim or misfire faults are active.', 'OBD Scanner'],
          ['Graph upstream (S1) vs downstream (S2) O2', 'Hold 2000 RPM warm: if S2 mirrors S1 oscillations, cat efficiency is low. A flat S2 (~0.6–0.7V) indicates a healthy cat.', 'OBD Graphing'],
          ['Check for exhaust leaks & temp differential', 'Verify zero leaks at flex pipe/flanges; outlet should run ~30–60°C hotter than inlet.', 'IR Thermometer']
        ],
        pro: 'Cats rarely die on their own — check oil consumption and ignition health so a new converter is not ruined.'
      }
    },

    evap: {
      cat: 'emissions', severity: 'ok',
      he: {
        drive: 'בטוח לחלוטין להמשיך לנסוע. אם מורגש ריח חזק של בנזין — בדקו מיד שאין נזילת דלק.',
        causes: [
          ['פקק מיכל דלק לא סגור היטב או גומיית פקק יבשה/סדוקה', 'high'],
          ['שסתום Purge (בחלל המנוע) או שסתום Vent (ליד המיכל) תקול', 'high'],
          ['צינור EVAP סדוק או קניסטר פחם פגום', 'medium'],
          ['חיישן לחץ מיכל דלק (FTP) מזייף', 'low']
        ],
        steps: [
          ['בדיקת פקק מיכל דלק', 'בדקו סגירה עד "קליק", תקינות האטם וניקיון פיית התדלוק.', 'בדיקה חזותית'],
          ['בדיקת שסתום EVAP Purge', 'נתקו וודאו שאינו מעביר אוויר כשהוא כבוי (בלי מתח). הפעילו בסורק לוודא שנפתח.', 'סורק OBD / משאבת וואקום'],
          ['בדיקת עשן למערכת EVAP', 'סגרו שסתום Vent דרך הסורק והזרימו עשן בלחץ נמוך (עד 1 PSI בלבד!) לאיתור דליפה.', 'מכונת עשן בלחץ נמוך']
        ],
        pro: 'הקפידו ב-Smoke Test על לחץ נמוך (מתחת ל-1 PSI) כדי לא לפרוץ אטמי מיכל וחיישן FTP.'
      },
      ar: {
        drive: 'القيادة آمنة تمامًا. إذا شممت رائحة بنزين قوية فافحص وجود تسريب وقود فورًا.',
        causes: [
          ['غطاء خزان الوقود غير محكم أو جلده متشقق', 'high'],
          ['تلف صمام Purge أو صمام Vent', 'high'],
          ['خرطوم EVAP متشقق أو علبة الكربون', 'medium'],
          ['عطل حساس ضغط الخزان FTP', 'low']
        ],
        steps: [
          ['فحص غطاء خزان الوقود', 'تأكد من إغلاقه جيدًا وسلامة الجلدة.', 'فحص نظري'],
          ['فحص صمام Purge', 'يجب أن يكون مغلقًا تمامًا بدون كهرباء.', 'جهاز OBD'],
          ['اختبار الدخان بضغط منخفض جدًا', 'أغلق صمام Vent عبر الجهاز وافحص التسريب بضغط أقل من 1 PSI.', 'جهاز دخان']
        ],
        pro: 'لا ترفع ضغط اختبار الدخان فوق 1 PSI لحماية حساس ضغط الخزان.'
      },
      en: {
        drive: 'Completely safe to drive. If strong raw fuel odor is present, inspect for liquid fuel leaks immediately.',
        causes: [
          ['Loose, missing, or cracked gas cap seal', 'high'],
          ['Faulty EVAP purge valve (engine bay) or vent valve (tank)', 'high'],
          ['Cracked EVAP hose or damaged charcoal canister', 'medium'],
          ['Faulty Fuel Tank Pressure (FTP) sensor', 'low']
        ],
        steps: [
          ['Inspect fuel cap & filler neck', 'Verify cap clicks tight and rubber seal is not dry-rotted.', 'Visual check'],
          ['Test EVAP purge valve', 'Verify valve holds vacuum when unpowered and opens when commanded.', 'Scanner / Vacuum pump'],
          ['Low-pressure smoke test (< 1 PSI)', 'Command vent valve closed via scanner and introduce smoke at low pressure to pinpoint leak.', 'EVAP Smoke machine']
        ],
        pro: 'Never exceed 1 PSI when smoke-testing EVAP to avoid damaging tank seals or the FTP sensor.'
      }
    },

    voltage_elec: {
      cat: 'engine', severity: 'careful',
      he: {
        drive: 'אם נורת המצבר דולקת או המתח מתחת ל-12.0V / מעל 15.2V — הרכב עלול להיתקע או לפגוע במחשבים. בדקו מיד!',
        causes: [
          ['מצבר חלש, תא מקוצר או קטבים עם קורוזיה/רופפים', 'high'],
          ['אלטרנטור לא טוען או ווסת מתח טוען יתר על המידה', 'high'],
          ['רצועת אביזרים רופפת / קרועה או קלאץ\' אלטרנטור מחליק', 'medium'],
          ['מפל מתח בכבל מינוס מנוע-שלדה או פלוס ראשי', 'medium']
        ],
        steps: [
          ['מדידת מתח מצבר וטעינה', 'מנוע כבוי: 12.4–12.7V | סטרטר: מעל 9.8V | מנוע עובד בסרק עם אורות ומזגן: 13.5–14.6V (באלטרנטור חכם עד 14.9V).', 'מולטימטר / בודק מצברים'],
          ['בדיקת מפל מתח (Voltage Drop)', 'מדדו בין קוטב מינוס מצבר לגוף המנוע תחת עומס — צריך להיות מתחת ל-0.2V!', 'מולטימטר'],
          ['בדיקת אדווה (AC Ripple)', 'העבירו מולטימטר ל-AC Volts על המצבר במנוע עובד — מעל 0.1V AC מעיד על דיודה שרופה באלטרנטור.', 'מולטימטר']
        ],
        pro: 'השתמשו בכלי "בדיקת מצבר וטעינה" בטאב הכלים באפליקציה לקבלת אבחנה מיידית! טפלו במתח לפני כל קוד U0xxx.'
      },
      ar: {
        drive: 'إذا أضاءت لمبة البطارية أو كان الجهد تحت 12V أو فوق 15.2V فقد تتوقف السيارة — افحص فورًا.',
        causes: [
          ['بطارية ضعيفة أو أقطاب مرتخية/متآكلة', 'high'],
          ['عطل الدينمو (المولد) أو منظم الجهد', 'high'],
          ['سير الدينمو مرتخٍ أو مقطوع', 'medium'],
          ['ضعف كابل التأريض بين المحرك والشاصيه', 'medium']
        ],
        steps: [
          ['قياس جهد البطارية والشحن', 'مطفأ: 12.4-12.7V | أثناء التشغيل: فوق 9.8V | شغال مع أحمال: 13.5-14.6V.', 'ملتيمتر'],
          ['فحص هبوط الجهد (Voltage Drop)', 'قِس بين سالب البطارية وجسم المحرك (يجب أن يكون أقل من 0.2V).', 'ملتيمتر'],
          ['فحص تموّج AC من الدينمو', 'أكثر من 0.1V AC يدل على تلف دايود في الدينمو.', 'ملتيمتر']
        ],
        pro: 'استخدم أداة فحص البطارية والشحن في تبويب الأدوات! أصلح مشاكل الجهد قبل أي أكواد شبكة U.'
      },
      en: {
        drive: 'If battery light is on or voltage is below 12.0V / above 15.2V, vehicle may stall or damage modules — check now.',
        causes: [
          ['Weak battery, shorted cell, or loose/corroded terminals', 'high'],
          ['Failing alternator or overcharging voltage regulator', 'high'],
          ['Loose/broken serpentine belt or slipping alternator clutch pulley', 'medium'],
          ['High resistance / voltage drop on engine-to-chassis ground strap', 'medium']
        ],
        steps: [
          ['Measure battery & charging voltage', 'KOEO: 12.4–12.7V | Cranking: >9.8V | Running w/ loads: 13.5–14.6V (smart charge up to 14.9V).', 'Multimeter / Battery tester'],
          ['Perform Voltage Drop test', 'Measure battery negative post to engine block under load — must be < 0.2V.', 'Multimeter'],
          ['Check AC Ripple', 'Set meter to AC Volts across battery while running; >0.1V AC indicates bad alternator diodes.', 'Multimeter']
        ],
        pro: 'Use the Battery & Charging tool in the Tools tab! Always resolve voltage faults before diagnosing U-codes.'
      }
    },

    trans: {
      cat: 'trans', severity: 'careful',
      he: {
        drive: 'אפשר לנסוע בזהירות למרחק קצר למוסך (לרוב הגיר יינעל בהילוך חירום 3). אם הגיר מחליק חזק או יש ריח שרוף — לגרור!',
        causes: [
          ['מפלס שמן גיר נמוך או שמן שרוף/מלוכלך', 'high'],
          ['סולנואיד שילוב/לחץ או גוף שסתומים (Mechatronic / Valve Body)', 'high'],
          ['חיישן מהירות כניסה/יציאה (ISS/OSS) או מתג מצבי הילוכים (TRS)', 'medium'],
          ['שחיקה מכנית במצמדים / ממיר מומנט', 'medium']
        ],
        steps: [
          ['סריקת מודול גיר (TCM) ישירות!', 'קוד P0700 הוא רק התראה כללית ממחשב המנוע — היכנסו למודול TCM בסורק לקרוא את הקודים המפורטים!', 'סורק OBD מתקדם'],
          ['בדיקת מפלס ומצב שמן גיר בטמפ\' נכונה', 'בדקו צבע וריח שמן הגיר (שמן כהה/שרוף מעיד על החלקה). בדקו בטמפרטורת גיר מוגדרת (לרוב 35–45°C).', 'סורק / מדיד גיר'],
          ['בדיקת התנגדות סולנואידים וקריאות חיישני מהירות', 'השוו Input Speed vs Output Speed ב-Live Data ובדקו קונקטור ראשי לגיר מחדירת שמן.', 'מולטימטר / סורק']
        ],
        pro: 'בגיר DSG/רובוטי בדקו גם לחץ משאבה הידראולית (42–60 bar) ובלאי מצמדים ב-Live Data.'
      },
      ar: {
        drive: 'يمكن القيادة بحذر لمسافة قصيرة (غالبًا يقفل القير في وضع الطوارئ). إذا كان هناك انزلاق شديد أو رائحة احتراق فاسحب السيارة.',
        causes: [
          ['نقص أو احتراق زيت القير', 'high'],
          ['تلف سولونويد القير أو مخ القير (Valve Body / Mechatronic)', 'high'],
          ['عطل حساس سرعة الدخل/الخرج أو سويتش التعشيق', 'medium'],
          ['تآكل الكلتشات أو الطنجرة', 'medium']
        ],
        steps: [
          ['فحص كمبيوتر القير TCM مباشرة', 'الكود P0700 إعلامي فقط — ادخل إلى وحدة القير لقراءة الأعطال التفصيلية.', 'جهاز فحص شامل'],
          ['فحص مستوى ولون ورائحة زيت القير', 'افحص الزيت في الحرارة المحددة من المصنع.', 'جهاز OBD'],
          ['فحص فيشة القير وحساسات السرعة', 'تأكد من عدم تسرب الزيت إلى الفيشة الكهربائية.', 'ملتيمتر / OBD']
        ],
        pro: 'في قيرات DSG افحص ضغط الميكاترونيك وحالة الكلتشات في البيانات الحية.'
      },
      en: {
        drive: 'Short cautious drive to the shop (often stuck in limp gear). Tow if slipping severely or smelling burnt!',
        causes: [
          ['Low, degraded, or burnt transmission fluid', 'high'],
          ['Faulty shift/pressure solenoid or valve body / mechatronic', 'high'],
          ['Input/Output speed sensor (ISS/OSS) or range switch (TRS)', 'medium'],
          ['Internal clutch or torque converter wear', 'medium']
        ],
        steps: [
          ['Scan the TCM directly!', 'P0700 is only a MIL request flag — read full codes directly from the Transmission Control Module.', 'Full-system scanner'],
          ['Check ATF level & condition at spec temp', 'Inspect fluid color/odor (burnt = slipping) at proper fluid temperature (typically 35–45°C).', 'Scanner / Fluid tools'],
          ['Check speed sensors & main harness plug', 'Watch ISS/OSS RPM in Live Data and check transmission connector for fluid wicking.', 'Multimeter / Scanner']
        ],
        pro: 'On DSG/DCT units, check mechatronic accumulator pressure (42–60 bar) and clutch adaptation values.'
      }
    },

    dpf_adblue: {
      cat: 'emissions', severity: 'careful',
      he: {
        drive: 'אפשר לנסוע בזהירות למוסך. אל תמשיכו לנסוע שבועות עם נורת DPF — סתימה מעל 90% מונעת רגנרציה!',
        causes: [
          ['נסיעות קצרות בעיר שמנעו השלמת רגנרציה (עומס פיח גבוה)', 'high'],
          ['חיישן לחץ דיפרנציאלי DPF תקול או צינורית לחץ שרופה/סתומה', 'high'],
          ['תקלת טורבו, EGR או מצת להט שמונעת מהמחשב לבצע רגנרציה', 'medium'],
          ['מזרק AdBlue סתום בגבישים / משאבת אוריאה / חיישן NOx (בקודי SCR)', 'medium']
        ],
        steps: [
          ['בדיקת ערכי DPF ב-Live Data', 'בדקו Soot Mass (גרם פיח), Ash Volume (אפר), ולחץ דיפרנציאלי: סרק תקין לרוב 5–20 mbar; מעל 80 mbar בסרק = סתום!', 'סורק OBD'],
          ['בדיקת צינוריות וחיישן לחץ דיפרנציאלי (KOEO)', 'עם מנוע כבוי הלחץ הדיפרנציאלי חייב להיות ~0 mbar! בדקו שהצינוריות לא נמסו.', 'סורק / בדיקה חזותית'],
          ['בדיקת תנאי סף לרגנרציה (שמן מנוע, טמפ\', מצתי להט)', 'ודאו שמפלס שמן המנוע לא עלה (דילול סולר!) ושחיישני EGT ו-EGR תקינים לפני הפעלת רגנרציה מאולצת.', 'מדיד שמן / סורק'],
          ['בקודי AdBlue (P20EE / P20E8)', 'בדקו גיבוש אוריאה על המזרק, איכות נוזל (32.5% אוריאה ברפרקטומטר) ולחץ משאבה (4–6 bar).', 'רפרקטומטר / סורק']
        ],
        pro: 'זהירות: אל תבצעו רגנרציה מאולצת אם Soot Mass מעל הגבול של היצרן (לרוב >45g) או על עשב יבש — סכנת התלקחות!'
      },
      ar: {
        drive: 'يمكن القيادة بحذر إلى الكراج. لا تؤجل الإصلاح لأن الانسداد فوق 90% يمنع التنظيف الآلي.',
        causes: [
          ['القيادة لمسافات قصيرة منعت عملية الحرق الآلي للـ DPF', 'high'],
          ['عطل حساس الضغط التفاضلي أو ذوبان/انسداد خراطيمه', 'high'],
          ['عطل تيربو أو EGR أو شمعات تسخين يمنع التنظيف', 'medium'],
          ['تبلور بخاخ AdBlue أو ضعف مضخة اليوريا أو حساس NOx', 'medium']
        ],
        steps: [
          ['فحص قيم DPF في البيانات الحية', 'تحقق من كتلة السخام (Soot Mass) والضغط التفاضلي (السليم في السكون 5-20 mbar).', 'جهاز OBD'],
          ['فحص خراطيم حساس الضغط التفاضلي', 'مع إطفاء المحرك يجب أن تكون القراءة ~0 mbar.', 'جهاز OBD'],
          ['فحص مستوى الزيت قبل التنظيف الإجباري', 'تأكد من عدم ارتفاع الزيت بسبب اختلاطه بالديزل.', 'مقياس الزيت']
        ],
        pro: 'لا تقم بتنظيف إجباري (Forced Regen) إذا تجاوز السخام حد المصنع لتفادي خطر الحريق.'
      },
      en: {
        drive: 'Drive carefully to the shop. Do not keep driving long-term — >90% soot blocks regeneration!',
        causes: [
          ['Short urban trips preventing passive/active regeneration', 'high'],
          ['Faulty DPF differential pressure sensor or melted/blocked hoses', 'high'],
          ['Upstream boost, EGR, thermostat, or glow plug fault blocking regen', 'medium'],
          ['Crystallized AdBlue/DEF injector, pump, or NOx sensor (SCR codes)', 'medium']
        ],
        steps: [
          ['Read DPF Live Data', 'Check Soot Mass (g), Ash load, and Differential Pressure (healthy idle ~5–20 mbar; >80 mbar = restricted).', 'OBD Live Data'],
          ['Verify Diff Pressure at KOEO & hoses', 'Key on engine off must read ~0 mbar. Inspect rubber/silicone tubes for splits or clogs.', 'Scanner / Visual'],
          ['Check oil level & regen prerequisites', 'Verify oil is not overfilled with diesel dilution and EGT sensors read plausible temps before forced regen.', 'Dipstick / Scanner'],
          ['For SCR/AdBlue (P20EE / P20E8)', 'Inspect injector tip for white crystals, test DEF concentration (32.5% refractometer) and pump pressure.', 'Refractometer / Scanner']
        ],
        pro: 'Safety: never run a forced regen if soot mass exceeds OEM max limit (~45g) or over dry grass — fire hazard!'
      }
    },

    throttle: {
      cat: 'fuel', severity: 'stop',
      he: {
        drive: 'הרכב עלול להגביל סל"ד ל-2000 או לא להגיב לדוושת גז — סעו בזהירות רבה או גררו למוסך.',
        causes: [
          ['בית מצערת (Throttle Body) מלוכלך בפיח ותפוס', 'high'],
          ['מנוע חשמלי במצערת או חיישן TPS/APP תקול (אי התאמה בין ערוץ 1 ל-2)', 'high'],
          ['קורוזיה בקונקטור המצערת או חוטים רופפים (בעיה נפוצה במיוחד!)', 'medium'],
          ['מתח מצבר נמוך או קצר בקו 5V', 'low']
        ],
        steps: [
          ['בדיקת ערוצי APP ו-TPS ב-Live Data (סוויץ\' פתוח)', 'לחצו לאט על דוושת הגז מ-0% ל-100%: ערוץ 1 ו-2 צריכים לעלות חלק ובתיאום בלי "קפיצות".', 'סורק OBD'],
          ['ניקוי בית מצערת וקונקטור', 'פרקו ונקו פיח מדפנות הפרפר (בזהירות על גלגלי השיניים), וודאו פינים הדוקים בקונקטור.', 'ספריי ניקוי מצערות'],
          ['לימוד מצערת (Throttle Relearn)', 'בצעו איפוס/לימוד בסיסי למצערת דרך הסורק לאחר הניקוי או ההחלפה.', 'סורק OBD']
        ],
        pro: 'ב-P2135/P2138 תמיד בדקו קודם את קונקטור המצערת/דוושה לפני החלפת חלק יקר.'
      },
      ar: {
        drive: 'قد تفقد السيارة الاستجابة لدواسة الوقود — قد بحذر شديد أو اسحبها إلى الكراج.',
        causes: [
          ['اتساخ بوابة الخانق (الثروتل) وتعليقها', 'high'],
          ['تلف حساس TPS أو دواسة الوقود APP', 'high'],
          ['تآكل أو رخاوة فيشة الثروتل', 'medium'],
          ['ضعف البطارية أو خط 5V', 'low']
        ],
        steps: [
          ['فحص إشارتي الدواسة والثروتل في البيانات الحية', 'اضغط الدواسة ببطء وتأكد من تزامن القناتين دون تقطع.', 'جهاز OBD'],
          ['تنظيف الثروتل وفحص الفيشة', 'نظّف السخام حول الفراشة وتأكد من إحكام الفيشة.', 'بخاخ ثروتل'],
          ['برمجة الثروتل (Relearn)', 'أجرِ معايرة الثروتل عبر جهاز الفحص.', 'جهاز OBD']
        ],
        pro: 'افحص الفيشة والأسلاك دائمًا قبل استبدال بوابة الخانق.'
      },
      en: {
        drive: 'Vehicle may enter reduced power or lose throttle response — drive with extreme caution or tow.',
        causes: [
          ['Carbon-fouled / sticking electronic throttle body', 'high'],
          ['Faulty TPS/APP sensor (Channel 1 vs 2 correlation mismatch)', 'high'],
          ['Fretted or loose throttle body connector pins (very common!)', 'medium'],
          ['Low battery voltage or 5V reference fault', 'low']
        ],
        steps: [
          ['Sweep APP1/APP2 & TPS1/TPS2 in Live Data', 'With KOEO, slowly sweep pedal 0–100% and watch for dropouts or correlation glitches.', 'OBD Live Data'],
          ['Clean throttle bore & inspect connector', 'Remove carbon buildup around butterfly plate and check terminal pin tension.', 'Throttle cleaner'],
          ['Perform Throttle Body Relearn', 'Run idle/throttle adaptation procedure via scanner.', 'OBD Scanner']
        ],
        pro: 'Check connector pin fretting on P2135/P2138 before replacing an expensive throttle body.'
      }
    },

    abs_wheel: {
      cat: 'abs', severity: 'careful',
      he: {
        drive: 'הבלמים הרגילים עובדים, אך מערכות ABS / ESP / בקרת אחיזה מנוטרלות — סעו בזהירות (במיוחד בכביש רטוב).',
        causes: [
          ['חיישן מהירות גלגל (ABS) תקול או מלוכלך משבבי מתכת', 'high'],
          ['חוט חיישן ABS קרוע או משופשף ליד הבולם/משולש', 'high'],
          ['טבעת מגנטית במיסב הגלגל (Tone Ring) סדוקה או מיסב עם חופש', 'medium'],
          ['מודול ABS / משאבה (במיוחד ב-C0265)', 'low']
        ],
        steps: [
          ['השוואת מהירות 4 גלגלים ב-Live Data', 'בנסיעה איטית ישרה, כל 4 הגלגלים צריכים להראות בדיוק אותה מהירות (קמ"ש). גלגל שמראה 0 או קופץ = הגלגל התקול.', 'סורק OBD (ABS)'],
          ['בדיקה ויזואלית של החוט והמיסב', 'הרימו רכב, סובבו הגה מצד לצד, בדקו חופש במיסב גלגל וקרע בכבל החיישן.', 'ג\'ק / פנס'],
          ['בדיקת הזנה/התנגדות בחיישן', 'חיישן פסיבי: 800–2000Ω. חיישן אקטיבי (Hall): מקבל ~12V (לבדוק זרם/מתח, לא אוהממטר שעלול לפגוע).', 'מולטימטר / סקופ']
        ],
        pro: 'אם הוחלף מיסב גלגל לאחרונה והתקלה הופיעה מיד — בדקו שהמיסב לא הורכב הפוך (הצד המגנטי פונה לחיישן!).'
      },
      ar: {
        drive: 'الفرامل الأساسية تعمل، لكن ABS وESP معطّلان — قُد بحذر خاصة على الطرق المبللة.',
        causes: [
          ['تلف أو اتساخ حساس سرعة العجلة ABS', 'high'],
          ['قطع أو احتكاك سلك الحساس قرب المساعد', 'high'],
          ['تلف الرينغ المغناطيسي أو وجود فضاوة في البيرنج', 'medium'],
          ['عطل وحدة ABS', 'low']
        ],
        steps: [
          ['مقارنة سرعة العجلات الأربع بالبيانات الحية', 'يجب أن تتطابق السرعات في السير المستقيم.', 'جهاز OBD'],
          ['فحص سلك الحساس والبيرنج', 'تأكد من عدم وجود فضاوة بالعجلة أو قطع بالسلك.', 'فحص نظري'],
          ['فحص الحساس والفيشة', 'نظّف الحساس وتأكد من وصول التغذية.', 'ملتيمتر']
        ],
        pro: 'إذا تم تبديل البيرنج مؤخرًا فتأكد من تركيبه بالاتجاه الصحيح نحو الحساس.'
      },
      en: {
        drive: 'Base brakes still work, but ABS/ESP/traction control are disabled — drive cautiously, especially in rain.',
        causes: [
          ['Faulty or debris-covered wheel speed sensor', 'high'],
          ['Chafed or broken ABS sensor harness near strut/control arm', 'high'],
          ['Cracked tone ring / magnetic encoder or loose wheel bearing', 'medium'],
          ['ABS module/relay fault (especially C0265)', 'low']
        ],
        steps: [
          ['Graph all 4 wheel speeds in Live Data', 'Roll straight slowly — all 4 wheels must match km/h identically.', 'ABS Scanner'],
          ['Inspect harness & wheel bearing play', 'Check cable routing at full steering lock and rock wheel for bearing play.', 'Lift / Flashlight'],
          ['Test sensor circuit', 'Passive VR sensors read ~800–2000Ω; active Hall sensors receive ~12V supply (check voltage/current, avoid ohmmeter).', 'Multimeter / Scope']
        ],
        pro: 'If a wheel bearing was just replaced, verify the magnetic encoder side was not pressed in backwards!'
      }
    },

    can_network: {
      cat: 'network', severity: 'stop',
      he: {
        drive: 'איבוד תקשורת בין מחשבים עלול לגרום לכיבוי, נעילת גיר או אובדן לוח מחוונים — יש לאבחן מיד.',
        causes: [
          ['מתח מצבר נמוך או קפיצות מתח (הסיבה הנפוצה ביותר לקודי U מדומים!)', 'high'],
          ['פיוז שרוף או ממסר הזנה למודול שלא מגיב (ECM / TCM / ABS)', 'high'],
          ['חדירת מים / קורוזיה בקונקטור או קצר בקו CAN High / CAN Low', 'medium'],
          ['מודול אחד ש"מפיל" את רשת ה-CAN (תקול פנימית)', 'low']
        ],
        steps: [
          ['בדיקת מצבר, פיוזים והזנות למודול היעד', 'בדקו מתח מצבר קודם! אם אין תקשורת למודול מסוים (למשל TCM ב-U0101), בדקו את הפיוזים והמינוסים שלו.', 'מולטימטר / תרשים פיוזים'],
          ['בדיקת התנגדות CAN בשקע OBD (פינים 6 ו-14)!', 'נתקו מצבר (או סוויץ\' כבוי ורשת ישנה) ומדדו אוהם בין פין 6 לפין 14 בשקע OBD: תקין = 60Ω (±2Ω)! 120Ω = נתק בקו; 0Ω = קצר בין CAN-H ל-CAN-L!', 'מולטימטר + מדריך שקע OBD באפליקציה'],
          ['מדידת מתחי CAN (סוויץ\' פתוח)', 'תקין: CAN-H (פין 6) ≈ 2.6–2.8V | CAN-L (פין 14) ≈ 2.2–2.4V (הסכום תמיד ~5.0V).', 'מולטימטר / סקופ'],
          ['בידוד מודול מפריע', 'אם יש קצר ב-CAN, נתקו מודולים אחד-אחד (ABS, גיר, מצלמה, רדאר) עד שההתנגדות חוזרת ל-60Ω.', 'מולטימטר']
        ],
        pro: 'היעזרו בתרשים "פינאאוט שקע OBD" בטאב הכלים באפליקציה כדי למצוא מיד את פינים 4, 5, 6, 14 ו-16!'
      },
      ar: {
        drive: 'فقدان الاتصال بين الكمبيوترات قد يوقف السيارة أو يعطّل القير — يجب الفحص فورًا.',
        causes: [
          ['ضعف البطارية أو تذبذب الجهد (السبب الأشهر لأكواد U)', 'high'],
          ['احتراق فيوز أو ريليه للوحدة غير المستجيبة', 'high'],
          ['تآكل أو رطوبة بالفيش أو قصر في خطوط CAN', 'medium'],
          ['وحدة تالفة تُسقط شبكة CAN بالكامل', 'low']
        ],
        steps: [
          ['فحص البطارية وفيوزات الوحدة المستهدفة', 'افحص البطارية أولًا ثم تغذية وأرضي الوحدة المفقودة.', 'ملتيمتر'],
          ['قياس مقاومة شبكة CAN في فيشة OBD (أطراف 6 و14)', 'مع إطفاء السيارة وفصل البطارية: السليم 60Ω. 120Ω = قطع، 0Ω = قصر.', 'ملتيمتر'],
          ['قياس جهد خطوط CAN عند فتح السويتش', 'CAN-H (طرف 6) ≈ 2.6-2.8V وCAN-L (طرف 14) ≈ 2.2-2.4V.', 'ملتيمتر']
        ],
        pro: 'استخدم مخطط فيشة OBD في تبويب الأدوات لتحديد الأطراف 6 و14 فورًا!'
      },
      en: {
        drive: 'Lost module communication can cause no-start, limp transmission, or dead gauges — diagnose immediately.',
        causes: [
          ['Low battery voltage or jump-start spike (most common cause of false U-codes!)', 'high'],
          ['Blown fuse, bad relay, or lost ground to the silent module', 'high'],
          ['Water intrusion/corrosion or shorted CAN-High / CAN-Low pair', 'medium'],
          ['One faulty module pulling down the CAN bus', 'low']
        ],
        steps: [
          ['Check battery & target module fuses/grounds', 'Always verify battery first, then confirm power & ground at the offline module.', 'Multimeter / Wiring diagram'],
          ['Measure CAN resistance at OBD DLC Pins 6 & 14!', 'Battery disconnected: healthy CAN bus reads 60Ω (±2Ω). 120Ω = open circuit/missing resistor; 0Ω = CAN-H/L shorted together.', 'Multimeter + App Pinout Tool'],
          ['Measure CAN voltages (KOEO)', 'Healthy: Pin 6 (CAN-H) ≈ 2.6–2.8V | Pin 14 (CAN-L) ≈ 2.2–2.4V (sum ≈ 5.0V).', 'Multimeter / Scope'],
          ['Isolate a faulty module', 'If bus is shorted, unplug suspect modules one by one (ABS, radar, TCM) until resistance returns to 60Ω.', 'Multimeter']
        ],
        pro: 'Open the OBD-II 16-Pin Pinout in the Tools tab for instant pin locations (4, 5, 6, 14, 16)!'
      }
    },

    body_srs: {
      cat: 'body', severity: 'careful',
      he: {
        drive: 'אפשר לנסוע למוסך, אך מערכת כריות האוויר (SRS) עלולה לא לפעול בתאונה — חשוב לטפל בהקדם.',
        causes: [
          ['סליל הגה (Clock Spring) קרוע (במיוחד בכרית נהג + כפתורי הגה/צופר לא עובדים)', 'high'],
          ['קונקטור צהוב משוחרר מתחת למושב (נפוץ מאוד אחרי הזזת מושב!)', 'high'],
          ['מתח מצבר נמוך שיצר קוד זיכרון', 'medium'],
          ['חיישן ריסוק / מותחן חגורה / מחשב SRS תקול', 'low']
        ],
        steps: [
          ['בטיחות SRS לפני הכל!', 'נתקו קוטב מינוס של המצבר והמתינו 5-10 דקות לפני ניתוק קונקטורים צהובים! לעולם אל תמדדו התנגדות ישירות על נפץ כרית האוויר!', 'בטיחות חובה'],
          ['בדיקת קונקטורים מתחת למושבים הקדמיים', 'בדקו שהקונקטור הצהוב סגור עם נעילה מלאה ואין חוטים משוכים.', 'בדיקה חזותית'],
          ['בדיקת צופר וכפתורי הגה (לסליל הגה)', 'אם הצופר או כפתורי הגה לא עובדים יחד עם קוד כרית נהג → סליל הגה (Clock Spring).', 'סורק SRS']
        ],
        pro: 'השתמשו בנגד דמה ייעודי (לרוב 2.2Ω) לצורך אבחון בטוח במקום למדוד את הכרית עצמה.'
      },
      ar: {
        drive: 'يمكن القيادة إلى الكراج، لكن الوسائد الهوائية قد لا تعمل عند الحادث — يُنصح بالإصلاح سريعًا.',
        causes: [
          ['تلف شريط الإيرباق (Clock Spring) في المقود', 'high'],
          ['رخاوة الفيشة الصفراء تحت المقعد', 'high'],
          ['هبوط جهد البطارية', 'medium'],
          ['عطل حساس تصادم أو شداد الحزام', 'low']
        ],
        steps: [
          ['إجراءات السلامة أولًا!', 'افصل سالب البطارية وانتظر 10 دقائق قبل لمس الفيش الصفراء، ولا تقس مقاومة الإيرباق أبدًا بالملتيمتر!', 'سلامة'],
          ['فحص الفيش الصفراء تحت المقاعد', 'تأكد من إحكام القفل وسلامة الأسلاك.', 'فحص نظري'],
          ['فحص البوري وأزرار المقود', 'تعطلها مع كود إيرباق السائق يؤكد تلف شريط الإيرباق.', 'جهاز فحص SRS']
        ],
        pro: 'استخدم مقاومة اختبار (2.2Ω) للفحص الآمن بدلًا من قياس الوسادة مباشرة.'
      },
      en: {
        drive: 'Drivable to the shop, but airbags/pretensioners may be disabled in a crash — repair promptly.',
        causes: [
          ['Broken steering wheel Clock Spring (especially if horn/steering buttons fail)', 'high'],
          ['Loose yellow airbag connector under front seats (very common!)', 'high'],
          ['Low battery voltage event', 'medium'],
          ['Faulty impact sensor, pretensioner, or SRS module', 'low']
        ],
        steps: [
          ['SRS Safety First!', 'Disconnect battery negative and wait 5–10 min before touching yellow connectors. NEVER probe an airbag squib with an ohmmeter!', 'Safety protocol'],
          ['Inspect under-seat yellow connectors', 'Check for loose locks or stretched seat harnesses.', 'Visual check'],
          ['Test horn & steering controls', 'Loss of horn + driver airbag code strongly indicates a failed clock spring.', 'SRS Scanner']
        ],
        pro: 'Use a proper SRS test resistor (~2.2Ω) to isolate circuit vs squib faults safely.'
      }
    },

    oil_press: {
      cat: 'engine', severity: 'stop',
      he: {
        drive: 'עצרו מיד ודוממו מנוע! לחץ שמן נמוך הורס מנוע בתוך שניות — לגרור למוסך!',
        causes: [
          ['מפלס שמן מנוע נמוך מאוד או נזילת שמן חריפה', 'high'],
          ['חיישן לחץ שמן (יוניט שמן) דולף או תקול', 'high'],
          ['מסנן שמן סתום/זול או רשת שאיבה (Pickup) סתומה בבוצה (או רצועה רטובה מתפוררת!)', 'medium'],
          ['משאבת שמן בלויה או בלאי מיסבי מנוע', 'low']
        ],
        steps: [
          ['בדיקת מפלס שמן מיד לפני התנעה!', 'אל תניעו מנוע בלי שמן! בדקו גם אם יוניט השמן נוזל דרך הקונקטור.', 'מדיד שמן'],
          ['מדידת לחץ שמן עם שעון מכני!', 'פרקו את יוניט השמן וחברו שעון לחץ שמן מכני כדי לדעת בוודאות אם זו תקלת חיישן או תקלת לחץ אמיתית.', 'שעון לחץ שמן מכני'],
          ['בדיקת פילטר שמן ואגן שמן', 'חפשו שבבי מתכת או פירורי גומי (במנועי PureTech / EcoBoost עם רצועה רטובה — רשת השאיבה נסתמת!).', 'פירוק פילטר/אגן']
        ],
        pro: 'לעולם אל תסמכו רק על נורה — שעון מכני נותן אמת מוחלטת בתוך 5 דקות.'
      },
      ar: {
        drive: 'توقف فورًا وأطفئ المحرك! انخفاض ضغط الزيت يتلف المحرك خلال ثوانٍ — اسحب السيارة!',
        causes: [
          ['نقص شديد في زيت المحرك', 'high'],
          ['تلف أو تسريب حساس ضغط الزيت', 'high'],
          ['انسداد فلتر الزيت أو مصفاة الكارتير بالرواسب', 'medium'],
          ['تلف طرمبة الزيت أو السبائك', 'low']
        ],
        steps: [
          ['فحص مستوى الزيت فورًا قبل التشغيل', 'لا تشغّل المحرك إذا كان الزيت ناقصًا.', 'مقياس الزيت'],
          ['قياس الضغط بساعة ميكانيكية', 'فك الحساس وركّب ساعة ضغط ميكانيكية للتأكد من الضغط الحقيقي.', 'ساعة ضغط زيت'],
          ['فحص الفلتر ومصفاة الزيت', 'ابحث عن رواسب أو فتات سير مغمور بالزيت.', 'فحص نظري']
        ],
        pro: 'الساعة الميكانيكية هي الفيصل الوحيد بين عطل الحساس وعطل الضغط الحقيقي.'
      },
      en: {
        drive: 'STOP ENGINE IMMEDIATELY! Low oil pressure destroys bearings in seconds — tow to the shop!',
        causes: [
          ['Critically low oil level or major oil leak', 'high'],
          ['Failed or leaking oil pressure switch/sensor', 'high'],
          ['Collapsed oil filter or clogged pickup screen (sludge / disintegrating wet timing belt!)', 'medium'],
          ['Worn oil pump or engine bearings', 'low']
        ],
        steps: [
          ['Check dipstick before starting!', 'Never crank an engine dry. Inspect oil sensor connector for oil weeping.', 'Dipstick'],
          ['Verify with mechanical oil pressure gauge', 'Remove sender and attach a mechanical gauge to separate a bad sensor from true low oil pressure.', 'Mechanical oil gauge'],
          ['Inspect oil filter & pickup screen', 'Check filter pleats for metal glitter or wet-belt rubber debris (common on PureTech/EcoBoost).', 'Filter cutter / pan drop']
        ],
        pro: 'A 5-minute mechanical gauge check is mandatory before condemning either a sensor or an engine.'
      }
    },

    fuel_rail: {
      cat: 'fuel', severity: 'stop',
      he: {
        drive: 'לחץ דלק חריג במסילה עלול לגרום לכיבוי פתאומי או חוסר יכולת להניע — לאבחן מיד.',
        causes: [
          ['פילטר סולר/דלק סתום או משאבת הזנה (מיכל) חלשה', 'high'],
          ['וסת לחץ דלק (IMV / SCV / Rail Regulator) תקול', 'high'],
          ['מזרק דלק מחזיר עודפים גבוהים מדי (בדיזל Common Rail)', 'high'],
          ['משאבת לחץ גבוה (HPFP) בלויה או חיישן לחץ מסילה מזייף', 'medium']
        ],
        steps: [
          ['בדיקת לחץ הזנה (Low Pressure) ופילטר דלק', 'ודאו שמגיע דלק נקי ללא אוויר בלחץ תקין (לרוב 3–5 bar) למשאבת הלחץ הגבוה.', 'שעון לחץ דלק'],
          ['בדיקת לחץ מסילה בסטרטר ובסרק (Live Data)', 'השוו Desired vs Actual Rail Pressure. בדיזל נדרשים לרוב ~250–300 bar להתנעה!', 'סורק OBD'],
          ['בדיקת עודפים במזרקים (Leak-Off Test בדיזל)', 'חברו בקבוקוני עודפים ל-4 המזרקים: מזרק שממלא פי 2-3 יותר מהאחרים מפיל את לחץ המסילה!', 'סט בדיקת עודפים']
        ],
        pro: 'בדיזל Common Rail — בדקו בפילטר הסולר אם יש שבבים מתכתיים נוצצים (סימן לשחיקת משאבת HPFP!).'
      },
      ar: {
        drive: 'خلل ضغط سكة الوقود قد يسبب انطفاءً مفاجئًا أو عدم التشغيل — يجب الفحص فورًا.',
        causes: [
          ['انسداد فلتر الديزل/البنزين أو ضعف طرمبة الخزان', 'high'],
          ['تلف منظم ضغط الوقود SCV / IMV', 'high'],
          ['زيادة الراجع من أحد البخاخات (ديزل Common Rail)', 'high'],
          ['تلف مضخة الضغط العالي HPFP أو حساس الضغط', 'medium']
        ],
        steps: [
          ['فحص ضغط التغذية المنخفض وفلتر الوقود', 'تأكد من وصول وقود نظيف بلا هواء للمضخة العالية.', 'ساعة ضغط'],
          ['مقارنة ضغط المسطرة المطلوب والفعلي', 'في الديزل يلزم ~250-300 بار للتشغيل.', 'جهاز OBD'],
          ['اختبار الراجع للبخاخات (Leak-Off)', 'البخاخ الذي يُرجع وقودًا أكثر بكثير يُسقط ضغط المسطرة.', 'طقم فحص الراجع']
        ],
        pro: 'افحص فلتر الديزل بحثًا عن برادة معدنية تدل على تآكل مضخة الضغط العالي.'
      },
      en: {
        drive: 'Fuel rail pressure faults can cause sudden stalling or crank/no-start — diagnose immediately.',
        causes: [
          ['Clogged fuel filter or weak in-tank lift pump', 'high'],
          ['Faulty fuel pressure regulator / metering valve (IMV/SCV)', 'high'],
          ['Excessive injector return leak-off (Common Rail Diesel)', 'high'],
          ['Worn HPFP or skewed rail pressure sensor', 'medium']
        ],
        steps: [
          ['Check low-pressure supply & fuel filter', 'Confirm steady, air-free feed pressure (~3–5 bar) reaching the HPFP.', 'Fuel pressure gauge'],
          ['Compare Desired vs Actual Rail Pressure', 'Diesels typically need ~250–300 bar while cranking to fire injectors.', 'OBD Live Data'],
          ['Run injector leak-off (back-leak) test', 'On diesels, one injector returning 2–3x more fuel bleeds down the entire rail!', 'Leak-off bottle kit']
        ],
        pro: 'Inspect the diesel fuel filter bowl for shiny metallic shavings (failing HPFP warning!).'
      }
    },

    knock_idle: {
      cat: 'engine', severity: 'careful',
      he: {
        drive: 'אפשר לנסוע בזהירות למוסך בלי עומס כבד על המנוע.',
        causes: [
          ['חיישן נקישות (Knock) תקול או חיווט/קונקטור פגום (מומנט הידוק שגוי)', 'high'],
          ['דלק באוקטן נמוך / מזוהם או הצטברות פיח', 'medium'],
          ['מצערת מלוכלכת / דליפת וואקום (בקודי סרק P0505–P0507)', 'high'],
          ['רעש מכני אמיתי במנוע', 'low']
        ],
        steps: [
          ['בדיקה לפי סוג הקוד (נקישות מול סרק)', 'לקוד נקישות (P0325-P0328): בדקו קונקטור, חיווט והתנגדות/מתח AC בהקשה עדינה ליד החיישן.', 'מולטימטר / סורק'],
          ['בקודי סרק (P0505-P0507)', 'חפשו דליפת וואקום (סל"ד גבוה P0507), נקו בית מצערת ובצעו לימוד סרק (Idle Relearn).', 'ספריי מצערות / סורק'],
          ['בדיקת מומנט הידוק (בחיישן נקישות)', 'הידוק יתר או חסר של בורג חיישן הנקישות גורם לקריאה שגויה (לרוב ~20 Nm).', 'מפתח מומנט']
        ],
        pro: 'בקוד P0507 (סרק גבוה) אחרי ניקוי מצערת — ב-90% מהמקרים פשוט חסר Idle Air Volume Learn בסורק!'
      },
      ar: {
        drive: 'يمكن القيادة بحذر إلى الكراج دون إجهاد المحرك.',
        causes: [
          ['تلف حساس الطرق Knock أو أسلاكه', 'high'],
          ['وقود منخفض الأوكتان', 'medium'],
          ['اتساخ الثروتل أو تسريب فاكيوم (أكواد السكون P0505-P0507)', 'high'],
          ['صوت ميكانيكي حقيقي', 'low']
        ],
        steps: [
          ['فحص فيشة وأسلاك حساس الطرق', 'تأكد من سلامة السلك وعزم ربط الحساس (~20 Nm).', 'ملتيمتر'],
          ['لأكواد السكون P0505-P0507', 'نظّف الثروتل وابحث عن تسريب هواء ثم أجرِ برمجة السكون.', 'جهاز OBD']
        ],
        pro: 'ظهور P0507 بعد تنظيف الثروتل يعني غالبًا الحاجة لعمل إعادة برمجة السكون.'
      },
      en: {
        drive: 'Drive gently to the shop; avoid heavy throttle or towing.',
        causes: [
          ['Faulty knock sensor or damaged/chewed harness', 'high'],
          ['Low-octane / contaminated fuel', 'medium'],
          ['Dirty throttle body or vacuum leak (for idle codes P0505–P0507)', 'high'],
          ['Actual mechanical engine noise', 'low']
        ],
        steps: [
          ['For Knock codes (P0325–P0328)', 'Inspect connector/harness under intake manifold; check torque spec (~20 Nm) when replacing.', 'Multimeter / Torque wrench'],
          ['For Idle codes (P0505–P0507)', 'Check for vacuum leaks (especially P0507 high idle), clean throttle body, and run Idle Relearn.', 'Smoke tester / Scanner']
        ],
        pro: 'P0507 immediately after throttle cleaning almost always just needs an Idle Air Volume Relearn.'
      }
    }
  };

  // Curated catalog of 125+ real-world workshop OBD-II codes: [profileKey, heTitle, arTitle, enTitle, heShort?, arShort?, enShort?]
  const CODES = {
    // Timing & VVT & Fuel Rail
    P0010: ['vvt_timing', 'תקלה במעגל סולנואיד VVT יניקה (בנק 1)', 'عطل دائرة صمام VVT السحب (بنك 1)', 'Camshaft Position Actuator A Circuit (Bank 1)'],
    P0011: ['vvt_timing', 'תזמון גל זיזים יניקה מוקדם מדי (בנק 1)', 'تقديم زائد لتوقيت عمود الكامات A (بنك 1)', 'Camshaft Position A — Timing Over-Advanced (Bank 1)'],
    P0012: ['vvt_timing', 'תזמון גל זיזים יניקה מאוחר מדי (בנק 1)', 'تأخير زائد لتوقيت عمود الكامات A (بنك 1)', 'Camshaft Position A — Timing Over-Retarded (Bank 1)'],
    P0013: ['vvt_timing', 'תקלה במעגל סולנואיד VVT פליטה (בנק 1)', 'عطل دائرة صمام VVT العادم (بنك 1)', 'Camshaft Position Actuator B Circuit (Bank 1)'],
    P0014: ['vvt_timing', 'תזמון גל זיזים פליטה מוקדם מדי (בנק 1)', 'تقديم زائد لتوقيت عمود الكامات B (بنك 1)', 'Camshaft Position B — Timing Over-Advanced (Bank 1)'],
    P0015: ['vvt_timing', 'תזמון גל זיזים פליטה מאוחר מדי (בנק 1)', 'تأخير زائد لتوقيت عمود الكامات B (بنك 1)', 'Camshaft Position B — Timing Over-Retarded (Bank 1)'],
    P0016: ['timing_corr', 'חוסר סנכרון קראנק-קאמשאפט יניקה (בנק 1)', 'عدم تزامن الكرنك مع الكامات A (بنك 1)', 'Crankshaft / Camshaft Position Correlation (Bank 1 Sensor A)'],
    P0017: ['timing_corr', 'חוסר סנכרון קראנק-קאמשאפט פליטה (בנק 1)', 'عدم تزامن الكرنك مع الكامات B (بنك 1)', 'Crankshaft / Camshaft Position Correlation (Bank 1 Sensor B)'],
    P0018: ['timing_corr', 'חוסר סנכרון קראנק-קאמשאפט (בנק 2)', 'عدم تزامن الكرنك مع الكامات (بنك 2)', 'Crankshaft / Camshaft Position Correlation (Bank 2 Sensor A)'],
    P0030: ['o2_sensor', 'תקלה במעגל חימום חיישן חמצן קדמי (B1S1)', 'عطل دائرة سخان حساس الأكسجين الأمامي (B1S1)', 'HO2S Heater Control Circuit (Bank 1 Sensor 1)'],
    P0036: ['o2_sensor', 'תקלה במעגל חימום חיישן חמצן אחורי (B1S2)', 'عطل دائرة سخان حساس الأكسجين الخلفي (B1S2)', 'HO2S Heater Control Circuit (Bank 1 Sensor 2)'],
    P0087: ['fuel_rail', 'לחץ מסילת דלק נמוך מדי', 'ضغط مسطرة الوقود منخفض جدًا', 'Fuel Rail / System Pressure — Too Low'],
    P0088: ['fuel_rail', 'לחץ מסילת דלק גבוה מדי', 'ضغط مسطرة الوقود مرتفع جدًا', 'Fuel Rail / System Pressure — Too High'],
    P0089: ['fuel_rail', 'ביצועי וסת לחץ דלק 1', 'أداء منظم ضغط الوقود 1', 'Fuel Pressure Regulator 1 Performance'],

    // MAF / MAP / IAT / ECT / O2 / Fuel Trims
    P0100: ['maf', 'תקלה במעגל חיישן זרימת אוויר (MAF)', 'عطل دائرة حساس تدفق الهواء MAF', 'Mass Air Flow (MAF) Circuit Malfunction'],
    P0101: ['maf', 'טווח/ביצועי חיישן זרימת אוויר (MAF)', 'نطاق وأداء حساس تدفق الهواء MAF', 'Mass Air Flow (MAF) Circuit Range/Performance'],
    P0102: ['maf', 'אות נמוך מחיישן זרימת אוויר (MAF)', 'إشارة منخفضة من حساس MAF', 'Mass Air Flow (MAF) Circuit Low Input'],
    P0103: ['maf', 'אות גבוה מחיישן זרימת אוויר (MAF)', 'إشارة مرتفعة من حساس MAF', 'Mass Air Flow (MAF) Circuit High Input'],
    P0106: ['map_sensor', 'טווח/ביצועי חיישן לחץ סעפת (MAP)', 'نطاق وأداء حساس ضغط السحب MAP', 'MAP / Barometric Pressure Circuit Range/Performance'],
    P0107: ['map_sensor', 'אות נמוך מחיישן לחץ סעפת (MAP)', 'إشارة منخفضة من حساس MAP', 'MAP Circuit Low Input'],
    P0108: ['map_sensor', 'אות גבוה מחיישן לחץ סעפת (MAP)', 'إشارة مرتفعة من حساس MAP', 'MAP Circuit High Input'],
    P0112: ['maf', 'מתח נמוך בחיישן טמפרטורת אוויר יניקה (IAT)', 'جهد منخفض في حساس حرارة الهواء IAT', 'Intake Air Temperature (IAT) Sensor Circuit Low'],
    P0113: ['maf', 'מתח גבוה/נתק בחיישן טמפרטורת אוויר יניקה (IAT)', 'جهد مرتفع/قطع في حساس حرارة الهواء IAT', 'Intake Air Temperature (IAT) Sensor Circuit High'],
    P0115: ['coolant_temp', 'תקלה במעגל חיישן טמפרטורת נוזל קירור (ECT)', 'عطل دائرة حساس حرارة سائل التبريد ECT', 'Engine Coolant Temperature (ECT) Circuit'],
    P0116: ['coolant_temp', 'טווח/ביצועי חיישן טמפרטורת נוזל קירור (ECT)', 'نطاق وأداء حساس حرارة سائل التبريد ECT', 'Engine Coolant Temperature (ECT) Range/Performance'],
    P0117: ['coolant_temp', 'אות נמוך בחיישן טמפרטורת נוזל קירור (קצר למינוס)', 'إشارة منخفضة بحساس الحرارة ECT (قصر)', 'Engine Coolant Temperature (ECT) Circuit Low'],
    P0118: ['coolant_temp', 'אות גבוה בחיישן טמפרטורת נוזל קירור (נתק)', 'إشارة مرتفعة بحساس الحرارة ECT (قطع)', 'Engine Coolant Temperature (ECT) Circuit High'],
    P0120: ['throttle', 'תקלה בחיישן מצב מצערת (TPS A)', 'عطل حساس موضع الخانق TPS A', 'Throttle Position Sensor/Switch A Circuit'],
    P0121: ['throttle', 'טווח/ביצועי חיישן מצב מצערת (TPS A)', 'نطاق وأداء حساس موضع الخانق TPS A', 'Throttle Position Sensor A Range/Performance'],
    P0122: ['throttle', 'מתח נמוך בחיישן מצב מצערת (TPS A)', 'جهد منخفض بحساس موضع الخانق TPS A', 'Throttle Position Sensor A Circuit Low'],
    P0128: ['coolant_temp', 'טמפרטורת נוזל קירור נמוכה מסף התרמוסטט', 'حرارة سائل التبريد أقل من حرارة الثرموستات', 'Coolant Thermostat (Coolant Temp Below Regulating Temp)'],
    P0130: ['o2_sensor', 'תקלה במעגל חיישן חמצן קדמי (בנק 1 חיישן 1)', 'عطل دائرة حساس الأكسجين (بنك 1 حساس 1)', 'O2 Sensor Circuit (Bank 1 Sensor 1)'],
    P0131: ['o2_sensor', 'מתח נמוך בחיישן חמצן קדמי (B1S1)', 'جهد منخفض بحساس الأكسجين (B1S1)', 'O2 Sensor Circuit Low Voltage (Bank 1 Sensor 1)'],
    P0132: ['o2_sensor', 'מתח גבוה בחיישן חמצן קדמי (B1S1)', 'جهد مرتفع بحساس الأكسجين (B1S1)', 'O2 Sensor Circuit High Voltage (Bank 1 Sensor 1)'],
    P0133: ['o2_sensor', 'תגובה איטית של חיישן חמצן קדמי (B1S1)', 'استجابة بطيئة لحساس الأكسجين (B1S1)', 'O2 Sensor Circuit Slow Response (Bank 1 Sensor 1)'],
    P0134: ['o2_sensor', 'אין פעילות מחיישן חמצן קדמי (B1S1)', 'لا يوجد نشاط من حساس الأكسجين (B1S1)', 'O2 Sensor Circuit No Activity Detected (Bank 1 Sensor 1)'],
    P0135: ['o2_sensor', 'תקלה בחימום חיישן חמצן קדמי (B1S1)', 'عطل سخان حساس الأكسجين الأمامي (B1S1)', 'O2 Sensor Heater Circuit (Bank 1 Sensor 1)'],
    P0136: ['o2_sensor', 'תקלה במעגל חיישן חמצן אחורי (B1S2)', 'عطل دائرة حساس الأكسجين الخلفي (B1S2)', 'O2 Sensor Circuit (Bank 1 Sensor 2)'],
    P0138: ['o2_sensor', 'מתח גבוה בחיישן חמצן אחורי (B1S2)', 'جهد مرتفع بحساس الأكسجين الخلفي (B1S2)', 'O2 Sensor Circuit High Voltage (Bank 1 Sensor 2)'],
    P0141: ['o2_sensor', 'תקלה בחימום חיישן חמצן אחורי (B1S2)', 'عطل سخان حساس الأكسجين الخلفي (B1S2)', 'O2 Sensor Heater Circuit (Bank 1 Sensor 2)'],
    P0171: ['lean', 'תערובת דלק ענייה מדי (בנק 1)', 'خليط الوقود فقير جدًا (بنك 1)', 'System Too Lean (Bank 1)'],
    P0172: ['rich', 'תערובת דלק עשירה מדי (בנק 1)', 'خليط الوقود غني جدًا (بنك 1)', 'System Too Rich (Bank 1)'],
    P0174: ['lean', 'תערובת דלק ענייה מדי (בנק 2)', 'خليط الوقود فقير جدًا (بنك 2)', 'System Too Lean (Bank 2)'],
    P0175: ['rich', 'תערובת דלק עשירה מדי (בנק 2)', 'خليط الوقود غني جدًا (بنك 2)', 'System Too Rich (Bank 2)'],
    P0190: ['fuel_rail', 'תקלה במעגל חיישן לחץ מסילת דלק (FRP)', 'عطل دائرة حساس ضغط مسطرة الوقود', 'Fuel Rail Pressure Sensor Circuit'],
    P0191: ['fuel_rail', 'טווח/ביצועי חיישן לחץ מסילת דלק', 'نطاق وأداء حساس ضغط مسطرة الوقود', 'Fuel Rail Pressure Sensor Range/Performance'],
    P0193: ['fuel_rail', 'אות גבוה מחיישן לחץ מסילת דלק', 'إشارة مرتفعة من حساس ضغط الوقود', 'Fuel Rail Pressure Sensor Circuit High'],

    // Injectors / Overheat / Turbo
    P0200: ['injector', 'תקלה במעגל מזרקי דלק', 'عطل دائرة بخاخات الوقود', 'Injector Circuit Malfunction'],
    P0201: ['injector', 'תקלה במעגל מזרק צילינדר 1', 'عطل دائرة بخاخ الأسطوانة 1', 'Injector Circuit / Open — Cylinder 1'],
    P0202: ['injector', 'תקלה במעגל מזרק צילינדר 2', 'عطل دائرة بخاخ الأسطوانة 2', 'Injector Circuit / Open — Cylinder 2'],
    P0203: ['injector', 'תקלה במעגל מזרק צילינדר 3', 'عطل دائرة بخاخ الأسطوانة 3', 'Injector Circuit / Open — Cylinder 3'],
    P0204: ['injector', 'תקלה במעגל מזרק צילינדר 4', 'عطل دائرة بخاخ الأسطوانة 4', 'Injector Circuit / Open — Cylinder 4'],
    P0217: ['coolant_temp', 'התחממות יתר של המנוע!', 'ارتفاع مفرط في حرارة المحرك!', 'Engine Coolant Over Temperature Condition'],
    P0234: ['turbo_boost', 'גדישת יתר בטורבו (Overboost)', 'ضغط تيربو زائد عن الحد (Overboost)', 'Turbocharger / Supercharger Overboost Condition'],
    P0236: ['turbo_boost', 'טווח/ביצועי חיישן לחץ גדישה (Turbo Boost)', 'نطاق وأداء حساس ضغط التيربو', 'Turbocharger Boost Sensor A Range/Performance'],
    P0238: ['turbo_boost', 'אות גבוה בחיישן לחץ גדישה (Turbo Boost)', 'إشارة مرتفعة بحساس ضغط التيربو', 'Turbocharger Boost Sensor A Circuit High'],
    P0299: ['turbo_boost', 'תת-גדישה בטורבו (Underboost)', 'نقص ضغط التيربو (Underboost)', 'Turbocharger / Supercharger Underboost'],

    // Misfires / Knock / Crank / Cam / Coils / Glow plugs
    P0300: ['misfire', 'החטאות הצתה אקראיות בכמה צילינדרים', 'خلل اشتعال عشوائي في عدة أسطوانات', 'Random / Multiple Cylinder Misfire Detected'],
    P0301: ['misfire', 'החטאת הצתה בצילינדר 1', 'خلل اشتعال في الأسطوانة 1', 'Cylinder 1 Misfire Detected'],
    P0302: ['misfire', 'החטאת הצתה בצילינדר 2', 'خلل اشتعال في الأسطوانة 2', 'Cylinder 2 Misfire Detected'],
    P0303: ['misfire', 'החטאת הצתה בצילינדר 3', 'خلل اشتعال في الأسطوانة 3', 'Cylinder 3 Misfire Detected'],
    P0304: ['misfire', 'החטאת הצתה בצילינדר 4', 'خلل اشتعال في الأسطوانة 4', 'Cylinder 4 Misfire Detected'],
    P0305: ['misfire', 'החטאת הצתה בצילינדר 5', 'خلل اشتعال في الأسطوانة 5', 'Cylinder 5 Misfire Detected'],
    P0306: ['misfire', 'החטאת הצתה בצילינדר 6', 'خلل اشتعال في الأسطوانة 6', 'Cylinder 6 Misfire Detected'],
    P0325: ['knock_idle', 'תקלה במעגל חיישן נקישות 1 (Knock Sensor)', 'عطل دائرة حساس الطرق 1 (Knock)', 'Knock Sensor 1 Circuit (Bank 1)'],
    P0327: ['knock_idle', 'אות נמוך מחיישן נקישות 1', 'إشارة منخفضة من حساس الطرق 1', 'Knock Sensor 1 Circuit Low Input'],
    P0328: ['knock_idle', 'אות גבוה מחיישן נקישות 1', 'إشارة مرتفعة من حساس الطرق 1', 'Knock Sensor 1 Circuit High Input'],
    P0335: ['crank_cam_sensor', 'תקלה במעגל חיישן גל ארכובה (קראנק CKP)', 'عطل دائرة حساس الكرنك (CKP)', 'Crankshaft Position Sensor A Circuit'],
    P0336: ['crank_cam_sensor', 'טווח/ביצועי חיישן קראנק (CKP)', 'نطاق وأداء حساس الكرنك (CKP)', 'Crankshaft Position Sensor A Range/Performance'],
    P0340: ['crank_cam_sensor', 'תקלה במעגל חיישן גל זיזים (קאמשאפט CMP)', 'عطل دائرة حساس الكامات (CMP)', 'Camshaft Position Sensor A Circuit (Bank 1)'],
    P0341: ['crank_cam_sensor', 'טווח/ביצועי חיישן קאמשאפט (CMP)', 'نطاق وأداء حساس الكامات (CMP)', 'Camshaft Position Sensor A Range/Performance'],
    P0351: ['misfire', 'תקלה במעגל סליל הצתה A (צילינדר 1)', 'عطل دائرة ملف الإشعال A (أسطوانة 1)', 'Ignition Coil A Primary/Secondary Circuit'],
    P0352: ['misfire', 'תקלה במעגל סליל הצתה B (צילינדר 2)', 'عطل دائرة ملف الإشعال B (أسطوانة 2)', 'Ignition Coil B Primary/Secondary Circuit'],
    P0353: ['misfire', 'תקלה במעגל סליל הצתה C (צילינדר 3)', 'عطل دائرة ملف الإشعال C (أسطوانة 3)', 'Ignition Coil C Primary/Secondary Circuit'],
    P0354: ['misfire', 'תקלה במעגל סליל הצתה D (צילינדר 4)', 'عطل دائرة ملف الإشعال D (أسطوانة 4)', 'Ignition Coil D Primary/Secondary Circuit'],
    P0380: ['dpf_adblue', 'תקלה במעגל מצתי להט / חימום קדם (דיזל)', 'عطل دائرة شمعات التسخين (ديزل)', 'Glow Plug / Heater Circuit A'],

    // EGR / Cat / EVAP
    P0400: ['egr', 'תקלת זרימה במערכת מיחזור גזי פליטה (EGR)', 'خلل تدفق نظام EGR', 'Exhaust Gas Recirculation (EGR) Flow'],
    P0401: ['egr', 'זרימת EGR נמוכה מדי (מעבר סתום בפיח)', 'تدفق EGR غير كافٍ (انسداد سخام)', 'EGR Flow Insufficient Detected'],
    P0402: ['egr', 'זרימת EGR גבוהה מדי (שסתום תפוס פתוח)', 'تدفق EGR مفرط (صمام عالق مفتوح)', 'EGR Flow Excessive Detected'],
    P0403: ['egr', 'תקלה במעגל בקרת שסתום EGR', 'عطل دائرة التحكم بصمام EGR', 'EGR Control Circuit'],
    P0404: ['egr', 'טווח/ביצועי שסתום EGR (תפוס מכנית)', 'نطاق وأداء صمام EGR', 'EGR Control Circuit Range/Performance'],
    P0420: ['cat_eff', 'יעילות ממיר קטליטי נמוכה מהסף (בנק 1)', 'كفاءة المحول الحفاز أقل من الحد (بنك 1)', 'Catalyst System Efficiency Below Threshold (Bank 1)'],
    P0430: ['cat_eff', 'יעילות ממיר קטליטי נמוכה מהסף (בנק 2)', 'كفاءة المحول الحفاز أقل من الحد (بنك 2)', 'Catalyst System Efficiency Below Threshold (Bank 2)'],
    P0440: ['evap', 'תקלה כללית במערכת אדי דלק (EVAP)', 'عطل عام في نظام أبخرة الوقود EVAP', 'Evaporative Emission System'],
    P0441: ['evap', 'זרימת טיהור שגויה במערכת EVAP (שסתום Purge)', 'تدفق غير صحيح في نظام EVAP', 'EVAP System Incorrect Purge Flow'],
    P0442: ['evap', 'דליפה קטנה במערכת אדי דלק (EVAP)', 'تسريب صغير في نظام EVAP', 'EVAP System Leak Detected (Small Leak)'],
    P0443: ['evap', 'תקלה במעגל שסתום Purge של מערכת EVAP', 'عطل دائرة صمام Purge لنظام EVAP', 'EVAP Purge Control Valve Circuit'],
    P0446: ['evap', 'תקלה במעגל שסתום אוורור (Vent) של EVAP', 'عطل دائرة صمام التهوية Vent لنظام EVAP', 'EVAP Vent Control Circuit'],
    P0455: ['evap', 'דליפה גדולה במערכת אדי דלק (פקק דלק/צינור)', 'تسريب كبير في نظام EVAP (غطاء الخزان)', 'EVAP System Leak Detected (Large Leak)'],
    P0456: ['evap', 'דליפה מזערית במערכת אדי דלק (EVAP)', 'تسريب دقيق جدًا في نظام EVAP', 'EVAP System Leak Detected (Very Small Leak)'],
    P0480: ['coolant_temp', 'תקלה במעגל מאוורר קירור 1', 'عطل دائرة مروحة التبريد 1', 'Fan 1 Control Circuit'],

    // Speed / Idle / Oil / Voltage
    P0500: ['abs_wheel', 'תקלה בחיישן מהירות רכב (VSS)', 'عطل حساس سرعة السيارة VSS', 'Vehicle Speed Sensor A'],
    P0505: ['knock_idle', 'תקלה במערכת בקרת סל"ד סרק (Idle Control)', 'عطل نظام التحكم بسرعة السكون', 'Idle Air Control System'],
    P0506: ['knock_idle', 'סל"ד סרק נמוך מהנדרש', 'دوران المحرك في السكون أقل من المطلوب', 'Idle Air Control System RPM Lower Than Expected'],
    P0507: ['knock_idle', 'סל"ד סרק גבוה מהנדרש', 'دوران المحرك في السكون أعلى من المطلوب', 'Idle Air Control System RPM Higher Than Expected'],
    P0520: ['oil_press', 'תקלה במעגל חיישן לחץ שמן מנוע', 'عطل دائرة حساس ضغط زيت المحرك', 'Engine Oil Pressure Sensor/Switch Circuit'],
    P0524: ['oil_press', 'לחץ שמן מנוע נמוך מדי — לעצור מיד!', 'ضغط زيت المحرك منخفض جدًا — توقف فورًا!', 'Engine Oil Pressure Too Low'],
    P0560: ['voltage_elec', 'תקלת מתח מערכת (System Voltage)', 'عطل جهد النظام الكهربائي', 'System Voltage Malfunction'],
    P0562: ['voltage_elec', 'מתח מערכת נמוך מדי (מצבר/אלטרנטור)', 'جهد النظام منخفض جدًا (بطارية/دينمو)', 'System Voltage Low'],
    P0563: ['voltage_elec', 'מתח מערכת גבוה מדי (טעינת יתר)', 'جهد النظام مرتفع جدًا (شحن زائد)', 'System Voltage High'],
    P0571: ['abs_wheel', 'תקלה במתג אור בלם (Brake Switch A)', 'عطل سويتش لمبة الفرامل A', 'Brake Switch A Circuit'],

    // ECM / Relays / 5V
    P0601: ['voltage_elec', 'שגיאת זיכרון פנימי במחשב המנוע (ECM Checksum)', 'خطأ ذاكرة داخلية في كمبيوتر المحرك ECM', 'Internal Control Module Memory Check Sum Error'],
    P0606: ['voltage_elec', 'תקלת מעבד במחשב המנוע (ECM/PCM)', 'عطل معالج كمبيوتر المحرك ECM/PCM', 'ECM / PCM Processor Fault'],
    P0615: ['voltage_elec', 'תקלה במעגל ממסר סטרטר', 'عطل دائرة ريليه السلف (الستارتر)', 'Starter Relay Circuit'],
    P0627: ['fuel_rail', 'נתק במעגל משאבת דלק A', 'قطع في دائرة طرمبة الوقود A', 'Fuel Pump A Control Circuit / Open'],
    P0638: ['throttle', 'טווח/ביצועי בקרת מצערת (בנק 1)', 'نطاق وأداء التحكم ببوابة الخانق', 'Throttle Actuator Control Range/Performance (Bank 1)'],
    P0641: ['map_sensor', 'נתק/קצר במתח ייחוס 5V לחיישנים (ערוץ A)', 'عطل جهد المرجع 5V للحساسات (قناة A)', 'Sensor Reference Voltage A Circuit / Open'],
    P0685: ['voltage_elec', 'תקלה בממסר ראשי למחשב המנוע (Main Relay)', 'عطل الريليه الرئيسي لكمبيوتر المحرك', 'ECM/PCM Power Relay Control Circuit / Open'],

    // Transmission
    P0700: ['trans', 'בקשת התראה ממחשב הגיר (יש לסרוק TCM)', 'طلب تنبيه من كمبيوتر القير (افحص TCM)', 'Transmission Control System (MIL Request)'],
    P0705: ['trans', 'תקלה בחיישן בורר הילוכים (PRNDL / TRS)', 'عطل حساس موضع عصا القير PRNDL', 'Transmission Range Sensor Circuit (PRNDL Input)'],
    P0715: ['trans', 'תקלה בחיישן מהירות כניסה לגיר (Turbine Speed)', 'عطل حساس سرعة الدخل في القير', 'Input / Turbine Speed Sensor Circuit'],
    P0717: ['trans', 'אין אות מחיישן מהירות כניסה לגיר', 'لا توجد إشارة من حساس سرعة الدخل', 'Input / Turbine Speed Sensor No Signal'],
    P0720: ['trans', 'תקלה בחיישן מהירות יציאה מהגיר (OSS)', 'عطل حساس سرعة الخرج في القير', 'Output Speed Sensor Circuit'],
    P0730: ['trans', 'יחס העברה שגוי בגיר (החלקת גיר)', 'نسبة تعشيق غير صحيحة (انزلاق القير)', 'Incorrect Gear Ratio'],
    P0740: ['trans', 'תקלה במעגל נעילת ממיר מומנט (TCC)', 'عطل دائرة قفل الطنجرة TCC', 'Torque Converter Clutch Circuit'],
    P0741: ['trans', 'ביצועי נעילת ממיר מומנט (תקוע פתוח)', 'أداء قفل الطنجرة TCC (عالق مفتوح)', 'Torque Converter Clutch Performance / Stuck Off'],
    P0750: ['trans', 'תקלה בסולנואיד הילוכים A', 'عطل سولونويد التعشيق A', 'Shift Solenoid A'],
    P0755: ['trans', 'תקלה בסולנואיד הילוכים B', 'عطل سولونويد التعشيق B', 'Shift Solenoid B'],
    P0776: ['trans', 'סולנואיד בקרת לחץ B בגיר תקוע כבוי', 'سولونويد ضغط القير B عالق مغلق', 'Pressure Control Solenoid B Performance / Stuck Off'],

    // Modern Euro 5/6 / GDI / DPF / AdBlue / Throttle
    P2002: ['dpf_adblue', 'יעילות מסנן חלקיקים (DPF) מתחת לסף', 'كفاءة فلتر الجسيمات DPF أقل من الحد', 'Diesel Particulate Filter (DPF) Efficiency Below Threshold'],
    P2004: ['egr', 'מדפי סעפת יניקה (IMRC) תקועים פתוחים', 'قلابات مشعب السحب IMRC عالقة مفتوحة', 'Intake Manifold Runner Control Stuck Open (Bank 1)'],
    P2015: ['egr', 'חיישן מיקום מדפי סעפת יניקה (נפוץ ב-VAG)', 'حساس موضع قلابات مشعب السحب (شائع في VAG)', 'Intake Manifold Runner Position Sensor Range/Performance'],
    P20EE: ['dpf_adblue', 'יעילות ממיר SCR / AdBlue נמוכה מהסף', 'كفاءة نظام SCR / AdBlue أقل من الحد', 'SCR NOx Catalyst Efficiency Below Threshold (Bank 1)'],
    P20E8: ['dpf_adblue', 'לחץ נוזל אוריאה (AdBlue) נמוך מדי', 'ضغط سائل اليوريا AdBlue منخفض جدًا', 'Reductant (DEF/AdBlue) Pressure Too Low'],
    P2101: ['throttle', 'טווח/ביצועי מנוע בית מצערת חשמלית', 'نطاق وأداء محرك بوابة الخانق', 'Throttle Actuator Control Motor Range/Performance'],
    P2111: ['throttle', 'מערכת בקרת מצערת תקועה פתוחה', 'نظام التحكم بالخانق عالق مفتوح', 'Throttle Actuator Control System — Stuck Open'],
    P2122: ['throttle', 'מתח נמוך בחיישן דוושת גז (APP D)', 'جهد منخفض بحساس دواسة الوقود APP D', 'Throttle / Pedal Position Sensor D Circuit Low'],
    P2135: ['throttle', 'אי-התאמה במתח חיישני מצערת A/B', 'عدم تطابق جهد حساسات الخانق A/B', 'Throttle/Pedal Position Sensor A/B Voltage Correlation'],
    P2138: ['throttle', 'אי-התאמה במתח חיישני דוושת גז D/E', 'عدم تطابق جهد حساسات الدواسة D/E', 'Throttle/Pedal Position Sensor D/E Voltage Correlation'],
    P2177: ['lean', 'תערובת ענייה מדי מעל סל"ד סרק (בנק 1)', 'خليط فقير جدًا فوق سرعة السكون (بنك 1)', 'System Too Lean Off Idle (Bank 1)'],
    P2187: ['lean', 'תערובת ענייה מדי בסרק (בנק 1 — קלאסי לדליפת וואקום)', 'خليط فقير جدًا في السكون (بنك 1 — تسريب هواء)', 'System Too Lean at Idle (Bank 1)'],
    P2188: ['rich', 'תערובת עשירה מדי בסרק (בנק 1)', 'خليط غني جدًا في السكون (بنك 1)', 'System Too Rich at Idle (Bank 1)'],
    P2195: ['o2_sensor', 'חיישן חמצן קדמי תקוע על עני (B1S1)', 'حساس الأكسجين الأمامي عالق على فقير (B1S1)', 'O2 Sensor Signal Biased/Stuck Lean (Bank 1 Sensor 1)'],
    P2196: ['o2_sensor', 'חיישן חמצן קדמי תקוע על עשיר (B1S1)', 'حساس الأكسجين الأمامي عالق على غني (B1S1)', 'O2 Sensor Signal Biased/Stuck Rich (Bank 1 Sensor 1)'],
    P2263: ['turbo_boost', 'ביצועי מערכת גדישת טורבו', 'أداء نظام شحن التيربو', 'Turbocharger / Supercharger Boost System Performance'],
    P2270: ['o2_sensor', 'חיישן חמצן אחורי תקוע על עני (B1S2)', 'حساس الأكسجين الخلفي عالق على فقير (B1S2)', 'O2 Sensor Signal Biased/Stuck Lean (Bank 1 Sensor 2)'],
    P2279: ['lean', 'דליפת אוויר במערכת היניקה (Intake Leak)', 'تسريب هواء في نظام السحب', 'Intake Air System Leak'],
    P242F: ['dpf_adblue', 'מסנן חלקיקים DPF סתום (הצטברות אפר)', 'انسداد فلتر DPF (تراكم الرماد)', 'Diesel Particulate Filter Restriction — Ash Accumulation'],
    P2452: ['dpf_adblue', 'תקלה במעגל חיישן לחץ דיפרנציאלי DPF', 'عطل دائرة حساس الضغط التفاضلي للـ DPF', 'DPF Pressure Sensor A Circuit'],
    P2453: ['dpf_adblue', 'טווח/ביצועי חיישן לחץ דיפרנציאלי DPF', 'نطاق وأداء حساس الضغط التفاضلي للـ DPF', 'DPF Pressure Sensor A Range/Performance'],
    P2463: ['dpf_adblue', 'סתימת DPF — הצטברות פיח גבוהה', 'انسداد DPF — تراكم سخام مرتفع', 'Diesel Particulate Filter Restriction — Soot Accumulation'],

    // Chassis / ABS (C-codes)
    C0035: ['abs_wheel', 'תקלה בחיישן מהירות גלגל קדמי שמאלי (ABS)', 'عطل حساس سرعة العجلة الأمامية اليسرى', 'Left Front Wheel Speed Sensor Circuit'],
    C0040: ['abs_wheel', 'תקלה בחיישן מהירות גלגל קדמי ימני (ABS)', 'عطل حساس سرعة العجلة الأمامية اليمنى', 'Right Front Wheel Speed Sensor Circuit'],
    C0045: ['abs_wheel', 'תקלה בחיישן מהירות גלגל אחורי שמאלי (ABS)', 'عطل حساس سرعة العجلة الخلفية اليسرى', 'Left Rear Wheel Speed Sensor Circuit'],
    C0050: ['abs_wheel', 'תקלה בחיישן מהירות גלגל אחורי ימני (ABS)', 'عطل حساس سرعة العجلة الخلفية اليمنى', 'Right Rear Wheel Speed Sensor Circuit'],
    C0265: ['abs_wheel', 'תקלה בממסר/הזנת מודול EBCM/ABS', 'عطل ريليه أو تغذية وحدة ABS', 'EBCM / ABS Motor Relay Circuit'],
    C1201: ['abs_wheel', 'תקלת מערכת בקרת מנוע שגרמה לנטרול VSC/ABS (טויוטה/לקסוס)', 'عطل محرك تسبب بتعطيل VSC/ABS (تويوتا)', 'Engine Control System Malfunction (ABS/VSC Disabled)'],

    // Body / SRS (B-codes)
    B0001: ['body_srs', 'תקלה במעגל כרית אוויר נהג (שלב 1)', 'عطل دائرة وسادة هواء السائق (المرحلة 1)', 'Driver Frontal Stage 1 Deployment Control'],
    B0100: ['body_srs', 'תקלה בחיישן התנגשות קדמי (SRS)', 'عطل حساس التصادم الأمامي (SRS)', 'Electronic Frontal Sensor 1 Malfunction'],
    B1000: ['body_srs', 'תקלה פנימית במחשב גוף / SRS', 'عطل داخلي في وحدة التحكم SRS/BCM', 'ECU Malfunction'],
    B1318: ['voltage_elec', 'מתח מצבר נמוך במחשב גוף (BCM)', 'جهد بطارية منخفض في وحدة الجسم BCM', 'Battery Voltage Low'],
    B1600: ['body_srs', 'אין אות ממפתח האימובילייזר (PATS)', 'لا توجد إشارة من مفتاح الإيموبلايزر', 'Immobilizer Key Signal Not Received'],

    // Network / CAN Bus (U-codes)
    U0001: ['can_network', 'תקלה בקו תקשורת CAN מהיר (High Speed CAN)', 'عطل خط اتصال CAN السريع', 'High Speed CAN Communication Bus'],
    U0073: ['can_network', 'ניתוק תקשורת ברשת הבקרה (Bus Off)', 'انقطاع الاتصال على شبكة CAN (Bus Off)', 'Control Module Communication Bus A Off'],
    U0100: ['can_network', 'אובדן תקשורת עם מחשב המנוע (ECM/PCM)', 'فقدان الاتصال مع كمبيوتر المحرك ECM/PCM', 'Lost Communication With ECM/PCM "A"'],
    U0101: ['can_network', 'אובדן תקשורת עם מחשב הגיר (TCM)', 'فقدان الاتصال مع كمبيوتر القير TCM', 'Lost Communication With TCM'],
    U0121: ['can_network', 'אובדן תקשורת עם מודול ABS', 'فقدان الاتصال مع وحدة ABS', 'Lost Communication With ABS Control Module'],
    U0140: ['can_network', 'אובדן תקשורת עם מחשב הגוף (BCM)', 'فقدان الاتصال مع وحدة الجسم BCM', 'Lost Communication With Body Control Module (BCM)'],
    U0155: ['can_network', 'אובדן תקשורת עם לוח המחוונים (IPC)', 'فقدان الاتصال مع لوحة العدادات IPC', 'Lost Communication With Instrument Panel Cluster'],
    U0401: ['can_network', 'נתונים לא תקינים התקבלו ממחשב המנוע (ECM)', 'بيانات غير صالحة مستلمة من كمبيوتر المحرك', 'Invalid Data Received From ECM/PCM']
  };

  // Universal SAE J2012 Decoder for ANY valid OBD-II code not in the curated list
  const SYS_MAP = {
    P: { he: 'מערכת הנעה (מנוע וגיר — Powertrain)', ar: 'نظام الدفع (المحرك والقير — Powertrain)', en: 'Powertrain (Engine & Transmission)' },
    B: { he: 'מערכות גוף ותא נוסעים (Body / SRS / מזגן)', ar: 'أنظمة الجسم والمقصورة (Body / SRS)', en: 'Body (Airbags, Comfort, Lighting, Security)' },
    C: { he: 'שלדה, בלמים והיגוי (Chassis / ABS / ESP)', ar: 'الشاصيه والفرامل والتوجيه (Chassis / ABS)', en: 'Chassis (ABS, Stability, Steering, Suspension)' },
    U: { he: 'תקשורת ורשת מחשבים (Network / CAN Bus)', ar: 'شبكة الاتصال بين الكمبيوترات (CAN Bus)', en: 'Network & Vehicle Communication (CAN Bus)' }
  };

  const P_SUBSYS = {
    '0': { he: 'מדידת דלק ואוויר ובקרת פליטה עזר', ar: 'قياس الوقود والهواء والانبعاثات المساعدة', en: 'Fuel & Air Metering / Auxiliary Emissions', prof: 'lean' },
    '1': { he: 'מדידת דלק ואוויר (חיישני MAF/MAP/O2/ECT)', ar: 'قياس الوقود والهواء (حساسات MAF/MAP/O2)', en: 'Fuel & Air Metering (MAF/MAP/O2/ECT)', prof: 'maf' },
    '2': { he: 'מזרקים, לחץ דלק וגדישת טורבו', ar: 'البخاخات وضغط الوقود والتيربو', en: 'Fuel Injection & Turbo Boost Control', prof: 'injector' },
    '3': { he: 'מערכת הצתה, החטאות הצתה וחיישני תזמון', ar: 'نظام الإشعال وحساسات التوقيت', en: 'Ignition System & Misfire / Timing Sensors', prof: 'misfire' },
    '4': { he: 'מערכות פליטה משניות (EGR / ממיר / EVAP)', ar: 'أنظمة الانبعاثات (EGR / البيئة / EVAP)', en: 'Auxiliary Emissions (EGR / Catalyst / EVAP)', prof: 'egr' },
    '5': { he: 'מהירות רכב, סל"ד סרק, מתח ולחץ שמן', ar: 'سرعة السيارة والسكون والجهد وضغط الزيت', en: 'Vehicle Speed, Idle Control, Voltage & Auxiliary', prof: 'voltage_elec' },
    '6': { he: 'מחשב המנוע (ECM), ממסרים ומעגלי יציאה', ar: 'كمبيوتر المحرك ECM والريليهات والمخارج', en: 'Computer Output Circuits, ECM & Relays', prof: 'voltage_elec' },
    '7': { he: 'תיבת הילוכים (Transmission)', ar: 'ناقل الحركة (القير)', en: 'Transmission Control', prof: 'trans' },
    '8': { he: 'תיבת הילוכים ומצמד (Transmission)', ar: 'ناقل الحركة والكلتش', en: 'Transmission / Clutch Control', prof: 'trans' },
    '9': { he: 'בקרת תיבת הילוכים ומצמדים', ar: 'التحكم بناقل الحركة', en: 'Transmission / Gearbox Control', prof: 'trans' },
    'A': { he: 'מערכת הנעה היברידית / חשמלית (HV)', ar: 'نظام الدفع الهجين / الكهربائي (HV)', en: 'Hybrid / Electric Propulsion System', prof: 'voltage_elec' },
    'B': { he: 'מערכת הנעה היברידית / סוללת מתח גבוה', ar: 'نظام الدفع الهجين / بطارية الجهد العالي', en: 'Hybrid / EV Battery & Inverter System', prof: 'voltage_elec' },
    'C': { he: 'מערכת הנעה היברידית / ממיר מתח', ar: 'نظام الدفع الهجين / المحول', en: 'Hybrid / EV Propulsion Auxiliary', prof: 'voltage_elec' }
  };

  // Multi-code correlation rules (real workshop intelligence!)
  const CORRELATIONS = [
    {
      match: (cs) => cs.some(c => ['P0171','P0174','P2177','P2187','P2279'].includes(c)) && cs.some(c => /^P030[0-6]$/.test(c)),
      he: 'שילוב קלאסי: תערובת ענייה + החטאת הצתה! אל תחליפו סלילים ומצתים לפני בדיקת דליפת וואקום (Smoke Test) ולחץ דלק — תערובת ענייה בעצמה גורמת להחטאות!',
      ar: 'ترابط كلاسيكي: خليط فقير + خلل اشتعال! لا تغيّر الكويلات والبواجي قبل فحص تسريب الهواء وضغط الوقود — الخليط الفقير يسبب خلل الاشتعال نفسه.',
      en: 'Classic Pattern: Lean + Misfire! Smoke-test for vacuum leaks and check fuel pressure before replacing coils/plugs — a lean mixture directly causes misfires.'
    },
    {
      match: (cs) => cs.includes('P0171') && cs.includes('P0174'),
      he: 'שני הבנקים עניים (P0171 + P0174): הבעיה היא בגורם המשותף לשני הבנקים — MAF, דליפת אוויר מרכזית, או לחץ דלק נמוך (לא חיישן O2 בודד).',
      ar: 'كلا البنكين فقيران (P0171 + P0174): العطل في مكون مشترك بين البنكين مثل MAF أو تسريب هواء مركزي أو ضعف طرمبة الوقود.',
      en: 'Both Banks Lean (P0171 + P0174): Look for a shared component — MAF sensor, central intake leak, or fuel supply (not an individual O2 sensor).'
    },
    {
      match: (cs) => cs.some(c => /^U0/.test(c)) && (cs.filter(c => /^U/.test(c)).length >= 2 || cs.some(c => ['P0560','P0562','P0563','B1318'].includes(c))),
      he: 'ריבוי קודי תקשורת U / מתח: בדקו קודם מצבר, טעינה ואדמות! מתח נמוך בהתנעה מפיל כמה מחשבים במקביל ויוצר קודי U מדומים.',
      ar: 'تعدد أكواد الشبكة U / الجهد: افحص البطارية والشحن والتأريض أولًا! هبوط الجهد يولّد أكواد U وهمية.',
      en: 'Multiple Network/Voltage Codes: Test battery, charging, and ground straps FIRST — low cranking voltage triggers cascades of phantom U-codes.'
    },
    {
      match: (cs) => cs.some(c => ['P0420','P0430'].includes(c)) && cs.some(c => /^P030|^P017|^P013|^P014/.test(c)),
      he: 'קוד ממיר קטליטי יחד עם תקלת הצתה/דלק/O2: טפלו קודם בתקלות המנוע ואפסו! רק לאחר מכן בדקו אם הממיר באמת פגום.',
      ar: 'كود المحول الحفاز مع عطل اشتعال/وقود/أكسجين: أصلح أعطال المحرك أولًا ثم أعد الفحص قبل الحكم على المحول الحفاز.',
      en: 'Catalyst Code + Engine/O2 Fault: Repair the misfire/fuel/O2 fault first, clear codes, and re-evaluate the converter afterwards.'
    },
    {
      match: (cs) => cs.includes('P0700') && cs.some(c => /^P07[1-9]/.test(c)),
      he: 'P0700 הוא רק דגל התראה ממחשב הגיר — התמקדו באבחון קודי ה-P07xx הספציפיים שמופיעים איתו.',
      ar: 'الكود P0700 هو تنبيه عام فقط — ركّز على تشخيص أكواد P07xx المحددة المرافقة له.',
      en: 'P0700 is only a general MIL request from the TCM — focus diagnosis on the accompanying specific P07xx code(s).'
    },
    {
      match: (cs) => cs.some(c => ['P0016','P0017','P0018'].includes(c)) && cs.some(c => ['P0011','P0012','P0014','P0335','P0340'].includes(c)),
      he: 'שילוב תזמון וקורלציה: סיכוי גבוה מאוד לשרשרת תזמון מתוחה או מחסור לחץ שמן — בדקו סימני טיימינג לפני הרצת המנוע!',
      ar: 'ترابط توقيت وتزامن: احتمال مرتفع جدًا لتمدد سلسلة التوقيت أو نقص ضغط الزيت — افحص التوقيت قبل تشغيل المحرك طويلًا.',
      en: 'Timing + Correlation Combo: High probability of stretched timing chain or oil pressure issue — verify mechanical timing marks first!'
    },
    {
      match: (cs) => cs.some(c => ['P2002','P242F','P2463'].includes(c)) && cs.some(c => ['P0299','P0401','P0404','P2452','P2453','P0380'].includes(c)),
      he: 'סתימת DPF יחד עם תקלת טורבו/EGR/חיישן לחץ/מצת להט: חובה לתקן את התקלה המשנית לפני רגנרציה, אחרת המחשב יחסום רגנרציה וה-DPF ייסתם שוב!',
      ar: 'انسداد DPF مع عطل تيربو/EGR/حساس ضغط: يجب إصلاح العطل المرافق قبل التنظيف وإلا سيعود الانسداد فورًا.',
      en: 'DPF Restriction + Boost/EGR/Sensor Fault: Fix the accompanying fault before attempting regeneration, or the DPF will immediately plug again!'
    },
    {
      match: (cs) => cs.filter(c => /^P030[1-6]$/.test(c)).length >= 2,
      he: 'החטאות הצתה בכמה צילינדרים במקביל: חשדו קודם בדליפת אוויר, לחץ דלק, סליל משותף (Coil Pack) או תזמון, ולא בתקלה מקרית של כמה מצתים בו זמנית.',
      ar: 'خلل اشتعال في عدة أسطوانات معًا: ابحث عن سبب مشترك (تسريب هواء، ضغط وقود، توقيت) بدل تغيير قطع منفردة.',
      en: 'Multiple Specific Cylinder Misfires: Suspect a shared root cause (intake leak, fuel pressure, coil pack, or timing) rather than simultaneous individual failures.'
    }
  ];

  // Symptom-based diagnostic templates (HE / AR / EN keywords)
  const SYMPTOMS = [
    {
      keys: ['לא מניע', 'סטרטר', 'התנעה', 'מצבר', 'لا يعمل', 'سلف', 'تشغيل', 'بطارية', 'no start', 'crank', 'won\'t start', 'dead battery'],
      codes: 'P0335, P0562, P0627',
      severity: 'stop',
      he: {
        title: 'אבחון רכב שלא מניע (Crank / No-Start)',
        meaning: 'סדר בדיקות מוסך מסודר לפי 4 היסודות: מתח/סטרטר, אות סל"ד (קראנק), דלק והצתה.',
        drive: 'הרכב לא מניע — יש לבדוק במקום או לגרור למוסך.',
        causes: [['מצבר חלש / סטרטר / מפל מתח במגעים', 'high'], ['חוסר לחץ דלק (משאבת דלק / ממסר / פיוז)', 'high'], ['חוסר אות מחיישן קראנק (0 RPM בסטרטר)', 'medium'], ['אימובילייזר נעול / נורת מפתח מהבהבת', 'medium']],
        steps: [
          ['בדיקת מתח מצבר וסטרטר', 'ודאו מתח מעל 12.2V במנוחה ומעל 9.8V בסטרטר. אם יש רק "טיק" — בדקו מצבר, קטבים וממסר סטרטר.', 'מולטימטר'],
          ['בדיקת RPM ואימובילייזר בסורק', 'בזמן סטרטר חובה לראות ~180–250 RPM ב-Live Data. ודאו שנורת האימובילייזר כבתה.', 'סורק OBD'],
          ['בדיקת דלק (רעש משאבה / לחץ / ספריי אתר)', 'הקשיבו למשאבת דלק בפתיחת סוויץ\' ובדקו לחץ במסילה.', 'שעון לחץ דלק'],
          ['בדיקת ניצוץ וטיימינג', 'בדקו ניצוץ עם בודק ניצוץ וודאו שהקאמשאפט מסתובב (רצועת תזמון לא נקרעה!).', 'בודק ניצוץ']
        ],
        pro: 'אם הסטרטר מסתובב "מהר וקל מדי" ללא קומפרסיה — עצרו מיד ובדקו רצועת/שרשרת תזמון!'
      },
      ar: {
        title: 'تشخيص سيارة لا تعمل (Crank / No-Start)',
        meaning: 'خطوات فحص الكراج المنظمة: البطارية، إشارة الكرنك، الوقود، والشرارة.',
        drive: 'السيارة لا تعمل — افحصها في الموقع أو اسحبها.',
        causes: [['ضعف البطارية أو السلف', 'high'], ['انقطاع الوقود (طرمبة/فيوز/ريليه)', 'high'], ['فقدان إشارة حساس الكرنك', 'medium'], ['قفل الإيموبلايزر', 'medium']],
        steps: [
          ['فحص جهد البطارية أثناء التشغيل', 'يجب أن يبقى الجهد فوق 9.8V أثناء الدوران.', 'ملتيمتر'],
          ['مراقبة RPM عبر الجهاز', 'يجب رؤية ~200 RPM أثناء التشغيل.', 'جهاز OBD'],
          ['فحص ضغط الوقود والشرارة', 'تأكد من عمل طرمبة الوقود ووجود شرارة.', 'ساعة ضغط / فاحص شرارة']
        ],
        pro: 'إذا دار المحرك بسرعة غير طبيعية بلا ضغط فافحص سير/سلسلة التوقيت فورًا!'
      },
      en: {
        title: 'No-Start / Crank-No-Start Diagnosis',
        meaning: 'Systematic shop flow checking the 4 fundamentals: battery/cranking, RPM signal, fuel, and spark/compression.',
        drive: 'Vehicle will not start — inspect on-site or tow.',
        causes: [['Weak battery, bad terminals, or starter fault', 'high'], ['No fuel pressure (pump, relay, fuse)', 'high'], ['Missing Crank sensor RPM signal', 'medium'], ['Immobilizer active / security lock', 'medium']],
        steps: [
          ['Check battery & cranking voltage', 'Verify >12.2V static and >9.8V while cranking.', 'Multimeter'],
          ['Verify RPM & Immobilizer on scanner', 'Must see ~180–250 RPM while cranking and security light off.', 'OBD Scanner'],
          ['Check fuel pressure & spark', 'Listen for pump prime, measure rail pressure, and verify spark with tester.', 'Fuel gauge / Spark tester']
        ],
        pro: 'If cranking sounds unusually fast with zero compression cadence, stop immediately and inspect the timing belt/chain!'
      }
    },
    {
      keys: ['מתחמם', 'חום מנוע', 'רדיאטור', 'מאוורר', 'נוזל קירור', 'אדים', 'حرارة', 'سخونة', 'راديتر', 'مروحة', 'overheat', 'coolant', 'hot', 'radiator'],
      codes: 'P0217, P0118, P0480',
      severity: 'stop',
      he: {
        title: 'התחממות מנוע / מערכת קירור',
        meaning: 'עליית טמפרטורה מעל הנורמה מסכנת את אטם הראש ובלוק המנוע.',
        drive: 'אסור להמשיך לנסוע כשהמד באדום! דוממו והמתינו להתקררות לפני פתיחת פקק.',
        causes: [['נזילת נוזל קירור (צינור, רדיאטור, משאבת מים, פלאנג\')', 'high'], ['מאוורר קירור לא נכנס לפעולה (ממסר/מודול/מאוורר)', 'high'], ['תרמוסטט תפוס סגור או רדיאטור סתום', 'medium'], ['פריצת אטם ראש מנוע (לחץ במערכת)', 'medium']],
        steps: [
          ['בדיקת לחץ למערכת הקירור (Pressure Test)', 'נפחו ל-1.0–1.2 bar וחפשו נזילות חיצוניות וירידת לחץ.', 'משאבת לחץ לרדיאטור'],
          ['בדיקת הפעלת מאווררים ותרמוסטט', 'הפעילו מאוורר דרך סורק/מזגן; בדקו הפרש טמפ\' בין צינור עליון לתחתון.', 'סורק OBD / מדחום אינפרא'],
          ['בדיקת גזי פליטה בנוזל הקירור (בדיקת CO2)', 'אם הצינורות מתנפחים קשים ויש בועות — בצעו בדיקת מבחנה לאטם ראש.', 'ערכת CO2']
        ],
        pro: 'לעולם אל תפתחו פקק רדיאטור/מיכל עיבוי כשהמנוע חם — סכנת כוויות חמורה!'
      },
      ar: {
        title: 'سخونة المحرك / نظام التبريد',
        meaning: 'ارتفاع الحرارة فوق الطبيعي يهدد جوان الرأس والمحرك.',
        drive: 'توقف فورًا ولا تفتح غطاء الراديتر والمحرك ساخن!',
        causes: [['تسريب سائل التبريد', 'high'], ['توقف مروحة التبريد عن العمل', 'high'], ['تعلق الثرموستات مغلقًا أو انسداد الراديتر', 'medium'], ['تلف جوان رأس المحرك', 'medium']],
        steps: [
          ['اختبار ضغط دورة التبريد', 'ابحث عن أي تسريب خارجي.', 'مضخة فحص الضغط'],
          ['فحص المراوح والثرموستات', 'تأكد من عمل المروحة وتدفئة الخرطوم السفلي.', 'جهاز OBD / ميزان حرارة'],
          ['فحص غازات العادم في الماء (CO2)', 'للتأكد من سلامة جوان الرأس.', 'عدة فحص CO2']
        ],
        pro: 'لا تفتح غطاء القربة والمحرك ساخن أبدًا.'
      },
      en: {
        title: 'Engine Overheating / Cooling System',
        meaning: 'Excessive coolant temperature risks warping the cylinder head and blowing the head gasket.',
        drive: 'Stop immediately! Never open a hot coolant cap.',
        causes: [['Coolant leak (hose, radiator, water pump, flange)', 'high'], ['Cooling fan not running (relay, module, motor)', 'high'], ['Thermostat stuck closed or clogged radiator', 'medium'], ['Blown head gasket pressurizing cooling system', 'medium']],
        steps: [
          ['Pressure-test cooling system', 'Pressurize to ~1.0–1.2 bar (15 PSI) and locate external or internal leaks.', 'Cooling pressure tester'],
          ['Verify cooling fan & thermostat flow', 'Command fans on via scanner; compare upper vs lower hose temperatures.', 'OBD Scanner / IR thermometer'],
          ['Block test for combustion gases (CO2)', 'Test coolant vapor if hoses rock hard or coolant bubbles.', 'Block tester kit']
        ],
        pro: 'Allow engine to cool completely before opening the expansion tank!'
      }
    },
    {
      keys: ['רועד', 'רעידות', 'גמגום', 'חיתוך', 'סרק לא יציב', 'לא סוחב', 'חוסר סחיבה', 'اهتزاز', 'تفتفة', 'تقطيع', 'ضعف عزم', 'rough idle', 'misfire', 'shaking', 'hesitation', 'sluggish', 'loss of power'],
      codes: 'P0300, P0171, P0101, P0299',
      severity: 'careful',
      he: {
        title: 'רעידות מנוע / גמגום / חוסר סחיבה',
        meaning: 'יכול לנבוע מהחטאת הצתה, דליפת וואקום/גדישה, בעיית דלק או תושבות מנוע.',
        drive: 'אם נורת מנוע מהבהבת — לעצור מיד. אחרת אפשר להגיע בזהירות למוסך.',
        causes: [['החטאת הצתה (מצת / סליל / מזרק)', 'high'], ['דליפת וואקום או דליפת גדישה (בטורבו)', 'high'], ['חיישן MAF מלוכלך או לחץ דלק נמוך', 'medium'], ['תושבת מנוע קרועה (אם אין Misfire)', 'medium']],
        steps: [
          ['בדיקת Misfire Counters ו-Fuel Trims בסורק', 'זה מפריד בתוך דקה בין בעיית הצתה/דלק לבין רעידה מכנית (תושבות/גלגל תנופה).', 'סורק OBD'],
          ['בדיקת עשן (Smoke Test)', 'חפשו דליפות אוויר בצנרת יניקה, PCV או אינטרקולר.', 'מכונת עשן'],
          ['בדיקת תושבות מנוע תחת עומס', 'בגיר אוטומט: בלם לחוץ + D ו-R קצרים וצפייה בתזוזת המנוע.', 'בדיקה חזותית']
        ],
        pro: 'בדיזל שרועד בעיקר בסרק ונרגע בלחיצת קלאץ\' — חשדו בגלגל תנופה דו-מסתי (DMF) או תיקון מזרקים.'
      },
      ar: {
        title: 'اهتزاز المحرك / تفتفة / ضعف سحب',
        meaning: 'قد يكون السبب خلل اشتعال أو تسريب هواء أو ضعف وقود أو كراسي محرك.',
        drive: 'إذا ومضت لمبة المحرك توقف فورًا، وإلا قُد بحذر للكراج.',
        causes: [['خلل اشتعال (بواجي/كويلات/بخاخات)', 'high'], ['تسريب هواء أو تيربو', 'high'], ['اتساخ MAF أو ضعف ضغط الوقود', 'medium'], ['تلف كراسي المحرك', 'medium']],
        steps: [
          ['فحص عدادات Misfire وFuel Trim', 'يفصل فورًا بين عطل محرك وعطل ميكانيكي.', 'جهاز OBD'],
          ['اختبار الدخان للسحب والتيربو', 'تحقق من عدم وجود تسريب هواء.', 'جهاز دخان'],
          ['فحص كراسي المحرك', 'راقب حركة المحرك عند التعشيق.', 'فحص نظري']
        ],
        pro: 'في الديزل تحقق من تصحيح البخاخات والدولاب المزدوج DMF.'
      },
      en: {
        title: 'Engine Vibration / Misfire / Loss of Power',
        meaning: 'Typically caused by ignition misfire, air/boost leak, fuel starvation, or collapsed engine mounts.',
        drive: 'Stop if Check Engine light is flashing; otherwise drive gently to the shop.',
        causes: [['Ignition misfire (plug, coil, injector)', 'high'], ['Vacuum leak or turbo boost leak', 'high'], ['Dirty MAF or low fuel pressure', 'medium'], ['Collapsed engine/transmission mount (if 0 misfires)', 'medium']],
        steps: [
          ['Check Misfire Counters & Fuel Trims', 'Quickly separates combustion faults from mechanical mount/flywheel vibrations.', 'OBD Live Data'],
          ['Smoke-test intake & boost piping', 'Check PCV, intake boots, and intercooler hoses.', 'Smoke machine'],
          ['Inspect engine mounts under load', 'Power-brake briefly in D and R while observing engine lift.', 'Visual check']
        ],
        pro: 'On diesels shaking at idle that quiet down when pressing the clutch, suspect the Dual Mass Flywheel (DMF).'
      }
    },
    {
      keys: ['ברקס', 'בלם', 'בלמים', 'חריקה', 'שריקה', 'רעידה בבלימה', 'דוושת בלם', 'فرامل', 'بريك', 'صفير', 'صرير', 'brake', 'braking', 'squeal', 'rotor', 'pad'],
      codes: 'C0035, C0040, P0571',
      severity: 'stop',
      he: {
        title: 'רעש / רעידה / תקלה במערכת הבלמים',
        meaning: 'מערכת בטיחות קריטית — חריקה, רעידה בהגה בבלימה או דוושה ספוגית מחייבות בדיקה מיידית.',
        drive: 'אם הדוושה שוקעת, יש רעש מתכת-במתכת או נורת בלם אדומה — אסור לנסוע!',
        causes: [['רפידות בלם שחוקות או צלחות בלם מעוותות/חרוצות', 'high'], ['מוביל קליפר (Slide Pin) תפוס שגורם לשחיקה לא אחידה', 'high'], ['אוויר במערכת / נזילת נוזל בלמים (דוושה רכה)', 'medium'], ['פחית מגן נוגעת בצלחת או אבן תקועה', 'low']],
        steps: [
          ['פירוק גלגלים ומדידת עובי רפידות וצלחות', 'בדקו רפידות פנימיות וחיצוניות ועובי צלחת מול מפרט Min Thickness.', 'קליבר / מיקרומטר'],
          ['בדיקת תנועת קליפר ומובילים', 'ודאו שמובילי הקליפר זזים חלק ומגורזים בגריז סיליקוני ייעודי לבלמים.', 'גריז בלמים'],
          ['בדיקת נוזל בלמים וצנרת', 'בדקו מפלס, אחוזי לחות בנוזל בלמים (מעל 3% להחליף) ונזילות בצינורות גמישים.', 'בודק נוזל בלמים']
        ],
        pro: 'בבלם יד חשמלי (EPB) חובה להעביר את הקליפרים האחוריים ל-Service Mode דרך הסורק לפני פירוק!'
      },
      ar: {
        title: 'صوت / اهتزاز / عطل في الفرامل',
        meaning: 'نظام أمان أساسي — الصرير أو الاهتزاز عند الفرملة أو ليونة الدواسة تتطلب فحصًا فوريًا.',
        drive: 'إذا كانت الدواسة تغوص أو هناك احتكاك حديد بحديد فتوقف فورًا!',
        causes: [['تآكل الفحمات أو اعوجاج الهوبات', 'high'], ['تعليق مسامير الكليبر', 'high'], ['هواء أو تسريب في زيت الفرامل', 'medium'], ['حصاة عالقة أو صاجة حماية', 'low']],
        steps: [
          ['فك العجلات وفحص الفحمات والهوبات', 'قِس سماكة الهوبات وتأكد من عدم وجود تشققات.', 'ميكرومتر'],
          ['فحص مسامير الكليبر وتشحيمها', 'استخدم شحم سيليكون مخصص للفرامل.', 'شحم فرامل'],
          ['فحص زيت الفرامل والليات', 'تأكد من عدم وجود تسريب أو رطوبة بالزيت.', 'فاحص زيت فرامل']
        ],
        pro: 'في الجلنط الكهربائي EPB يجب إدخال الكليبر الخلفي بوضع الصيانة عبر الجهاز قبل الفك!'
      },
      en: {
        title: 'Brake Noise / Pulsation / Pedal Fault',
        meaning: 'Safety-critical system — squealing, steering shake under braking, or a spongy pedal require immediate inspection.',
        drive: 'Do not drive if pedal sinks, metal grinds on metal, or red brake light is on!',
        causes: [['Worn brake pads or warped/grooved rotors', 'high'], ['Seized caliper slide pins causing uneven wear', 'high'], ['Air in hydraulic lines or fluid leak (spongy pedal)', 'medium'], ['Bent dust shield or trapped stone', 'low']],
        steps: [
          ['Remove wheels & measure pads/rotors', 'Check inner & outer pad thickness and rotor runout / minimum thickness.', 'Micrometer / Dial indicator'],
          ['Service caliper slide pins', 'Confirm pins slide freely and lubricate with silicone brake grease.', 'Brake grease'],
          ['Inspect brake fluid & flex hoses', 'Check moisture content (>3% flush) and inspect hoses for cracks or weeping.', 'Brake fluid tester']
        ],
        pro: 'On vehicles with Electronic Parking Brakes (EPB), retract rear calipers via Scanner Service Mode first!'
      }
    },
    {
      keys: ['גיר', 'הילוך', 'הילוכים', 'דפיקה', 'מחליק', 'קלאץ', 'dsg', 'قير', 'تعشيق', 'نتعة', 'انزلاق', 'كلتش', 'transmission', 'gear', 'slipping', 'shift', 'clutch'],
      codes: 'P0700, P0730, P0741',
      severity: 'careful',
      he: {
        title: 'תקלה / החלקה / דפיקות בתיבת ההילוכים',
        meaning: 'דפיקות בשילוב, השהיה או החלקת סל"ד מחייבים אבחון ממוחשב ובדיקת שמן גיר.',
        drive: 'אם הגיר מחליק או לא משלב — הימנעו מנסיעה כדי לא לשרוף מצמדים.',
        causes: [['מפלס שמן גיר נמוך או שמן גיר בלוי', 'high'], ['גוף שסתומים / מכטרוניק / סולנואיד לחץ', 'high'], ['שחיקת מצמדים (באוטומט/DSG) או ממיר מומנט', 'medium'], ['חיישן מהירות / תושבת גיר קרועה', 'medium']],
        steps: [
          ['סריקת מודול TCM ונתוני הסתגלות (Clutch Adaptations)', 'בדקו קודי תקלה, לחץ קו, וערכי מילוי מצמדים.', 'סורק OBD מתקדם'],
          ['בדיקת שמן גיר בטמפרטורת בדיקה', 'בדקו מפלס, צבע וריח שרוף או שבבים.', 'מדחום סורק'],
          ['בדיקת תושבות גיר ואיפוס הסתגלות (Adaptation)', 'ודאו שאין דפיקה מתושבת תחתונה קרועה לפני שיפוץ גיר.', 'בדיקה חזותית']
        ],
        pro: 'זכרו לבדוק גם תקלות מנוע — תקלת MAF או TPS יכולה לגרום לדפיקות קשות בגיר אוטומטי!'
      },
      ar: {
        title: 'خلل / انزلاق / نتعة في القير',
        meaning: 'النتعة أو التأخير أو ارتفاع RPM دون تسارع يتطلب فحصًا إلكترونيًا وفحص زيت القير.',
        drive: 'تجنب القيادة عند وجود انزلاق واضح لحماية الكلتشات.',
        causes: [['نقص أو تلف زيت القير', 'high'], ['مخ القير / الميكاترونيك / السولونويدات', 'high'], ['تآكل الكلتشات أو الطنجرة', 'medium'], ['تلف كرسي القير', 'medium']],
        steps: [
          ['فحص كمبيوتر القير TCM', 'اقرأ الأكواد وقيم معايرة الكلتشات.', 'جهاز فحص شامل'],
          ['فحص زيت القير بالحرارة المناسبة', 'تأكد من اللون والرائحة والمستوى.', 'جهاز OBD'],
          ['فحص كراسي القير', 'تأكد من سلامة الكرسي السفلي.', 'فحص نظري']
        ],
        pro: 'أعطال حساس MAF أو الثروتل في المحرك قد تسبب نتعة قوية في القير الأوتوماتيكي!'
      },
      en: {
        title: 'Transmission Slipping / Harsh Shifting',
        meaning: 'Delayed engagement, flares, or harsh shifts require TCM scanning and fluid verification.',
        drive: 'Avoid driving if slipping heavily to prevent destroying clutch packs.',
        causes: [['Low or degraded ATF fluid', 'high'], ['Valve body / mechatronic / pressure solenoid', 'high'], ['Worn clutches or torque converter', 'medium'], ['Torn transmission mount or speed sensor', 'medium']],
        steps: [
          ['Scan TCM & read clutch adaptation values', 'Inspect fault codes, line pressure, and clutch fill times.', 'Full-system scanner'],
          ['Verify fluid level & smell at spec temp', 'Dark burnt fluid indicates clutch wear.', 'Scanner temp PID'],
          ['Inspect engine/trans mounts & check engine codes', 'A bad MAF/TPS can cause harsh shifts in automatic transmissions!', 'Visual check']
        ],
        pro: 'Always fix engine load sensor codes (MAF/TPS) before condemning a transmission for harsh shifts.'
      }
    },
    {
      keys: ['עשן', 'עשן שחור', 'עשן לבן', 'עשן כחול', 'צריכת שמן', 'דלק', 'دخان', 'استهلاك زيت', 'استهلاك وقود', 'smoke', 'black smoke', 'white smoke', 'blue smoke', 'oil consumption'],
      codes: 'P0172, P0299, P2002',
      severity: 'careful',
      he: {
        title: 'אבחון עשן מהאגזוז (שחור / לבן / כחול)',
        meaning: 'צבע העשן נותן כיוון מיידי: שחור = עודף דלק/חוסר אוויר; כחול = שריפת שמן; לבן סמיך ומתוק = נוזל קירור.',
        drive: 'בעשן לבן סמיך או איבוד שמן מהיר — עצרו מיד! בעשן שחור סעו בזהירות למוסך.',
        causes: [['עשן שחור: דליפת גדישה (טורבו), EGR פתוח, מזרק דולף או פילטר אוויר סתום', 'high'], ['עשן כחול: גומיות שסתומים, רינגים, נשם PCV או מחזיר שמן בטורבו', 'high'], ['עשן לבן סמיך: אטם ראש מנוע / מצנן EGR דולף', 'medium']],
        steps: [
          ['זיהוי צבע וריח העשן ומתי הוא מופיע', 'כחול בהתנעת בוקר = גומיות שסתומים; בהאצה חזקה = טורבו/רינגים. שחור בהאצה בדיזל = דליפת צינור אינטרקולר או מזרקים.', 'בדיקה חזותית'],
          ['בדיקת צינור יניקה של הטורבו ו-PCV', 'בדקו כמות שמן בצנרת הגדישה וחופש בציר הטורבו.', 'פירוק צינור טורבו'],
          ['בדיקת קומפרסיה / CO2 בנוזל קירור', 'לעשן לבן בדקו איבוד מים וגזי CO2; לעשן כחול בדקו קומפרסיה.', 'ערכת CO2 / שעון קומפרסיה']
        ],
        pro: 'בדיזל עם עשן לבן מסריח מסולר בהתנעה קרה — בדקו מצתי להט ותיקון מזרקים לפני אטם ראש!'
      },
      ar: {
        title: 'تشخيص دخان العادم (أسود / أبيض / أزرق)',
        meaning: 'الأسود = زيادة وقود/نقص هواء؛ الأزرق = احتراق زيت؛ الأبيض الكثيف = تسريب سائل تبريد.',
        drive: 'توقف فورًا في حال الدخان الأبيض الكثيف أو نقص الزيت السريع.',
        causes: [['دخان أسود: تسريب تيربو أو EGR مفتوح أو بخاخات', 'high'], ['دخان أزرق: جلد بلوف أو شنابر أو تيربو أو بلف تبخير', 'high'], ['دخان أبيض كثيف: جوان رأس أو مبرد EGR', 'medium']],
        steps: [
          ['تحديد لون الدخان وتوقيته', 'أزرق صباحًا = جلد بلوف؛ أسود عند الدعس = تسريب تيربو/بخاخات.', 'فحص نظري'],
          ['فحص عمود التيربو وبلف التبخير PCV', 'تحقق من وجود زيت زائد في خراطيم التيربو.', 'فحص نظري'],
          ['فحص الضغط واختبار CO2', 'للتأكد من سلامة جوان الرأس والأسطوانات.', 'عدة CO2 / ساعة ضغط']
        ],
        pro: 'الدخان الأبيض برائحة ديزل عند البرد يكون غالبًا من شمعات التسخين أو البخاخات.'
      },
      en: {
        title: 'Exhaust Smoke Diagnosis (Black / Blue / White)',
        meaning: 'Color tells the story: Black = rich/air starved; Blue = burning oil; Thick sweet White = burning coolant.',
        drive: 'Stop immediately for thick white smoke or rapid oil loss; black smoke can be driven gently to the shop.',
        causes: [['Black smoke: boost leak, stuck-open EGR, leaking injector, clogged air filter', 'high'], ['Blue smoke: valve seals, piston rings, PCV diaphragm, or turbo oil seal', 'high'], ['Thick white smoke: blown head gasket or leaking EGR cooler', 'medium']],
        steps: [
          ['Identify color, odor & trigger condition', 'Blue on cold start = valve seals; under boost = turbo/rings. Black on diesel accel = boost leak or injectors.', 'Visual check'],
          ['Inspect turbo shaft play & PCV', 'Check intercooler piping for excessive pooled oil.', 'Intake inspection'],
          ['Run compression / CO2 block test', 'Rule out head gasket or cracked EGR cooler on white smoke.', 'CO2 kit / Compression gauge']
        ],
        pro: 'White acrid smoke on cold diesel start is often glow plugs or unburnt diesel (injectors), not coolant!'
      }
    }
  ];

  // Normalize user input into unique uppercase OBD codes
  function normalizeCodes(input) {
    return [...new Set(
      String(input || '')
        .toUpperCase()
        .split(/[\s,;،\/|]+/)
        .filter(Boolean)
        .map(c => c.length >= 2 ? c[0] + c.slice(1).replace(/O/g, '0') : c)
    )];
  }

  function isValidCode(code) {
    return /^[PBCU][0-3][0-9A-F]{3}(-[0-9A-F]{2})?$/.test(code);
  }

  // Build diagnosis object for a single code (curated or universal SAE J2012 fallback)
  function diagnoseSingle(rawCode, lang = 'he') {
    const code = rawCode.split('-')[0]; // Strip FTB suffix like -13 for base lookup
    const ftb = rawCode.includes('-') ? rawCode.split('-')[1] : '';
    const entry = CODES[code];

    if (entry) {
      const [profKey, heT, arT, enT] = entry;
      const prof = PROFILES[profKey];
      const L = prof[lang] || prof.en;
      const title = lang === 'he' ? heT : lang === 'ar' ? arT : enT;
      const sys = SYS_MAP[code[0]]?.[lang] || '';
      const ftbNote = ftb ? (lang === 'he' ? ` (תת-קוד תקלה: -${ftb})` : lang === 'ar' ? ` (رمز فرعي: -${ftb})` : ` (Failure Type Byte: -${ftb})`) : '';
      return {
        code: rawCode,
        known: true,
        category: prof.cat,
        severity: prof.severity,
        title,
        meaning: `${sys}${ftbNote}. ${enT}.`,
        drive: L.drive,
        causes: L.causes.map(([name, likelihood]) => ({ name, likelihood })),
        steps: L.steps.map(([title, detail, tools]) => ({ title, detail, tools })),
        pro: L.pro
      };
    }

    // Universal SAE J2012 decoder for any valid code not in our curated list
    const letter = code[0];
    const originDigit = code[1];
    const subDigit = code[2];
    const sys = SYS_MAP[letter]?.[lang] || letter;
    const isGeneric = originDigit === '0' || originDigit === '2';
    const originText = isGeneric
      ? ({ he: 'קוד תקני בינלאומי (SAE/ISO Generic)', ar: 'رمز قياسي دولي (Generic)', en: 'Standard Generic Code (SAE/ISO)' }[lang])
      : ({ he: 'קוד ספציפי ליצרן הרכב (OEM Specific)', ar: 'رمز خاص بالشركة المصنعة (OEM)', en: 'Manufacturer-Specific Code (OEM)' }[lang]);

    let profKey = 'voltage_elec';
    let subText = '';
    if (letter === 'P' && P_SUBSYS[subDigit]) {
      subText = P_SUBSYS[subDigit][lang];
      profKey = P_SUBSYS[subDigit].prof;
    } else if (letter === 'C') {
      profKey = 'abs_wheel';
      subText = { he: 'מערכות ABS / יציבות / היגוי / מתלים', ar: 'أنظمة ABS / الثبات / التوجيه', en: 'ABS / Stability / Steering / Suspension' }[lang];
    } else if (letter === 'B') {
      profKey = 'body_srs';
      subText = { he: 'מערכות תא נוסעים / כריות אוויר / מיזוג / תאורה', ar: 'أنظمة المقصورة / الإيرباق / التكييف', en: 'Cabin / Airbags / HVAC / Body Control' }[lang];
    } else if (letter === 'U') {
      profKey = 'can_network';
      subText = { he: 'רשת תקשורת בין מודולים (CAN / LIN)', ar: 'شبكة الاتصال بين الوحدات (CAN / LIN)', en: 'Inter-module Communication Bus (CAN / LIN)' }[lang];
    }

    const prof = PROFILES[profKey];
    const L = prof[lang] || prof.en;
    const title = lang === 'he'
      ? `קוד ${rawCode} — ${subText}`
      : lang === 'ar'
        ? `الرمز ${rawCode} — ${subText}`
        : `Code ${rawCode} — ${subText}`;
    const meaning = lang === 'he'
      ? `פוענח אוטומטית לפי תקן OBD-II: ${sys} • ${originText} • תת-מערכת: ${subText}. להגדרה מדויקת לדגם ספציפי מומלץ להשתמש בכפתור החיפוש/AI למטה.`
      : lang === 'ar'
        ? `تم فك الرمز وفق معيار OBD-II: ${sys} • ${originText} • النظام الفرعي: ${subText}. للحصول على تعريف خاص بالطراز استخدم البحث أو الذكاء الاصطناعي أدناه.`
        : `Decoded via SAE J2012 OBD-II standard: ${sys} • ${originText} • Subsystem: ${subText}. For exact OEM wording on this model, use Web Search or AI below.`;

    return {
      code: rawCode,
      known: false,
      category: prof.cat,
      severity: prof.severity,
      title,
      meaning,
      drive: L.drive,
      causes: L.causes.map(([name, likelihood]) => ({ name, likelihood })),
      steps: L.steps.map(([title, detail, tools]) => ({ title, detail, tools })),
      pro: L.pro
    };
  }

  // Diagnose 1 or more codes together, returning primary diagnosis + multi-code alerts + all decoded codes
  function diagnoseCodes(codesArr, lang = 'he') {
    const items = codesArr.map(c => diagnoseSingle(c, lang));
    const baseCodes = codesArr.map(c => c.split('-')[0]);

    // Highest severity wins
    const sevRank = { stop: 3, careful: 2, ok: 1 };
    const sorted = [...items].sort((a, b) => (sevRank[b.severity] || 0) - (sevRank[a.severity] || 0));
    const primary = sorted[0];

    // Check correlation rules
    const alerts = CORRELATIONS
      .filter(rule => rule.match(baseCodes))
      .map(rule => rule[lang] || rule.en);

    // Combine title & meaning neatly when multiple codes are entered
    const multiTitle = items.length === 1
      ? primary.title
      : (lang === 'he'
          ? `אבחון משולב (${items.length} קודים): ${primary.title}`
          : lang === 'ar'
            ? `تشخيص مدمج (${items.length} رموز): ${primary.title}`
            : `Combined Diagnosis (${items.length} codes): ${primary.title}`);

    // Deduplicate causes and steps across multiple codes
    const seenC = new Set(), causes = [];
    const seenS = new Set(), steps = [];
    for (const it of sorted) {
      for (const c of it.causes) {
        if (!seenC.has(c.name) && causes.length < 7) { seenC.add(c.name); causes.push(c); }
      }
      for (const s of it.steps) {
        if (!seenS.has(s.title) && steps.length < 7) { seenS.add(s.title); steps.push(s); }
      }
    }

    return {
      title: multiTitle,
      meaning: primary.meaning,
      severity: primary.severity,
      drive: primary.drive,
      causes,
      steps,
      pro: primary.pro,
      alerts,
      breakdown: items.map(it => ({ code: it.code, title: it.title, severity: it.severity, known: it.known })),
      offline: true
    };
  }

  // Diagnose free-text symptom offline
  function diagnoseSymptom(text, lang = 'he') {
    const low = String(text || '').toLowerCase();
    let best = null, bestScore = 0;
    for (const sym of SYMPTOMS) {
      let score = 0;
      for (const k of sym.keys) {
        if (low.includes(k)) score += k.length;
      }
      if (score > bestScore) { bestScore = score; best = sym; }
    }
    if (best) {
      const L = best[lang] || best.en;
      return {
        title: L.title,
        meaning: L.meaning,
        severity: best.severity,
        drive: L.drive,
        causes: L.causes.map(([name, likelihood]) => ({ name, likelihood })),
        steps: L.steps.map(([title, detail, tools]) => ({ title, detail, tools })),
        pro: L.pro,
        suggestedCodes: best.codes,
        alerts: [],
        breakdown: [],
        offline: true
      };
    }

    // Generic mechanic triage checklist when symptom doesn't match specific keywords
    const G = {
      he: {
        title: 'אבחון ראשוני לפי תיאור לקוח',
        meaning: 'התיאור נשמר בכרטיס העבודה. בצעו סריקת מערכות מלאה ואימות תסמין בנסיעת מבחן.',
        drive: 'אם יש רעש מתכתי חריג, נורה אדומה, איבוד בלמים או התחממות — אין להמשיך לנסוע.',
        causes: [['תקלה חשמלית / חיישן עם קוד שמור במחשב', 'high'], ['בלאי מכני או דליפת נוזלים/אוויר', 'medium'], ['תקלה שמופיעה רק בטמפ\' מסוימת או בעומס', 'medium']],
        steps: [
          ['סריקת כל המודולים (Full System Scan)', 'סרקו מנוע, גיר, ABS, BCM ו-SRS — קודים ב-Pending או History נותנים כיוון מיידי.', 'סורק OBD'],
          ['שחזור התסמין (Verify Complaint)', 'אמתו מתי בדיוק קורה: קר/חם, סרק/האצה, בלימה, פנייה או כביש משובש.', 'נסיעת מבחן'],
          ['בדיקה ויזואלית ומפלסים', 'בדקו שמן מנוע, נוזל קירור, בלמים, רצועות, נזילות ומתח מצבר.', 'בדיקה חזותית / מולטימטר']
        ],
        pro: 'להעמקה נוספת לדגם הרכב הספציפי, השתמשו בכפתור חיפוש Google או העתקת פרומפט AI למטה.'
      },
      ar: {
        title: 'تشخيص أولي حسب وصف العميل',
        meaning: 'تم حفظ الوصف في بطاقة العمل. قم بفحص شامل لجميع الأنظمة والتحقق من العطل.',
        drive: 'توقف فورًا في حال وجود صوت معدني قوي أو لمبة حمراء أو سخونة.',
        causes: [['عطل إلكتروني أو حساس مسجل بالكمبيوتر', 'high'], ['تآكل ميكانيكي أو تسريب سوائل/هواء', 'medium'], ['عطل يظهر تحت حمل أو حرارة معينة', 'medium']],
        steps: [
          ['فحص شامل لجميع الوحدات', 'افحص المحرك والقير وABS وBCM.', 'جهاز OBD'],
          ['تكرار العطل والتحقق منه', 'حدد متى يحدث: بارد/ساخن، تسارع/فرملة.', 'تجربة قيادة'],
          ['فحص نظري للسوائل والبطارية', 'تحقق من الزيوت والماء والسيور والبطارية.', 'فحص نظري']
        ],
        pro: 'استخدم زر البحث في جوجل أو الذكاء الاصطناعي أدناه لمزيد من التفاصيل.'
      },
      en: {
        title: 'Initial Workshop Triage from Description',
        meaning: 'Customer complaint logged. Perform a full-vehicle scan and verify the symptom directly.',
        drive: 'Do not drive if there is severe metallic noise, red warning lights, brake loss, or overheating.',
        causes: [['Stored/pending electronic fault code', 'high'], ['Mechanical wear or fluid/air leak', 'medium'], ['Temperature- or load-dependent intermittent issue', 'medium']],
        steps: [
          ['Run a Full System Scan', 'Check ECM, TCM, ABS, BCM & SRS — including Pending and Freeze Frame data.', 'OBD Scanner'],
          ['Verify the Customer Complaint', 'Confirm exact conditions: cold vs warm, idle vs accel, braking, turning, or bumps.', 'Road test'],
          ['Basic Visual & Fluid Check', 'Inspect oil, coolant, brake fluid, belts, leaks, and battery voltage.', 'Visual / Multimeter']
        ],
        pro: 'Use the Google Search or AI Deep-Dive options below for vehicle-specific bulletins.'
      }
    }[lang];

    return {
      ...G,
      severity: 'careful',
      causes: G.causes.map(([name, likelihood]) => ({ name, likelihood })),
      steps: G.steps.map(([title, detail, tools]) => ({ title, detail, tools })),
      alerts: [],
      breakdown: [],
      offline: true
    };
  }

  // Fast autocomplete search across code + Hebrew/Arabic/English descriptions
  function searchCatalog(query, lang = 'he', limit = 8) {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return [];
    const results = [];
    for (const [code, entry] of Object.entries(CODES)) {
      const [, heT, arT, enT] = entry;
      const codeLow = code.toLowerCase();
      const matchCode = codeLow.startsWith(q) ? 3 : codeLow.includes(q) ? 2 : 0;
      const matchText = (heT.toLowerCase().includes(q) || arT.toLowerCase().includes(q) || enT.toLowerCase().includes(q)) ? 1 : 0;
      const score = matchCode || matchText;
      if (score) {
        results.push({
          code,
          title: lang === 'he' ? heT : lang === 'ar' ? arT : enT,
          severity: PROFILES[entry[0]].severity,
          score
        });
      }
    }
    return results.sort((a, b) => b.score - a.score || a.code.localeCompare(b.code)).slice(0, limit);
  }

  // Popular quick-pick codes for mechanics
  const QUICK_CODES = ['P0300', 'P0301', 'P0171', 'P0420', 'P0101', 'P0401', 'P0299', 'P0335', 'P2002', 'P0700', 'P0562', 'U0100'];

  return {
    CODES,
    QUICK_CODES,
    normalizeCodes,
    isValidCode,
    diagnoseSingle,
    diagnoseCodes,
    diagnoseSymptom,
    searchCatalog,
    count: Object.keys(CODES).length
  };
})();
