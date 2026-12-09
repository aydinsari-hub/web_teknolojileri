https://aydinsari-frontend-sqrszwi4x-ders6.vercel.app

# Kampüs Etkinlikleri (Frontend & Backend)

Bu depo, Web Teknolojileri ve Programlama dersi kapsamında geliştirilen **Kampüs Etkinlikleri** projesinin tüm ön yüz (Frontend) ve arka yüz (Backend) kodlarını içermektedir.

- **Frontend:** React + TypeScript + Vite + React Router + Axios + Context API (`localhost:5173`)
- **Backend:** Node.js + Express + MongoDB (Mongoose) + JWT Auth REST API (`localhost:3000`)
- **Canlı Yayın:** [https://aydinsari-frontend.vercel.app](https://aydinsari-frontend-sqrszwi4x-ders6.vercel.app)
- **GitHub:** [https://github.com/aydinsari-hub/web_teknolojileri](https://github.com/aydinsari-hub/web_teknolojileri)

---

## 📂 Proje Dizin Yapısı

```text
kampus-etkinlik/
├── frontend/                        # React Kullanıcı Arayüzü (Sprint 11 · Full-Stack)
│   ├── src/
│   │   ├── api/
│   │   │   ├── client.ts            # Ortak Axios istemcisi, Bearer interceptor & hata yardımcısı
│   │   │   ├── auth-service.ts      # register, login, getCurrentUser
│   │   │   └── event-service.ts     # getEvents, getUpcomingEvents, getEventById, create, update, delete
│   │   ├── components/
│   │   │   ├── layout/              # Header, Navigation, Footer, ProtectedRoute
│   │   │   ├── events/              # EventCard, EventList, EventFilter, EventDetail
│   │   │   └── forms/               # EventForm (ortak form, çift tıklama koruması)
│   │   ├── context/
│   │   │   ├── AuthContext.tsx      # Kullanıcı oturumu, localStorage token & /auth/me yenileme
│   │   │   └── EventsContext.tsx    # API tabanlı etkinlik durumu yönetimi
│   │   ├── pages/                   # 10 Sayfa Bileşeni (Yükleniyor / Hata / Boş durumları)
│   │   ├── types/campus-event.ts    # _id, owner, User, EventPayload tipleri
│   │   ├── utils/                   # filter-events, format-date (GG-AA-YYYY <-> YYYY-AA-GG), validate-event
│   │   ├── App.tsx & App.css
│   │   └── main.tsx
│   ├── .env.example                 # VITE_API_BASE_URL şablonu
│   └── package.json
│
├── backend/                         # Express + MongoDB + JWT REST API (Sprint 7–11)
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
│   │   ├── app.js                   # Express uygulaması, CORS_ORIGIN, 404 ve hata middleware'i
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

### 1. Backend (Arka Yüz / MongoDB & JWT REST API)
`backend/.env` dosyasına `PORT`, `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN` ve `CORS_ORIGIN` değerlerini ekledikten sonra:

```bash
# Veritabanını 1 seed kullanıcısı ve 6 özgün etkinlikle doldurun
npm run backend:seed

# Backend sunucusunu başlatın (http://localhost:3000)
npm run backend:dev
```

### 2. Frontend (Ön Yüz / React + Axios)
`frontend/.env` dosyasına `VITE_API_BASE_URL=http://localhost:3000` değerini ekledikten sonra:

```bash
# Frontend geliştirme sunucusunu başlatın (http://localhost:5173)
npm run dev
```

---

## 📡 Backend REST API Sözleşmesi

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
