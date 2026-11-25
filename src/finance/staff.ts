export interface StaffPay {
  id: string;
  name: string;
  role: string;
  department: string;
  basic: number;
  allowances: number;
  gross: number;
  deductions: number;
  net: number;
}

const FIRST = [
  "Aisha", "Musa", "Fatima", "Ibrahim", "Hauwa", "Suleiman", "Zainab", "Abdulrahman",
  "Maryam", "Yusuf", "Khadija", "Ahmed", "Rukayat", "Nura", "Bilal", "Amina",
  "Sadiq", "Halima", "Tunde", "Chioma", "Emeka", "Ngozi", "Segun", "Kemi",
  "Oluwaseun", "Blessing", "Chinedu", "Adaeze", "Femi", "Zaynab", "Ismail", "Rashid",
  "Safiya", "Abdul", "Hafsat", "Kabir", "Lukman", "Sumayya", "Yakubu", "Nasir",
  "Maryam", "Bello", "Danladi", "Habiba", "Jibril",
];

const LAST = [
  "Bello", "Ibrahim", "Sani", "Yusuf", "Lawal", "Abubakar", "Musa", "Okafor",
  "Adeyemi", "Bello", "Sani", "Umar", "Falana", "Adebisi", "Nnamdi", "Okoro",
];

const ROLES: { role: string; department: string; weight: number }[] = [
  { role: "Principal", department: "Leadership", weight: 3.4 },
  { role: "Vice Principal, Academics", department: "Leadership", weight: 2.6 },
  { role: "Vice Principal, Administration", department: "Leadership", weight: 2.5 },
  { role: "Bursar", department: "Finance", weight: 2.2 },
  { role: "Accountant", department: "Finance", weight: 1.7 },
  { role: "HR Officer", department: "Administration", weight: 1.5 },
  { role: "Admin Officer", department: "Administration", weight: 1.35 },
  { role: "Librarian", department: "Academics", weight: 1.3 },
  { role: "Lab Technician", department: "Science", weight: 1.3 },
  { role: "ICT Officer", department: "Academics", weight: 1.35 },
  { role: "School Nurse", department: "Welfare", weight: 1.3 },
  { role: "Security Lead", department: "Support", weight: 1.1 },
  { role: "Driver", department: "Support", weight: 1.0 },
  { role: "Cleaner", department: "Support", weight: 0.85 },
];

const TEACHER_SUBJECTS = [
  "Mathematics", "English Language", "Basic Science", "Islamic Studies", "Arabic",
  "Social Studies", "Business Studies", "Computer Studies", "Physics", "Chemistry",
  "Biology", "Economics", "Geography", "Literature", "Agricultural Science", "Civic Education",
];

/** Monthly gross payroll. Three months of this (₦9.6m) is what 5010 carries for the term. */
export const PAYROLL_TOTAL_GROSS = 3_200_000;
const HEADCOUNT = 45;

function build(): StaffPay[] {
  const rows: { name: string; role: string; department: string; weight: number; allowances: number }[] = [];

  for (let i = 0; i < HEADCOUNT; i++) {
    let role: string;
    let department: string;
    let weight: number;

    if (i < ROLES.length) {
      ({ role, department, weight } = ROLES[i]);
    } else {
      const subject = TEACHER_SUBJECTS[(i - ROLES.length) % TEACHER_SUBJECTS.length];
      role = `${subject} Teacher`;
      department = "Academics";
      weight = 1.05 + (((i * 7) % 5) * 0.06);
    }

    rows.push({
      name: `${FIRST[i % FIRST.length]} ${LAST[(i * 7) % LAST.length]}`,
      role,
      department,
      weight,
      allowances: 8_000 + (i % 4) * 3_000,
    });
  }

  const allowanceSum = rows.reduce((s, r) => s + r.allowances, 0);
  const basicBudget = PAYROLL_TOTAL_GROSS - allowanceSum;
  const weightSum = rows.reduce((s, r) => s + r.weight, 0);
  const factor = basicBudget / weightSum;

  const staff = rows.map((r, index) => {
    const basic = Math.round((r.weight * factor) / 1000) * 1000;
    const gross = basic + r.allowances;
    const deductions = Math.round((gross * 0.12) / 500) * 500;
    return {
      id: `STF-${String(index + 1).padStart(3, "0")}`,
      name: r.name,
      role: r.role,
      department: r.department,
      basic,
      allowances: r.allowances,
      gross,
      deductions,
      net: gross - deductions,
    };
  });

  // Nudge the principal so the total is exactly the figure posted to the ledger.
  const diff = PAYROLL_TOTAL_GROSS - staff.reduce((s, x) => s + x.gross, 0);
  staff[0].basic += diff;
  staff[0].gross += diff;
  staff[0].net = staff[0].gross - staff[0].deductions;

  return staff;
}

export const STAFF = build();
export const PAYROLL_TOTALS = {
  gross: STAFF.reduce((s, x) => s + x.gross, 0),
  net: STAFF.reduce((s, x) => s + x.net, 0),
  deductions: STAFF.reduce((s, x) => s + x.deductions, 0),
  allowances: STAFF.reduce((s, x) => s + x.allowances, 0),
  headcount: STAFF.length,
  // three monthly runs in the term
  termCost: PAYROLL_TOTAL_GROSS * 3,
};
