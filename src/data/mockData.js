import { addDays, subDays, format } from 'date-fns'

const today = new Date()

export const QUOTES = [
  { text: "Hard work beats talent when talent doesn't work hard.", author: "Tim Notke" },
  { text: "Champions aren't made in gyms. Champions are made from something deep inside them.", author: "Muhammad Ali" },
  { text: "You can't put a limit on anything. The more you dream, the farther you get.", author: "Michael Phelps" },
  { text: "The only way to prove you are a good sport is to lose.", author: "Ernie Banks" },
  { text: "You have to expect things of yourself before you can do them.", author: "Michael Jordan" },
  { text: "Excellence is not a singular act but a habit. You are what you do repeatedly.", author: "Shaquille O'Neal" },
  { text: "I've missed more than 9000 shots in my career. I've failed over and over again. That is why I succeed.", author: "Michael Jordan" },
  { text: "Talent wins games, but teamwork and intelligence win championships.", author: "Michael Jordan" },
]

export const TEAM_MEMBERS = [
  { id: 1, name: 'Coach Reza Pratama', role: 'coach', number: null, position: 'Head Coach', avatar: 'RP', color: 'purple', attendance: 98, tasksCompleted: 45, joinDate: '2022-08-01' },
  { id: 2, name: 'Farhan Akbar', role: 'captain', number: 7, position: 'Point Guard', avatar: 'FA', color: 'orange', attendance: 96, tasksCompleted: 38, joinDate: '2022-09-01' },
  { id: 3, name: 'Dimas Surya', role: 'player', number: 11, position: 'Shooting Guard', avatar: 'DS', color: 'blue', attendance: 88, tasksCompleted: 29, joinDate: '2023-01-15' },
  { id: 4, name: 'Kevin Santoso', role: 'player', number: 23, position: 'Small Forward', avatar: 'KS', color: 'green', attendance: 92, tasksCompleted: 31, joinDate: '2023-01-15' },
  { id: 5, name: 'Bagas Wicaksono', role: 'player', number: 15, position: 'Power Forward', avatar: 'BW', color: 'blue', attendance: 85, tasksCompleted: 25, joinDate: '2023-02-01' },
  { id: 6, name: 'Rizky Halim', role: 'player', number: 32, position: 'Center', avatar: 'RH', color: 'blue', attendance: 90, tasksCompleted: 28, joinDate: '2023-02-01' },
  { id: 7, name: 'Adi Nugroho', role: 'player', number: 5, position: 'Point Guard', avatar: 'AN', color: 'blue', attendance: 79, tasksCompleted: 22, joinDate: '2023-03-10' },
  { id: 8, name: 'Fauzi Rahman', role: 'player', number: 9, position: 'Shooting Guard', avatar: 'FR', color: 'blue', attendance: 94, tasksCompleted: 33, joinDate: '2023-03-10' },
  { id: 9, name: 'Gilang Putra', role: 'assistant_coach', number: null, position: 'Assistant Coach', avatar: 'GP', color: 'purple', attendance: 97, tasksCompleted: 40, joinDate: '2022-09-01' },
  { id: 10, name: 'Hendra Kusuma', role: 'manager', number: null, position: 'Team Manager', avatar: 'HK', color: 'green', attendance: 95, tasksCompleted: 42, joinDate: '2022-08-15' },
]

export const SCHEDULES = [
  {
    id: 1, type: 'practice',
    title: 'Morning Practice — Ball Handling',
    date: format(addDays(today, 1), 'yyyy-MM-dd'),
    time: '07:00', duration: 120,
    location: 'GOR Gelora Sport Hall',
    description: 'Focus on dribbling drills and ball handling under pressure. Bring full gear.',
    attendees: [1,2,3,4,5,6,7,8,9],
    confirmed: [1,2,3,4,5,6,8,9],
  },
  {
    id: 2, type: 'match',
    title: 'Friendly Match vs SMA Bintang',
    date: format(addDays(today, 3), 'yyyy-MM-dd'),
    time: '15:00', duration: 90,
    location: 'GOR Bintang Arena',
    description: 'Friendly pre-season match. Dress in team jersey #1.',
    attendees: [1,2,3,4,5,6,7,8,9,10],
    confirmed: [1,2,3,4,5,6,7,8,9,10],
    opponent: 'SMA Bintang',
  },
  {
    id: 3, type: 'practice',
    title: 'Shooting Drill Session',
    date: format(addDays(today, 5), 'yyyy-MM-dd'),
    time: '16:00', duration: 90,
    location: 'GOR Gelora Sport Hall',
    description: '3-point and mid-range shooting practice. Minimum 200 shots each.',
    attendees: [1,2,3,4,5,6,7,8],
    confirmed: [1,2,3,5,8],
  },
  {
    id: 4, type: 'match',
    title: 'Liga Pelajar 2026 — Round 1',
    date: format(addDays(today, 8), 'yyyy-MM-dd'),
    time: '10:00', duration: 90,
    location: 'DBL Arena Surabaya',
    description: 'Official league match. MANDATORY attendance.',
    attendees: [1,2,3,4,5,6,7,8,9,10],
    confirmed: [1,2,3,4,5,6,7,8,9,10],
    opponent: 'SMA Nusantara',
  },
  {
    id: 5, type: 'practice',
    title: 'Defense & Teamplay',
    date: format(subDays(today, 2), 'yyyy-MM-dd'),
    time: '07:00', duration: 120,
    location: 'GOR Gelora Sport Hall',
    description: 'Zone defense patterns and help defense coordination.',
    attendees: [1,2,3,4,5,6,7,8],
    confirmed: [1,2,3,4,5,7,8],
  },
]

