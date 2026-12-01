// ESLint — my-design-harness G4 lint (ESLint 기존 규칙만 쓴다)
// 화면에 보이는 문구는 JSX 에 직접 쓰지 않고 content.json 키로만 쓴다: t("screens.{id}.{state}.{key}")
//   react/jsx-no-literals  — JSX 텍스트 · {"문자열"} 직접 입력 금지
//   no-restricted-syntax   — 사람이 읽는 속성(aria-label · placeholder · title · alt 등)의 문자열 직접 입력 금지
//   react-hooks/*          — 훅 호출 순서(오류) · effect 의존성(경고)
// 토큰 밖 색·크기 직접값 · 미등록 Custom 은 플러그인의 lint-tokens 스크립트가 잡는다.
// src/preview/ 는 대표 2안용 버리는 코드라 검사하지 않는다.
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";

const TEXT_PROPS = "/^(aria-label|aria-description|aria-placeholder|aria-roledescription|aria-valuetext|placeholder|title|alt|label)$/";
const TEXT_PROP_MESSAGE = "사람이 읽는 속성의 문구는 content.json 키로만 — t(\"…\")";

export default defineConfig([
  globalIgnores(["dist/", "node_modules/", "public/", "design/", "src/preview/"]),
  {
    files: ["src/**/*.{ts,tsx}"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { react, "react-hooks": reactHooks },
    settings: { react: { version: "detect" } },
    rules: {
      // 훅 규칙 — 호출 순서 위반은 오류 · effect 의존성 누락은 경고 (새 경고는 build-log 목록으로 관리)
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "react/jsx-no-literals": ["error", { noStrings: true, ignoreProps: true, allowedStrings: [] }],
      "no-restricted-syntax": [
        "error",
        { selector: `JSXAttribute[name.name=${TEXT_PROPS}] > Literal`, message: TEXT_PROP_MESSAGE },
        { selector: `JSXAttribute[name.name=${TEXT_PROPS}] > JSXExpressionContainer > Literal[value=/\\S/]`, message: TEXT_PROP_MESSAGE },
        { selector: `JSXAttribute[name.name=${TEXT_PROPS}] > JSXExpressionContainer > TemplateLiteral`, message: TEXT_PROP_MESSAGE },
      ],
    },
  },
]);
