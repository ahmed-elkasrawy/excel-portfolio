# Ahmed Mohamed Elkasrawy | Portfolio

موقع شخصي مستقل بـ HTML وCSS وJavaScript. لا يحتاج إلى خادم خاص أو تثبيت مكتبات أو عملية بناء. الإنجليزية هي اللغة الافتراضية؛ زر «عربي» يبدّل إلى العربية، ويُحفظ اختيار اللغة والمظهر على نفس المتصفح.

- **معاينة الموقع:** فك ضغط الحزمة، ثم افتح `index.html` في متصفح على الكمبيوتر. لو أردت معاينة عبر خادم محلي، افتح الطرفية داخل المجلد وشغّل `python -m http.server 8000` ثم افتح `http://localhost:8000`. لا تفتح `index.html` من داخل معاينة ملف ZIP. عند فتح الموقع مباشرة، افتح ملفات PDF من زر «فتح الملف» واحفظها من عارض PDF؛ يظهر زر التنزيل المباشر عند تشغيل الموقع عبر HTTP أو HTTPS.
- **تعديل المحتوى:** افتح `guide-ar.html` في المتصفح. كل بيانات الموقع الأساسية في `data/`، والصور والمستندات داخل `assets/`.
- **قبل النشر:** تأكد من الصورة، وروابط التواصل التي ترغب في نشرها، ومن أن المستندات والصور مصرح بمشاركتها. معاينات المشاريع الأربعة رسوم لتخطيط النماذج السابقة، وليست لقطات من ملفات عمل حقيقية. أُرفقت أربعة تقارير PDF وملف معرض الأعمال الكامل تحت `assets/projects/`. الأسماء والأرقام داخل النماذج توضيحية. صور العمل المنفصلة والشهادات لا تزال فارغة.

## Structure

```text
index.html             Site entry point
styles.css             Design, light/dark themes and responsive layouts
preferences.js         Saved theme and language
app.js                 Rendering and interaction
 data/profile.js       Personal information, photo, portfolio PDF, and services
 data/projects.js      Project categories, projects, and work screenshots
 data/skills.js        Skill groups
 data/experience.js    Experience entries
 data/certificates.js  Certificates and courses
 data/socials.js       Contact links
 assets/images/        Profile photo, icon, social preview
 assets/projects/      Project images, workbook/PDF attachments
 assets/certificates/  Certificate files
 assets/fonts/         Local fonts and licenses
 guide-ar.html     Arabic owner’s guide
```
