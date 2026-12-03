export const initialQuestions = [
  {
    id: 1,
    category: "Matematika",
    question: "Berapakah hasil dari 5 + 7?",
    options: ["10", "11", "12", "13"],
    answer: "12",
  },
  {
    id: 2,
    category: "Bahasa Indonesia",
    question: "Apa antonim dari kata tinggi?",
    options: ["Besar", "Rendah", "Panjang", "Luas"],
    answer: "Rendah",
  },
  {
    id: 3,
    category: "Informatika",
    question: "Apa kepanjangan dari CPU?",
    options: [
      "Central Processing Unit",
      "Computer Personal Unit",
      "Central Program Utility",
      "Control Processing User",
    ],
    answer: "Central Processing Unit",
  },
  {
    id: 4,
    category: "Pengetahuan Umum",
    question: "Apa ibu kota Indonesia?",
    options: ["Bandung", "Surabaya", "Jakarta", "Medan"],
    answer: "Jakarta",
  },
];

export const demoTeacher = {
  name: "Guru EduQuiz",
  email: "guru@edugame.com",
  password: "guru12345",
  role: "guru",
};

export function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

// ... (biarkan initialQuestions, demoTeacher, dan readStorage tetap ada di atas)

export const initialSessions = [
  {
    id: 101,
    title: "Pemanasan Bab 3",
    chapter: "Bab 3 · Barisan dan deret",
    template: "Speed Clash",
    className: "XI IPA 2",
    schedule: "Hari ini, 07.30",
    status: "Berlangsung",
    mode: "Latihan",
    questionCount: 10,
  },
  {
    id: 102,
    title: "Turnamen fungsi",
    chapter: "Bab 2 · Fungsi",
    template: "Rebut Sawah",
    className: "X IPA 1",
    schedule: "Kamis 3 Des, 09.00",
    status: "Terjadwal",
    mode: "Arena",
    questionCount: 15,
  },
  {
    id: 103,
    title: "Remedial Bab 3",
    chapter: "Bab 3 · Barisan dan deret",
    template: "Speed Clash",
    className: "XI IPA 2",
    schedule: "Jumat 4 Des, 10.15",
    status: "Terjadwal",
    mode: "Latihan",
    questionCount: 10,
  },
  {
    id: 104,
    title: "Kuis gerak manusia",
    chapter: "Sistem gerak manusia",
    template: "Speed Clash",
    className: "XI IPA 1",
    schedule: "Senin 30 Nov, 08.00",
    status: "Selesai",
    mode: "Latihan",
    questionCount: 10,
  },
  {
    id: 105,
    title: "Rebut Sawah eksponen",
    chapter: "Bab 1 · Eksponen dan logaritma",
    template: "Rebut Sawah",
    className: "X IPA 1",
    schedule: "Belum dijadwalkan",
    status: "Draf",
    mode: "Arena",
    questionCount: 12,
  },
];