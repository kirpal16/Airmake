"use client";

import { useMemo, useState } from "react";
import { Mail, MapPin, Phone, RotateCcw } from "lucide-react";
import Chip from "@/components/ui/Chip";
import DataTable from "@/components/ui/DataTable";
import Field from "@/components/ui/Field";
import FilterPanel from "@/components/ui/FilterPanel";
import SearchInput from "@/components/ui/SearchInput";
import Select from "@/components/ui/Select";

export default function DealerLocator({ dealers = [] }) {
  const [q, setQ] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");

  const states = useMemo(
    () => [...new Set(dealers.map((d) => d.state).filter(Boolean))].sort(),
    [dealers]
  );
  const cities = useMemo(
    () =>
      [
        ...new Set(
          dealers.filter((d) => !state || d.state === state).map((d) => d.city).filter(Boolean)
        ),
      ].sort(),
    [dealers, state]
  );

  const filtered = useMemo(() => {
    return dealers.filter((d) => {
      const hay = `${d.company_name} ${d.city} ${d.state} ${d.pincode} ${d.address}`.toLowerCase();
      if (q && !hay.includes(q.toLowerCase())) return false;
      if (state && d.state !== state) return false;
      if (city && d.city !== city) return false;
      return true;
    });
  }, [dealers, q, state, city]);

  const hasFilters = Boolean(q || state || city);

  function resetFilters() {
    setQ("");
    setState("");
    setCity("");
  }

  const columns = [
    {
      key: "company_name",
      header: "Dealer",
      cell: (d) => (
        <div>
          <p className="font-display text-sm font-semibold text-ink">{d.company_name}</p>
          {d.contact_person ? <p className="mt-0.5 text-xs text-muted">{d.contact_person}</p> : null}
        </div>
      ),
    },
    {
      key: "address",
      header: "Location",
      cell: (d) => (
        <div className="flex items-start gap-2 text-xs leading-relaxed text-muted">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-crimson" />
          <span>
            {d.address}, {d.city}, {d.state} {d.pincode}
          </span>
        </div>
      ),
    },
    {
      key: "phone",
      header: "Contact",
      cell: (d) => (
        <div className="space-y-1 text-xs">
          {d.phone ? (
            <a
              href={`tel:${d.phone}`}
              className="inline-flex items-center gap-1.5 font-medium text-ink transition hover:text-crimson"
            >
              <Phone className="h-3 w-3 text-crimson" />
              {d.phone}
            </a>
          ) : null}
          {d.email ? (
            <a
              href={`mailto:${d.email}`}
              className="flex items-center gap-1.5 text-muted transition hover:text-crimson"
            >
              <Mail className="h-3 w-3 text-crimson" />
              {d.email}
            </a>
          ) : null}
        </div>
      ),
    },
    {
      key: "services",
      header: "Services",
      cell: (d) => (
        <div className="flex flex-wrap gap-1.5">
          {(d.services || []).map((s) => (
            <Chip key={s} size="sm" variant="status">
              {s}
            </Chip>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <FilterPanel title="Find a dealer" columns={3}>
        <Field label="Search">
          <SearchInput
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="City, pin, dealer name…"
          />
        </Field>
        <Field label="State">
          <Select
            value={state}
            onChange={(e) => {
              setState(e.target.value);
              setCity("");
            }}
          >
            <option value="">All states</option>
            {states.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="City">
          <Select value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="">All cities</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </Field>
      </FilterPanel>

      <DataTable
        columns={columns}
        rows={filtered}
        empty="No dealers match your filters"
        toolbar={
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted">
              <span className="font-display font-semibold text-ink">{filtered.length}</span>{" "}
              authorized {filtered.length === 1 ? "dealer" : "dealers"}
            </p>
            {hasFilters ? (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-ink transition hover:border-crimson/50 hover:text-crimson"
              >
                <RotateCcw className="h-3 w-3" />
                Clear filters
              </button>
            ) : null}
          </div>
        }
      />
    </div>
  );
}
