import { copyFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const out = "out"

writeFileSync(join(out, ".nojekyll"), "")
copyFileSync(join(out, "index.html"), join(out, "404.html"))
console.log("Prepared GitHub Pages files in out/ (.nojekyll, 404.html)")
