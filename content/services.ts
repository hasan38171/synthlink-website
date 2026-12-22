/** The six services on /services (also the Service JSON-LD). Prices: site.config.ts. */
export type ServiceItem = {
  id: string;
  name: string;
  counted: string;
  featured?: boolean;
  points: string[];
  /** One-sentence summary for JSON-LD and llms.txt. */
  summary: string;
};

export const services: ServiceItem[] = [
  {
    id: "submission-standard",
    name: "Résumé submission · Standard",
    counted: "Per submission",
    points: [
      "Positions matched to your requirement sheet",
      "Core checks on every job",
      "Submitted on the employer's own website",
      "A screenshot of every submission and a student portal",
    ],
    summary:
      "Positions matched to the student's requirement sheet and submitted on the employer's own website, with a screenshot of every submission and a student portal.",
  },
  {
    id: "submission-premium",
    name: "Résumé submission · Premium",
    counted: "Per submission",
    featured: true,
    points: [
      "Everything in Standard",
      "Open to international students, checked before we apply",
      "Direct employers only, one role per company",
      "Posted in the last 24–48 hours, with a daily list of new positions",
    ],
    summary:
      "Everything in Standard, plus roles checked to be open to international students, direct employers only, one role per company, and positions posted in the last 24–48 hours.",
  },
  {
    id: "referral",
    name: "Internal referral",
    counted: "Per agreed referral",
    points: [
      "Employees at the company, contacted for the exact role you applied for",
      "A personal message about that role",
      "We keep going until one agrees",
      "Never charged for messages sent",
    ],
    summary:
      "Employees at the company are contacted with a personal message about the exact role the student applied for, until one agrees to refer the student.",
  },
  {
    id: "ats",
    name: "ATS résumé and cover letter",
    counted: "Per résumé or letter",
    points: [
      "Tailored to each job description",
      "Your own layout and page count kept",
      "Only true facts from your experience",
      "A cover letter written for the role",
    ],
    summary:
      "A résumé tailored to each job description in the student's own layout, using only true facts, and a cover letter written for each role.",
  },
  {
    id: "job-hunting",
    name: "Job hunting only",
    counted: "Per position",
    points: ["Matched positions delivered daily", "Each one checked against your rules", "You apply yourself"],
    summary: "Matched positions delivered daily, each checked against the student's rules; the student applies.",
  },
  {
    id: "package",
    name: "Submission + referral package",
    counted: "Quoted together",
    points: ["Submissions and referrals for the same target list", "One student portal for both", "Each part counted as above"],
    summary: "Submissions and referrals for the same target list, with one student portal for both.",
  },
];
