import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type {
  ButtonHTMLAttributes,
  ComponentProps,
  ReactNode,
} from "react";

type ButtonBaseProps = {
  variant?: "primary";
  className?: string;
  icon?: boolean;
  children: ReactNode;
};

type LinkButtonProps = ButtonBaseProps &
  Omit<ComponentProps<typeof Link>, "children" | "className">;

type NativeButtonProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
    href?: never;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const variantClasses = {
  primary:
    "group/btn relative inline-flex items-center justify-center overflow-hidden rounded-full bg-primary px-8 py-3.5 text-base font-semibold leading-none text-[#1C1C1C] shadow-sm outline outline-2 outline-offset-2 outline-transparent transition-[color,box-shadow,transform] duration-500 hover:text-[#FFF8E6] hover:shadow-lg focus-visible:text-[#FFF8E6] focus-visible:outline-[#1C1C1C] active:scale-95 motion-reduce:transition-none",
} satisfies Record<NonNullable<ButtonProps["variant"]>, string>;

export default function Button(props: ButtonProps) {
  const {
    variant = "primary",
    className,
    icon = true,
    children,
    ...rest
  } = props;

  const classes = [variantClasses[variant], className]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span
        aria-hidden="true"
        className="absolute inset-0 translate-y-full rounded-t-[100%] bg-[#1C1C1C] transition-all duration-500 ease-out group-hover/btn:translate-y-0 group-hover/btn:rounded-t-none group-focus-visible/btn:translate-y-0 group-focus-visible/btn:rounded-t-none motion-reduce:transition-none"
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        {icon && (
          <ArrowUpRight
            aria-hidden="true"
            className="size-[1.1em] transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
            strokeWidth={2.2}
          />
        )}
      </span>
    </>
  );

  if ("href" in rest && rest.href !== undefined) {
    return (
      <Link {...rest} className={classes}>
        {content}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = rest;
  return (
    <button {...buttonProps} className={classes} type={type}>
      {content}
    </button>
  );
}