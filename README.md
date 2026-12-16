# TableHouse — Project Prep 1

هيكل مشروع المطعم، بحسب مرحلة التحضير في درس 13 ديسمبر 2026:
https://www.youtube.com/watch?v=seImWB_uC-0

## المنجز في هذه المرحلة

- إنشاء React بواسطة Vite في `frontend/`.
- تثبيت React Router DOM وAxios وBootstrap، واستيراد Bootstrap في `main.jsx`.
- إنشاء مجلدات `components/` و`pages/` و`services/` و`assets/` داخل `src/`.
- إنشاء ستة ملفات صفحات تناسب مشروع المطعم: `Home.jsx` و`Login.jsx` و`Register.jsx` و`Menu.jsx` و`Reserve.jsx` و`Reservations.jsx`.
- إنشاء `NavBar.jsx` و`Footer.jsx` و`MenuCard.jsx`؛ بطاقة الطبق تقابل ProductCard في مثال المتجر.
- إنشاء `backend/` وفيه `server.js` و`db.js` و`.env`، وإعداد أوامر تشغيل السيرفر.
- تثبيت Express وcors وdotenv وpg وbcrypt وjsonwebtoken.
- تهيئة Git محليًا واستثناء node_modules و.env من التتبع.

ملفات الصفحات والمكونات والباك إند فارغة عمدًا مثل مرحلة إنشاء الملفات في الدرس. صفحة التشغيل هي صفحة Vite الأصلية؛ لم يُنفّذ تسجيل الدخول أو الحجز أو اتصال قاعدة البيانات بعد.

## التشغيل

افتح Terminal داخل VS Code:

```powershell
cd frontend
npm.cmd run dev
```

عند نقل المشروع لجهاز آخر، نفّذ `npm.cmd install` داخل frontend، ثم داخل backend كل على حدة. لا تنفّذ npm install في المجلد الرئيسي.

## الواجب الذي ذكره الأستاذ للدرس القادم

بناء Home وLogin وRegister، مع NavBar وFooter وMenuCard. استخدم مصفوفة محلية للأطباق أولًا ثم map لعرض البطاقات. تبقى قاعدة البيانات والباك إند للدروس اللاحقة.

## ملاحظات المطابقة

هذه نسخة من مرحلة التحضير مكيّفة للمطعم وليست نسخًا حرفيًا لكود مرئي في الفيديو. قوالب Vite وإصدارات المكتبات قد تختلف مع وقت التثبيت. ملفا index.css وApp.css فارغان لتلصق فيهما كود الأستاذ الأصلي؛ نص CSS الذي أرسله الأستاذ في محادثة الدرس غير متاح ضمن نص الفيديو المستخرج، لذلك لم نضع كودًا بديلًا من عندنا.

استُخدم مساعد AI لتجهيز هذا الهيكل والإعدادات؛ راجع سياسة استخدام AI في دليل المعهد قبل التسليم.
