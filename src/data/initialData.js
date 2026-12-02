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