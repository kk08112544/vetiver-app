# 🌱 แอปเรียนรู้ "หญ้าแฝก" (กลุ่ม 5)

เว็บแอปการเรียนรู้เรื่องหญ้าแฝก แปลงจากโปสเตอร์ที่ออกแบบเป็นหน้าจอแอปมือถือ
ให้กลายเป็นแอปจริงที่กดเข้าอ่านแต่ละหัวข้อได้

- **Backend** — NestJS + Prisma ORM (REST API)
- **Frontend** — Quasar Framework (Vue 3) หน้าตาเหมือนแอปในมือถือ
- **Database** — SQLite (ค่าเริ่มต้น รันได้ทันที) เปลี่ยนเป็น PostgreSQL ได้

```
vetiver-app/
├─ backend/     NestJS + Prisma  (พอร์ต 3000)
└─ frontend/    Quasar + Vue 3   (พอร์ต 9000)
```

หัวข้อในแอป (6 เมนู ตามโปสเตอร์): หญ้าแฝกคืออะไร · ประโยชน์ · การเตรียมดิน ·
การปลูก · การดูแลรักษา · การใช้หญ้าแฝก

---

## สิ่งที่ต้องมี
- Node.js 20 ขึ้นไป
- การเชื่อมต่ออินเทอร์เน็ต (ครั้งแรก Prisma จะดาวน์โหลด engine และ npm จะดึงแพ็กเกจ)

---

## 1) รัน Backend (API)

```bash
cd backend
cp .env.example .env        # ตั้งค่า (ค่าเริ่มต้นใช้ SQLite ได้เลย)
npm install
npm run setup               # generate client + สร้างตาราง + ใส่ข้อมูลตัวอย่าง
npm run start:dev           # รันที่ http://localhost:3000/api
```

ทดสอบ API:
- `GET http://localhost:3000/api/topics` — รายการหัวข้อทั้งหมด
- `GET http://localhost:3000/api/topics/benefits` — เนื้อหาหัวข้อเดียว

> หมายเหตุ: คำสั่ง `npm run setup` = `prisma generate && prisma db push && prisma seed`
> หากต้องใช้ migration จริงให้ใช้ `npm run prisma:migrate` แทน `db push`

## 2) รัน Frontend (Quasar)

เปิดอีกหน้าต่าง terminal:

```bash
cd frontend
cp .env.example .env        # ตั้งค่า API_URL (ค่าเริ่มต้นชี้ไป localhost:3000)
npm install
npm install -g @quasar/cli  # ถ้ายังไม่มี Quasar CLI
quasar dev                  # เปิดที่ http://localhost:9000
```

หรือใช้ผ่าน npx โดยไม่ติดตั้ง global:
```bash
npx quasar dev
```

เปิดเบราว์เซอร์ที่ **http://localhost:9000** จะเห็นหน้าจอแบบมือถือ
แตะหัวข้อเพื่ออ่าน และกดปุ่ม 🏠 ด้านล่างเพื่อกลับหน้าหลัก

---

## เปลี่ยนไปใช้ PostgreSQL
1. แก้ `backend/prisma/schema.prisma` → `provider = "postgresql"`
2. แก้ `DATABASE_URL` ใน `backend/.env` เป็น connection string ของ Postgres
3. รัน `npm run prisma:migrate` แล้ว `npm run prisma:seed`

## แก้ไขเนื้อหา
เนื้อหาทั้งหมดอยู่ใน `backend/prisma/seed.ts` — แก้แล้วรัน `npm run prisma:seed`
ข้อมูลจะอัปเดตทันที (seed จะล้างของเดิมแล้วใส่ใหม่)

## โครงสร้าง API
| Method | Path                | คำอธิบาย                  |
|--------|---------------------|---------------------------|
| GET    | `/api/topics`       | รายการหัวข้อ (เมนูหลัก)   |
| GET    | `/api/topics/:slug` | เนื้อหาเต็มของหัวข้อหนึ่ง |
