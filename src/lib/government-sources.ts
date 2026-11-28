export const governmentSourceCategories = [
  "Central Government",
  "Tamil Nadu Government",
  "Healthcare",
  "Education and Scholarships",
  "Indian Sign Language and Accessibility",
] as const;

export type GovernmentSourceCategory =
  (typeof governmentSourceCategories)[number];

export type GovernmentSourceVerificationStatus = "verified" | "pending";

export type GovernmentSource = {
  readonly id: string;
  readonly name: string;
  readonly url: string;
  readonly authority: string | null;
  readonly category: GovernmentSourceCategory;
  readonly coverage: "India-wide" | "Tamil Nadu";
  readonly verificationStatus: GovernmentSourceVerificationStatus;
  readonly lastVerifiedDate: string | null;
  readonly verificationEvidenceUrl: string | null;
  readonly verificationNotes: string;
};

export const governmentSources: readonly GovernmentSource[] = [
  {
    id: "myscheme",
    name: "myScheme",
    url: "https://myscheme.gov.in/",
    authority: null,
    category: "Central Government",
    coverage: "India-wide",
    verificationStatus: "pending",
    lastVerifiedDate: null,
    verificationEvidenceUrl: null,
    verificationNotes:
      "The homepage could not be inspected in this review. Confirm the responsible authority from official page content before relying on it.",
  },
  {
    id: "india-portal",
    name: "National Portal of India",
    url: "https://www.india.gov.in/",
    authority: null,
    category: "Central Government",
    coverage: "India-wide",
    verificationStatus: "pending",
    lastVerifiedDate: null,
    verificationEvidenceUrl: null,
    verificationNotes:
      "The homepage returned an access error in this review. Confirm the responsible authority from official page content before relying on it.",
  },
  {
    id: "tamil-nadu-portal",
    name: "Tamil Nadu Government Portal",
    url: "https://www.tn.gov.in/",
    authority: null,
    category: "Tamil Nadu Government",
    coverage: "Tamil Nadu",
    verificationStatus: "pending",
    lastVerifiedDate: null,
    verificationEvidenceUrl: null,
    verificationNotes:
      "The homepage could not be inspected in this review. Confirm the responsible authority from official page content before relying on it.",
  },
  {
    id: "health-ministry",
    name: "Ministry of Health and Family Welfare portal candidate",
    url: "https://mohfw.gov.in/",
    authority: null,
    category: "Healthcare",
    coverage: "India-wide",
    verificationStatus: "pending",
    lastVerifiedDate: null,
    verificationEvidenceUrl: null,
    verificationNotes:
      "The homepage could not be inspected in this review. Confirm the portal owner and the specific information source before relying on it.",
  },
  {
    id: "national-scholarship-portal",
    name: "National Scholarship Portal",
    url: "https://scholarships.gov.in/",
    authority: null,
    category: "Education and Scholarships",
    coverage: "India-wide",
    verificationStatus: "pending",
    lastVerifiedDate: null,
    verificationEvidenceUrl: null,
    verificationNotes:
      "The homepage could not be inspected in this review. Confirm the responsible authority from official page content before relying on it.",
  },
  {
    id: "islrtc",
    name: "Indian Sign Language Research and Training Centre (ISLRTC)",
    url: "https://islrtc.nic.in/",
    authority:
      "Department of Empowerment of Persons with Disabilities (Divyangjan), Ministry of Social Justice and Empowerment, Government of India",
    category: "Indian Sign Language and Accessibility",
    coverage: "India-wide",
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-28",
    verificationEvidenceUrl: "https://islrtc.nic.in/",
    verificationNotes:
      "The homepage identifies ISLRTC as a Government of India centre and states that it is under the Department of Empowerment of Persons with Disabilities, Ministry of Social Justice and Empowerment.",
  },
];

export function getGovernmentSourcesByCategory(
  category: GovernmentSourceCategory,
): readonly GovernmentSource[] {
  return governmentSources.filter((source) => source.category === category);
}

export function getVerifiedGovernmentSources(): readonly GovernmentSource[] {
  return governmentSources.filter(
    (source) => source.verificationStatus === "verified",
  );
}
