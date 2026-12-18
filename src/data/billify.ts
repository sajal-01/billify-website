export type AccentColor = "coral" | "sky" | "yellow" | "green" | "pink";

export type FeatureStatus = "Implemented" | "Planned" | "Conditional";

export interface HeroOutcome {
  id: string;
  label: string;
  accent: AccentColor;
}

export const HERO_OUTCOMES: HeroOutcome[] = [
  { id: "overdue", label: "find overdue invoices for this month", accent: "coral" },
  { id: "quote", label: "prepare a draft quotation for Sharma Traders", accent: "sky" },
  { id: "stock", label: "check godown stock below reorder level", accent: "yellow" },
  { id: "gstr", label: "summarize GSTR-1 section tables for review", accent: "green" },
  { id: "ims", label: "reconcile IMS purchase register mismatches", accent: "pink" },
];

export const CAPABILITY_MARQUEE = [
  "GSTIN & HSN/SAC",
  "Counter POS · 80mm Thermal",
  "Multi-Godown Stock",
  "Batch & Serial / IMEI",
  "Running-Account Bills",
  "IMS V2.0 & GSTR-1 CSV",
  "Double-Entry Books",
  ".billify Encrypted Backups",
  "Windows Desktop (v0.1.0)",
  "Android (Planned)",
  "Wally Assistant",
  "11 Bundled Theme Presets",
];

export interface AudienceCard {
  id: string;
  tag: string;
  initials: string;
  role: string;
  verticals: string;
  quote: string;
  workflowSlug: string;
}

export const AUDIENCE_CARDS: AudienceCard[] = [
  {
    id: "retail",
    tag: "COUNTER POS",
    initials: "RC",
    role: "Retailers & Cashiers",
    verticals: "Electronics, Garments, Hardware",
    quote:
      "Scan items with a barcode wedge, hold and recall carts, split cash and UPI tenders, print an 80 mm receipt, and issue linked credit-note returns.",
    workflowSlug: "/features/pos",
  },
  {
    id: "wholesale",
    tag: "STOCK & ORDERS",
    initials: "WD",
    role: "Wholesalers & Distributors",
    verticals: "FMCG, Mobile Accessories",
    quote:
      "Manage party-specific price lists, quantity slabs, partial sales orders, delivery challans, same-GSTIN godown transfers, and receivables ageing.",
    workflowSlug: "/features/inventory",
  },
  {
    id: "manufacturing",
    tag: "BOM & OUTPUT",
    initials: "SM",
    role: "Small Manufacturers",
    verticals: "Light Assembly & Job Work",
    quote:
      "Track single-level bills of materials, component requirements, production orders, material consumption, wastage, and finished-goods costing.",
    workflowSlug: "/features/inventory",
  },
  {
    id: "contractors",
    tag: "RA BILLING",
    initials: "CS",
    role: "Contractors & Subcontractors",
    verticals: "Projects & Work Orders",
    quote:
      "Issue running-account bills against BOQ contract quantities with previous, current, and cumulative billing, variations, and retention recovery.",
    workflowSlug: "/features/gst-billing",
  },
  {
    id: "accountants",
    tag: "BOOKS & GST",
    initials: "CA",
    role: "Owners, Bookkeepers & CAs",
    verticals: "Audit-Ready Trail & Services",
    quote:
      "Trace every issued bill to double-entry journals, Trial Balance, P&L, Balance Sheet, MSME payables ageing, and IMS V2.0 / GSTR-1 V2.2 working tables.",
    workflowSlug: "/features/gst-reconciliation",
  },
  {
    id: "services",
    tag: "SAC & PRO FORMA",
    initials: "SB",
    role: "Service Agencies & Studios",
    verticals: "Consultancies, Repairs & AMCs",
    quote:
      "Prepare revised quotations, non-tax pro forma payment requests with dynamic UPI QR codes, linked advance receipts, and ITC-tagged service expense vouchers.",
    workflowSlug: "/features/gst-billing",
  },
  {
    id: "hardware",
    tag: "BARCODE & SERIALS",
    initials: "HE",
    role: "Hardware & Electronics Shops",
    verticals: "Electricals, Appliances & Spares",
    quote:
      "Scan barcodes at the billing desk, track IMEI or serial-number movement per unit, apply supplier warranty metadata, and print clean A5 or 80 mm bills.",
    workflowSlug: "/features/pos",
  },
  {
    id: "apparel",
    tag: "SIZE & SEASON",
    initials: "TG",
    role: "Garment & Footwear Counters",
    verticals: "Boutiques, Apparel & Accessories",
    quote:
      "Handle busy weekend rushes with held/recalled carts, multi-tender splits, instant size/SKU lookup, and exchange credit notes tied to original sales invoices.",
    workflowSlug: "/features/pos",
  },
  {
    id: "pharma-dist",
    tag: "BATCH & FEFO",
    initials: "BD",
    role: "FMCG & Batch Distributors",
    verticals: "Packaged Foods, Cosmeceuticals",
    quote:
      "Allocate outgoing stock strictly by batch, manufacturing date, and earliest expiry (FEFO), print GST credit notes cleanly, and share overdue statements via WhatsApp.",
    workflowSlug: "/features/inventory",
  },
];

