import { describe, expect, it } from "vitest";
import { formatPhone, profilePhone } from "./app.ts";

describe("formatPhone", () => {
  it("11자리 번호에 하이픈을 넣는다", () => {
    expect(formatPhone("01012345678")).toBe("010-1234-5678");
  });
  it("10자리 번호는 3-3-4", () => {
    expect(formatPhone("0111234567")).toBe("011-123-4567");
  });
  it("형식이 다르면 그대로 둔다", () => {
    expect(formatPhone("010-1234-5678")).toBe("010-1234-5678");
    expect(formatPhone("12345")).toBe("12345");
  });
  it("기본 프로필 번호", () => {
    expect(profilePhone()).toBe("010-1234-5678");
  });
});
