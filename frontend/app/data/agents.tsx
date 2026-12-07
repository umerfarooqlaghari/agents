import type { ReactNode } from "react";

export type CategoryId =
  | "sales"
  | "service"
  | "finance"
  | "ops"
  | "proc"
  | "legal"
  | "know"
  | "data"
  | "green";

export type Agent = {
  id: string;
  name: string;
  category: CategoryId;
  platform: string;
  description: string;
};

export const CATEGORIES: { id: CategoryId; name: string }[] = [
  { id: "sales", name: "Sales & marketing" },
  { id: "service", name: "Customer service" },
  { id: "finance", name: "Finance" },
  { id: "ops", name: "Operations & supply chain" },
  { id: "proc", name: "Procurement" },
  { id: "legal", name: "Legal & compliance" },
  { id: "know", name: "Knowledge & content" },
  { id: "data", name: "Data & IT" },
  { id: "green", name: "Sustainability" },
];

export const CATEGORY_NAME = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.name]),
) as Record<CategoryId, string>;

/** Stroke icons (24×24) shown on the gradient tile of each card. */
export const ICONS: Record<CategoryId, ReactNode> = {
  sales: <path d="M4 19V9M10 19V5M16 19v-7M22 19H2" />,
  service: <path d="M4 12a8 8 0 0 1 16 0v5a2 2 0 0 1-2 2h-2v-6h4M4 13h4v6H6a2 2 0 0 1-2-2z" />,
  finance: (
    <>
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path d="M3 10h18M7 15h4" />
    </>
  ),
  ops: <path d="M3 7l9-4 9 4-9 4-9-4zM3 7v10l9 4 9-4V7M12 11v10" />,
  proc: <path d="M6 6h15l-2 8H8L6 3H3M9 20a1 1 0 1 0 0-.1M18 20a1 1 0 1 0 0-.1" />,
  legal: (
    <>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  know: <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M9 8h6" />,
  data: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </>
  ),
  green: <path d="M5 19c0-9 6-14 15-14-1 9-6 15-15 14zM5 19l7-7" />,
};

export function CategoryIcon({ id }: { id: CategoryId }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {ICONS[id]}
    </svg>
  );
}