export interface FeatureModule {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  accent: AccentColor;
  status: FeatureStatus;
  prompt: string;
  summary: string;
  ctaLabel: string;
  href: string;
  highlights: string[];
  caveats: string[];
  roadmap: string[];
  seoTitle: string;
  seoDescription: string;
}

export const FEATURE_MODULES: FeatureModule[] = [
  {
    slug: "gst-billing",
    code: "01",
    title: "Billing & Documents",
    shortTitle: "Billing & documents",
    subtitle: "Invoices, quotes, challans & RA bills",
    accent: "green",
    status: "Implemented",
    prompt: "prepare a draft quotation for Sharma Traders with HSN 8517.",
    summary:
      "Issue GST and non-GST sales invoices with exact tax snapshots, quotations with revision history, pro forma UPI requests, partial sales orders, delivery challans, and construction running-account bills.",
    ctaLabel: "Explore GST billing",
    href: "/features/gst-billing",
    seoTitle: "GST Billing, Quotations, Challans & RA Invoices | Billify",
    seoDescription:
      "Create GST and non-GST invoices, revised quotations, pro forma requests, delivery challans, and construction running-account bills in Billify.",
    highlights: [
      "GST and non-GST sales invoices for supported B2B and B2C trade cases with HSN/SAC, place of supply, inclusive/exclusive & MRP-inclusive pricing, discounts, freight, and rounding.",
      "Immutable posted financial history: correct issued records via linked credit/debit notes or cancellation rather than silent edits.",
      "Quotations with fixed quote numbers, revision history, validity, optional/alternate lines, and conversion to pro forma, standard, or construction drafts.",
      "Pro forma requests with advance percentage/amount and UPI QR; allocate received advances on conversion to a tax invoice.",
      "Sales orders with pending/partially fulfilled quantities and partial conversion to invoice or delivery challan without posting GST early.",
      "Purpose-led Delivery Challans (job work out/in, stock transfer, goods on approval, proof of delivery) without double-moving stock on invoicing.",
      "Construction invoices tied to projects and work orders: running-account bill numbers, BOQ quantities, cumulative billing, variations, retention, and advance recovery (no stock movement).",
      "Classic, Modern Banner, detailed tax/transport, and thermal 80 mm / A4 / A5 print & PDF layouts with logo, signature, payment QR, and imported GST QR.",
    ],
    caveats: [
      "Recurring sales schedules generate due drafts on app open or manual run; they do not automatically issue.",
      "Do not expect challan e-way-bill export directly from delivery challans today.",
    ],
    roadmap: [
      "Quote acceptance links and customer self-service portal in Billify CLOUD.",
      "Policy-defined automated recurring invoicing and WhatsApp Business dispatch.",
    ],
  },
  {
    slug: "pos",
    code: "02",
    title: "POS & Counter Sales",
    shortTitle: "POS & counter sales",
    subtitle: "Keyboard-first counter checkout",
    accent: "sky",
    status: "Implemented",
    prompt: "bill 2 wireless routers at counter, split cash and UPI.",
    summary:
      "Keyboard-first item search and barcode wedge scanning for fast counter billing. Hold and recall carts, split cash/card/UPI/bank tenders, print 80 mm thermal receipts, and process credit-note returns.",
    ctaLabel: "Explore Counter POS",
    href: "/features/pos",
    seoTitle: "Offline POS & Counter Billing Software for India | Billify",
    seoDescription:
      "Fast keyboard-first counter POS with barcode wedge scanning, hold/recall carts, split tenders, 80 mm thermal receipts, and credit-note returns.",
    highlights: [
      "Keyboard-first item search and keyboard-wedge barcode scanning built for busy retail counters.",
      "Walk-in or named customer selection with authorized price edits and hold/recall carts.",
      "Split tenders across cash, card, UPI, and bank transfer with change-due calculation and manual UPI confirmation.",
      "80 mm thermal receipt printing and retry-safe posting that commits the sale and payment together.",
      "Find original sale and process returns using linked credit-note workflows through the same business engine.",
    ],
    caveats: [
      "Current POS records manual UPI confirmation—it is not a connected payment gateway or terminal with automatic UPI settlement.",
      "Shift float/close/variance, cash drawer kick, and weighing-scale integrations are not verified in the desktop baseline.",
      "Full party price/scheme resolver runs in the standard invoice editor, not automatically at the POS till.",
    ],
    roadmap: [
      "Enrolled counters with tested USB/Bluetooth scanners, cash drawers, scales, and shift close/variance.",
      "Enrolled offline checkout cache with queued sales and reconnect reconciliation in Billify CLOUD.",
    ],
  },
  {
    slug: "inventory",
    code: "03",
    title: "Inventory & Production",
    shortTitle: "Inventory & production",
    subtitle: "Multi-godown stock, batches & BOM",
    accent: "yellow",
    status: "Implemented",
    prompt: "check godown stock below reorder level and expiring batches.",
    summary:
      "Manage items, SKUs, HSN/SAC codes, alternate units, multi-godown stock, batch manufacture/expiry with FEFO suggestions, serial/IMEI trace, and single-level BOM production orders.",
    ctaLabel: "Explore inventory",
    href: "/features/inventory",
    seoTitle: "Inventory, Multi-Godown Stock, Batch & BOM Software | Billify",
    seoDescription:
      "Manage items, alternate units, multi-godown transfers, batch expiry FEFO, serial/IMEI tracking, and single-level BOM production in Billify.",
    highlights: [
      "Item and service masters with SKUs, categories, brands, MRP, HSN/SAC finder, multiple barcodes, barcode labels, exact alternate unit/pack conversions, and size/colour variants.",
      "Effective-dated retail/trade/party prices, party-item rates, quantity slabs, compound discounts, free-quantity schemes, and stock/credit warnings in supported flows.",
      "Multiple godowns with location-specific stock, per-godown negative-stock policy, reversible adjustments, same-GSTIN transfers, and weighted-average valuation.",
      "Batch manufacture/expiry dates with first-expiry-first-out (FEFO) suggestions, plus serial/IMEI tracking for returned units and warranty records.",
      "Single-level BOM, component requirements, production orders, material consumption, finished output, wastage, and costing reports.",
    ],
    caveats: [
      "Godown transfers cover same-GSTIN movements only, not multi-registration branch billing.",
      "Stock valuation uses weighted-average cost; stock ageing is analytical and does not switch valuation to FIFO/LIFO.",
      "Batch/expiry tracking does not imply specialized pharmacy certification; expanded multi-level factory planning is roadmap scope.",
    ],
    roadmap: [
      "Physical stock counts, stock reserves, partial goods receipts (GRN), and three-way PO/receipt/bill matching.",
      "Expanded manufacturing with versioned BOMs, scrap, and variance costing (conditional pilot scope).",
    ],
  },
  {
    slug: "accounting",
    code: "04",
    title: "Payments & Accounting",
    shortTitle: "Payments & accounting",
    subtitle: "Double-entry books & bank matching",
    accent: "pink",
    status: "Implemented",
    prompt: "show receivables ageing and unmatched bank statement entries.",
    summary:
      "Every posted invoice, vendor bill, receipt, and expense voucher drives double-entry books: Day Book, Trial Balance, Profit & Loss, Balance Sheet, CSV/XLSX bank matching, and MSME payables ageing.",
    ctaLabel: "Explore accounting",
    href: "/features/accounting",
    seoTitle: "Double-Entry Accounting & Bank Reconciliation | Billify",
    seoDescription:
      "Automatic double-entry books from every sale and purchase, CSV/XLSX bank statement matching, Day Book, Trial Balance, P&L, Balance Sheet, and MSME ageing.",
    highlights: [
      "Manual receipts and supplier payments with advances, partial or multi-document allocations, cheque status/reversals, and carried-forward party ledgers.",
      "Payment reminders with follow-up history and prefilled WhatsApp/email drafts you review and send via your own client.",
      "CSV/XLSX bank statement import with saved column maps, duplicate protection, suggested transaction matches, and bank reconciliation statements.",
      "Double-entry Chart of Accounts, Day Book, Trial Balance, Profit & Loss, Balance Sheet, and profitability by bill, party, item, and godown.",
      "MSME classification and Udyam fields with configurable MSME payables ageing (with a Confirm with CA notice) and CSV/XLSX exports.",
    ],
    caveats: [
      "Bank reconciliation works via CSV/XLSX statement import—it is not a live bank feed, and matching suggestions require confirmation to post.",
      "MSME ageing flags are operational tracking aids, not a legal determination.",
      "WhatsApp/email sharing opens drafts in the user's client rather than automatic carrier delivery.",
    ],
    roadmap: [
      "Authorized UPI/gateway intents, verified settlement, and bank feeds where provider-approved in Billify CLOUD.",
      "Accountant workspace with audited period close/reopen and cash-flow drill-down.",
    ],
  },
  {
    slug: "gst-reconciliation",
    code: "05",
    title: "GST Preparation",
    shortTitle: "GST preparation",
    subtitle: "GSTR-1 CSVs, 3B tables & IMS V2.0",
    accent: "coral",
    status: "Implemented",
    prompt: "summarize GSTR-1 V2.2 section tables and IMS V2.0 mismatches.",
    summary:
      "Prepare clean working papers for manual GST portal upload: offline GSTIN checksums, GSTR-1 V2.2 section CSVs, GSTR-3B working tables, IMS V2.0 & Purchase Register v2.4 matching, and NIC JSON / IRP QR workflows.",
    ctaLabel: "Explore GST prep",
    href: "/features/gst-reconciliation",
    seoTitle: "GST Preparation, IMS V2.0 & GSTR-1 Working Reports | Billify",
    seoDescription:
      "Prepare GSTR-1 V2.2 section CSVs, GSTR-3B working tables, IMS Offline Utility V2.0 & Purchase Register v2.4 reconciliation, and NIC e-invoice JSON exports.",
    highlights: [
      "Offline GSTIN format, state, PAN, and checksum validation plus optional off-by-default licensed HTTPS lookup with preview/confirm.",
      "GSTR-1 section drill-down, pre-filing blocking issue checks (GSTIN/HSN), and section CSVs aligned with documented V2.2 layouts.",
      "GSTR-3B working tables aligned with V5.8 labels, books-versus-return differences, ITC summary, and estimated payment breakdown.",
      "Purchase reconciliation against mapped CSV/XLSX, Purchase Register v2.4 XLSX preset, and verified IMS Offline Utility V2.0 download JSON with seven-sheet export and decision JSON.",
      "NIC e-invoice and e-way-bill JSON exports for manual portal use, plus signed IRP response import to print IRN, acknowledgement, and signed GST QR.",
    ],
    caveats: [
      "Billify prepares working reports for operator and CA review—it does not file GSTR-1/3B directly, pull live GSTR-2B portal JSON, or auto-generate IRNs.",
      "Matching an IRP response to invoice data is not offline cryptographic verification.",
      "RCM self-invoices support eligible unregistered-supplier bills without double posting; always verify current portal rules with your CA.",
    ],
    roadmap: [
      "Provider-backed GSTIN, IRP, and e-way bill submission/status/cancel and supported 2B/IMS API integrations in Billify CLOUD (subject to provider acceptance).",
    ],
  },
  {
    slug: "wally",
    code: "06",
    title: "Wally Assistant",
    shortTitle: "Wally assistant",
    subtitle: "Read lookups & human-confirmed drafts",
    accent: "sky",
    status: "Implemented",
    prompt: "find overdue invoices over ₹25,000 and draft a reminder.",
    summary:
      "An in-app assistant that reads your business records, answers with source links and dates, and prepares draft documents calculated by the exact same business engine as the forms—with humans confirming every posting.",
    ctaLabel: "Explore Wally",
    href: "/wally",
    seoTitle: "Wally — In-App GST & Bookkeeping Assistant | Billify",
    seoDescription:
      "Meet Wally: Billify's permission-bound assistant for reading ledgers, stock, and overdue bills and preparing drafts validated by the business engine.",
    highlights: [
      "Floating launcher and full-page chat experience with streamed responses and saved conversation history.",
      "Read lookups across dashboard figures, parties, invoices, items, stock levels, and receivables/payables ageing.",
      "Prepares and updates supported drafts and document conversions, tagged with an Assistant-created draft badge and audit attribution.",
      "The business engine—not AI—computes and validates every rupee, discount, HSN rate, and GST tax split.",
    ],
    caveats: [
      "In the committed baseline, a human confirms issuing or posting every draft.",
      "Without an installed model, the built-in engine is a demonstration stub; native packaged Windows/Android local inference is not yet a verified release claim.",
      "Wally does not guess amounts, bypass permissions, or provide professional tax or legal advice.",
    ],
    roadmap: [
      "AGENT-MEGA local expansion: document cards, approvals inbox, and 3 local modes (*Ask for approval*, *Approve for me*, *Full access*) while keeping deletes, backups, and role edits user-only.",
      "Multilingual voice & text targeting 9 Indian languages (English, Hindi, Tamil, Kannada, Telugu, Malayalam, Bengali, Marathi, Gujarati) after task-quality checks.",
    ],
  },
];

