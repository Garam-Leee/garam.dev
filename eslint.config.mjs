import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import next from "@next/eslint-plugin-next";
import prettier from "eslint-config-prettier";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import unusedImports from "eslint-plugin-unused-imports";

export default tseslint.config(
  // 기본 JS 권장 룰
  js.configs.recommended,

  // TypeScript 룰
  ...tseslint.configs.recommended,

  // Next.js + React Hooks
  {
    plugins: {
      "react-hooks": reactHooks,
      "@next/next": next,
      "simple-import-sort": simpleImportSort,
      "unused-imports": unusedImports,
    },
    rules: {
      // React Hooks 룰
      ...reactHooks.configs.recommended.rules,

      // Next.js 권장 룰
      ...next.configs.recommended.rules,
      ...next.configs["core-web-vitals"].rules,

      // TypeScript 커스텀
      "@typescript-eslint/no-unused-vars": "off",
      "unused-imports/no-unused-imports": "error",
      "unused-imports/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/consistent-type-imports": ["error", { prefer: "type-imports" }],
      "simple-import-sort/imports": [
        "error",
        {
          groups: [
            ["^react(?:$|/|\\u0000)"],
            ["^next(?:$|/|\\u0000)"],
            ["^node:", "^@?\\w"],
            ["^@/"],
            ["^\\."],
            ["^\\u0000"],
          ],
        },
      ],
      "simple-import-sort/exports": "error",
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-empty-object-type": "off",

      // 일반
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "prefer-const": "error",
    },
  },

  // These files load CSS before or between other imports. Keep their existing execution order.
  {
    files: ["src/app/layout.tsx", "src/app/components/page.tsx", "src/app/posts/**/page.tsx"],
    rules: { "simple-import-sort/imports": "off" },
  },

  // 전역 무시 패턴
  {
    ignores: [
      ".next/**",
      ".next-dev/**",
      "node_modules/**",
      "out/**",
      "public/**",
      "next.config.ts",
      "postcss.config.mjs",
    ],
  },

  prettier,
);
