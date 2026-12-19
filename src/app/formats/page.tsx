import { InvoiceFormatsClient } from "@/components/InvoiceFormatsClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "GST Invoice Formats & Thermal Receipt Layouts",
  description:
    "Explore Classic A4, Modern Banner, 80 mm thermal POS receipt, Construction RA bill, and Pro Forma / Quotation print layouts supported in Billify.",
  path: "/formats",
});

export default function FormatsPage() {
  return (
    <div className="bg-[#f3efe6] text-[#171715]">
      <div className="max-w-[1260px] mx-auto px-5 md:px-[clamp(22px,5vw,80px)] pt-8 md:pt-12 pb-12 md:pb-16">
        <h1 className="sr-only">GST invoice formats ready to preview</h1>
        <InvoiceFormatsClient />
      </div>
    </div>
  );
}
