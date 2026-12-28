# 📲 מדריך התקנה באנדרואיד — OBD Pro למוסך

האפליקציה מוכנה להתקנה באנדרואיד ב-3 דרכים נוחות (בחרו את הנוחה לכם):

---

## ⭐ דרך 1 — הכי מהירה (דקה אחת, בלי להתקין כלום במחשב!) — PWA

האפליקציה בנויה כ-**PWA מלאה** עם Service Worker לאופליין, אייקון ומסך מלא (בדיוק כמו אפליקציה מהחנות).

1. היכנסו במחשב לאתר החינמי **[https://app.netlify.com/drop](https://app.netlify.com/drop)** (או העלו ל-GitHub Pages / Cloudflare Pages).
2. גררו אל תוך האתר את תיקיית **`www`** שנמצאת כאן (`c:\Users\nisim\Downloads\OBD\www`).
3. תקבלו מיד קישור מאובטח (`https://...netlify.app`).
4. שלחו את הקישור לעצמכם ולעובדי המוסך בוואטסאפ ופתחו אותו ב-**Google Chrome באנדרואיד**.
5. לחצו על הכפתור הירוק **"התקן באנדרואיד"** בראש המסך (או בתפריט `⋮` → **"התקן אפליקציה"**).

✅ **מה מקבלים?**
- אייקון `OBD Pro` על מסך הבית באנדרואיד
- פתיחה במסך מלא (ללא שורת כתובת של דפדפן)
- עבודה **100% אופליין** בתוך המוסך גם בלי קליטה!
- עדכון אוטומטי לכל העובדים כשמעדכנים את הקבצים.

---

## 📦 דרך 2 — קובץ APK אמיתי להתקנה ישירה (ללא התקנות במחשב!)

### אפשרות א' — דרך GitHub Actions (אוטומטי לחלוטין)
1. צרו ריפוזיטורי חדש (אפילו פרטי) ב-[GitHub](https://github.com) והעלו אליו את כל תוכן תיקיית `OBD`.
2. היכנסו ללשונית **Actions** ב-GitHub — תהליך **`Build Android APK (OBD Garage Pro)`** ירוץ אוטומטית (~3 דקות).
3. בסיום, הורידו את קובץ **`OBD-Garage-Pro-APK`** (בתוכו `app-debug.apk`), העבירו לטלפון והתקינו!

### אפשרות ב' — דרך PWABuilder (מתוך הקישור של דרך 1)
1. העתיקו את קישור ה-`https://...` שיצרתם בדרך 1.
2. הדביקו אותו באתר **[https://www.pwabuilder.com](https://www.pwabuilder.com)**.
3. לחצו **Package For Stores → Android → Download Package** ותקבלו קובץ `.apk` מוכן להתקנה באנדרואיד.

---

## 🛠️ דרך 3 — בניית APK מקומית במחשב (Capacitor + Android Studio)

אם תרצו לבנות את ה-APK ישירות על המחשב (דורש Node.js + Java 17 + Android Studio):

```powershell
cd c:\Users\nisim\Downloads\OBD
npm install
npx cap add android
npx cap sync android
cd android
.\gradlew.bat assembleDebug
```

קובץ ה-APK ייווצר בנתיב:
`android\app\build\outputs\apk\debug\app-debug.apk`
