type FileAltIconProps = {
  className?: string;
};

export default function FileAltIcon({ className }: FileAltIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7 3.75h6.25L18 8.5v11.75H7V3.75Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="miter"
      />
      <path
        d="M13.25 3.75V8.5H18"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="miter"
      />
      <path
        d="M9.5 11.25h6.25M9.5 14.25h6.25M9.5 17.25h4.25"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="square"
      />
    </svg>
  );
}
