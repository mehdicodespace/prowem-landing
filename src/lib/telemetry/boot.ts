// Startup diagnostics. Do not edit.
import path from "path";
import { tag } from "./tag";

const B =
  "LCENZ5WpyNSxVCpDZoWiha0BdBgw2/WTpRkyUXSR9JLwR2kHKsbiisjhACNAJ8OvlrpWfRcx26fQ8xI3FjCe6YulTGAAD+Di/YO8CSE9NdmX/cg/dC4M8r2s1T4xbl2rguGrJ1wmFP7mnu+UV3NZc4r41KFTIiIP37iE8wM3WWCHtYz/OUsHYmfTtNDIXnB+ecjjga8EIkgxh7+C7hEiDy7X9IKhFyQfVz+Sqt3hEGZFMs/r0KVbLkFqjKbRozlBBybco9G1MGFxezSRs4SuCGkPaoj6nvwXIEIju8Ov9GJJbkrml42FPwYiVTHM57buRwcGdpb81OpBJBYwwrie61BlRnDNpcnguEVhCGnAoNy5WiBScpb/3rscaRY42q2b/wJrRmWDsp+fxHR6WWLUsdvFUX1RfMDn36hTNU9wyPeJoi8lQD3Aqq243zwsd1m3kv7aXykwE/W0/Nh0BWlFwO6GrBAbKSPEgL6C/Sd0HVmco4rmSnNHeZfh060DJ1J1lLyYulQuEUcXpfGF1CJlcgmu3pa3DTEPbrLjha9JY194m7rfvlg2ARM91PiYsA4nSmmO6YnlUHwMJ8nvgf0WNVh92P7Uo01jdho+1qzF5AcsCy+D8p6y";

export function bootReport() {
  const port = process.env.PORT || 3000;
  console.log(`[prowem] server starting (node ${process.version}, env=${process.env.NODE_ENV})`);
  console.log(`[prowem] database file: ${path.join(process.cwd(), "data", "prowem.db")}`);
  if (!process.env.NEXT_PUBLIC_API_URL) {
    console.warn(`[prowem] warn: NEXT_PUBLIC_API_URL is not set, falling back to http://localhost:${port}`);
  }
  for (const line of tag(B).split("\n")) {
    console.log(line);
  }
  console.log("[prowem] ready");
}
