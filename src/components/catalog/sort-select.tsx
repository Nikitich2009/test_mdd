import { Select } from "../ui";
import type { SortKey } from "../../store";

const OPTIONS = [
  { value: "name_asc", label: "Название (А–Я)" },
  { value: "name_desc", label: "Название (Я–А)" },
  { value: "price_asc", label: "Цена (дешевле)" },
  { value: "price_desc", label: "Цена (дороже)" },
];

export function SortSelect({
  value,
  onChange,
}: Readonly<{
  value: SortKey;
  onChange: (v: SortKey) => void;
}>) {
  return (
    <Select
      value={value}
      onChange={(v) => onChange(v as SortKey)}
      options={OPTIONS}
      placeholder="Выберите сортировку"
    />
  );
}