export interface WorkflowStepDemo {
  id: string;
  tabNumber: string;
  tabLabel: string;
  accent: AccentColor;
  headline: string;
  emphasis: string;
  wallyAsk: string;
  badgeNote: string;
  periph: string;
}

export const WORKFLOW_DEMOS: WorkflowStepDemo[] = [
  {
    id: "pos-sale",
    tabNumber: "01",
    tabLabel: "Counter POS sale",
    accent: "coral",
    headline: "Scan, split tender, and print",
    emphasis: "without waiting on Wi-Fi.",
    wallyAsk: "Counter till #1: scan 2 items, accept ₹1,500 cash + ₹980 UPI, print 80 mm bill, or issue a return.",
    badgeNote: "SAMPLE DEMO DATA · OFFLINE ENGINE",
    periph: "also in counter flow: hold & recall carts · authorized price edit · retry-safe posting",
  },
  {
    id: "order-dispatch",
    tabNumber: "02",
    tabLabel: "Order to invoice",
    accent: "sky",
    headline: "Order to partial challan",
    emphasis: "and balance tracking.",
    wallyAsk: "Convert 60% of SO-1042 to a delivery challan now, invoice shipped units, and keep remaining qty open.",
    badgeNote: "SAMPLE DEMO DATA · NO DOUBLE STOCK MOVE",
    periph: "also tracked: party-item prices · godown stock ledger · payment allocation",
  },
  {
    id: "gst-recon",
    tabNumber: "03",
    tabLabel: "Purchase & GST recon",
    accent: "yellow",
    headline: "Match purchase books",
    emphasis: "for CA review.",
    wallyAsk: "Import IMS Offline Utility V2.0 JSON, flag tax mismatches against Purchase Register, and export 7-sheet recon.",
    badgeNote: "SAMPLE DEMO DATA · MANUAL PORTAL UPLOAD",
    periph: "supports: IMS V2.0 JSON · Purchase Register v2.4 · GSTR-1 V2.2 CSVs · GSTR-3B working tables",
  },
  {
    id: "ra-billing",
    tabNumber: "04",
    tabLabel: "Construction RA bill",
    accent: "green",
    headline: "Running-account bills",
    emphasis: "with retention & BOQ.",
    wallyAsk: "Bill RA-04 for Metro Depot Civil Package: cumulative BOQ qty, 5% retention, advance recovery, GST on gross.",
    badgeNote: "SAMPLE DEMO DATA · NO STOCK MOVEMENT",
    periph: "dedicated layout · project & work-order filters · variation handling · ledger posting",
  },
  {
    id: "wally-spotlight",
    tabNumber: "05",
    tabLabel: "Wally spotlight",
    accent: "pink",
    headline: "Ask Wally to lookup",
    emphasis: "or draft safely.",
    wallyAsk: "Find overdue B2B invoices above ₹25,000 and prepare a draft quotation for Kaveri Hardware.",
    badgeNote: "BASELINE: READ & HUMAN-CONFIRMED DRAFTS",
    periph: "business engine computes tax · audit attribution · AGENT-MEGA approval modes in progress",
  },
];