export const ANNOUNCEMENTS = [
  {
    id: 1,
    title: 'Jersey Baru Sudah Tiba!',
    body: 'Jersey musim 2026 sudah tersedia. Ambil di meja Coach Reza setelah latihan besok. Pastikan nomor punggung sudah sesuai.',
    author: 'Coach Reza Pratama',
    role: 'coach',
    timestamp: subDays(today, 0).toISOString(),
    pinned: true,
    emoji: '🧡',
  },
  {
    id: 2,
    title: 'Perubahan Jadwal Latihan Minggu Ini',
    body: 'Latihan Kamis dipindah ke Jumat pukul 15.00 karena GOR dipakai acara. Harap konfirmasi kehadiran.',
    author: 'Coach Reza Pratama',
    role: 'coach',
    timestamp: subDays(today, 1).toISOString(),
    pinned: false,
    emoji: '📅',
  },
  {
    id: 3,
    title: 'Video Analisis Pertandingan Tersedia',
    body: 'Video analisis pertandingan lawan SMA Nusantara sudah diupload di grup. Tonton sebelum latihan Jumat!',
    author: 'Gilang Putra',
    role: 'assistant_coach',
    timestamp: subDays(today, 2).toISOString(),
    pinned: false,
    emoji: '🎬',
  },
]

export const INITIAL_TASKS = [
  {
    id: 't1', title: 'Shooting drill — 200 attempts',
    description: 'Complete 200 shooting attempts: 100 mid-range, 60 three-pointers, 40 free throws. Log results in the app.',
    status: 'todo', priority: 'high',
    category: 'shooting', assignedTo: [3, 4, 5],
    deadline: format(addDays(today, 2), 'yyyy-MM-dd'),
    createdBy: 1, createdAt: subDays(today, 1).toISOString(),
    subtasks: [
      { id: 'st1', text: '100 mid-range shots', done: false },
      { id: 'st2', text: '60 three-pointers', done: false },
      { id: 'st3', text: '40 free throws', done: true },
    ],
    tags: ['shooting'], attachments: [],
  },
  {
    id: 't2', title: 'Watch defensive tape — Zone D vs SMA Bintang',
    description: 'Review 30 mins of zone defense footage from last game and note 3 improvements.',
    status: 'in_progress', priority: 'urgent',
    category: 'defense', assignedTo: [2, 3, 4, 5, 6, 7, 8],
    deadline: format(addDays(today, 1), 'yyyy-MM-dd'),
    createdBy: 1, createdAt: subDays(today, 2).toISOString(),
    subtasks: [
      { id: 'st4', text: 'Watch full video', done: true },
      { id: 'st5', text: 'Note 3 improvements', done: false },
      { id: 'st6', text: 'Share notes with coach', done: false },
    ],
    tags: ['defense', 'teamplay'], attachments: [],
  },
  {
    id: 't3', title: 'Complete conditioning circuit × 3',
    description: '3 rounds: 10 sprints, 20 squats, 15 pushups, 30-second plank. Record time.',
    status: 'todo', priority: 'medium',
    category: 'conditioning', assignedTo: [3, 4, 5, 6, 7, 8],
    deadline: format(addDays(today, 3), 'yyyy-MM-dd'),
    createdBy: 9, createdAt: subDays(today, 1).toISOString(),
    subtasks: [
      { id: 'st7', text: 'Round 1', done: false },
      { id: 'st8', text: 'Round 2', done: false },
      { id: 'st9', text: 'Round 3', done: false },
    ],
    tags: ['conditioning'], attachments: [],
  },
  {
    id: 't4', title: 'Nutrition log — week 3',
    description: 'Track all meals and hydration for the week. Use the nutrition sheet template.',
    status: 'in_progress', priority: 'low',
    category: 'nutrition', assignedTo: [2, 3, 4, 5, 6, 7, 8],
    deadline: format(addDays(today, 6), 'yyyy-MM-dd'),
    createdBy: 1, createdAt: subDays(today, 3).toISOString(),
    subtasks: [
      { id: 'st10', text: 'Monday log', done: true },
      { id: 'st11', text: 'Tuesday log', done: true },
      { id: 'st12', text: 'Wednesday log', done: false },
    ],
    tags: ['nutrition'], attachments: [],
  },
  {
    id: 't5', title: 'Submit player evaluation form',
    description: 'Complete self-evaluation form before Friday. Be honest about strengths and areas to improve.',
    status: 'done', priority: 'high',
    category: 'teamplay', assignedTo: [3, 4, 5, 6, 7, 8],
    deadline: format(subDays(today, 1), 'yyyy-MM-dd'),
    createdBy: 1, createdAt: subDays(today, 5).toISOString(),
    subtasks: [],
    tags: [], attachments: [],
  },
  {
    id: 't6', title: 'Dribbling challenge — cone drill x5',
    description: 'Complete the full cone dribbling circuit 5 times. Target: under 12 seconds each.',
    status: 'done', priority: 'medium',
    category: 'shooting', assignedTo: [2, 3, 7],
    deadline: format(subDays(today, 1), 'yyyy-MM-dd'),
    createdBy: 9, createdAt: subDays(today, 4).toISOString(),
    subtasks: [
      { id: 'st13', text: 'Run 1', done: true },
      { id: 'st14', text: 'Run 2', done: true },
      { id: 'st15', text: 'Run 3', done: true },
    ],
    tags: [], attachments: [],
  },
  {
    id: 't7', title: 'Review playbook — Fast Break Plays',
    description: 'Study the 3 new fast break plays added to the playbook. Know your role in each.',
    status: 'todo', priority: 'high',
    category: 'teamplay', assignedTo: [2, 3, 4, 5, 6, 7, 8],
    deadline: format(addDays(today, 4), 'yyyy-MM-dd'),
    createdBy: 1, createdAt: subDays(today, 0).toISOString(),
    subtasks: [
      { id: 'st16', text: 'Play A — Transition 3', done: false },
      { id: 'st17', text: 'Play B — Corner Kick Out', done: false },
      { id: 'st18', text: 'Play C — Lob Alley-Oop', done: false },
    ],
    tags: ['teamplay'], attachments: [],
  },
  {
    id: 't8', title: 'Recovery — ice bath + stretch session',
    description: 'Post-match recovery protocol: 10 min ice bath + 20 min guided stretch.',
    status: 'todo', priority: 'medium',
    category: 'recovery', assignedTo: [2, 3, 4, 5, 6, 7, 8],
    deadline: format(addDays(today, 4), 'yyyy-MM-dd'),
    createdBy: 1, createdAt: subDays(today, 0).toISOString(),
    subtasks: [],
    tags: ['recovery'], attachments: [],
  },
]

