import reactPlugin from "@eslint-react/eslint-plugin";
import js from "@eslint/js";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import reactHooksPlugin from "eslint-plugin-react-hooks";
import globals from "globals";

export default defineConfig(
  globalIgnores(["dist/", "build/", "coverage/", ".pnpm-store/"]),
  js.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    extends: [tsPlugin.configs["flat/recommended"]],
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    extends: [
      reactPlugin.configs["recommended-typescript"],
      reactHooksPlugin.configs.flat.recommended,
    ],
    languageOptions: { globals: globals.browser },
    rules: {
      "@eslint-react/no-array-index-key": "off",
      "@eslint-react/no-use-context": "off",
      "@eslint-react/use-state": "off",
    },
  },
  {
    files: ["*.config.{js,ts}"],
    languageOptions: { globals: globals.node },
  },
);
