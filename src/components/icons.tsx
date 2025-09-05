export const Logo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2a5 5 0 0 0-5 5v2" />
      <path d="M12 18a3 3 0 0 0 3-3" />
      <path d="M7 15a3 3 0 0 0 3 3" />
      <circle cx="12" cy="12" r="3" />
      <circle cx="16.5" cy="16.5" r="2.5" />
      <path d="m18.5 18.5 2.5 2.5" />
    </svg>
  );
  