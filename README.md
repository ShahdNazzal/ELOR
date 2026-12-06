# ELOR — موقع الاستوديو

Next.js 16 · React 19 · TypeScript · Tailwind v4 · Motion · React Three Fiber · Lenis

## التشغيل
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## التعديل (كل شيء في مكانين)
- `src/content/site.ts` — اسمك، نبذتك، صورتك (`owner.photo`)، رابط إنستغرام، الموسيقى، نص الدفع، رابط الموقع النهائي (`url`).
- `src/content/projects.ts` — أضف مشروعاً بنسخ العنصر في المصفوفة (title, url, description, image). الصور في `public/images/`.

## الموسيقى
الملف: `public/audio/elor-ambient.mp3` — مقطع أصلي مولَّد برمجياً (`python3 scripts/make-ambient.py`)، بلا حقوق طرف ثالث.
للتبديل: ضع ملفك في `public/audio/` وغيّر `music.src` في `site.ts`. لا يعمل تلقائياً أبداً؛ فقط بعد ضغط المستخدم.

## ملاحظات
- الخطوط محلية (fontsource) بدون طلبات خارجية.
- المشهد ثلاثي الأبعاد يتوقف خارج الشاشة، ويحترم `prefers-reduced-motion`، وله بديل CSS إن لم يتوفر WebGL.
"# ELOR" 



https://elor-studio.elorweb.workers.dev/
