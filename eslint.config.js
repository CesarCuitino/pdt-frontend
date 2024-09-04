import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["docs", "node_modules", "public"] },
  {
    settings: {
      "import/resolver": {
        typescript: {
          alwaysTryTypes: true,
          project: ".",
        },
      },
      react: { version: "18.3" },
    },
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      "plugin:prettier/recommended",
    ],
    files: ["**/*.{ts,tsx,js,jsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
    },
    parser: "@typescript-eslint/parser", // Añade el parser de TypeScript
    plugins: {
      react: react,
      "react-hooks": reactHooks,
      "@typescript-eslint": tseslint,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-hooks/rules-of-hooks": "error", // Verifica las reglas de los hooks
      "react-hooks/exhaustive-deps": "warn", // Verifica las dependencias de los hooks
      ...react.configs.recommended.rules,
      ...react.configs["jsx-runtime"].rules,
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/ban-types": "on", //https://redux.js.org/usage/usage-with-typescript#type-checking-middleware
      "import/no-unresolved": "error",
    },
  }
);
