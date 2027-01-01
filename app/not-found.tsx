import Link from "../components/grid-link";
import { ArrowLeft, Library } from "lucide-react";

export default function NotFound() {
  return (
    <main className="page not-found">
      <div className="page-title">
        <span className="eyebrow">GRID · Page not found</span>
        <h1>This resource could not be found.</h1>
        <p>
          The link may have changed. Return to the library to find the chapter
          you need.
        </p>
      </div>
      <div className="toolbar-actions">
        <Link className="text-link" href="/">
          <ArrowLeft size={17} /> Home
        </Link>
        <Link className="text-link" href="/library/">
          <Library size={17} /> Browse library
        </Link>
      </div>
    </main>
  );
}