export interface EditionCard {
  id: "offline" | "cloud";
  name: string;
  badge: string;
  accent: AccentColor;
  promise: string;
  bestFor: string;
  platforms: { windows: string; android: string };
  highlights: string[];
  ctaPrimary: string;
  ctaHref: string;
  ctaSecondary: string;
  ctaSecondaryHref: string;
}

export const EDITIONS: EditionCard[] = [
  {
    id: "offline",
    name: "Billify OFFLINE",
    badge: "LOCAL INSTALLATION · v0.1.0 BASELINE",
    accent: "sky",
    promise:
      "Run billing, stock, and books locally on your PC with full data ownership.",
    bestFor: "Counters, single shops, and offices needing zero-internet reliability.",
    platforms: {
      windows: "Windows desktop build exists (v0.1.0 baseline).",
      android: "Android target compiled; signed public APK pending.",
    },
    highlights: [
      "**Local SQLite database** — one active business per PC with role controls.",
      "**Works offline** — everyday billing, stock, and double-entry books.",
      "**Encrypted `.billify` backups** — staged restore + portable ZIP export.",
      "**Manual GST exports** — GSTR-1 V2.2 CSVs, IMS JSON & NIC e-Invoice JSON.",
    ],
    ctaPrimary: "Download OFFLINE Demo (v0.1.0)",
    ctaHref: "/download",
    ctaSecondary: "Explore OFFLINE specs",
    ctaSecondaryHref: "/offline",
  },
  {
    id: "cloud",
    name: "Billify CLOUD",
    badge: "PLANNED ROADMAP · NOT LIVE YET",
    accent: "yellow",
    promise:
      "Collaborate in a shared multi-branch workspace once the connected edition ships.",
    bestFor: "Multi-branch owners, field sales, and CAs needing shared live records.",
    platforms: {
      windows: "Planned connected desktop POS with branch-level permissions.",
      android: "Planned field sales, approvals, and live stock lookups.",
    },
    highlights: [
      "**Multi-branch sync** — tenant/branch access, MFA & team offboarding.",
      "**Hosted recovery** — enrolled offline checkout with reconnect reconciliation.",
      "**Direct provider gates** — GST/IRP APIs, WhatsApp Business, payments & OCR.",
      "**Expanded Wally tools** — planned post-release with transparent pricing later.",
    ],
    ctaPrimary: "Join the Cloud waitlist",
    ctaHref: "#get-started",
    ctaSecondary: "View Cloud roadmap",
    ctaSecondaryHref: "/cloud",
  },
];

