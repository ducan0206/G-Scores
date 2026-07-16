# G-Scores — Tra cứu & Thống kê điểm thi THPT Quốc gia 2024

Ứng dụng web tra cứu điểm thi, xem thống kê phổ điểm theo từng môn, và xếp hạng
Top 10 thí sinh theo khối thi (A, B, C, D) dựa trên dữ liệu điểm thi THPT Quốc
gia 2024.

🔗 **Live demo**: [gscores-eta.vercel.app](https://gscores-eta.vercel.app)

🔗 **Backend API**: [g-scores-omus.onrender.com](https://g-scores-omus.onrender.com)


| Thành phần | Công nghệ | Nơi deploy |
|---|---|---|
| Frontend | Vite, React, TypeScript, Axios | Vercel |
| Backend | NestJS, Prisma ORM | Render |
| Database | PostgreSQL | Neon |

## Cấu trúc thư mục

```
G-Scores/
├── backend/              # NestJS API
│   ├── prisma/
│   │   ├── schema.prisma
│   │   ├── migrations/
│   │   └── seed.ts       # Script import CSV vào DB
│   ├── src/
│   │   ├── prisma/        # PrismaModule / PrismaService
│   │   ├── student/       # Module tra cứu, thống kê, top group
│   │   └── main.ts
│   ├── prisma.config.ts
│   └── package.json
└── frontend/              # Vite + React SPA
    ├── src/
    │   ├── api/            # axios client + student.api.ts
    │   ├── hooks/          # useAllSubjectStatistics, useTopGroup, ...
    │   ├── pages/          # OverviewPage, LookupPage, ReportPage, TopGroupPage
    │   └── types/
    └── package.json
```

## Tính năng chính

- **Overview**: tổng quan số liệu (tổng thí sinh, số môn, số bài xuất sắc/dưới trung bình) + biểu đồ phổ điểm theo môn
- **Score Lookup**: tra cứu điểm theo số báo danh (SBD)
- **Report**: thống kê chi tiết số lượng thí sinh theo từng mức điểm (Excellent ≥8, Good 6-8, Average 4-6, Below Average <4) cho tất cả các môn
- **Top 10**: bảng xếp hạng 10 thí sinh điểm cao nhất theo khối A/B/C/D

## API Endpoints (Backend)

| Method | Endpoint | Mô tả |
|---|---|---|
| GET | `/students/:sbd` | Lấy thông tin điểm thi theo số báo danh |
| GET | `/students/statistics?subject=<subject>` | Thống kê phổ điểm theo môn |
| GET | `/students/top/:group` | Top 10 thí sinh theo khối (A, B, C, D) |

`subject` nhận các giá trị: `math`, `literature`, `foreignLanguage`, `physics`, `chemistry`, `biology`, `history`, `geography`, `civicEducation`.

## Chạy dự án ở local

### 1. Yêu cầu

- Node.js (khuyến nghị bản LTS)
- PostgreSQL (local hoặc dùng chung Neon instance của dự án)

### 2. Backend

```bash
cd backend
npm install
```

Tạo file `.env` trong thư mục `backend/`:

```env
DATABASE_URL="postgresql://<user>:<password>@<host>/<database>?sslmode=require"
CORS_ORIGIN=http://localhost:5173
PORT=3000
```

Khởi tạo schema và seed dữ liệu:

```bash
npx prisma generate
npx prisma migrate deploy
npx ts-node prisma/seed.ts
```

Chạy backend (watch mode):

```bash
npm run start:dev
```

Backend sẽ chạy tại `http://localhost:3000`.

### 3. Frontend

```bash
cd frontend
npm install
```

Tạo file `.env` trong thư mục `frontend/`:

```env
VITE_API_BASE_URL=http://localhost:3000
```

Chạy frontend:

```bash
npm run dev
```

Frontend sẽ chạy tại `http://localhost:5173`.

## Biến môi trường

### Backend (`backend/.env`)

| Biến | Mô tả | Ví dụ |
|---|---|---|
| `DATABASE_URL` | Connection string PostgreSQL | `postgresql://user:pass@host/db?sslmode=require` |
| `CORS_ORIGIN` | Danh sách origin được phép gọi API (phân cách bằng dấu phẩy nếu nhiều) | `http://localhost:5173,https://gscores-eta.vercel.app` |
| `PORT` | Port chạy server | `3000` (Render tự set khi deploy) |

### Frontend (`frontend/.env`)

| Biến | Mô tả | Ví dụ |
|---|---|---|
| `VITE_API_BASE_URL` | Địa chỉ backend API | `https://g-scores-omus.onrender.com` |

Biến `VITE_*` được nhúng vào code tại **thời điểm build**. Khi thay đổi giá trị trên Vercel, cần **redeploy lại** (không bỏ Build Cache) để thay đổi có hiệu lực.

## Deploy production

### Backend — Render

- **Root Directory**: `backend`
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npx prisma migrate deploy && node dist/src/main`
- **Environment Variables**: `DATABASE_URL`, `CORS_ORIGIN`

### Frontend — Vercel

- **Root Directory**: `frontend`
- **Framework Preset**: Vite (tự nhận diện)
- **Environment Variables**: `VITE_API_BASE_URL` (nhớ tick môi trường **Production**)

### Database — Neon (PostgreSQL)

Seed dữ liệu vào Neon chỉ cần chạy 1 lần từ máy local, nhắm `.env` vào đúng connection string Neon:

```bash
npx ts-node prisma/seed.ts
```

## Ghi chú

- Backend trên gói Free của Render sẽ tự ngắt sau ~15 phút không có traffic; request đầu tiên sau đó có thể mất 30-60 giây để đánh thức lại service.
- File dữ liệu gốc: `dataset/diem_thi_thpt_2024.csv` (điểm thi THPT Quốc gia 2024).