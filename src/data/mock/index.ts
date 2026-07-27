// Shared mock data for the admin surface. Replace with Lovable Cloud queries later.

export const NG_NAMES = [
  "Chioma Adebayo", "Ibrahim Musa", "Fatima Bello", "Emeka Okafor", "Ngozi Uche",
  "Yusuf Aliyu", "Aisha Sani", "Tunde Ogunleye", "Kemi Adeyemi", "Segun Balogun",
  "Halima Garba", "Chidinma Eze", "Olumide Adekunle", "Zainab Yusuf", "Chinedu Obi",
  "Blessing Okon", "Musa Abubakar", "Adaeze Nwosu", "Femi Adesanya", "Rukayat Lawal",
];

export const CLASSES = [
  "JSS 1A", "JSS 1B", "JSS 2A", "JSS 2B", "JSS 3A",
  "SS 1A", "SS 1B", "SS 2A", "SS 2B", "SS 3A", "SS 3B",
];

export const SUBJECTS = [
  "Mathematics", "English", "Physics", "Chemistry", "Biology",
  "Economics", "Government", "Literature", "Geography", "Agriculture",
];

export const TEACHERS = [
  "Mr. Oluwaseun Bello", "Mrs. Amaka Nnamdi", "Mr. Sadiq Umar", "Mrs. Bisi Falana",
  "Mr. Kunle Adebisi", "Dr. Amina Ibrahim", "Mr. Peter Okoro", "Mrs. Grace Adamu",
];

export const enrollmentTrend = [
  { term: "24/25 T1", students: 465 },
  { term: "24/25 T2", students: 482 },
  { term: "24/25 T3", students: 498 },
  { term: "25/26 T1", students: 550 },
];

export const attendanceWeek = [
  { day: "Mon", rate: 96 },
  { day: "Tue", rate: 94 },
  { day: "Wed", rate: 91 },
  { day: "Thu", rate: 95 },
  { day: "Fri", rate: 89 },
];

export const feesCollection = [{ name: "Collected", value: 85 }];

export const profitCompare = [
  { term: "Last", profit: 2.1 },
  { term: "Current", profit: 2.5 },
];

export const genderSplit = [
  { name: "Male", value: 289 },
  { name: "Female", value: 261 },
];

export const ageDistribution = [
  { age: "10-12", count: 145 },
  { age: "13-15", count: 220 },
  { age: "16-18", count: 185 },
];

export const subjectPassRate = SUBJECTS.slice(0, 6).map((s, i) => ({
  subject: s,
  rate: 65 + ((i * 7) % 30),
}));

export const revenueVsExpense = [
  { month: "Sep", revenue: 3.2, expense: 2.1 },
  { month: "Oct", revenue: 2.8, expense: 1.9 },
  { month: "Nov", revenue: 2.2, expense: 1.7 },
  { month: "Dec", revenue: 1.5, expense: 1.2 },
];

export const outstandingAging = [
  { bucket: "0-30", amount: 620 },
  { bucket: "30-60", amount: 480 },
  { bucket: "60+", amount: 350 },
];

export const expenseCategories = [
  { name: "Salaries", value: 3200 },
  { name: "Utilities", value: 480 },
  { name: "Supplies", value: 620 },
  { name: "Maintenance", value: 380 },
  { name: "Other", value: 220 },
];

export const CHART_COLORS = [
  "hsl(var(--primary))",
  "hsl(var(--chart-2, 210 80% 55%))",
  "hsl(var(--chart-3, 30 90% 55%))",
  "hsl(var(--chart-4, 150 60% 45%))",
  "hsl(var(--chart-5, 280 60% 55%))",
];

export const exportCsv = (filename: string, rows: Record<string, unknown>[]) => {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(","),
    ...rows.map((r) => headers.map((h) => JSON.stringify(r[h] ?? "")).join(",")),
  ].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};
