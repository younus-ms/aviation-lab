# مختبر الطيران · Aviation Lab

مئة محطة تفاعلية في الطيران: كل رقم على الشاشة محسوب من المعادلة، وكل رسم مرسوم من نفس الأرقام.
عربي وإنجليزي، ملف واحد، بدون إنترنت.

A hundred interactive aviation stations: every number on screen is computed from the equation, and every drawing is drawn from those same numbers. Arabic and English, one file, fully offline.

![The lab index: a hundred stations across ten categories](screenshot.png)

---

## التشغيل · Running it

افتح `Aviation-Lab.html` بالدبل كليك في أي متصفح حديث (Chrome أو Edge أو Firefox أو Safari). مفيش تثبيت، مفيش سيرفر، مفيش طلبات شبكة وقت التشغيل. الملف الواحد ينفع على فلاشة أو على أي جهاز.

Double-click `Aviation-Lab.html` in any modern browser. No install, no server, no network requests at runtime. The single file travels on a USB stick or any machine.

**اللغة · Language.** زر `EN / عربي` في الشريط العلوي بيبدّل اللغة فورًا. وفي الفهرس زر «اللغة الافتراضية» بيحفظ الاختيار على الجهاز، فيبدأ المختبر باللغة دي في كل مرة.

The `EN / عربي` button switches language instantly. On the index, the “default language” button saves the choice on the device, so the lab opens in that language next time.

---

## إيه اللي جوه المحطة · What a station contains

كل محطة صفحة واحدة فيها:

- **المتغيّرات** — أشرطة تمرير وخيارات (سرعة، ارتفاع، كتلة، زاوية، ريح…). كل حركة بتعيد الحساب والرسم فورًا.
- **الأرقام** — القيم المحسوبة نفسها، مع الوحدة، وكل رقم محدود (مفيش NaN ولا قيم محفوظة).
- **الرسم** — SVG مبني من نفس الأرقام: منحنى، عدّاد، مقطع جناح، خريطة، شاشة PFD، شبكة ممرات…
- **الفكرة** — إيه اللي المحطة بتوضّحه.
- **الحقيقة الفيزيائية** — المعادلة المكتوبة بصيغتها الرياضية.
- **إيه اللي مبسّط هنا** — التبسيط مكتوب جوه المحطة، ومكرّر في `SOURCES.md`.
- **الاستنتاج** — الخلاصة العملية.
- **المراجع** — المرجع اللي المحطة مبنية عليه.

Each station page carries the variables, the computed numbers with units, the drawing built from those numbers, the idea, the physics with its formula, an explicit “what is simplified here” note, the takeaway, and the references. Every station computes a real quantity from real constants; nothing is a canned picture.

![A station: the lift equation drawn from the computed values](screenshot-station.png)

---

## التصنيفات · Categories

| # | التصنيف | Category |
|---|---|---|
| 1–10 | الديناميكا الهوائية | Aerodynamics |
| 11–20 | ميكانيكا الطيران والأداء | Flight mechanics & performance |
| 21–30 | الاتزان والتحكّم | Stability & control |
| 31–40 | الأنظمة والمحرّكات | Systems & powerplant |
| 41–50 | الأجهزة والأفينيونكس | Instruments & avionics |
| 51–60 | الملاحة | Navigation |
| 61–70 | المراقبة الجوية والمجال الجوي | ATC & airspace |
| 71–80 | الطقس | Weather |
| 81–90 | المطارات والتشغيل | Airports & operations |
| 91–100 | السلامة والعوامل البشرية | Safety & human factors |

قائمة المئة محطة بالمتغيّرات: [`docs/stations.md`](docs/stations.md) · The full list with variables: [`docs/stations.md`](docs/stations.md).

---

## شجرة المصدر · Source tree

