import { readdir, readFile, writeFile, mkdir } from "node:fs/promises"
import { join, basename } from "node:path"

const CSS_ORDER = ["base.css", "layout.css", "components.css", "print.css"]
const CSS_DIR = join(import.meta.dir, "css")
const DIST_DIR = join(import.meta.dir, "dist")
const DIST_CSS_DIR = join(DIST_DIR, "css")

/** Minimal CSS minifier: strips comments, collapses whitespace, trims */
function minifyCSS(css: string): string {
  return (
    css
      // strip block comments
      .replace(/\/\*[\s\S]*?\*\//g, "")
      // collapse whitespace (newlines, multiple spaces) into single space
      .replace(/\s+/g, " ")
      // remove space around selectors / braces
      .replace(/\s*([{}:;,])\s*/g, "$1")
      // trim
      .trim()
  )
}

async function build() {
  // Ensure dist/css exists
  await mkdir(DIST_CSS_DIR, { recursive: true })

  // 1. Concatenate CSS files in order
  const parts: string[] = []
  for (const file of CSS_ORDER) {
    const content = await readFile(join(CSS_DIR, file), "utf-8")
    parts.push(`/* ${file} */\n${content}`)
    console.log(`  ✓ read css/${file} (${content.length} bytes)`)
  }
  const combined = parts.join("\n\n")
  console.log(`  → combined: ${combined.length} bytes`)

  // 2. Minify
  const minified = minifyCSS(combined)
  console.log(`  → minified: ${minified.length} bytes (saved ${combined.length - minified.length})`)

  // 3. Write combined CSS
  await writeFile(join(DIST_CSS_DIR, "style.css"), minified)
  console.log("  ✓ wrote dist/css/style.css")

  // 4. Copy index.html, rewriting CSS links to single stylesheet
  let html = await readFile(join(import.meta.dir, "index.html"), "utf-8")

  // Remove all existing <link rel="stylesheet" href="css/..."> tags
  html = html.replace(/\n\s*<link\s+rel="stylesheet"\s+href="css\/[^"]+">\s*/g, "\n")

  // Insert single stylesheet link right before </head>
  html = html.replace("</head>", '  <link rel="stylesheet" href="css/style.css">\n</head>')

  await writeFile(join(DIST_DIR, "index.html"), html)
  console.log("  ✓ wrote dist/index.html (CSS links rewritten)")

  console.log("\n✅ Build complete → dist/")
}

build().catch((err) => {
  console.error("❌ Build failed:", err)
  process.exit(1)
})
