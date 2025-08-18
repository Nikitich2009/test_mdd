import { Checkbox } from "../ui";

interface CategoryOption {
  value: string;
  label: string;
}

interface CategoryFiltersProps {
  options: readonly CategoryOption[];
  value: string[];
  onChange: (next: string[]) => void;
}

export function CategoryFilters({
  options,
  value,
  onChange,
}: Readonly<CategoryFiltersProps>) {
  const toggle = (v: string) => {
    const has = value.includes(v);
    onChange(has ? value.filter((x) => x !== v) : [...value, v]);
  };
  return (
    <div className="flex flex-col gap-2">
      {options.map((o) => (
        <label key={o.value} className="flex items-center gap-2">
          <Checkbox
            checked={value.includes(o.value)}
            onChange={() => toggle(o.value)}
          />
          <span>{o.label}</span>
        </label>
      ))}
    </div>
  );
}
