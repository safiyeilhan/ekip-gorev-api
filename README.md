# ekip-gorev-api

Kucuk ekipler icin gelistirilmis, JSON dosyalariyla calisan bir gorev takip REST API'sidir. Gorevleri, kullanicilari, gorev durumlarini ve kullanicilarin gorevlere atanmasini yonetir.

## Ozellikler

- Gorev olusturma, listeleme, guncelleme ve silme
- Gorevleri `bekleniyor`, `hazirlaniyor` ve `yapildi` durumlarina gore filtreleme
- Gorev panosunu durumlara gore gruplama
- Kullanici olusturma, listeleme, guncelleme ve silme
- Gorevleri kullanicilara atama ve atamayi kaldirma
- Kullaniciya atanmis gorevleri listeleme
- Swagger/OpenAPI arayuzu
- Verilerin `data/` altindaki JSON dosyalariyla saklanmasi

## Gereksinimler

- Node.js
- npm

## Kurulum

```bash
git clone https://github.com/safiyeilhan/ekip-gorev-api.git
cd ekip-gorev-api
npm install
```

## Calistirma

Normal calistirma:

```bash
npm start
```

Dosya degisikliginde otomatik yeniden baslatma:

```bash
npm run dev
```

Varsayilan adres: `http://localhost:3000`

Portu degistirmek icin:

```bash
PORT=4000 npm start
```

## Swagger

API belgelerine tarayicidan erisilebilir:

- Swagger UI: `http://localhost:3000/api-docs`
- OpenAPI JSON: `docs/openapi.json`

## API Endpointleri

### Gorevler

| Metot | Endpoint | Aciklama |
|---|---|---|
| `GET` | `/api/tasks` | Tum gorevleri listeler |
| `GET` | `/api/tasks?status=bekleniyor` | Duruma gore gorevleri filtreler |
| `GET` | `/api/tasks/statuses` | Kullanilabilir durumlari listeler |
| `GET` | `/api/tasks/board` | Gorevleri panoda durumlara gore gruplar |
| `GET` | `/api/tasks/:id` | Tek bir gorevi getirir |
| `POST` | `/api/tasks` | Yeni gorev olusturur |
| `PUT` | `/api/tasks/:id` | Gorevi gunceller |
| `DELETE` | `/api/tasks/:id` | Gorevi ve gorevin atamalarini siler |

### Kullanicilar

| Metot | Endpoint | Aciklama |
|---|---|---|
| `GET` | `/api/users` | Tum kullanicilari listeler |
| `GET` | `/api/users?id=1` | Kullanici id'sine gore filtreler |
| `GET` | `/api/users/:id` | Tek bir kullaniciyi getirir |
| `GET` | `/api/users/:id/tasks` | Kullanicinin gorevlerini listeler |
| `POST` | `/api/users` | Yeni kullanici olusturur |
| `PUT` | `/api/users/:id` | Kullanici adini gunceller |
| `DELETE` | `/api/users/:id` | Kullaniciyi ve atamalarini siler |

### Gorev Atamalari

| Metot | Endpoint | Aciklama |
|---|---|---|
| `GET` | `/api/task-users` | Tum atamalari listeler |
| `GET` | `/api/task-users?taskId=1` | Goreve gore atamalari filtreler |
| `GET` | `/api/task-users?userId=2` | Kullaniciya gore atamalari filtreler |
| `POST` | `/api/task-users` | Gorevi kullaniciya atar |
| `DELETE` | `/api/task-users/:taskId/:userId` | Gorev atamasini kaldirir |

## Kullanim Ornekleri

Gorev olusturma:

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Yemek listesi hazirla",
    "description": "Haftalik menu ve ihtiyac listesi",
    "assignee": "Ayse",
    "status": "bekleniyor",
    "priority": "medium"
  }'
```

Gorev atama:

```bash
curl -X POST http://localhost:3000/api/task-users \
  -H "Content-Type: application/json" \
  -d '{"taskId": 1, "userId": 2}'
```

Kullaniciya ait gorevler:

```bash
curl http://localhost:3000/api/users/2/tasks
```

## Veri Modelleri

### Gorev

```json
{
  "id": 1,
  "title": "Mercimek corbasi yap",
  "description": "Mercimek corbasi hazirla.",
  "assignee": "Ayse",
  "status": "hazirlaniyor",
  "priority": "high",
  "createdAt": "2026-12-05T11:10:00.000Z"
}
```

Desteklenen gorev durumlari:

- `bekleniyor`
- `hazirlaniyor`
- `yapildi`

Desteklenen oncelikler:

- `low`
- `medium`
- `high`

### Kullanici

```json
{
  "id": 1,
  "name": "Safiye"
}
```

### Atama

```json
{
  "taskId": 1,
  "userId": 2
}
```

## Yanit Formati

Basarili ve hatali yanitlar ortak bir yapi kullanir:

```json
{
  "result": true,
  "count": 1,
  "data": {}
}
```

Hata yaniti:

```json
{
  "result": false,
  "count": 0,
  "data": null,
  "error": "Task not found."
}
```

## Veri Depolama

Veriler dogrudan JSON dosyalarinda saklanir:

- `data/tasks.json`
- `data/user.json`
- `data/taskUser.json`

Bu proje ogretici ve hafif kullanim icin tasarlanmistir. Verileri kalici olarak saklayan bir veri tabani degildir.

## Proje Yapisi

```text
ekip-gorev-api/
├── data/          # JSON verileri
├── docs/          # OpenAPI tanimi
├── middleware/    # Gorev dogrulama
├── postman/       # Postman koleksiyonu ve istekleri
├── routes/        # Express router katmani
├── src/           # Uygulama ve sunucu giris noktasi
├── utils/         # JSON depolama ve yardimci fonksiyonlar
└── package.json
```

## Postman

`postman/mutfak-gorev-takip-api.postman_collection.json` dosyasini Postman'e ice aktararak endpointleri test edebilirsiniz.
