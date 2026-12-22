type Props = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  id?: string;
  className?: string;
  /** Dark listing form vs light modal */
  variant?: "dark" | "light";
};

export default function CareerMarketingOptIn({
  checked,
  onChange,
  id = "career-marketing-opt-in",
  className = "",
  variant = "light",
}: Props) {
  const label =
    variant === "dark"
      ? "text-slate-200 group-hover:text-white"
      : "text-slate-700 group-hover:text-slate-900";

  return (
    <label
      htmlFor={id}
      className={`group flex cursor-pointer items-start gap-3 rounded-xl border px-3 py-3 text-sm leading-6 ${
        variant === "dark"
          ? "border-cyan-400/30 bg-cyan-500/10"
          : "border-blue-200 bg-blue-50"
      } ${className}`}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
      />
      <span className={label}>
        Also send me weekly remote &amp; fresher job alerts and free career resources from NSL
        Digital Lab
      </span>
    </label>
  );
}
