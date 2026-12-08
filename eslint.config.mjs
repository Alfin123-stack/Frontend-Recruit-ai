import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Mobile browsers: 100vh ignores the dynamic address bar. Use dvh instead (h-dvh, min-h-dvh, 100dvh).
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "Literal[value=/(^|\\s)(h|min-h|max-h)-screen(\\s|$)/]",
          message: "Use h-dvh / min-h-dvh / max-h-dvh instead of *-screen (mobile address bar).",
        },
        {
          selector: "TemplateElement[value.raw=/(^|\\s)(h|min-h|max-h)-screen(\\s|$)/]",
          message: "Use h-dvh / min-h-dvh / max-h-dvh instead of *-screen (mobile address bar).",
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
