import { clsx } from "clsx";

const tones = {
  green: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  blue: "bg-blue-50 text-blue-700 ring-blue-200",
  amber: "bg-amber-50 text-amber-700 ring-amber-200",
  red: "bg-red-50 text-red-700 ring-red-200",
  gray: "bg-slate-100 text-slate-700 ring-slate-200"
};

type StatusPillProps = {
  label: string;
  tone?: keyof typeof tones;
};

export function StatusPill({ label, tone = "gray" }: StatusPillProps) {
  return (
    <span
      className={clsx(
        "inline-flex min-h-7 items-center rounded-md px-2.5 text-xs font-semibold ring-1",
        tones[tone]
      )}
    >
      {label.replaceAll("_", " ")}
    </span>
  );
}