export const SHOOTING_LOGS = [
  { date: format(subDays(today, 6), 'yyyy-MM-dd'), attempts: 150, made: 87, threes: 40, freeThrows: 38 },
  { date: format(subDays(today, 5), 'yyyy-MM-dd'), attempts: 200, made: 118, threes: 55, freeThrows: 40 },
  { date: format(subDays(today, 4), 'yyyy-MM-dd'), attempts: 120, made: 74, threes: 30, freeThrows: 35 },
  { date: format(subDays(today, 3), 'yyyy-MM-dd'), attempts: 180, made: 108, threes: 48, freeThrows: 38 },
  { date: format(subDays(today, 2), 'yyyy-MM-dd'), attempts: 220, made: 139, threes: 62, freeThrows: 41 },
  { date: format(subDays(today, 1), 'yyyy-MM-dd'), attempts: 160, made: 100, threes: 44, freeThrows: 39 },
  { date: format(today, 'yyyy-MM-dd'), attempts: 100, made: 65, threes: 28, freeThrows: 33 },
]

export const WEEKLY_PRODUCTIVITY = [
  { day: 'Mon', completed: 8, total: 10, attendance: 9 },
  { day: 'Tue', completed: 6, total: 9, attendance: 8 },
  { day: 'Wed', completed: 9, total: 10, attendance: 10 },
  { day: 'Thu', completed: 7, total: 8, attendance: 8 },
  { day: 'Fri', completed: 10, total: 11, attendance: 9 },
  { day: 'Sat', completed: 5, total: 6, attendance: 7 },
  { day: 'Sun', completed: 3, total: 4, attendance: 5 },
]

export const MONTHLY_ATTENDANCE = [
  { week: 'W1', present: 92, absent: 8 },
  { week: 'W2', present: 88, absent: 12 },
  { week: 'W3', present: 95, absent: 5 },
  { week: 'W4', present: 90, absent: 10 },
]

export const VERTICAL_LOGS = [
  { date: 'Jan', height: 58 },
  { date: 'Feb', height: 60 },
  { date: 'Mar', height: 61 },
  { date: 'Apr', height: 63 },
  { date: 'May', height: 65 },
  { date: 'Jun', height: 64 },
  { date: 'Jul', height: 67 },
]

export const SPRINT_LOGS = [
  { date: format(subDays(today, 6), 'yyyy-MM-dd'), time: 4.82 },
  { date: format(subDays(today, 5), 'yyyy-MM-dd'), time: 4.75 },
  { date: format(subDays(today, 4), 'yyyy-MM-dd'), time: 4.79 },
  { date: format(subDays(today, 3), 'yyyy-MM-dd'), time: 4.71 },
  { date: format(subDays(today, 2), 'yyyy-MM-dd'), time: 4.68 },
  { date: format(subDays(today, 1), 'yyyy-MM-dd'), time: 4.65 },
  { date: format(today, 'yyyy-MM-dd'), time: 4.62 },
]
