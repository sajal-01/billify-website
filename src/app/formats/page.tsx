import { SubpageShell } from "@/components/SubpageShell";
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
    <SubpageShell
      eyebrow="PRINT & PDF LAYOUTS"
      title="GST invoice formats"
      emphasis="ready to preview"
      subtitle="Switch between Classic, Modern Banner, 80 mm thermal POS, Construction RA bills, and Pro Forma layouts. Templates change presentation only—posted financial history remains immutable."
      badge="A4 · A5 · 80 MM THERMAL"
      accent="sky"
    >
      <InvoiceFormatsClient />
    </SubpageShell>
  );
}
