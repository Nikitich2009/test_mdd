import { useNavigate } from "react-router-dom";
import { Button, type ButtonProps } from "./ui";

type NavButtonProps = ButtonProps & {
  to: string;
  replace?: boolean;
  state?: unknown;
};

export function NavButton({
  to,
  replace,
  state,
  onClick,
  ...rest
}: NavButtonProps) {
  const navigate = useNavigate();
  return (
    <Button
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        navigate(to, { replace, state });
      }}
      type="button"
    />
  );
}
