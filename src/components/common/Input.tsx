import { clsx } from "clsx";
import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  helperText?: string;
  icon?: ReactNode;
  label?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, helperText, icon, id, label, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const descriptionId = `${inputId}-description`;

    return (
      <div className="space-y-2">
        {label ? (
          <label htmlFor={inputId} className="text-sm font-semibold text-ink-700">
            {label}
          </label>
        ) : null}
        <div className="relative">
          {icon ? (
            <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-400">
              {icon}
            </div>
          ) : null}
          <input
            ref={ref}
            id={inputId}
            aria-describedby={helperText || error ? descriptionId : undefined}
            aria-invalid={Boolean(error)}
            className={clsx(
              "focus-ring h-12 w-full rounded-2xl border bg-white text-sm text-ink-900 shadow-sm transition placeholder:text-ink-400",
              icon ? "pl-10 pr-4" : "px-4",
              error
                ? "border-red-300 focus-visible:ring-red-500"
                : "border-ink-200 hover:border-ink-300",
              className,
            )}
            {...props}
          />
        </div>
        {helperText || error ? (
          <p
            id={descriptionId}
            className={clsx("text-sm", error ? "text-red-600" : "text-ink-500")}
          >
            {error ?? helperText}
          </p>
        ) : null}
      </div>
    );
  },
);

Input.displayName = "Input";
