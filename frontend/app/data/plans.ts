/** Currency symbol shown on every price. Change it here if you quote in another currency. */
export const CURRENCY = "£";

export type Plan = {
  id: "standard" | "gold" | "platinum";
  name: string;
  price: number;
  pitch: string;
  features: string[];
  popular?: boolean;
};

/** Every package also includes a free website (shown on each card). */
export const PLANS: Plan[] = [
  {
    id: "standard",
    name: "Standard",
    price: 499,
    pitch: "Your first AI colleague, live and working.",
    features: [
      "1 AI agent from our portfolio, customised to your business",
      "Connected to 1 system: email, CRM or ERP",
      "Setup, testing and go-live handled for you",
      "Team handover session",
      "30 days of support",
    ],
  },
  {
    id: "gold",
    name: "Gold",
    price: 699,
    pitch: "Automate a whole process end to end.",
    popular: true,
    features: [
      "Up to 3 AI agents or automations",
      "Connected to up to 3 systems",
      "Custom workflows and approval rules",
      "Dashboard showing hours saved",
      "60 days of support and fine-tuning",
    ],
  },
  {
    id: "platinum",
    name: "Platinum",
    price: 999,
    pitch: "Bespoke AI automation across your business.",
    features: [
      "Up to 5 AI agents, including one built from scratch",
      "Unlimited integrations: Dynamics 365, Microsoft 365, SharePoint, your APIs",
      "Bespoke automation designed with your team",
      "Dedicated project manager",
      "90 days of priority support and monthly improvements",
    ],
  },
];
