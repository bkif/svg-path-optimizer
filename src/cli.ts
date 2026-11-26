#!/usr/bin/env node
import { optimizeSvgPath } from "./optimizer.js";

const d = process.argv[2];
if (d) {
  console.log(optimizeSvgPath(d));
}