const RAW: [string, CategoryId, string, string][] = [
  ["Sales Assistant Agent", "sales", "Dynamics 365", "Guides reps and buyers through complex, multi-option quotes one clear step at a time."],
  ["Regulatory Signal Agent", "legal", "Microsoft 365", "Watches new and changing regulation and briefs your legal team on what it means for you."],
  ["Product Search Agent", "ops", "Dynamics 365", "Brings fast, forgiving product lookup to Dynamics 365 Finance & Operations."],
  ["Product Data Migration Agent", "data", "Any ERP", "Reads product PDFs and turns them into clean, structured records ready for import."],
  ["Qlik Documentation Agent", "data", "Qlik", "Generates structured documentation for Qlik apps, complete with field-level lineage."],
  ["Migration Mapping Agent", "data", "Any ERP", "Proposes source-to-target field mappings so data migrations move in days, not weeks."],
  ["Conversation Analysis Agent", "service", "Azure", "Scores service-call transcripts for quality, tone and compliance, and flags coaching moments."],
  ["Document to Sales Order Agent", "sales", "Dynamics 365", "Turns incoming customer documents into validated Dynamics 365 sales orders."],
  ["Project & Time Agent", "ops", "Business Central", "Makes time reporting painless and project status instantly visible in Business Central."],
  ["Requirement Classification Agent", "proc", "Microsoft 365", "Sorts long IT tender requirement lists into clear categories for faster bid responses."],
  ["Order Intake Agent", "sales", "Any ERP", "Reads PDF orders arriving by email and creates matching sales orders in your ERP."],
  ["Product Specification Agent", "sales", "Any ERP", "Extracts key specifications from product documents to speed up configuration and quoting."],
  ["Technical Guidelines Agent", "know", "Microsoft 365", "Answers staff questions about technical requirements and internal guidelines, with sources."],
  ["Contract Information Search Agent", "legal", "SharePoint", "Finds contract terms, dates and parties across SharePoint in seconds."],
  ["Document Lifecycle Agent", "legal", "Microsoft 365", "Follows documents from draft to archive and flags sensitive content along the way."],
  ["Knowledge Discovery Agent", "know", "Microsoft 365", "Surfaces the right documents and the in-house experts behind them across Microsoft 365."],
  ["Invoice Matching Agent", "finance", "Dynamics 365", "Matches supplier invoices to orders and receipts automatically in Dynamics 365 F&O."],
  ["Move Care Agent", "service", "Web & chat", "Handles customer relocations end to end, from first request to final confirmation."],
  ["Email Routing Agent", "service", "Microsoft 365", "Reads, prioritises and routes every inbound email to the right service rep."],
  ["Product Master Data Agent", "ops", "Any ERP", "Keeps product master data healthy with smart suggestions and anomaly alerts."],
  ["Inbound Load Agent", "ops", "Dynamics 365", "Creates inbound loads directly from vendor packing slips, no re-keying needed."],
  ["Customer Service Chatbot Agent", "service", "Web & chat", "Answers high-volume customer questions around the clock and hands over gracefully."],
  ["Case Management Agent", "service", "Dynamics 365", "Creates, updates and resolves cases inside Dynamics 365 Customer Engagement."],
  ["Supplier Communication Agent", "proc", "Dynamics 365", "Automates routine supplier emails and keeps purchase orders up to date."],
  ["Time Entry Agent", "ops", "Dynamics 365", "Drafts time entries for your team and runs the reminders and review flow."],
  ["Conversational Intelligence Agent", "sales", "Dynamics 365", "Analyses sales calls and turns them into practical coaching for each rep."],
  ["Sales Qualification Agent", "sales", "Dynamics 365", "Researches and qualifies inbound leads, then hands the warm ones to sales."],
  ["Next Best Action Agent", "sales", "Dynamics 365", "Recommends the next cross-sell or upsell move from each customer’s data."],
  ["Data Processing Agreement Agent", "legal", "Microsoft 365", "Checks data processing agreements against your compliance requirements."],
  ["Reconciliation Agent", "finance", "Any ERP", "Reconciles financial records and matches the supporting documents for you."],
  ["Cosmos DB Search Agent", "data", "Azure", "Lets anyone search product data in Azure Cosmos DB in plain language."],
  ["Large PDF Search Agent", "know", "Microsoft 365", "Searches very large PDFs and answers with exact page references."],
  ["CV Input Agent", "sales", "Microsoft 365", "Tailors consultant CVs and proposal text to the requirements of each RFP."],
  ["SQL Search Agent", "data", "SQL databases", "Plain-language search across large product catalogues stored in SQL."],
  ["Conversion Agent", "data", "SharePoint", "Converts legacy documents and their metadata into modern, usable formats."],
  ["Email-to-Case Routing Agent", "service", "Dynamics 365", "Classifies customer emails and files them as the right Dynamics 365 case."],
  ["Bank Statement Reconciliation Agent", "finance", "Any ERP", "Matches bank transactions to open invoices and highlights what is left."],
  ["Purchase Order Reconciliation Agent", "proc", "Any ERP", "Compares supplier confirmations with purchase orders and flags every difference."],
  ["Sales Preparation Agent", "sales", "Dynamics 365", "Builds a one-page meeting brief from unified customer data before every call."],
  ["AP Responder Agent", "finance", "Any ERP", "Answers vendor payment queries instantly with live invoice status."],
  ["Emission AI Agent", "green", "Any ERP", "Maps purchase orders to emission factors to support Scope 3 reporting."],
  ["Manual Chatbot Agent", "know", "Web & chat", "Answers questions about complex manuals and business rules in seconds."],
  ["Blocking Error Agent", "data", "Any ERP", "Explains system errors in plain words and walks users through the fix."],
  ["Meeting Recap & Follow-up Agent", "sales", "Microsoft 365", "Summarises customer meetings and lists the follow-up actions and owners."],
  ["Copywriter Agent", "sales", "Web & chat", "Writes on-brand copy for email, LinkedIn and your website."],
  ["Sales Pipeline Growth Agent", "sales", "Dynamics 365", "Spots new opportunities hidden in everyday customer conversations."],
  ["Data Reconciliation Agent", "data", "Any ERP", "Reconciles data across systems and highlights mismatches before they spread."],
];

export const AGENTS: Agent[] = RAW.map(([name, category, platform, description], i) => ({
  id: `a${i}`,
  name,
  category,
  platform,
  description,
}));

export const PLATFORMS = [...new Set(AGENTS.map((a) => a.platform))].sort();

/** Agents shown circling the logo in the hero. */
export const ORBIT: { outer: [string, CategoryId][]; inner: [string, CategoryId][] } = {
  outer: [
    ["Invoice Matching", "finance"],
    ["Order Intake", "sales"],
    ["Email Routing", "service"],
    ["Contract Search", "legal"],
  ],
  inner: [
    ["Knowledge Discovery", "know"],
    ["Emission AI", "green"],
  ],
};

export const INDUSTRIES = [
  "Manufacturing",
  "Wholesale & distribution",
  "Retail",
  "Financial services",
  "Professional services",
  "Energy & utilities",
  "Healthcare",
  "Logistics & transportation",
  "Public sector",
  "Education",
  "Telecommunications",
  "Travel & hospitality",
];

export const CONTACT = {
  company: "Alpha Software Development Limited",
  brand: "Alpha Devs",
  city: "London, UK",
  phone: "+44 7882 512086",
  phoneHref: "tel:+447882512086",
  email: "info@alpha-devs.cloud",
  website: "https://alpha-devs.cloud",
};