export interface ComparisonRow {
  dimension: string;
  offlineLead: string;
  offline: string;
  cloudLead: string;
  cloud: string;
}

export const EDITION_COMPARISON: ComparisonRow[] = [
  {
    dimension: "Product promise",
    offlineLead: "Local-first on your PC.",
    offline: "Billing, stock, and books stored strictly on your installation.",
    cloudLead: "Shared across branches.",
    cloud: "Multi-device workspace for owners, staff, and CAs once released.",
  },
  {
    dimension: "Best for",
    offlineLead: "Single shops & counters.",
    offline: "Businesses that want fast desktop billing without internet dependency.",
    cloudLead: "Multi-location & field teams.",
    cloud: "Operations requiring live stock visibility and branch access controls.",
  },
  {
    dimension: "Evidence today",
    offlineLead: "Implemented locally (e08682d).",
    offline: "Desktop workflows built today; `.billify` backups transfer data safely.",
    cloudLead: "Active roadmap stage.",
    cloud: "Shared cloud sync and subscriptions are planned, not live yet.",
  },
  {
    dimension: "Windows",
    offlineLead: "Desktop build ready (v0.1.0).",
    offline: "Previewed now ahead of signed public setup and update channel.",
    cloudLead: "Planned desktop client.",
    cloud: "Connected desktop app syncing directly to your cloud workspace.",
  },
  {
    dimension: "Android",
    offlineLead: "Companion build compiled.",
    offline: "Device runtime checks and signed public APK still pending.",
    cloudLead: "Planned field & owner app.",
    cloud: "Stock checks, orders, and approvals synced across your branches.",
  },
  {
    dimension: "Data & connectivity",
    offlineLead: "SQLite DB + encrypted backups.",
    offline: "Offline all day; internet used only for portal uploads or sharing.",
    cloudLead: "Hosted backup + offline checkout.",
    cloud: "Branch-scoped cloud records with safe reconnect reconciliation.",
  },
  {
    dimension: "GST, comms & Wally",
    offlineLead: "Manual exports + confirmed Wally.",
    offline: "GST CSV/JSON exports, your WhatsApp/email client, local lookups.",
    cloudLead: "Gated APIs & direct channels.",
    cloud: "Planned provider-backed IRP, WhatsApp Business, payment links & OCR.",
  },
  {
    dimension: "Updates & terms",
    offlineLead: "User-triggered checks only.",
    offline: "No background updaters; no unverified public pricing claims.",
    cloudLead: "Managed rollout & plans.",
    cloud: "Safe automatic updates and trial/tier pricing published at launch.",
  },
];

