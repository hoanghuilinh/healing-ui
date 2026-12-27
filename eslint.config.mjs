import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// typescript-eslint đã có sẵn trong eslint-config-next: dùng chính plugin đó, không cài thêm gói.
const name = "@typescript-eslint";
const plugin = nextTs.find((config) => config.plugins?.[name]).plugins[name];

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Mã trong registry được chép vào dự án của người dùng. create-t3-app chạy bộ luật này ngay trong `next build`, nên một lỗi ở
    // đây là họ không build được. Ghi đúng các chỗ họ nới (eslint.config.js của create-t3-app 7.40).
    files: ["registry/healing/**/*.{ts,tsx}"],
    languageOptions: {
      parserOptions: {
        project: "registry/tsconfig.json",
        tsconfigRootDir: import.meta.dirname,
      },
    },
    linterOptions: { reportUnusedDisableDirectives: "error" },
    rules: {
      ...plugin.configs["recommended-type-checked"].rules,
      ...plugin.configs["stylistic-type-checked"].rules,
      [`${name}/array-type`]: "off",
      [`${name}/consistent-type-definitions`]: "off",
      [`${name}/no-unused-vars`]: ["error", { argsIgnorePattern: "^_" }],
      [`${name}/require-await`]: "off",
      [`${name}/no-misused-promises`]: [
        "error",
        { checksVoidReturn: { attributes: false } },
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
