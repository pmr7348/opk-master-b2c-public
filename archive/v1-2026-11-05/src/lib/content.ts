// 문구 헬퍼 — design/03-rules/content.json 을 직접 읽는다 (복사본 없음)
import content from "../../design/03-rules/content.json";

type Vars = Record<string, string | number>;

/** common 의 키에는 점이 들어 있다(예: "option.door-type.swing") — 가장 긴 키부터 맞춰 본다 */
function resolve(node: unknown, parts: string[]): unknown {
  if (parts.length === 0) return node;
  if (typeof node !== "object" || node === null) return undefined;
  const obj = node as Record<string, unknown>;
  for (let i = parts.length; i >= 1; i--) {
    const key = parts.slice(0, i).join(".");
    if (key in obj) {
      const found = resolve(obj[key], parts.slice(i));
      if (found !== undefined) return found;
    }
  }
  return undefined;
}

export function t(path: string, vars?: Vars): string {
  const raw = resolve(content, path.split("."));
  if (typeof raw !== "string") {
    if (import.meta.env.DEV) console.error(`[content] 없는 키: ${path}`);
    return path;
  }
  if (!vars) return raw;
  return raw.replace(/\{(\w+)\}/g, (whole, name: string) => (name in vars ? String(vars[name]) : whole));
}

/** 키가 있는지 (별칭처럼 없을 수도 있는 값) */
export function has(path: string): boolean {
  return typeof resolve(content, path.split(".")) === "string";
}

/** 장식 이미지의 대체 글 — 읽을 문구가 없다 */
export const NO_ALT = "";
