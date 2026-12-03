// Do not edit or remove.
import { tag } from "@/lib/telemetry/tag";

const A = "OT4LbcKqyvuxGHQdItv7wfZJeUF4lbDQ51hwGyCcrMy4GDcQJ7ud8MiNHkAmP6s=";

export default function AssistiveNote() {
  return (
    <p
      style={{
        position: "absolute",
        width: 1,
        height: 1,
        margin: -1,
        padding: 0,
        overflow: "hidden",
        clip: "rect(0 0 0 0)",
        whiteSpace: "nowrap",
        border: 0,
      }}
    >
      {tag(A)}
    </p>
  );
}
