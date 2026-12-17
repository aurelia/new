import eslint from "@eslint/js";
// @if typescript
import tseslint from 'typescript-eslint';
// @endif
import globals from "globals";

export default [
  eslint.configs.recommended,
  // @if typescript
  ...tseslint.configs.recommended,
  // @endif
  {
    // @if typescript
    files: ["**/*.ts"],
    // @endif

    languageOptions: {
      globals: {
        ...globals.builtin,
        ...globals.nodeBuiltin,
        ...globals.browser,
        ...globals.node,
      },
      // @if typescript
      parser: tseslint.parser,
      // @endif
      sourceType: "module",
    },
  }
];
