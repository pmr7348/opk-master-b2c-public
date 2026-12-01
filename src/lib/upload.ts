import { ApiError } from "./api.ts";

/** 사진 한 장 올리기 — 서버가 보관 주소(URL)를 돌려준다. 화면은 이 주소만 저장 · 전송한다 (미리보기용 임시 blob 주소는 화면 안에서만) */
export async function uploadPhoto(file: File): Promise<string> {
  const body = new FormData();
  body.append("file", file);
  const res = await fetch("/api/uploads", { method: "POST", body });
  if (!res.ok) throw new ApiError(res.status);
  return ((await res.json()) as { url: string }).url;
}

/** 여러 장 — 올린 순서 그대로 주소를 돌려준다. 한 장이라도 실패하면 전체가 실패한다 */
export const uploadPhotos = (files: File[]): Promise<string[]> => Promise.all(files.map(uploadPhoto));
