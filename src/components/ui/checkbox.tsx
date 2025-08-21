import * as React from "react";
import { cn } from "../../lib";

export interface CheckboxProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className, ...props }, ref) => {
    return (
      <label className="inline-flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          ref={ref}
          className={cn(
            "h-4 w-4 rounded border border-gray-300 appearance-none cursor-pointer",
            "checked:bg-gray-600 checked:border-gray-600 checked:before:content-['✔'] checked:before:text-white checked:before:flex checked:before:items-center checked:before:justify-center checked:before:text-sm",
            className,
          )}
          {...props}
        />
        {label && <span className="text-sm text-gray-800">{label}</span>}
      </label>
    );
  },
);

Checkbox.displayName = "Checkbox";
