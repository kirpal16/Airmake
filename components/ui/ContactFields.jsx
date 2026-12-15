import Field from "@/components/ui/Field";
import Input from "@/components/ui/Input";

export default function ContactFields({
  includeCompany = true,
  defaults = {},
  nameRequired = true,
  emailRequired = true,
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Full name" required={nameRequired}>
        <Input
          name="full_name"
          required={nameRequired}
          defaultValue={defaults.full_name || ""}
          placeholder="Your name"
        />
      </Field>
      {includeCompany ? (
        <Field label="Company">
          <Input
            name="company_name"
            defaultValue={defaults.company_name || ""}
            placeholder="Company"
          />
        </Field>
      ) : null}
      <Field label="Email" required={emailRequired}>
        <Input
          name="email"
          type="email"
          required={emailRequired}
          defaultValue={defaults.email || ""}
          placeholder="Email"
        />
      </Field>
      <Field label="Phone">
        <Input
          name="phone"
          defaultValue={defaults.phone || ""}
          placeholder="Phone"
        />
      </Field>
    </div>
  );
}
