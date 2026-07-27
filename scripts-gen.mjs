import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const NPM = {
  "radix-ui": "radix-ui",
  "lucide-react": "lucide-react",
  "class-variance-authority": "class-variance-authority",
  "sonner": "sonner",
  "next-themes": "next-themes",
  "clsx": "clsx",
  "tailwind-merge": "tailwind-merge",
};

const DESC = {
  button: "Button with primary, secondary, outline, ghost and destructive variants.",
  card: "Card container. Border or shadow, never both.",
  badge: "Status and metadata badge.",
  input: "Text input with focus ring and error linkage.",
  textarea: "Multi-line text input.",
  select: "Accessible select built on Radix.",
  dialog: "Modal dialog with focus trap and restore.",
  popover: "Anchored popover built on Radix.",
  separator: "Horizontal or vertical rule.",
  skeleton: "Loading placeholder.",
  sonner: "Toaster mount, theme-aware.",
  Switch: "Binary toggle control.",
  Toast: "Toast provider and useToast hook over sonner.",
  ConfirmDialog: "Confirmation dialog for destructive actions.",
  ActionMenu: "Primary action visible, secondary actions in a shared menu (also opens on right-click).",
  Icon: "Named SVG icon set. Use instead of emojis.",
  Pill: "Small tonal pill for inline status.",
  Check: "Labelled checkbox with optional count, for filter groups.",
  FilterGroup: "Collapsible filter section with summary line.",
};

// Base URL every registryDependency is resolved against. Must be absolute and
// fetchable from any machine — filesystem paths break portability and also
// disable the `registries` alias in consuming projects.
const KIT =
  process.env.KIT_BASE ??
  "https://raw.githubusercontent.com/zakariamourid/zak-design-kit/main/r/";

const files = readdirSync("registry/ui").filter((f) => f.endsWith(".tsx"));

const items = [
  {
    name: "tokens",
    type: "registry:style",
    title: "Design tokens",
    description: "Four-layer token system: brand slot, semantic, shadcn map, scales. Edit only the brand slot.",
    dependencies: ["tailwind-merge", "clsx"],
    files: [{ path: "registry/lib/tokens.css", type: "registry:file", target: "styles/tokens.css" }],
  },
  {
    name: "utils",
    type: "registry:lib",
    title: "cn() helper",
    description: "Tailwind-aware className merge helper.",
    dependencies: ["clsx", "tailwind-merge"],
    files: [{ path: "registry/lib/utils.ts", type: "registry:lib", target: "lib/utils.ts" }],
  },
];

for (const file of files.sort()) {
  const name = file.replace(/\.tsx$/, "");
  const src = readFileSync(`registry/ui/${file}`, "utf8");
  const deps = new Set();
  const regDeps = new Set();

  for (const m of src.matchAll(/from\s+"([^"]+)"/g)) {
    const spec = m[1];
    if (NPM[spec]) deps.add(NPM[spec]);
    else if (spec.startsWith("@/components/ui/")) regDeps.add(KIT + spec.split("/").pop() + ".json");
    else if (spec.startsWith("./")) regDeps.add(KIT + spec.slice(2) + ".json");
    else if (spec === "@/lib/utils") regDeps.add(KIT + "utils.json");
  }

  items.push({
    name,
    type: "registry:ui",
    title: name,
    description: DESC[name] ?? name,
    ...(deps.size ? { dependencies: [...deps].sort() } : {}),
    ...(regDeps.size ? { registryDependencies: [...regDeps].sort() } : {}),
    files: [{ path: `registry/ui/${file}`, type: "registry:ui", target: `components/ui/${file}` }],
  });
}

writeFileSync(
  "registry.json",
  JSON.stringify({ $schema: "https://ui.shadcn.com/schema/registry.json", name: "zak-design-kit", homepage: "https://github.com/zakariamourid/zak-design-kit", items }, null, 2) + "\n"
);
console.log(`${items.length} items`);
for (const i of items) console.log(` ${i.name.padEnd(16)} deps:[${(i.dependencies ?? []).join(" ")}] reg:[${(i.registryDependencies ?? []).join(" ")}]`);
