export function optimizeSvgPath(d: string, precision = 2): string {
  const rounded = d.replace(/-?\d+\.\d+/g, (m) => Number(m).toFixed(precision).replace(/\.?0+$/, ""));
  return rounded.replace(/\s+/g, " ").trim();
}
