import { Mail, MapPin, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import PanelCard from "@/components/ui/PanelCard";
import { siteConfig } from "@/lib/siteConfig";
import { cn } from "@/lib/utils";

export default function ContactNAP({
  tone = "light",
  showHours = true,
  showActions = false,
  title = "Head office",
  className,
}) {
  const dark = tone === "dark";
  const contact = siteConfig.contact;

  const content = (
    <>
      {title ? (
        <h2
          className={cn(
            "font-display text-xl font-semibold",
            dark ? "text-white" : "text-ink"
          )}
        >
          {title}
        </h2>
      ) : null}
      <ul
        className={cn(
          "space-y-4 text-sm",
          title && "mt-5",
          dark ? "text-silver" : "text-muted"
        )}
      >
        <li className="flex gap-3">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
          <span>{contact.addressLines.join(", ")}</span>
        </li>
        {contact.phones.map((p) => (
          <li key={p.href} className="flex gap-3">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
            <a href={p.href} className={dark ? "hover:text-white" : "hover:text-ink"}>
              {p.label}
            </a>
          </li>
        ))}
        {contact.emails.map((e) => (
          <li key={e.href} className="flex gap-3">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
            <a href={e.href} className={dark ? "hover:text-white" : "hover:text-ink"}>
              {e.label}
            </a>
          </li>
        ))}
        {showHours ? (
          <li className={cn("pt-1 text-xs", dark ? "text-silver/70" : "text-muted")}>
            {contact.workingHours}
          </li>
        ) : null}
      </ul>
      {showActions ? (
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={`https://wa.me/${contact.whatsapp}`} variant="primary">
            WhatsApp
          </Button>
          <Button
            href={contact.phones[0]?.href || "tel:+918200008502"}
            variant="dark"
          >
            Call now
          </Button>
        </div>
      ) : null}
    </>
  );

  if (dark) {
    return <div className={className}>{content}</div>;
  }

  return (
    <PanelCard className={className} padding="lg">
      {content}
    </PanelCard>
  );
}
