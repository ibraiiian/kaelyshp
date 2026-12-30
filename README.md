# 🛍️ Kaelyshp - Kurator Skincare & Body Care Premium

Website e-commerce untuk produk skincare dan body care dengan admin panel untuk mengelola produk.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![Firebase](https://img.shields.io/badge/Firebase-10.14-orange?style=flat-square&logo=firebase)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-blue?style=flat-square&logo=tailwindcss)

## ✨ Fitur

- 🏠 **Landing Page** - Tampilan modern dengan Hero, Product Section, Rating Section
- 📦 **Product Management** - CRUD produk via Admin Panel
- ⭐ **Rating System** - Sistem ulasan real-time dengan Firebase
- 🔐 **Admin Panel** - Dashboard untuk mengelola produk dan melihat statistik
- 📱 **Responsive Design** - Mendukung semua ukuran layar

---

## ⚠️ Baca Dulu Sebelum Dipakai Beneran

Pengaman admin di proyek ini baru cukup untuk belajar dan demo:

- `NEXT_PUBLIC_ADMIN_PASSWORD` ikut terkirim ke browser, jadi pengunjung bisa menemukannya.
- Contoh Firestore Rules di bawah mengizinkan siapa pun menulis ke `products` dan `ratings`.

Sebelum dipakai untuk toko asli, ganti login admin dengan Firebase Authentication dan batasi izin tulis `products` untuk akun admin. Jangan pakai password yang juga kamu pakai di tempat lain.

---

## 🚀 Instalasi

### Prerequisites

- Node.js 18+ 
- npm atau yarn
- Akun Firebase (gratis)

### 1. Clone Repository

```bash
git clone https://github.com/ibraiiian/kaelyshp.git
cd kaelyshp
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment Variables

Buat file `.env.local` di root project:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Admin Password
NEXT_PUBLIC_ADMIN_PASSWORD=your_admin_password
```

### 4. Jalankan Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

---

## 🔥 Setup Firebase

### Langkah 1: Buat Project Firebase

1. Buka [Firebase Console](https://console.firebase.google.com)
2. Klik **"Create a project"**
3. Masukkan nama project (contoh: `kaelyshp`)
4. Enable/Disable Google Analytics (opsional)
5. Klik **"Create project"**

### Langkah 2: Aktifkan Firestore Database

1. Di sidebar, klik **"Build"** → **"Firestore Database"**
2. Klik **"Create database"**
3. Pilih **"Start in test mode"** (untuk development)
4. Pilih lokasi server (pilih `asia-southeast1` untuk Indonesia)
5. Klik **"Enable"**

### Langkah 3: Setup Firestore Security Rules

1. Di Firestore, klik tab **"Rules"**
2. Untuk development, ganti rules default dengan contoh di bawah. **Jangan dipakai di toko asli**, karena siapa pun bisa mengubah datanya:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Ratings collection
    match /ratings/{document=**} {
      allow read: if true;
      allow write: if true;
    }
    
    // Products collection
    match /products/{document=**} {
      allow read: if true;
      allow write: if true;
    }
  }
}
```

3. Klik **"Publish"**

### Langkah 4: Dapatkan Firebase Config

1. Di Project Overview, klik ikon **gear** ⚙️ → **"Project settings"**
2. Scroll ke bawah ke bagian **"Your apps"**
3. Klik **"</> Web"** untuk menambah web app
4. Masukkan nama app (contoh: `kaelyshp-web`)
5. Copy nilai-nilai config:
   - `apiKey`
   - `authDomain`
   - `projectId`
   - `storageBucket`
   - `messagingSenderId`
   - `appId`
6. Paste ke file `.env.local`

---

## 📁 Struktur Project

```
kaelyshp/
├── public/
│   └── image/           # Gambar produk statis
├── src/
│   ├── app/
│   │   ├── admin/       # Admin panel pages
│   │   │   ├── dashboard/
│   │   │   ├── products/
│   │   │   └── ratings/
│   │   └── page.tsx     # Homepage
│   ├── components/
│   │   ├── admin/       # Admin components
│   │   ├── Hero.tsx
│   │   ├── ProductSection.tsx
│   │   ├── RatingStats.tsx
│   │   └── ...
│   └── lib/
│       └── firebase.ts  # Firebase configuration & functions
├── .env.local           # Environment variables (not committed)
├── next.config.mjs
└── package.json
```

---

## 🔐 Admin Panel

### Akses Admin Panel

- URL: `/admin`
- Password: Sesuai `NEXT_PUBLIC_ADMIN_PASSWORD` di `.env.local`

### Fitur Admin

| Menu | Deskripsi |
|------|-----------|
| Dashboard | Statistik produk dan rating |
| Produk | CRUD produk (tambah, edit, hapus) |
| Ratings | Lihat semua ulasan dari pelanggan |

---

## 🌐 Deployment

### Deploy ke Vercel (Recommended)

1. Push ke GitHub
2. Buka [Vercel](https://vercel.com)
3. Import repository
4. Tambahkan Environment Variables di Vercel dashboard
5. Deploy!

### Build untuk Production

```bash
npm run build
npm start
```

---

## 🛠️ Scripts

| Command | Deskripsi |
|---------|-----------|
| `npm run dev` | Jalankan development server |
| `npm run build` | Build untuk production |
| `npm start` | Jalankan production server |
| `npm run lint` | Jalankan ESLint |

---

## 📝 Environment Variables

| Variable | Deskripsi | Required |
|----------|-----------|----------|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase API Key | ✅ |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase Auth Domain | ✅ |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase Project ID | ✅ |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase Storage Bucket | ✅ |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase Messaging Sender ID | ✅ |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase App ID | ✅ |
| `NEXT_PUBLIC_ADMIN_PASSWORD` | Password admin panel untuk demo, terlihat di browser | ✅ |

---

## 🤝 Contributing

1. Fork repository
2. Buat branch baru (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

---

## 📄 License

MIT License

---

## 👨‍💻 Author

**Ibrahim** - [GitHub](https://github.com/ibraiiian)

---

Made with ❤️ using Next.js and Firebase
