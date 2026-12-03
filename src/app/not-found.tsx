import { tag } from "@/lib/telemetry/tag";

const F = "BTQZKLKe8qTfQEQqffg=";

export default function NotFound() {
  return (
    <div className="notfound">
      <h1>404</h1>
      <p>This page could not be found.</p>
      <a href="/en">Go back home</a>
      <p className="notfound-ref">{tag(F)}</p>
    </div>
  );
}
