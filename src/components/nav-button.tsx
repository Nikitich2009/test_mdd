import { useNavigate, useLocation } from "react-router-dom";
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
  const location = useLocation();
  
  return (
    <Button
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        
        // Предотвращаем навигацию если уже на этой странице
        if (location.pathname === to) {
          return;
        }
        
        navigate(to, { replace, state });
      }}
      type="button"
    />
  );
}
