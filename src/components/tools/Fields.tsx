"use client";

/** A number the visitor types. Empty means "not given": the tool never fills in a figure for them. */
export function NumberField({
  label,
  help,
  value,
  onChange,
  prefix,
  suffix,
  wide,
}: {
  label: string;
  help?: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  prefix?: string;
  suffix?: string;
  wide?: boolean;
}) {
  // "1.2.3" or a lone "." is typed text that is not a number: say so, instead of treating the box as empty.
  const invalid = notANumber(value);
  return (
    <label className={`flex flex-col ${wide ? "sm:col-span-2" : ""}`}>
      <span className="text-[0.95rem] font-semibold leading-snug text-navy-950">{label}</span>
      <span className="mt-2 flex items-center gap-2">
        <span className={`flex h-12 w-full max-w-[10rem] items-center rounded-xl border bg-white px-3.5 transition focus-within:ring-2 ${invalid ? "border-red-600 focus-within:ring-red-600/30" : "border-cloud focus-within:border-teal-500 focus-within:ring-teal-500/30"}`}>
          {prefix && <span className="mr-1 text-slate-ink">{prefix}</span>}
          <input
            inputMode="decimal"
            value={value}
            onChange={(e) => onChange(e.target.value.replace(/[^0-9.]/g, ""))}
            aria-invalid={invalid || undefined}
            className="w-full min-w-0 bg-transparent text-lg font-semibold text-navy-950 outline-none"
          />
        </span>
        {suffix && <span className="text-sm text-slate-ink">{suffix}</span>}
      </span>
      {invalid && (
        <span role="alert" className="mt-1.5 block text-sm font-semibold leading-snug text-red-700">
          That is not a number. Use digits and one decimal point, like 12 or 12.5.
        </span>
      )}
      {help && <span className="mt-1.5 block text-sm leading-snug text-slate-ink">{help}</span>}
    </label>
  );
}

export function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
  wide,
}: {
  label: string;
  value: T;
  options: { key: T; label: string }[];
  onChange: (v: T) => void;
  wide?: boolean;
}) {
  return (
    <label className={`flex flex-col ${wide ? "sm:col-span-2" : ""}`}>
      <span className="text-[0.95rem] font-semibold leading-snug text-navy-950">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="mt-2 h-12 w-full rounded-xl border border-cloud bg-white px-3 text-base font-semibold text-navy-950 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30"
      >
        {options.map((o) => (
          <option key={o.key} value={o.key}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export const toNum = (s: string): number | null => {
  if (s.trim() === "") return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
};
/** Something is typed, and it is not a number ("1.2.3", "."). */
export function notANumber(s: string): boolean {
  return s.trim() !== "" && toNum(s) === null;
}
export const fmt = (n: number, digits = 0) =>
  n.toLocaleString("en-US", { maximumFractionDigits: digits, minimumFractionDigits: 0 });
export const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
