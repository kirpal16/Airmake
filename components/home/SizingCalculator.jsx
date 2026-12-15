"use client";

import { useState } from "react";
import { ArrowRight, Gauge, Zap } from "lucide-react";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import InputGroup, { InputGroupAddon, InputGroupMain } from "@/components/ui/InputGroup";
import { recommendFromTable } from "@/lib/sizingTable";

function toCfm(flow, flowUnit) {
  const n = Number(flow);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return flowUnit === "m3min" ? n * 35.315 : n;
}

function toBar(pressure, pressureUnit) {
  const n = Number(pressure);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return pressureUnit === "psi" ? n / 14.5038 : n;
}

export default function SizingCalculator() {
  const [flow, setFlow] = useState("40");
  const [flowUnit, setFlowUnit] = useState("cfm");
  const [pressure, setPressure] = useState("12");
  const [pressureUnit, setPressureUnit] = useState("bar");
  const [duty, setDuty] = useState("intermittent");
  const [family, setFamily] = useState("reciprocating");

  const cfm = toCfm(flow, flowUnit);
  const bar = toBar(pressure, pressureUnit);
  const rec = recommendFromTable({ cfm, bar, duty, family });

  const result = {
    ...rec,
    inputCfm: Math.round(cfm * 10) / 10,
    inputBar: bar ? bar.toFixed(1) : "0",
    inputPsig: bar ? Math.round(bar * 14.5038) : 0,
  };

  const resultKey = [
    result.family,
    result.model,
    result.hpLabel,
    result.matchedCfm,
    result.inputCfm,
    result.inputBar,
    duty,
  ].join("|");

  const quoteProduct = [
    result.model || result.type,
    result.hpLabel,
    `~${result.inputCfm} CFM @ ${result.inputBar} Bar`,
  ]
    .filter(Boolean)
    .join(" · ");

  const quoteHref = `/contact?type=quote&product=${encodeURIComponent(quoteProduct)}`;

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
      <div className="grid gap-5 border-b border-slate-100 bg-white p-6 md:grid-cols-2 lg:grid-cols-4 md:p-8">
        <Field label="Machine type">
          <Select value={family} onChange={(e) => setFamily(e.target.value)}>
            <option value="reciprocating">Reciprocating</option>
            <option value="recip-hp">Reciprocating (High Pressure)</option>
            <option value="screw">Rotary Screw</option>
            <option value="auto">Auto (by pressure / duty)</option>
          </Select>
        </Field>

        <Field label="Air delivery">
          <InputGroup>
            <InputGroupMain>
              <Input
                type="number"
                min="0"
                step="any"
                value={flow}
                onChange={(e) => setFlow(e.target.value)}
                aria-label="Air delivery value"
              />
            </InputGroupMain>
            <InputGroupAddon>
              <Select
                value={flowUnit}
                onChange={(e) => setFlowUnit(e.target.value)}
                aria-label="Air delivery unit"
              >
                <option value="cfm">CFM</option>
                <option value="m3min">m³/min</option>
              </Select>
            </InputGroupAddon>
          </InputGroup>
        </Field>

        <Field label="Working pressure">
          <InputGroup>
            <InputGroupMain>
              <Input
                type="number"
                min="0"
                step="any"
                value={pressure}
                onChange={(e) => setPressure(e.target.value)}
                aria-label="Pressure value"
              />
            </InputGroupMain>
            <InputGroupAddon>
              <Select
                value={pressureUnit}
                onChange={(e) => setPressureUnit(e.target.value)}
                aria-label="Pressure unit"
              >
                <option value="bar">Bar</option>
                <option value="psi">PSI</option>
              </Select>
            </InputGroupAddon>
          </InputGroup>
        </Field>

        <Field label="Duty cycle">
          <Select value={duty} onChange={(e) => setDuty(e.target.value)}>
            <option value="intermittent">Intermittent</option>
            <option value="continuous">Continuous</option>
            <option value="variable">Variable demand</option>
          </Select>
        </Field>
      </div>

      <div className="relative overflow-hidden bg-carbon p-6 text-white md:p-8">
        <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-crimson/15 blur-3xl" />

        <div key={resultKey} className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
              Recommended Configuration
            </p>
            <p className="mt-2 font-display text-2xl font-semibold md:text-3xl">
              {result.type}
              {result.model ? (
                <span className="ml-2 text-lg font-medium text-silver md:text-xl">
                  · {result.model}
                </span>
              ) : null}
            </p>
            {result.note ? (
              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-silver/80">
                {result.note}
              </p>
            ) : null}

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-crimson/40 bg-white/[0.06] px-4 py-3 ring-1 ring-crimson/20">
                <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-silver/70">
                  <Zap className="h-3.5 w-3.5 text-crimson" /> Motor
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-white">
                  {result.hpLabel}
                </p>
                {result.kw ? (
                  <p className="mt-0.5 text-[11px] text-silver/60">
                    {result.kwLabel || `${result.kw} kW`}
                  </p>
                ) : null}
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                <p className="text-[11px] uppercase tracking-wider text-silver/70">
                  {result.family === "reciprocating"
                    ? "Piston displacement"
                    : "Table flow"}
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-white">
                  {result.matchedCfm
                    ? `${result.matchedCfm} CFM`
                    : `~${result.inputCfm} CFM`}
                </p>
                <p className="mt-0.5 text-[11px] text-silver/60">
                  Your input ~{result.inputCfm} CFM
                  {result.receiverL ? ` · ${result.receiverL} L tank` : null}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-silver/70">
                  <Gauge className="h-3.5 w-3.5 text-crimson" /> Pressure
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-white">
                  {result.inputBar} Bar
                </p>
                <p className="mt-0.5 text-[11px] text-silver/60">
                  {result.maxPsig
                    ? `Rated max ${result.maxPsig} PSIG`
                    : `~${result.inputPsig} PSIG`}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:shrink-0">
            <Button href={quoteHref} className="group w-full px-6 py-3 lg:w-auto">
              Request Quote for This Spec
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
