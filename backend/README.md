# Kampüs Etkinlikleri — Backend API (Sprint 10)

Bu servis, Kampüs Etkinlikleri uygulamasının Node.js, Express, MongoDB (Mongoose) ve JWT kimlik doğrulama ile geliştirilmiş REST API backend sunucusudur.

## Kurulum ve Çalıştırma

Gerekli paketleri yüklemek, veritabanını örnek kullanıcı ve etkinliklerle doldurmak ve sunucuyu başlatmak için `backend` klasöründe:

```bash
# Bağımlılıkları yükleyin
npm install

# Veritabanını 1 seed kullanıcısı ve 6 özgün etkinlik ile doldurun
npm run seed

# Geliştirme modunda başlatın (dosya değişikliklerinde otomatik yeniden başlar)
npm run dev

# Üretim modunda başlatın
npm run start
```

Sunucu varsayılan olarak `http://localhost:3000` adresinde çalışır.

## Ortam Değişkenleri (.env)

Proje ayarları `.env` dosyası üzerinden yapılandırılır. `.env` dosyası gizli olduğu için depoya eklenmez; örnek şablon `.env.example` dosyasında yer almaktadır.

| Değişken | Açıklama | Örnek / Varsayılan |
|---|---|---|
| `PORT` | API sunucusunun dinleyeceği port | `3000` |
| `MONGODB_URI` | MongoDB bağlantı adresi | `mongodb://127.0.0.1:27017/kampus` |
| `JWT_SECRET` | JWT imzalama ve doğrulama gizli anahtarı (zorunlu) | `degistirin-uzun-rastgele-bir-anahtar-yazin` |
| `JWT_EXPIRES_IN` | JWT token geçerlilik süresi | `1h` |
| `CORS_ORIGIN` | Tarayıcıdan izin verilen frontend adresi | `http://localhost:5173` |

Örnek `.env` içeriği:
```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/kampus
JWT_SECRET=uzun-rastgele-gizli-anahtar
JWT_EXPIRES_IN=1h
CORS_ORIGIN=http://localhost:5173
```

## REST API Sözleşmesi

Tüm tarih alanları API istek ve yanıtlarında `"GG-AA-YYYY"` biçimindedir (ör. `"15-10-2026"`). Yazma uç noktaları (`POST`, `PATCH`, `DELETE /events`) `Authorization: Bearer <token>` başlığı gerektirir.

### Kimlik ve Yetki (Auth)

| Yöntem (Method) | Uç Nokta (Endpoint) | Amaç | Yetki | Başarılı Durum Kodu | Hata Durum Kodu |
|---|---|---|---|---|---|
| `POST` | `/auth/register` | Yeni kullanıcı kaydı (`name`, `email`, `password` en az 6 karakter) | Herkese açık | `201 Created` (`_id`, `name`, `email`) | `400`, `409 Conflict` |
| `POST` | `/auth/login` | Kullanıcı girişi ve JWT token üretimi | Herkese açık | `200 OK` (`token`, `user`) | `401 Unauthorized` |
| `GET` | `/auth/me` | Geçerli token sahibinin profil bilgisi | `Bearer <token>` | `200 OK` | `401 Unauthorized` |

### Sağlık Kontrolü ve Etkinlikler (Events)

| Yöntem (Method) | Uç Nokta (Endpoint) | Amaç | Yetki | Başarılı Durum Kodu | Hata Durum Kodu |
|---|---|---|---|---|---|
| `GET` | `/health` | Sunucu sağlık kontrolü ve öğrenci künyesi | Herkese açık | `200 OK` | — |
| `GET` | `/events` | Tüm etkinliklerin listesi (`?search=` & `?category=` destekler) | Herkese açık | `200 OK` | — |
| `GET` | `/events/upcoming` | Bugün ve sonraki etkinlikler (tarihe göre sıralı) | Herkese açık | `200 OK` | — |
| `GET` | `/events/:id` | Belirtilen ID'ye sahip tek etkinliği getirir | Herkese açık | `200 OK` | `404 Not Found` |
| `POST` | `/events` | Yeni etkinlik kaydı oluşturur (`owner` token'dan atanır) | `Bearer <token>` | `201 Created` | `400`, `401` |
| `PATCH` | `/events/:id` | Etkinlikte sadece gönderilen alanları günceller (yalnızca sahibi) | `Bearer <token>` + Sahip | `200 OK` (güncel kayıt) | `400`, `401`, `403`, `404` |
| `DELETE` | `/events/:id` | Etkinliği siler (yalnızca sahibi) | `Bearer <token>` + Sahip | `204 No Content` (gövde yok) | `401`, `403`, `404` |

### Standart Hata Yanıt Formatı

Tüm hata yanıtları standart nesne yapısında döner ve kullanıcı yanıtlarında asla `passwordHash` alanı bulunmaz:

```json
{
  "error": {
    "message": "Event not found"
  }
}
```

## Postman & Newman Testleri

Sprint 10 API test koleksiyonu `requests/kampus-api.json` dosyasında, Newman / Collection Runner test çıktısı ise `requests/run-results.json` dosyasında yer almaktadır.

```bash
newman run requests/kampus-api.json
```
