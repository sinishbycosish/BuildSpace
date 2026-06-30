import type { SVGProps } from "react";

/**
 * lucide-react@1.x dropped all brand/wordmark icons (Github, Twitter, etc.).
 * This is a drop-in replacement matching lucide's sizing + `currentColor` API
 * so existing `<Github className="h-4 w-4" />` usages keep working unchanged.
 */
export function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 .5C5.73.5.98 5.24.98 11.52c0 4.94 3.2 9.13 7.65 10.61.56.1.76-.24.76-.54 0-.27-.01-1.16-.02-2.1-3.11.68-3.77-1.32-3.77-1.32-.51-1.3-1.24-1.64-1.24-1.64-1.02-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.63 1.22 3.27.93.1-.72.39-1.22.71-1.5-2.49-.28-5.1-1.24-5.1-5.54 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.43.11-2.97 0 0 .95-.3 3.11 1.15a10.8 10.8 0 0 1 5.66 0c2.16-1.46 3.11-1.15 3.11-1.15.61 1.54.23 2.69.11 2.97.72.78 1.16 1.78 1.16 3 0 4.31-2.62 5.26-5.12 5.54.4.35.76 1.03.76 2.09 0 1.51-.01 2.72-.01 3.09 0 .3.2.65.77.54a11.04 11.04 0 0 0 7.63-10.61C23.02 5.24 18.27.5 12 .5Z" />
    </svg>
  );
}
