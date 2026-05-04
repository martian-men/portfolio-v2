type MartinMenLogoIconProps = {
  className?: string;
};

export default function MartinMenLogoIcon({
  className,
}: MartinMenLogoIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 41 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M20.5 3.5L35.5 29.5H5.5L20.5 3.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.5 3.5L15 13L20.5 18.5L26 13L20.5 3.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 29.5L15 20L20.5 25.5L15 36.5L9.5 29.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M31.5 29.5L26 20L20.5 25.5L26 36.5L31.5 29.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 13L9.5 22.5M26 13L31.5 22.5M20.5 18.5V25.5M13 33H28"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
