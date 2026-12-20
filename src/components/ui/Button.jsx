import { Link } from "react-router-dom";

const baseStyle = [
  "ui-button relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-none border text-center font-semibold leading-normal no-underline cursor-pointer sm:gap-3",
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 [&_svg]:shrink-0",
  "disabled:cursor-not-allowed disabled:border-zinc-700 disabled:bg-zinc-900 disabled:text-zinc-400 disabled:before:hidden",
  "motion-safe:transition-colors motion-safe:duration-350 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]",
].join(" ");

const variants = {
  primary: [
    "border-blue-500 bg-blue-600 text-white",
    "before:pointer-events-none before:absolute before:top-0 before:-left-[30%] before:-z-10 before:h-[250%] before:w-[160%] before:translate-y-[45%] before:rounded-t-[50%] before:bg-zinc-50 before:content-['']",
    "focus-visible:border-zinc-50 focus-visible:text-zinc-950 focus-visible:before:-translate-y-[45%]",
    "[@media(hover:hover)]:hover:border-zinc-50 [@media(hover:hover)]:hover:text-zinc-950 [@media(hover:hover)]:hover:before:-translate-y-[45%]",
    "disabled:hover:border-zinc-700 disabled:hover:text-zinc-400",
    "motion-safe:before:transition-transform motion-safe:before:duration-650 motion-safe:before:ease-[cubic-bezier(0.22,1,0.36,1)]",
  ].join(" "),
  outline: [
    "border-zinc-600 bg-zinc-950/40 text-zinc-200",
    "focus-visible:border-zinc-400 focus-visible:bg-zinc-900 focus-visible:text-white",
    "[@media(hover:hover)]:hover:border-zinc-400 [@media(hover:hover)]:hover:bg-zinc-900 [@media(hover:hover)]:hover:text-white",
    "disabled:hover:border-zinc-700 disabled:hover:text-zinc-400",
  ].join(" "),
};

const sizes = {
  default: "min-h-13 px-3 py-3 text-sm sm:px-7 md:text-[15px]",
  compact: "min-h-11 px-3 py-2 text-sm sm:px-4",
};

export default function Button({
  children,
  variant = "primary",
  size = "default",
  to,
  href,
  disabled = false,
  type = "button",
  className = "",
  ...props
}) {
  const Component = disabled ? "button" : to ? Link : href ? "a" : "button";
  const destination =
    Component === Link ? { to } : Component === "a" ? { href } : { type, disabled };

  return (
    <Component
      {...props}
      {...destination}
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </Component>
  );
}
