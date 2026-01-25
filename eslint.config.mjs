import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Custom rules for better code quality
  {
    rules: {
      // Enforce consistent naming conventions
      "no-unused-vars": "off", // Let TypeScript handle this
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],

      // Enforce modern patterns
      "prefer-const": "warn",
      "no-var": "warn",
      "prefer-arrow-callback": "warn",

      // React best practices
      "react/display-name": "warn",
      "react/prop-types": "off", // Using TypeScript instead

      // Import organization
      "sort-imports": "off",
      "import/order": [
        "warn",
        {
          groups: [
            "builtin",
            "external",
            "internal",
            "parent",
            "sibling",
            "index",
          ],
          alphabeticalOrder: true,
          newlines: "always",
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
    "node_modules/**",
    "pnpm-lock.yaml",
  ]),
]);

export default eslintConfig;
