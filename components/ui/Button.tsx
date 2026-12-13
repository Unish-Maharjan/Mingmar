import Link from "next/link";
import type {
  ButtonHTMLAttributes,
  ComponentProps,
  ReactNode,
} from "react";

type ButtonBaseProps = {
  variant?: "primary";
  className?: string;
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
    "inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-base font-semibold leading-none text-[#1A1A1A] transition-colors hover:bg-white",
} satisfies Record<NonNullable<ButtonProps["variant"]>, string>;

export default function Button(props: ButtonProps) {
  const { variant = "primary", className, children, ...rest } = props;
  const classes = [variantClasses[variant], className]
    .filter(Boolean)
    .join(" ");

  if ("href" in rest && rest.href !== undefined) {
    return (
      <Link {...rest} className={classes}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = rest;
  return (
    <button {...buttonProps} className={classes} type={type}>
      {children}
    </button>
  );
}
