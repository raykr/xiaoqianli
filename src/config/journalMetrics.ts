export interface JournalMetrics {
  year: number;
  impactFactor: number;
  impactFactorSource: string;
  quartiles: {
    category: string;
    quartile: "Q1" | "Q2" | "Q3" | "Q4";
    source: string;
  }[];
  cas?: { year: number; category: string; zone: number; source: string };
}

const jcr2025 = "https://uefiscdi.gov.ro/resource-832709-JCR-2025.iunie-2026.site.pdf";
const ieee2025 = "https://open.ieee.org/wp-content/uploads/IEEE-Title-List-September-2026-CAPES.pdf#page=2";
const casComputerScience = {
  year: 2025,
  category: "Computer Science",
  source: "https://cce.ncepu.edu.cn/xzzx/yjsjx1/7632005045644e61a0d12c7bbeff6204.htm",
};

// CCF catalogue, 7th edition: https://www.ccf.org.cn/Academic_Evaluation/By_category/
export const ccfGrades: Partial<Record<string, "A" | "B" | "C">> = {
  "Pattern Recognition": "B",
  "IEEE Transactions on Dependable and Secure Computing": "A",
  "AAAI Conference on Artificial Intelligence": "A",
  "NeurIPS": "A",
  "ACM Multimedia": "A",
  "IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)": "B",
  "International Conference on Distributed Artificial Intelligence (DAI 2024)": "C",
};

export const journalMetrics: Partial<Record<string, JournalMetrics>> = {
  "IEEE Transactions on Dependable and Secure Computing": {
    year: 2025,
    impactFactor: 6.8,
    impactFactorSource: ieee2025,
    quartiles: [
      { category: "Computer Science, Hardware & Architecture", quartile: "Q1", source: `${jcr2025}#page=158` },
      { category: "Computer Science, Information Systems", quartile: "Q1", source: `${jcr2025}#page=165` },
      { category: "Computer Science, Software Engineering", quartile: "Q1", source: `${jcr2025}#page=186` },
    ],
    cas: { ...casComputerScience, zone: 2 },
  },
  "IEEE Transactions on Automatic Control": {
    year: 2025,
    impactFactor: 7.0,
    impactFactorSource: ieee2025,
    quartiles: [
      { category: "Automation & Control Systems", quartile: "Q1", source: `${jcr2025}#page=46` },
      { category: "Engineering, Electrical & Electronic", quartile: "Q1", source: `${jcr2025}#page=302` },
    ],
    cas: { ...casComputerScience, zone: 2 },
  },
  "IET Control Theory & Applications": {
    year: 2025,
    impactFactor: 2.0,
    impactFactorSource: "https://ietresearch.onlinelibrary.wiley.com/journal/17518652",
    quartiles: [
      { category: "Automation & Control Systems", quartile: "Q3", source: `${jcr2025}#page=46` },
      { category: "Engineering, Electrical & Electronic", quartile: "Q3", source: `${jcr2025}#page=305` },
      { category: "Instruments & Instrumentation", quartile: "Q3", source: `${jcr2025}#page=479` },
    ],
    cas: { ...casComputerScience, zone: 4 },
  },
  "Electronics": {
    year: 2025,
    impactFactor: 2.9,
    impactFactorSource: "https://www.mdpi.com/journal/Electronics/stats",
    quartiles: [
      { category: "Engineering, Electrical & Electronic", quartile: "Q2", source: `${jcr2025}#page=299` },
      { category: "Computer Science, Information Systems", quartile: "Q3", source: `${jcr2025}#page=163` },
      { category: "Physics, Applied", quartile: "Q3", source: `${jcr2025}#page=752` },
    ],
    cas: { ...casComputerScience, zone: 4 },
  },
  "Pattern Recognition": {
    year: 2025,
    impactFactor: 9.1,
    impactFactorSource: "https://www.iit.comillas.edu/publicacion/info_revista/en/949/Pattern_Recognition",
    quartiles: [
      { category: "Computer Science, Artificial Intelligence", quartile: "Q1", source: `${jcr2025}#page=154` },
      { category: "Engineering, Electrical & Electronic", quartile: "Q1", source: `${jcr2025}#page=308` },
    ],
    cas: { ...casComputerScience, zone: 1 },
  },
};