```
Aviation-Lab.html        الملف المبني (هو اللي يتفتح) · the built single file
src/template.html        القالب والأنماط · shell and styles
src/core.js              اللغة والتنقّل والفهرس وصفحة المحطة والفحص الذاتي
src/viz.js               مكتبة الرسم (SVG، منحنيات، عدّاد، مقطع جناح، PFD) والمختصرات
src/stations/station-NN-*.js   100 ملف، كل محطة في ملفها بتعليقات عربية
build.mjs                يدمج كل ما سبق في ملف واحد
verify.mjs               يشغّل compute() لكل محطة في node ويتحقق من الأرقام
gen-docs.mjs             يولّد docs/stations.md وSOURCES.md من المحطات
shot.sh                  لقطة شاشة حقيقية بكروم بلا واجهة
docs/stations.md         جدول المئة محطة
SOURCES.md               مرجع كل محطة + جدول التبسيط + الثوابت
CODE-GUIDE.ar.md         شرح الكود ملف بملف (عربي)
CODE-GUIDE.en.md         Code guide, file by file (English)
```

البناء والفحص · Build and check:

```sh
node build.mjs     # يبني Aviation-Lab.html
node verify.mjs    # 100 محطة: أرقام محدودة على أطراف كل متغيّر + قيم مرجعية
node gen-docs.mjs  # يعيد توليد الجداول من المحطات
sh shot.sh 18 ar   # لقطة للمحطة 18 بالعربية
```

فحص داخل المتصفح · In-browser self-test: افتح `Aviation-Lab.html?selftest=1` — المختبر يرسم المئة محطة بالعربي والإنجليزي ويكتب تقريرًا (أخطاء، عدد الأشكال، أي نص فيه NaN).

Open `Aviation-Lab.html?selftest=1` and the lab renders all hundred stations in both languages, reporting errors, drawing nodes and any bad text.

---

## الثوابت والمراجع · Constants and references

كل الثوابت الفيزيائية في مكان واحد (`LAB.C` في `src/core.js`): الجاذبية 9.80665 م/ث²، ثابت الغاز 287.05287، الغلاف القياسي ISA، سرعة الصوت، وحدات العقدة والقدم والميل البحري. مرجع كل محطة وكل تبسيط في [`SOURCES.md`](SOURCES.md).

All physical constants live in one place (`LAB.C` in `src/core.js`): gravity 9.80665 m/s², gas constant 287.05287, the ISA atmosphere, the speed of sound, and the knot/foot/nautical-mile units. Every station's reference and simplification is in [`SOURCES.md`](SOURCES.md).

---

## ملاحظة · Note

المختبر أداة تدريب وتعليم، مش بديل عن دليل الطائرة أو اللوائح. الأرقام محسوبة من المعادلات المكتوبة، والتبسيطات مذكورة صراحةً في كل محطة. أي قرار طيران حقيقي يرجع للدليل واللوائح المعتمدة.

The lab is a training and teaching tool, not a substitute for an aircraft manual or the regulations. Numbers are computed from the stated equations, and every simplification is declared in the station. Real flight decisions belong to the approved manual and rules.

الإصدار · Version 1.0.0

---

## التشغيل على لينكس · Running on Linux

```bash
./run.sh        # يقدّم الملف على http://localhost:8000 ويطبع الرابط
```
أو افتح `Aviation-Lab.html` بالنقر المزدوج: نفس الملف يعمل بدون سيرفر وبدون إنترنت.
الخطوات على ويندوز فوق زي ما هي؛ لينكس محتاج بس `python3` (موجود في أي توزيعة).

![تشغيل المعمل على لينكس · the lab running on Linux](screenshot-linux.png)

### ما تم التحقق منه · What was verified

- بُني الملف واتفتح في Chrome (headless) على لينكس في ٢٧ ديسمبر ٢٠٢٦: الصفحة اترسمت، ومفيش أخطاء JavaScript في الـ console.
- `run.sh` اتجرّب على لينكس وقدّم الصفحة برد 200.
- الصورة أعلاه لقطة من التشغيل الفعلي، مش رسم توضيحي.
- لم يُجرَّب على ويندوز في الجولة دي؛ خطوات ويندوز فوق متوثّقة من قبل.

Verified on Linux on 27 December 2026: the file was built and opened in headless Chrome with no JavaScript
console errors, `run.sh` served the page over HTTP (200), and the screenshot above comes from that run. It was
not re-tested on Windows in this pass; the Windows steps above are the earlier documented ones.
