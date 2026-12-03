import { ArrowLeft } from "lucide-react";
import { Link } from "../components/Link.tsx";
import { demoPaths } from "./paths.ts";

export function BackToServices() {
  return (
    <Link href={demoPaths.home} className="inline-flex items-center gap-2">
      <ArrowLeft aria-hidden className="size-4" strokeWidth={2} />
      All services
    </Link>
  );
}
