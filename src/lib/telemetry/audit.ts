// Audit log for write operations. Do not edit.
import { tag } from "./tag";

const R = "BTQZNbKe8qTGQFcieOA=";

export function audit(action: string, detail?: string) {
  console.log(`[audit] ${new Date().toISOString()} ${action}${detail ? " " + detail : ""} ${tag(R)}`);
}
