# تطبيق إدارة السانديك (Syndic App)

نظام متكامل لإدارة السانديك (إدارة العمارة / HOA) — تتبع الزبائن، الدفعات، التسليمات، والتقارير.

التطبيق مبني بـ **Next.js 16** و **TypeScript** و **Tailwind CSS** و **shadcn/ui**، ويعتمد على **Firebase Firestore** كقاعدة بيانات سحابية، و **Vercel** للاستضافة.

---

## ✨ المميزات

- 📊 **لوحة تحكم** — إحصائيات شاملة، رسوم بيانية للمدفوعات والتسليمات.
- 👥 **إدارة العملاء** — إضافة، تعديل، حذف، بحث.
- 💵 **إدارة المدفوعات** — تسجيل الدفعات الشهرية، توليد رقم العملية.
- 🚚 **إدارة التسليمات** — تسليم المبالغ للملاك/الأطراف.
- 📜 **سجل التسليمات** — عرض تاريخي مع فلترة.
- 📈 **التقارير** — شهرية، سنوية، حساب عميل، المتأخرين.
- 🔍 **بحث** — بحث سريع بالاسم / الهاتف / رقم الشقة.
- 🌐 **واجهة عربية RTL** بالكامل.

---

## 🛠️ المتطلبات

- Node.js 18.18+ أو Bun
- حساب [Firebase](https://console.firebase.google.com/)
- حساب [GitHub](https://github.com/)
- حساب [Vercel](https://vercel.com/)

---

## 🚀 التشغيل محلياً

### 1. استنساخ المستودع

```bash
git clone https://github.com/<your-username>/syndic-app.git
cd syndic-app
bun install   # أو: npm install / pnpm install
```

### 2. إعداد متغيرات البيئة

انسخ `.env.example` إلى `.env.local` واملأ بيانات Firebase:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

> تجد هذه القيم في: Firebase Console → Project Settings → General → Your apps → SDK setup and configuration.

### 3. تشغيل خادم التطوير

```bash
bun run dev
# أو: npm run dev
```

ثم افتح `http://localhost:3000`.

### 4. بناء الإنتاج

```bash
bun run build
bun run start
```

---

## 🔥 إعداد Firebase

### 1. إنشاء مشروع Firebase

1. اذهب إلى [Firebase Console](https://console.firebase.google.com/).
2. اضغط **Add project** واتبع الخطوات.
3. في **Build → Firestore Database** اضغط **Create database** واختر وضع الإنتاج أو الاختبار.

### 2. تسجيل تطبيق ويب

1. في **Project Settings → General → Your apps** اضغط أيقونة الويب `</>`.
2. أدخل اسم التطبيق، لا تفعّل Hosting.
3. انسخ قيم `firebaseConfig` إلى `.env.local`.

### 3. نشر قواعد الأمان والفهارس

ثبّت Firebase CLI إن لزم:

```bash
npm install -g firebase-tools
firebase login
firebase use --add   # اختر مشروعك
```

ثم انشر:

```bash
firebase deploy --only firestore:rules,firestore:indexes
```

> الملفات جاهزة في المستودع: `firestore.rules`, `firestore.indexes.json`, `firebase.json`.

### 4. (موصى به) تقييد القواعد باستخدام Firebase Auth

القواعد الافتراضية تسمح بالقراءة والكتابة للجميع. لتفعيل المصادقة:
1. فعّل **Authentication → Sign-in method** (مثلاً Email/Password).
2. عدّل `firestore.rules` ليُسمح فقط للمستخدمين المسجلين:

```
allow read, write: if request.auth != null;
```

---

## 🐙 الرفع إلى GitHub

### 1. إنشاء مستودع جديد

1. اذهب إلى [github.com/new](https://github.com/new).
2. أدخل اسماً (مثلاً `syndic-app`)، اختر **Private** أو **Public**.
3. **لا تفعّل** "Add a README" أو ".gitignore" — المستودع يحتوي عليهما مسبقاً.

### 2. ادفع الكود

```bash
git init
git remote add origin https://github.com/<your-username>/syndic-app.git
git branch -M main
git add .
git commit -m "feat: initial syndic app with Firebase + Vercel setup"
git push -u origin main
```

> ⚠️ تأكد أن `.env.local` **غير مضمّن** (موجود في `.gitignore`). لا ترفع أسرار Firebase إلى Git.

---

## ▲ النشر على Vercel

### 1. استيراد المستودع

1. اذهب إلى [vercel.com/new](https://vercel.com/new).
2. اضغط **Import Git Repository** واختر مستودع `syndic-app`.
3. وافق على الصلاحيات إن طُلب.

### 2. إعداد متغيرات البيئة

في صفحة **Configure Project**، افتح **Environment Variables** وأضف كل قيم Firebase:

| Name | Value |
|------|-------|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | `AIza...` |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | `xxx.firebaseapp.com` |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | `xxx` |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | `xxx.appspot.com` |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | `1234567890` |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | `1:1234:web:abcd` |

### 3. إعدادات البناء

- **Framework Preset**: Next.js (يُكشف تلقائياً)
- **Build Command**: `next build` (افتراضي)
- **Output Directory**: `.next` (افتراضي)
- **Install Command**: `bun install` أو `npm install`

### 4. النشر

اضغط **Deploy**. خلال دقيقة ستحصل على رابط مباشر مثل:
`https://syndic-app-xxxx.vercel.app`

كل دفعة إلى فرع `main` ستُطلق نشراً تلقائياً (Preview Deployments لكل PR).

---

## 📁 بنية المشروع

```
syndic-app/
├── src/
│   ├── app/
│   │   ├── api/                 # Next.js Route Handlers
│   │   │   ├── clients/         # GET, POST, PUT, DELETE
│   │   │   ├── payments/
│   │   │   ├── deliveries/
│   │   │   ├── dashboard/       # تجميع إحصائيات
│   │   │   ├── reports/         # monthly/yearly/account/late
│   │   │   └── search/
│   │   ├── globals.css
│   │   ├── layout.tsx           # RTL, Geist font
│   │   └── page.tsx             # الواجهة الرئيسية
│   ├── components/
│   │   ├── syndic/              # مكونات الأعمال
│   │   └── ui/                  # shadcn/ui primitives
│   ├── hooks/
│   ├── lib/
│   │   ├── firebase.ts          # تهيئة Firestore
│   │   ├── types.ts             # أنواع البيانات
│   │   └── utils.ts
├── public/
├── firestore.rules              # قواعد أمان Firestore
├── firestore.indexes.json       # فهارس Firestore
├── firebase.json                # إعدادات Firebase CLI
├── .env.example
├── .env.local                   # (محلي، غير مرفوع)
├── next.config.ts
├── package.json
└── README.md
```

---

## 🔧 الأوامر المتاحة

| الأمر | الوصف |
|------|------|
| `bun run dev` | خادم التطوير على المنفذ 3000 |
| `bun run build` | بناء الإنتاج |
| `bun run start` | تشغيل نسخة الإنتاج بعد البناء |
| `bun run lint` | فحص الكود بـ ESLint |
| `bun run firebase:rules` | نشر قواعد Firestore |
| `bun run firebase:indexes` | نشر فهارس Firestore |

---

## 🔒 ملاحظات الأمان

- `.env.local` يجب أن يبقى محلياً ولا يُرفع إلى Git.
- في Vercel استخدم لوحة التحكم لإضافة متغيرات البيئة.
- راجع `firestore.rules` قبل الإنتاج — القواعد الافتراضية تسمح للجميع بالوصول.
- فعّل **Firebase App Check** لحماية ضد الإساءة.

---

## 📜 الترخيص

مخصص للاستخدام الداخلي — راجع المالك قبل التوزيع.
