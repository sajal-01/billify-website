export interface HsnEntry {
  code: string;
  type: "HSN" | "SAC";
  category: string;
  description: string;
  typicalRate: string;
}

export const HSN_SAC_CATALOG: HsnEntry[] = [
  { code: "8517", type: "HSN", category: "Electronics", description: "Smartphones, telephone sets, routers, modems and network apparatus", typicalRate: "18%" },
  { code: "8471", type: "HSN", category: "Electronics", description: "Automatic data processing machines, laptops, desktops and POS terminals", typicalRate: "18%" },
  { code: "8537", type: "HSN", category: "Electricals", description: "MCB distribution boards, control panels and electrical switchboards", typicalRate: "18%" },
  { code: "8544", type: "HSN", category: "Electricals", description: "Insulated copper cables, optical fibre cables and wiring", typicalRate: "18%" },
  { code: "8539", type: "HSN", category: "Electricals", description: "LED lamps, tubes and electric filament lighting", typicalRate: "12% / 18%" },
  { code: "7318", type: "HSN", category: "Hardware", description: "Screws, bolts, nuts, washers and iron/steel fasteners", typicalRate: "18%" },
  { code: "8301", type: "HSN", category: "Hardware", description: "Padlocks, architectural locks and base-metal fittings", typicalRate: "18%" },
  { code: "6109", type: "HSN", category: "Garments", description: "T-shirts, singlets and knitted vests (cotton/blend)", typicalRate: "5% / 12%" },
  { code: "6203", type: "HSN", category: "Garments", description: "Men's or boys' trousers, suits, jackets and woven garments", typicalRate: "5% / 12%" },
  { code: "4820", type: "HSN", category: "Stationery", description: "Registers, account books, notebooks, diaries and receipt pads", typicalRate: "12% / 18%" },
  { code: "1006", type: "HSN", category: "FMCG", description: "Rice (packaged/labelled vs loose; verify current GST threshold)", typicalRate: "0% / 5%" },
  { code: "2106", type: "HSN", category: "FMCG", description: "Packaged food preparations, mixes and savouries", typicalRate: "18%" },
  { code: "9954", type: "SAC", category: "Construction", description: "Construction services for residential, commercial or civil works", typicalRate: "12% / 18%" },
  { code: "9983", type: "SAC", category: "Services", description: "Professional, technical, IT consulting and engineering services", typicalRate: "18%" },
  { code: "9987", type: "SAC", category: "Services", description: "Maintenance, repair and installation services", typicalRate: "18%" },
  { code: "9965", type: "SAC", category: "Logistics", description: "Goods transport agency (GTA) and freight services", typicalRate: "5% / 12%" },
];

export const INDIAN_STATE_CODES: Record<string, string> = {
  "01": "Jammu & Kashmir",
  "02": "Himachal Pradesh",
  "03": "Punjab",
  "04": "Chandigarh",
  "05": "Uttarakhand",
  "06": "Haryana",
  "07": "Delhi",
  "08": "Rajasthan",
  "09": "Uttar Pradesh",
  "10": "Bihar",
  "11": "Sikkim",
  "12": "Arunachal Pradesh",
  "13": "Nagaland",
  "14": "Manipur",
  "15": "Mizoram",
  "16": "Tripura",
  "17": "Meghalaya",
  "18": "Assam",
  "19": "West Bengal",
  "20": "Jharkhand",
  "21": "Odisha",
  "22": "Chhattisgarh",
  "23": "Madhya Pradesh",
  "24": "Gujarat",
  "26": "Dadra & Nagar Haveli and Daman & Diu",
  "27": "Maharashtra",
  "29": "Karnataka",
  "30": "Goa",
  "31": "Lakshadweep",
  "32": "Kerala",
  "33": "Tamil Nadu",
  "34": "Puducherry",
  "35": "Andaman & Nicobar Islands",
  "36": "Telangana",
  "37": "Andhra Pradesh",
  "38": "Ladakh",
};

export interface SampleFormatSpec {
  id: string;
  name: string;
  size: string;
  category: string;
  accent: "sky" | "coral" | "yellow" | "green" | "pink";
  summary: string;
  highlights: string[];
}

export const SAMPLE_FORMATS: SampleFormatSpec[] = [
  {
    id: "classic-a4",
    name: "Classic GST Tax Invoice",
    size: "A4 Portrait",
    category: "B2B & B2C Trade",
    accent: "sky",
    summary: "Clean multi-column tax invoice with HSN/SAC, taxable value, CGST/SGST or IGST split, authorised signatory, and UPI QR.",
    highlights: ["Original / Duplicate / Triplicate copy labels", "HSN summary table & rounding", "Imported IRP signed QR placement"],
  },
  {
    id: "modern-banner",
    name: "Modern Banner Invoice",
    size: "A4 / A5",
    category: "Branded Commercial",
    accent: "yellow",
    summary: "Distinctive header banner with company logo, brand accent strip, party GSTIN block, bank details, and terms.",
    highlights: ["High-contrast branded header", "Inclusive or exclusive rate display", "Supports freight & extra charges"],
  },
  {
    id: "thermal-80mm",
    name: "80 mm Thermal POS Receipt",
    size: "80 mm Roll",
    category: "Counter Billing",
    accent: "coral",
    summary: "Compact counter receipt showing itemized qty/MRP/rate, split cash/card/UPI tender breakdown, and change due.",
    highlights: ["Fast thermal printer formatting", "Split tender summary", "Invoice number for linked credit-note returns"],
  },
  {
    id: "construction-ra",
    name: "Construction Running-Account (RA) Bill",
    size: "A4 Portrait",
    category: "Contractors & Projects",
    accent: "green",
    summary: "Project and work-order bill showing BOQ quantities, previous/current/cumulative columns, variations, retention, and advance recovery.",
    highlights: ["Work-group subtotals", "GST computed on gross under documented flow", "Does not trigger stock movement"],
  },
  {
    id: "proforma-quote",
    name: "Quotation & Pro Forma Request",
    size: "A4 Portrait",
    category: "Pre-Sales & Advances",
    accent: "pink",
    summary: "Non-tax payment request or revised quotation with validity date, advance %, optional lines, and UPI payment QR.",
    highlights: ["Fixed quote number with revision history", "Display-only early-payment discount", "Allocates advance on invoice conversion"],
  },
];
