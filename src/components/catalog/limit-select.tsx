import { Select } from "../select";
import { PAGINATION_LIMITS } from "../../constants";

const OPTIONS = PAGINATION_LIMITS.map((limit) => ({
  value: limit.toString(),
  label: `${limit}`,
}));

interface LimitSelectProps {
  value: number;
  onChange: (limit: number) => void;
}

export function LimitSelect({ value, onChange }: LimitSelectProps) {
  return (
    <Select
      value={value.toString()}
      onChange={(v) => onChange(Number(v))}
      options={OPTIONS}
      placeholder="Количество товаров"
    />
  );
}
