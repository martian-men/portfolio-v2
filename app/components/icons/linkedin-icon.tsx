type LinkedInIconProps = {
  className?: string;
};

export default function LinkedInIcon({ className }: LinkedInIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M6.94 8.5H3.56V20H6.94V8.5ZM5.25 3C4.17 3 3.5 3.72 3.5 4.66C3.5 5.58 4.15 6.31 5.21 6.31H5.23C6.33 6.31 7 5.58 7 4.66C6.98 3.72 6.33 3 5.25 3ZM20.5 12.92C20.5 9.4 18.63 7.76 16.14 7.76C14.13 7.76 13.23 8.89 12.73 9.68V8.5H9.35C9.39 9.28 9.35 20 9.35 20H12.73V13.58C12.73 13.24 12.75 12.9 12.85 12.66C13.12 11.98 13.73 11.27 14.77 11.27C16.14 11.27 16.69 12.34 16.69 13.91V20H20.07V13.51C20.07 13.16 20.06 12.82 20.5 12.92Z" />
    </svg>
  );
}
