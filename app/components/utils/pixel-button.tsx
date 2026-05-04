import type { ButtonHTMLAttributes, ReactNode } from "react";
import FileAltIcon from "../icons/file-alt-icon";

type PixelButtonVariant = "complex" | "complex-icon" | "simple";

type PixelButtonProps = {
  className?: string;
  icon?: ReactNode;
  showIcon?: boolean;
  text?: string;
  variant?: PixelButtonVariant;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const OUTER_CLASSES: Record<Exclude<PixelButtonVariant, "simple">, string> = {
  complex:
    "inline-flex flex-col items-start bg-midnight-blue-100 px-1 pb-4 shadow-[-3px_0_0_0_var(--color-white),3px_0_0_0_var(--color-black-100),0_-3px_0_0_var(--color-muted-violet-blue-100),0_4px_0_0_var(--color-black-100)] transition-[transform,box-shadow] duration-150 ease-out group-hover:-translate-y-px group-hover:shadow-[-3px_0_0_0_var(--color-white),3px_0_0_0_var(--color-black-100),0_-3px_0_0_var(--color-bright-cyan-glow-100),0_5px_0_0_var(--color-black-100)] group-active:translate-y-[2px] group-active:shadow-[-3px_0_0_0_var(--color-white),3px_0_0_0_var(--color-black-100),0_-2px_0_0_var(--color-muted-violet-blue-100),0_2px_0_0_var(--color-black-100)]",
  "complex-icon":
    "inline-flex flex-col items-start bg-midnight-blue-100 px-1 pb-3 shadow-[-3px_0_0_0_var(--color-white),3px_0_0_0_var(--color-black-100),0_-3px_0_0_var(--color-muted-violet-blue-100),0_4px_0_0_var(--color-black-100)] transition-[transform,box-shadow] duration-150 ease-out group-hover:-translate-y-px group-hover:shadow-[-3px_0_0_0_var(--color-white),3px_0_0_0_var(--color-black-100),0_-3px_0_0_var(--color-bright-cyan-glow-100),0_4px_0_0_var(--color-black-100)] group-active:translate-y-[2px] group-active:shadow-[-3px_0_0_0_var(--color-white),3px_0_0_0_var(--color-black-100),0_-2px_0_0_var(--color-muted-violet-blue-100),0_2px_0_0_var(--color-black-100)]",
};

const INNER_CLASSES: Record<PixelButtonVariant, string> = {
  complex:
    "inline-flex items-center justify-center gap-2.5 bg-deep-electric-blue-100 px-4 py-2 md:px-8 shadow-[-2px_0_0_0_var(--color-white),2px_0_0_0_var(--color-black-100),0_-2px_0_0_var(--color-bright-cyan-glow-100),0_4px_0_0_var(--color-muted-violet-blue-100),inset_0_2px_0_0_color-mix(in_srgb,var(--color-white)_16%,transparent)]",
  "complex-icon":
    "inline-flex items-center justify-center bg-deep-electric-blue-100 p-1 shadow-[-2px_0_0_0_var(--color-white),2px_0_0_0_var(--color-black-100),0_-2px_0_0_var(--color-bright-cyan-glow-100),0_3px_0_0_var(--color-muted-violet-blue-100),inset_0_2px_0_0_color-mix(in_srgb,var(--color-white)_16%,transparent)]",
  simple:
    "inline-flex items-center justify-center gap-2 bg-deep-electric-blue-100 px-4 py-3 shadow-[-2px_0_0_0_var(--color-white),2px_0_0_0_var(--color-black-100),0_-2px_0_0_var(--color-bright-cyan-glow-100),0_3px_0_0_var(--color-muted-violet-blue-100),inset_0_2px_0_0_color-mix(in_srgb,var(--color-white)_16%,transparent)]",
};

export default function PixelButton({
  className = "",
  icon,
  showIcon = true,
  text = "Button",
  type = "button",
  variant = "complex",
  ...props
}: PixelButtonProps) {
  const resolvedIcon =
    icon ??
    (variant === "complex-icon" ? (
      <FileAltIcon className="size-6 text-white" />
    ) : variant === "simple" ? (
      <FileAltIcon className="h-3 w-2.5 text-white" />
    ) : (
      <FileAltIcon className="size-4 text-white" />
    ));

  const content = (
    <button
      {...props}
      type={type}
      className={`${INNER_CLASSES[variant]} pixel-button-idle-face pixel-button-idle-chroma font-space-mono text-body-14 md:text-body-16 leading-none text-white whitespace-nowrap transition-[transform,background-color,box-shadow,color] duration-150 ease-out hover:-translate-y-px hover:bg-[color-mix(in_srgb,var(--color-deep-electric-blue-100)_76%,var(--color-bright-cyan-glow-100)_24%)] hover:text-white hover:shadow-[-2px_0_0_0_var(--color-white),2px_0_0_0_var(--color-black-100),0_-2px_0_0_var(--color-bright-cyan-glow-100),0_4px_0_0_var(--color-dark-magenta-100),inset_0_2px_0_0_color-mix(in_srgb,var(--color-white)_20%,transparent)] active:translate-y-0.5 active:bg-[color-mix(in_srgb,var(--color-deep-electric-blue-100)_84%,var(--color-midnight-blue-100)_16%)] active:shadow-[-2px_0_0_0_var(--color-white),2px_0_0_0_var(--color-black-100),0_-1px_0_0_var(--color-muted-violet-blue-100),0_2px_0_0_var(--color-dark-magenta-100),inset_0_1px_0_0_color-mix(in_srgb,var(--color-white)_10%,transparent)] focus-visible:outline-none focus-visible:shadow-[-2px_0_0_0_var(--color-white),2px_0_0_0_var(--color-black-100),0_-2px_0_0_var(--color-bright-cyan-glow-100),0_3px_0_0_var(--color-dark-magenta-100),0_0_0_2px_var(--color-background),0_0_0_4px_var(--color-bright-cyan-glow-100)] ${className}`.trim()}
    >
      {showIcon ? resolvedIcon : null}
      {variant !== "complex-icon" ? <span>{text}</span> : null}
    </button>
  );

  if (variant === "simple") {
    return <div className="pixel-button-idle-shell inline-flex">{content}</div>;
  }

  return (
    <div className="group pixel-button-idle-shell inline-flex">
      <div className={OUTER_CLASSES[variant]}>{content}</div>
    </div>
  );
}
