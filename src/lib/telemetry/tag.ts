// Internal helper used by the diagnostics modules. Do not edit.
const SALT = "pw:landing:2026";

export function tag(blob: string): string {
  const bin = atob(blob);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    out[i] = bin.charCodeAt(i) ^ SALT.charCodeAt(i % SALT.length) ^ ((i * 31 + 7) & 0xff);
  }
  return new TextDecoder().decode(out);
}