export interface TrustCardItem {
  id: string;
  kind: "safety" | "audit" | "gst" | "license";
  tag: string;
  stat?: string;
  title: string;
  description: string;
  href: string;
}

export const TRUST_CARDS: TrustCardItem[] = [
  {
    id: "backups",
    kind: "safety",
    tag: "RECOVERY",
    stat: ".billify",
    title: "Encrypted backups & staged restore",
    description:
      "Optional passphrase encryption, verification before restore, rolling automatic backups while open, and portable ZIP exports with CSV, JSON, and manifest.",
    href: "/offline",
  },
  {
    id: "roles",
    kind: "audit",
    tag: "CONTROLS",
    stat: "4 Roles",
    title: "Local role gates & action log",
    description:
      "Owner, accountant, cashier, and stock keeper roles on the local installation, optional owner approval pins on sensitive edits, and searchable CSV action logs.",
    href: "/features/accounting",
  },
  {
    id: "engine",
    kind: "audit",
    tag: "ACCURACY",
    stat: "0% AI Math",
    title: "Business engine computes every rupee",
    description:
      "Double-entry journals, HSN/SAC tax splits, rounding, and weighted-average stock valuation run inside deterministic services—never guessed by an LLM.",
    href: "/wally",
  },
  {
    id: "gst-caveat",
    kind: "gst",
    tag: "COMPLIANCE",
    title: "Honest GST preparation boundaries",
    description:
      "Prepares GSTR-1 V2.2 CSVs, GSTR-3B working tables, IMS V2.0 decisions, and NIC JSON exports for CA review. Does not auto-file on the GST portal.",
    href: "/features/gst-reconciliation",
  },
  {
    id: "tests",
    kind: "safety",
    tag: "BASELINE",
    stat: "468 tests",
    title: "Baseline e08682d verified",
    description:
      "468 frontend tests passed at committed baseline e08682d across P01–P13, B03–B15, and G01 milestones. Signed installer & device checks precede v1 launch.",
    href: "/release-notes",
  },
  {
    id: "license",
    kind: "license",
    tag: "LICENSING",
    title: "Dual-licensed codebase (AGPL + Commercial)",
    description:
      "The repository is dual-licensed under AGPL plus additional terms or a separate commercial licence—distinct from Billify OFFLINE and CLOUD editions.",
    href: "/terms",
  },
];

