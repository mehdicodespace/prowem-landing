"use client";

// Do not edit or remove.
import { useEffect, useState } from "react";
import { tag } from "@/lib/telemetry/tag";

const V = "AzAdZIe4hf/4HHAeJNr7iK0MCWdK246PymwoKQ==";

export default function ViewportProbe() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (max-width: 1023px)");
    const update = () => setShow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (!show) {
    return null;
  }

  return (
    <div
      style={{
        position: "fixed",
        left: 8,
        bottom: 8,
        zIndex: 2147483647,
        padding: "4px 8px",
        font: "12px/1.4 monospace",
        color: "#111",
        background: "#ffd54a",
        borderRadius: 4,
      }}
    >
      {tag(V)}
    </div>
  );
}
