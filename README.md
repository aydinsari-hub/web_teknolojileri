https://aydinsari-frontend-sqrszwi4x-ders6.vercel.app

# Kampüs Etkinlikleri (Frontend & Backend)

Bu depo, Web Teknolojileri ve Programlama dersi kapsamında geliştirilen **Kampüs Etkinlikleri** projesinin tüm ön yüz (Frontend) ve arka yüz (Backend) kodlarını içermektedir.

- **Frontend:** React + TypeScript + Vite + React Router + Context API (`localhost:5173`)
- **Backend:** Node.js + Express + MongoDB (Mongoose) + JWT Auth REST API (`localhost:3000`)
- **Canlı Yayın:** [https://aydinsari-frontend.vercel.app](https://aydinsari-frontend-sqrszwi4x-ders6.vercel.app)
- **GitHub:** [https://github.com/aydinsari-hub/web_teknolojileri](https://github.com/aydinsari-hub/web_teknolojileri)

---

## 📂 Proje Dizin Yapısı

```text
kampus-etkinlik/
├── frontend/                        # React Kullanıcı Arayüzü (Sprint 6 / Vize)
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/              # Header, Navigation, Footer
│   │   │   ├── events/              # EventCard, EventList, EventFilter, EventDetail
│   │   │   └── forms/               # EventForm (ortak form)
│   │   ├── context/
│   │   │   └── EventsContext.tsx    # Context API durum yönetimi
│   │   ├── pages/                   # 10 Sayfa Bileşeni
│   │   ├── data/events.ts
│   │   ├── types/campus-event.ts
│   │   ├── utils/                   # filter-events, format-date, validate-event
│   │   ├── App.tsx & App.css
│   │   └── main.tsx
│   └── package.json
│
├── backend/                         # Express + MongoDB + JWT REST API (Sprint 7–10)
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # MongoDB (Mongoose) bağlantı modülü
│   │   ├── middleware/
│   │   │   └── auth.js              # JWT Bearer token doğrulama middleware'i
│   │   ├── models/
│   │   │   ├── user-model.js        # User şeması (passwordHash gizleme toJSON)
│   │   │   └── event-model.js       # Event şeması (owner referansı + GG-AA-YYYY)
│   │   ├── utils/
│   │   │   └── date.js              # GG-AA-YYYY tarih ayrıştırma ve biçimlendirme
│   │   ├── data/
│   │   │   └── seed-events.js       # 6 özgün örnek etkinlik (geçmiş + gelecek tarihli)
│   │   ├── controllers/
│   │   │   ├── auth-controller.js   # register, login ve me denetleyicileri
│   │   │   └── event-controller.js  # CRUD, sahiplik (403), arama ve upcoming
│   │   ├── routes/
│   │   │   ├── auth-routes.js       # /auth/register, /auth/login, /auth/me
│   │   │   └── event-routes.js      # /events rotaları (POST/PATCH/DELETE korumalı)
│   │   ├── seed.js                  # Seed kullanıcısı + 6 etkinlik tohumlama scripti
│   │   ├── app.js                   # Express uygulaması, 404 ve hata middleware'i
│   │   └── server.js                # JWT_SECRET kontrolü, DB bağlantısı ve port dinleyici
│   ├── requests/
│   │   ├── kampus-api.json          # Postman test koleksiyonu (27 istek, 52 test)
│   │   └── run-results.json         # Runner / Newman test sonuçları
│   ├── .env.example                 # Örnek ortam değişkenleri
│   ├── .gitignore                   # node_modules ve .env engellemesi
│   ├── package.json
│   └── README.md                    # Backend API sözleşmesi ve kılavuzu
│
├── vercel.json                      # Vercel SPA derleme ve yönlendirme ayarı
├── package.json                     # Kök kısayol komutları
└── README.md                        # Ana proje kılavuzu
```

---

## 🚀 Kurulum ve Çalıştırma

### 1. Frontend (Ön Yüz)
```bash
npm run dev
```

### 2. Backend (Arka Yüz / MongoDB & JWT REST API)
`backend/.env` dosyasına `PORT`, `MONGODB_URI`, `JWT_SECRET` ve `JWT_EXPIRES_IN` bilgilerinizi ekledikten sonra:

```bash
# Veritabanını 1 seed kullanıcısı ve 6 özgün etkinlikle doldurun
npm run backend:seed

# Backend geliştirme sunucusunu başlatın (http://localhost:3000)
npm run backend:dev
```

---

## 📡 Backend REST API Sözleşmesi (Sprint 10)

Tarih formatı tüm etkinlik uç noktalarda `"GG-AA-YYYY"` şeklindedir.

| Yöntem | Uç Nokta | Açıklama | Yetki | Başarılı | Hata |
|---|---|---|---|---|---|
| `POST` | `/auth/register` | Yeni kullanıcı kaydı (bcrypt hash) | Açık | `201 Created` | `400`, `409` |
| `POST` | `/auth/login` | Giriş ve JWT `token` üretimi | Açık | `200 OK` | `401` |
| `GET` | `/auth/me` | Token sahibinin bilgisi | Bearer Token | `200 OK` | `401` |
| `GET` | `/health` | Sağlık kontrolü ve öğrenci no (`2416501056`) | Açık | `200 OK` | — |
| `GET` | `/events` | Etkinlik listesi (`?search=` ve `?category=`) | Açık | `200 OK` | — |
| `GET` | `/events/upcoming` | Bugün ve sonraki etkinlikler | Açık | `200 OK` | — |
| `GET` | `/events/:id` | Tek etkinlik detayı | Açık | `200 OK` | `404` |
| `POST` | `/events` | Yeni etkinlik (`owner` token'dan) | Bearer Token | `201 Created` | `400`, `401` |
| `PATCH` | `/events/:id` | Kısmi güncelleme (sadece sahibi) | Bearer Token + Sahip | `200 OK` | `400`, `401`, `403`, `404` |
| `DELETE` | `/events/:id` | Etkinliği siler (sadece sahibi) | Bearer Token + Sahip | `204 No Content` | `401`, `403`, `404` |

---

## 👨‍💻 Geliştirici Bilgileri

- **Öğrenci:** Aydın Sarı
- **Öğrenci No:** 2416501056
- **Ders:** Web Teknolojileri ve Programlama
- **Dönem:** 2025–2026 Güz