export interface FaqItem {
  num: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    num: "01",
    question: "Will billing work without internet?",
    answer:
      "Yes. Billify OFFLINE stores your business database locally on your installation, so counter billing, GST/non-GST invoicing, godown stock movements, receipts, and double-entry books run without internet. Internet is only needed when you upload files to the GST portal, open your WhatsApp or email client to share PDFs, or use an optional off-by-default GSTIN lookup or model download.",
  },
  {
    num: "02",
    question: "How do OFFLINE and CLOUD differ?",
    answer:
      "Billify has exactly two editions. Billify OFFLINE is a local-first installation (one active business per installation, local users, and `.billify` backup/restore). Billify CLOUD is our planned shared team workspace across approved devices and branches with hosted recovery, role/branch access controls, and gated cloud integrations once released. Windows and Android are target device platforms, not separate editions.",
  },
  {
    num: "03",
    question: "Is an Android download available?",
    answer:
      "Not publicly yet. Android is a target platform for approved local and field workflows, and the Android project has compiled historically, but runtime/device acceptance, a signed ARM64 APK, and a Play Store listing are not verified today. Request Android release updates in the waitlist form below and we will notify you once an approved build ships.",
  },
  {
    num: "04",
    question: "Does Billify file GST automatically?",
    answer:
      "No. Billify prepares working reports and portal-ready export files for operator and CA review: offline GSTIN checksum validation, GSTR-1 V2.2 section CSVs, GSTR-3B working tables, IMS Offline Utility V2.0 JSON import and decision export, Purchase Register v2.4 reconciliation, and NIC e-invoice/e-way-bill JSON exports plus signed IRP QR import. Direct portal filing and live GSTR-2B API pulls are not live today.",
  },
  {
    num: "05",
    question: "What can Wally do?",
    answer:
      "In the committed baseline, Wally offers an in-app chat launcher and full-page workspace to read your business data (dashboard figures, parties, invoices, items, stock, and ageing) with source references and prepare supported document drafts. Every calculation runs through the same deterministic business engine as the forms, and a human confirms issuing or posting. Expanded AGENT-MEGA approval modes and 9 Indian languages are in active development/roadmap.",
  },
  {
    num: "06",
    question: "Can I move or back up my data?",
    answer:
      "Yes. You can create manual `.billify` backups with optional passphrase encryption, verify backup integrity, perform staged restores with automatic safety copies, and export portable ZIP archives containing CSV, JSON, and a manifest to move data to another installation. Note that live SQLite files and rolling backups are not individually encrypted on disk, so store protected recovery copies separately.",
  },
  {
    num: "07",
    question: "What hardware works with Counter POS?",
    answer:
      "Counter billing supports keyboard-first navigation, standard keyboard-wedge barcode scanners, and A4, A5, and 80 mm thermal print layouts where supported. However, automatic UPI gateway terminals, cash drawer kicks, shift float/close workflows, and weighing-scale integrations are not verified in the current desktop baseline and require hardware validation.",
  },
];

export interface IndustryCase {
  id: string;
  name: string;
  examples: string;
  image: string;
  shortSummary: string;
  verifiedWorkflows: string[];
  caveat: string;
}

