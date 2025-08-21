import {
  forwardRef,
  memo,
  type ReactNode,
  type ButtonHTMLAttributes,
} from "react";
import { cn } from "../../lib";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  leftIcon?: ReactNode;
}

export const Button = memo(
  forwardRef<HTMLButtonElement, ButtonProps>(
    ({ children, leftIcon, className, ...props }, ref) => (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center gap-2 rounded-md justify-center px-4 py-2 transition-colors",
          "hover:bg-gray-100 disabled:opacity-60",
          className,
        )}
        {...props}
      >
        {leftIcon && <span className="flex items-center">{leftIcon}</span>}
        {children}
      </button>
    ),
  ),
);

Button.displayName = "Button";
