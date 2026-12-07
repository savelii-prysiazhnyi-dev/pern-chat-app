interface GenderSelectorProps {
  selectedGender: "male" | "female" | "";
  onSelect: (gender: "male" | "female") => void;
}

export default function GenderSelector({ selectedGender, onSelect }: GenderSelectorProps) {
  const options: Array<{ value: "male" | "female"; label: string }> = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
  ];

  return (
    <div className="space-y-1.5">
      <span className="block text-xs font-medium uppercase tracking-wider text-muted">
        Avatar Style
      </span>
      <div className="grid grid-cols-2 gap-2.5">
        {options.map((option) => {
          const active = selectedGender === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onSelect(option.value)}
              className={`rounded-2xl border px-4 py-2.5 text-sm font-medium transition-all ${
                active
                  ? "border-obsidian bg-obsidian text-white shadow-sm"
                  : "border-hairline bg-white text-ink hover:border-ink/25 hover:bg-canvas"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