export const INDUSTRY_CASES: IndustryCase[] = [
  {
    id: "retail",
    name: "Retailers & Cashiers",
    examples: "Electronics, Mobile Accessories, Garments, Hardware, Stationery",
    image: "/assets/industries/retail.jpg",
    shortSummary: "Keyboard-first counter POS, barcode scanning, split cash/UPI/card tenders & 80 mm receipts.",
    verifiedWorkflows: [
      "Keyboard-first counter POS with keyboard-wedge barcode scanning and hold/recall carts.",
      "Split cash, card, UPI, and bank tenders with change due and 80 mm thermal receipts.",
      "Returns linked to original sales via credit-note workflows.",
    ],
    caveat: "Manual UPI confirmation today; no automatic payment terminal, cash drawer, or scale verified.",
  },
  {
    id: "wholesale",
    name: "Wholesalers & Distributors",
    examples: "FMCG Distribution, Electricals, Hardware & Spares",
    image: "/assets/industries/wholesale.jpg",
    shortSummary: "Multi-godown stock transfers, party-item price slabs, challans & receivables ageing.",
    verifiedWorkflows: [
      "Quotations, partial sales orders, and purpose-led delivery challans without double stock movement.",
      "Multi-godown inventory, same-GSTIN transfers, party-item rates, quantity slabs, and compound discounts.",
      "Receivables ageing, follow-up notices, and prefilled WhatsApp/email payment reminders.",
    ],
    caveat: "Batch/expiry FEFO is available for general distribution; do not treat as certified pharmacy software.",
  },
  {
    id: "manufacturing",
    name: "Small Manufacturers",
    examples: "Light Assembly, Fabrication, Job-Work Units",
    image: "/assets/industries/manufacturing.jpg",
    shortSummary: "Single-level Bills of Materials, production orders, wastage tracking & job-work challans.",
    verifiedWorkflows: [
      "Single-level Bills of Materials (BOM) and component requirement calculation.",
      "Production orders tracking material consumption, finished output, wastage, and costing.",
      "Job work out/in delivery challans with outstanding return tracking.",
    ],
    caveat: "Multi-level MRP and full factory floor scheduling are planned roadmap capabilities.",
  },
  {
    id: "contractors",
    name: "Contractors & Subcontractors",
    examples: "Civil Works, Interior Fit-outs, MEP Projects",
    image: "/assets/industries/contractors.jpg",
    shortSummary: "Project-mapped Running Account (RA) invoices, BOQ billing & retention deductions.",
    verifiedWorkflows: [
      "Dedicated Construction Invoices mapped to projects and work orders with running-account (RA) numbers.",
      "BOQ/contract quantities with previous, current, and cumulative billing plus variations.",
      "Retention and advance recovery deductions with GST computed on gross under the documented flow.",
    ],
    caveat: "Construction invoices do not move inventory stock, even on material lines.",
  },
  {
    id: "services",
    name: "Service Businesses",
    examples: "Agencies, Consultancies, Repair & Maintenance",
    image: "/assets/industries/services.jpg",
    shortSummary: "SAC service billing, pro forma UPI QR requests, advance receipts & ITC expense tracking.",
    verifiedWorkflows: [
      "SAC service billing, revised quotations, and non-tax pro forma payment requests with UPI QR.",
      "Advance receipts linked and allocated upon conversion to a tax invoice.",
      "Expense vouchers with explicit GST/ITC treatment and cost-centre tagging.",
    ],
    caveat: "Recurring schedules generate due drafts on app open or manual run; they do not auto-issue.",
  },
  {
    id: "accountants",
    name: "Owners, Bookkeepers & CAs",
    examples: "Multi-ledger review, GST working papers & closing",
    image: "/assets/industries/accountants.jpg",
    shortSummary: "Double-entry Day Book, Trial Balance, CSV/XLSX bank match & GSTR-1 V2.2 / IMS V2.0.",
    verifiedWorkflows: [
      "Source-linked double-entry Day Book, Trial Balance, Profit & Loss, and Balance Sheet.",
      "CSV/XLSX bank statement matching, GSTR-1 V2.2 CSVs, GSTR-3B working tables, and IMS V2.0 recon.",
      "MSME payables ageing with Udyam fields and Confirm with CA review prompts.",
    ],
    caveat: "Prepares working papers for manual GST portal upload and CA review; does not auto-file.",
  },
];

export const MILESTONES = [
  { code: "v0.1.0", title: "Source Baseline", detail: "Version 0.1.0 across package.json, src-tauri/tauri.conf.json, and Cargo.toml at commit e08682d (18 Dec 2026)." },
  { code: "P01–P12", title: "Documents & Lineage", detail: "GST/non-GST invoices, quotations, pro formas, sales orders, delivery challans, construction RA bills, Classic & Modern Banner layouts." },
  { code: "P13", title: "Wally Document Tools", detail: "Foundational in-app chat, streamed business lookups, and human-confirmed draft creation through the business engine." },
  { code: "B03–B11", title: "Inventory, POS & Banking", detail: "Items/units, multi-godown stock, batch/serial tracking, single-level BOM, counter POS, sharing drafts, CSV/XLSX bank matching, local roles." },
  { code: "B12–B15", title: "Recon, GST Prep & Profitability", detail: "IMS Offline Utility V2.0 JSON import/decision export, Purchase Register v2.4 preset, GSTR-1 V2.2 CSVs, GSTR-3B working tables, bill/item/godown profitability." },
  { code: "G01", title: "GSTIN & UI Polish", detail: "Offline GSTIN checksums, optional off-by-default licensed HTTPS lookup, unified date-range calendar, and 11 bundled theme presets." },
  { code: "468 Tests", title: "Frontend Baseline Verified", detail: "468 frontend tests passed on committed baseline e08682d (signed Windows installer & Android device acceptance still pending release sign-off)." },
];
