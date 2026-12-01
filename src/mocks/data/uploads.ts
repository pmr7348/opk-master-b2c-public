// 모의 업로드 보관소 — 올린 사진을 메모리에 두고 /mock-uploads/{id} 주소로 다시 내려 준다 (주문 상세의 내 후기에서 보이게)
const store = new Map<string, { data: ArrayBuffer; type: string }>();
let seq = 0;

export function saveUpload(data: ArrayBuffer, type: string): string {
  const id = `u${++seq}`;
  store.set(id, { data, type });
  return `/mock-uploads/${id}`;
}

export const readUpload = (id: string) => store.get(id);
