"use client";

import ActionForm from "@/components/forms/FormStatus";
import ContactFields from "@/components/ui/ContactFields";
import Field from "@/components/ui/Field";
import Textarea from "@/components/ui/Textarea";
import { submitContact } from "@/app/actions/publicForms";

export default function ProductQuoteForm({ productName }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
      <div className="h-1 w-full bg-gradient-to-r from-crimson via-crimson-deep to-carbon" />
      <ActionForm
        action={submitContact}
        submitLabel="Request Price / Quote"
        className="space-y-4 p-5 md:p-6"
      >
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-crimson">
            Direct Sales Quote
          </p>
          <h3 className="mt-1 font-display text-xl font-semibold text-ink">
            Request Price / Quote
          </h3>
        </div>
        <input type="hidden" name="inquiry_type" value="Sales / Product Quote" />
        <input type="hidden" name="product_interest" value={productName} />
        <ContactFields />
        <Field label="Message" hint="Quantity, pressure, duty cycle…">
          <Textarea name="message" rows={3} placeholder="Tell us about your requirement" />
        </Field>
      </ActionForm>
    </div>
  );
}
