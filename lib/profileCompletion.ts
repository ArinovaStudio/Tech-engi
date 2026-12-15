export type ProfileChecklistSection =
  | "photo"
  | "personal"
  | "professional"
  | "payout"
  | "verification";

export interface ProfileChecklistItem {
  key: string;
  label: string;
  description: string;
  completed: boolean;
  section: ProfileChecklistSection;
}

export interface ProfileCompletionStatus {
  role: "ENGINEER" | "CLIENT" | "ADMIN";
  isComplete: boolean;
  isVerified: boolean;
  verificationStatus: "NOT_SUBMITTED" | "PENDING" | "APPROVED" | "REJECTED";
  rejectionReason: string | null;
  completedPercent: number;
  pendingPercent: number;
  completedCount: number;
  totalCount: number;
  items: ProfileChecklistItem[];
  pendingItems: ProfileChecklistItem[];
}

interface CompletionInputUser {
  role: string;
  name?: string | null;
  phone?: string | null;
  whatsapp?: string | null;
  bio?: string | null;
  image?: string | null;
  engineerProfile?: {
    status?: string | null;
    rejectionReason?: string | null;
    qualification?: string | null;
    yearsOfExperience?: string | null;
    idType?: string | null;
    idNumber?: string | null;
    idFile?: string | null;
    skills?: string[] | null;
    github?: string | null;
    linkedin?: string | null;
    portfolio?: string | null;
  } | null;
  clientProfile?: {
    expertise?: string[] | null;
  } | null;
  payoutDetail?: {
    preferredMethod?: string | null;
    upiId?: string | null;
    accountNumber?: string | null;
    ifscCode?: string | null;
    bankName?: string | null;
    accountHolder?: string | null;
  } | null;
}

function hasValidPayout(payoutDetail?: CompletionInputUser["payoutDetail"]): boolean {
  if (!payoutDetail) return false;
  const method = payoutDetail.preferredMethod;
  if (method === "UPI") {
    return Boolean(payoutDetail.upiId?.trim());
  }
  if (method === "BANK" || method === "BANK_TRANSFER") {
    return Boolean(
      payoutDetail.accountHolder?.trim() &&
        payoutDetail.accountNumber?.trim() &&
        payoutDetail.ifscCode?.trim() &&
        payoutDetail.bankName?.trim()
    );
  }
  return Boolean(
    payoutDetail.upiId?.trim() ||
      (payoutDetail.accountHolder?.trim() &&
        payoutDetail.accountNumber?.trim() &&
        payoutDetail.ifscCode?.trim() &&
        payoutDetail.bankName?.trim())
  );
}

