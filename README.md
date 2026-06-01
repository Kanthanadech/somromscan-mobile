# SomromScan Mobile — เวอร์ชันมือถือ

แอปเวอร์ชันมือถือของ SomromScan v2 MRV Platform ออกแบบ UI/UX เฉพาะหน้าจอมือถือ
(Mobile-first design — bottom navigation, touch-friendly, dark/light mode)

## ความแตกต่างจากเวอร์ชันคอม

- **Bottom Navigation** — แถบเมนูล่างแบบ native app แทน sidebar
- **Mobile Shell** — จำกัดความกว้าง 480px จัดกลางจอ (เหมือนมือถือบน desktop)
- **Bottom Sheets** — modal เลื่อนขึ้นจากล่างแทน popup กลางจอ
- **Touch targets** — ปุ่มขนาดใหญ่ กดง่ายด้วยนิ้ว
- **Stagger animations** — การ์ดทยอยปรากฏแบบ smooth
- **Hero gradients** — การ์ดหลักใช้ gradient สีเขียว

## เนื้อหาเหมือนเวอร์ชันคอมครบทุกหน้า

- หน้าเลือกบทบาท (4 roles)
- Login (auto-fill demo account)
- Farmer Dashboard (KPI + carbon trend chart + recent projects)
- Buyer Marketplace (price chart + project cards + buy sheet)
- VVB Portal (queue + workfile sheet + checklist)
- TGO Dashboard (3 tabs: overview/risk/market)
- Projects List (search + filter chips)
- Project Detail (4 tabs: ข้อมูล/เซนเซอร์/คาร์บอน/ทวนสอบ)
- New Project Form
- Sensors (SomromScan V1 readings)
- Verification (overdue + upcoming)

## วิธีรัน

```bash
npm install
npm run dev
```

เปิด http://localhost:3000 แล้วย่อหน้าจอ browser เป็นขนาดมือถือ
หรือกด F12 → Toggle device toolbar (Ctrl+Shift+M) เลือก iPhone

## บัญชีทดสอบ (รหัสผ่านทุกบัญชี: password123)

- farmer@somromscan.th → Dashboard เกษตรกร
- buyer@ptt.co.th → ตลาดคาร์บอน
- vvb@psu.ac.th → VVB Portal
- tgo@tgo.or.th → TGO Dashboard

## Tech Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS + CSS Variables (theming)
- Recharts (กราฟ)
- Lucide Icons

## Deploy บน Vercel

เหมือนเวอร์ชันคอม — push ขึ้น GitHub แล้ว import ใน Vercel
Root Directory = / (โฟลเดอร์นี้)
