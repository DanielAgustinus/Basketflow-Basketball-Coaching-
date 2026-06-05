# BasketFlow 🏀

**Basketball Team Management App** — Aplikasi manajemen tim basket untuk pelatih, kapten, dan pemain.

## Cara Menjalankan

### Prasyarat
Install **Node.js** (versi 18 atau lebih baru) dari: https://nodejs.org

### Setup & Jalankan

```bash
# Masuk ke folder
cd basketflow

# Install dependencies (hanya sekali)
npm install

# Jalankan development server
npm run dev
```

Buka browser ke **http://localhost:3000**

---

## Demo Login

| Role | Akun Demo |
|------|-----------|
| 🏆 Head Coach | Klik "Coach" |
| ⭐ Captain | Klik "Captain" |
| 🏀 Player | Klik "Player" |

Atau login dengan Google/Apple (simulasi, redirect ke demo Coach).

---

## Fitur Lengkap

### Autentikasi
- Login / Register dengan email & password
- Google & Apple Sign In (UI)
- 5 role: Head Coach, Assistant Coach, Captain, Player, Manager
- Invite anggota via kode (GARUDA-2026-X9K) atau link
- Demo accounts untuk testing cepat

### Dashboard
- Statistik tim (task completion, kehadiran, produktivitas mingguan)
- Jadwal latihan & pertandingan berikutnya
- Tugas hari ini
- Grafik aktivitas mingguan
- Ringkasan kehadiran per pemain
- Pengumuman tim
- Kutipan motivasi basket harian

### Smart Todo List (Task Board)
- Tampilan Kanban (drag & drop antar kolom)
- Tampilan List/Table
- Search real-time
- Filter priority & kategori
- Create/Edit/Delete task
- Assign ke pemain (multi-select)
- Priority: Low / Medium / High / Urgent
- Deadline + status tracking
- **Recurring task**: Daily / Weekly / Monthly
- **Reminder**: 1 jam / 3 jam / 1 hari / 3 hari sebelum deadline
- **Checklist/Subtask** dengan progress bar
- **Custom Tags** (#defense, #teamplay, dll.)
- **Upload Attachment**: Video, PDF, Gambar

### Training Hub
- Shooting Tracker (FG%, 3P%, Free Throw)
- Sprint Timing (30m)
- Vertical Jump Chart
- Drill Tracker dengan progress
- Match Preparation Checklist
- Tactical Playbook Notes
- AI Training Tips
- Player Self-Evaluation Form

### Analytics & Statistik
- Weekly Productivity Chart
- Task Status Pie Chart
- Monthly Attendance Bar Chart
- Player Skill Radar Chart
- Individual Player Dashboard

### Team Management
- Daftar anggota dengan kartu profil
- Filter by role & posisi
- Modal profil detail pemain
- Invite via code/link/email

### Schedule
- Tampilan List & Kalender
- Add event (Practice / Match)
- Detail event dengan konfirmasi kehadiran

### Profile
- Edit profil pribadi
- Achievements / Badge
- Notification preferences
- App settings (dark mode, bahasa)

---

## Tech Stack

- **React 18** + Vite
- **Tailwind CSS** (dark theme)
- **Framer Motion** (animasi)
- **Zustand** (state management + localStorage persistence)
- **Recharts** (grafik)
- **@hello-pangea/dnd** (drag & drop kanban)
- **date-fns** (date utilities)
- **Lucide React** (icons)

---

## Struktur Folder

```
src/
├── App.jsx                  # Router utama
├── main.jsx                 # Entry point
├── index.css                # Global styles + Tailwind
├── store/
│   └── useStore.js          # Zustand store (auth, tasks, data)
├── data/
│   └── mockData.js          # Data awal (tim, jadwal, tugas)
├── pages/
│   ├── AuthPage.jsx         # Login & Register
│   ├── DashboardPage.jsx    # Dashboard utama
│   ├── TasksPage.jsx        # Todo/Task Board
│   ├── TrainingPage.jsx     # Training Hub
│   ├── AnalyticsPage.jsx    # Statistik & Grafik
│   ├── TeamPage.jsx         # Manajemen Tim
│   ├── SchedulePage.jsx     # Jadwal
│   └── ProfilePage.jsx      # Profil & Pengaturan
└── components/
    ├── layout/
    │   ├── Layout.jsx       # Shell layout
    │   ├── Sidebar.jsx      # Navigasi sidebar
    │   └── Navbar.jsx       # Top navbar
    └── ui/
        ├── Avatar.jsx       # Komponen avatar
        ├── Badge.jsx        # Priority/Role badges
        └── Modal.jsx        # Modal dialog
```