export function computeProfileCompletion(user: CompletionInputUser): ProfileCompletionStatus {
  if (user.role === "ENGINEER") {
    const ep = user.engineerProfile;
    const rawStatus = ep?.status;
    const verificationStatus: ProfileCompletionStatus["verificationStatus"] =
      rawStatus === "APPROVED"
        ? "APPROVED"
        : rawStatus === "REJECTED"
        ? "REJECTED"
        : rawStatus === "PENDING"
        ? "PENDING"
        : "NOT_SUBMITTED";
    const isVerified = verificationStatus === "APPROVED";

    const verificationDescription =
      verificationStatus === "NOT_SUBMITTED"
        ? "Submit your professional & ID details to apply for admin verification."
        : verificationStatus === "REJECTED"
        ? `Verification rejected${ep?.rejectionReason ? `: ${ep.rejectionReason}` : ". Update your details for re-review."}`
        : verificationStatus === "PENDING"
        ? "Your profile is under admin review. You will be verified once approved."
        : "Your engineer account is verified.";

    const items: ProfileChecklistItem[] = [
      {
        key: "contact",
        label: "Phone & WhatsApp Number",
        description: "Add both your phone and WhatsApp numbers in Personal Information.",
        completed: Boolean(user.phone?.trim() && user.whatsapp?.trim()),
        section: "personal",
      },
      {
        key: "bio",
        label: "Profile Bio",
        description: "Write a short bio describing your engineering experience.",
        completed: Boolean(user.bio?.trim()),
        section: "personal",
      },
      {
        key: "photo",
        label: "Profile Photo",
        description: "Upload a profile picture so clients can recognize you.",
        completed: Boolean(user.image?.trim()),
        section: "photo",
      },
      {
        key: "qualification",
        label: "Qualification & Experience",
        description: "Select your qualification level and years of experience.",
        completed: Boolean(ep?.qualification && ep?.yearsOfExperience),
        section: "professional",
      },
      {
        key: "kyc",
        label: "Identity Proof (KYC)",
        description: "Provide your ID type, ID number, and upload your ID document.",
        completed: Boolean(ep?.idType && ep?.idNumber?.trim() && ep?.idFile?.trim()),
        section: "professional",
      },
      {
        key: "skills",
        label: "Technical Skills",
        description: "Add at least one technical skill for AI project matching.",
        completed: Boolean(ep?.skills && ep.skills.length > 0),
        section: "professional",
      },
      {
        key: "links",
        label: "Professional Links",
        description: "Add your GitHub, LinkedIn, or Portfolio link.",
        completed: Boolean(ep?.github?.trim() || ep?.linkedin?.trim() || ep?.portfolio?.trim()),
        section: "professional",
      },
      {
        key: "payout",
        label: "Payout Details",
        description: "Set up your UPI ID or Bank Account to receive project payouts.",
        completed: hasValidPayout(user.payoutDetail),
        section: "payout",
      },
      {
        key: "verification",
        label: "Admin Verification",
        description: verificationDescription,
        completed: isVerified,
        section: "verification",
      },
    ];

    const completedCount = items.filter((item) => item.completed).length;
    const totalCount = items.length;
    const completedPercent = Math.round((completedCount / totalCount) * 100);
    const pendingPercent = 100 - completedPercent;
    const pendingItems = items.filter((item) => !item.completed);

    return {
      role: "ENGINEER",
      isComplete: pendingPercent === 0,
      isVerified,
      verificationStatus,
      rejectionReason: ep?.rejectionReason ?? null,
      completedPercent,
      pendingPercent,
      completedCount,
      totalCount,
      items,
      pendingItems,
    };
  }

  if (user.role === "CLIENT") {
    const cp = user.clientProfile;
    const items: ProfileChecklistItem[] = [
      {
        key: "contact",
        label: "Phone & WhatsApp Number",
        description: "Add your phone and WhatsApp numbers in Personal Information.",
        completed: Boolean(user.phone?.trim() && user.whatsapp?.trim()),
        section: "personal",
      },
      {
        key: "bio",
        label: "Profile Bio",
        description: "Add a short bio about yourself or your business.",
        completed: Boolean(user.bio?.trim()),
        section: "personal",
      },
      {
        key: "photo",
        label: "Profile Photo",
        description: "Upload a profile photo so your team and engineers recognize you.",
        completed: Boolean(user.image?.trim()),
        section: "photo",
      },
      {
        key: "expertise",
        label: "Areas of Expertise",
        description: "Add at least one area of expertise or industry in Business Details.",
        completed: Boolean(cp?.expertise && cp.expertise.length > 0),
        section: "professional",
      },
      {
        key: "payout",
        label: "Payout / Refund Details",
        description: "Configure your UPI ID or Bank Account for refunds and affiliate payouts.",
        completed: hasValidPayout(user.payoutDetail),
        section: "payout",
      },
    ];

    const completedCount = items.filter((item) => item.completed).length;
    const totalCount = items.length;
    const completedPercent = Math.round((completedCount / totalCount) * 100);
    const pendingPercent = 100 - completedPercent;
    const pendingItems = items.filter((item) => !item.completed);

    return {
      role: "CLIENT",
      isComplete: pendingPercent === 0,
      isVerified: true,
      verificationStatus: "APPROVED",
      rejectionReason: null,
      completedPercent,
      pendingPercent,
      completedCount,
      totalCount,
      items,
      pendingItems,
    };
  }

  return {
    role: "ADMIN",
    isComplete: true,
    isVerified: true,
    verificationStatus: "APPROVED",
    rejectionReason: null,
    completedPercent: 100,
    pendingPercent: 0,
    completedCount: 0,
    totalCount: 0,
    items: [],
    pendingItems: [],
  };
}
