import type { AnimatedVisualKind } from "@/components/FeatureAnimatedSvg";

export interface FeatureVisualMeta {
  slug: string;
  image: string;
  imageAlt: string;
  svgKind: AnimatedVisualKind;
  highlightHex: string;
  bandBg: string;
  leadWord: string;
  boldPhrase: string;
  italicOutcome: string;
  steps: {
    step: string;
    title: string;
    detail: string;
  }[];
}

export const FEATURE_VISUALS: Record<string, FeatureVisualMeta> = {
  "gst-billing": {
    slug: "gst-billing",
    image: "/assets/features/billing-software-ui.jpg",
    imageAlt: "Modern Indian GST billing software interface displaying invoices, KPI cards, and CGST/SGST tax breakdown on a desktop monitor",
    svgKind: "gst-billing",
    highlightHex: "rgba(0, 173, 104, 0.35)",
    bandBg: "bg-[#b7e8d0]",
    leadWord: "Quotes to RA bills",
    boldPhrase: "GST-accurate lineage",
    italicOutcome: "zero double entry",
    steps: [
      {
        step: "01",
        title: "Create any commercial document",
        detail: "Draft a Quotation, Pro Forma (with UPI QR), Sales Order, Delivery Challan, or Tax Invoice in seconds.",
      },
      {
        step: "02",
        title: "Deterministic engine computes tax & stock",
        detail: "HSN/SAC splits, CGST/SGST vs IGST interstate rules, rounding, and cess calculate identically across UI & Wally.",
      },
      {
        step: "03",
        title: "Print, link & trace forward",
        detail: "Export Classic A4, Modern Banner, or RA formats with signed NIC IRN QR blocks intact.",
      },
    ],
  },
  pos: {
    slug: "pos",
    image: "/assets/industries/retail.jpg",
    imageAlt: "Indian retail shop cashier scanning a barcode box beside an 80mm POS terminal",
    svgKind: "pos",
    highlightHex: "rgba(157, 220, 246, 0.72)",
    bandBg: "bg-[#cdebfa]",
    leadWord: "Keyboard-first checkout",
    boldPhrase: "split tenders + hold carts",
    italicOutcome: "built for rush hours",
    steps: [
      {
        step: "01",
        title: "Scan barcode or press shortcut",
        detail: "Works smoothly with keyboard-wedge scanners; hold/recall queued customer carts mid-checkout.",
      },
      {
        step: "02",
        title: "Split Cash, Card, UPI & Bank",
        detail: "Calculate exact balance/change due across tenders and link exchange credit notes directly.",
      },
      {
        step: "03",
        title: "80 mm thermal print offline",
        detail: "Zero waiting on external cloud roundtrips—bills finalize cleanly on your local database.",
      },
    ],
  },
  inventory: {
    slug: "inventory",
    image: "/assets/industries/wholesale.jpg",
    imageAlt: "Wholesale distributor holding a tablet inspecting stacked warehouse cartons",
    svgKind: "inventory",
    highlightHex: "rgba(255, 197, 27, 0.58)",
    bandBg: "bg-[#ffe79c]",
    leadWord: "Godowns, batches & BOM",
    boldPhrase: "FEFO + serial + assembly",
    italicOutcome: "every unit accounted for",
    steps: [
      {
        step: "01",
        title: "Multi-godown & slab rules",
        detail: "Transfer stock cleanly across same-GSTIN warehouses and apply party-specific price slabs.",
      },
      {
        step: "02",
        title: "Track batches, expiry & IMEIs",
        detail: "Enforce earliest-expiry dispatch (FEFO) or record serialized electronics units per invoice.",
      },
      {
        step: "03",
        title: "Run single-level BOM production",
        detail: "Convert raw material components into finished goods while capturing wastage and landed cost.",
      },
    ],
  },
  accounting: {
    slug: "accounting",
    image: "/assets/industries/accountants.jpg",
    imageAlt: "Cloth-bound Indian ledger books and a brass fountain pen on sunlit limestone",
    svgKind: "accounting",
    highlightHex: "rgba(239, 130, 187, 0.52)",
    bandBg: "bg-[#f8cde3]",
    leadWord: "Source-linked ledgers",
    boldPhrase: "CSV/XLSX bank matching",
    italicOutcome: "always CA-ready",
    steps: [
      {
        step: "01",
        title: "Automatic double-entry journals",
        detail: "Every issued invoice, receipt, credit note, and expense voucher posts cleanly to your Day Book.",
      },
      {
        step: "02",
        title: "Reconcile bank statements quickly",
        detail: "Import CSV/XLSX bank feeds, match customer receipts or MSME supplier payables, and track ageing.",
      },
      {
        step: "03",
        title: "Export verified financials",
        detail: "Inspect live Trial Balance, P&L, and Balance Sheet plus bill/item/godown profitability reports.",
      },
    ],
  },
  "gst-reconciliation": {
    slug: "gst-reconciliation",
    image: "/assets/editorial/edition-cloud.jpg",
    imageAlt: "Distributor inspecting stock records with digital tablets before GST return preparation",
    svgKind: "gst-reconciliation",
    highlightHex: "rgba(243, 107, 80, 0.42)",
    bandBg: "bg-[#f9c1b5]",
    leadWord: "Portal-ready GST working",
    boldPhrase: "IMS V2.0 + GSTR-1 V2.2",
    italicOutcome: "zero surprise filings",
    steps: [
      {
        step: "01",
        title: "Validate GSTINs & generate GSTR CSVs",
        detail: "Offline GSTIN checksum verification, GSTR-1 V2.2 CSV sections, and GSTR-3B working tables.",
      },
      {
        step: "02",
        title: "Import IMS V2.0 & match purchases",
        detail: "Cross-check supplier bills via Purchase Register v2.4 and mark Accept, Reject, or Pending decisions.",
      },
      {
        step: "03",
        title: "Human-verified portal upload",
        detail: "Export NIC e-invoice / e-way JSON and upload cleanly with your CA on the official portal.",
      },
    ],
  },
  wally: {
    slug: "wally",
    image: "/assets/wally/wally-personality.jpg",
    imageAlt: "Wally plush characters sitting together representing AI billing help across lookups and drafts",
    svgKind: "wally",
    highlightHex: "rgba(157, 220, 246, 0.72)",
    bandBg: "bg-[#cdebfa]",
    leadWord: "Read lookups + human drafts",
    boldPhrase: "engine-computed answers",
    italicOutcome: "never invents a number",
    steps: [
      {
        step: "01",
        title: "Ask in plain language",
        detail: "Query overdue customers, low godown stock, or GSTR differences using floating or full-page chat.",
      },
      {
        step: "02",
        title: "Engine calculates verified figures",
        detail: "Wally invokes tested tools and prepares quotes, invoices, or payment drafts safely.",
      },
      {
        step: "03",
        title: "Approve with human confirmation",
        detail: "Review every citation and click once to save or issue—with full audit trail logging.",
      },
    ],
  },
};
