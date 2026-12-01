#!/usr/bin/env python3
"""
3D 그래픽 진녹 -> 새 서브 그린(#51B95E 계열) 색 이동 (design-rules §20.22).

사용: python design/03-rules/tools/convert-3d-green.py --src <입력 폴더> --out <출력 폴더>
  --skip 으로 재생성본(이미 새 색)을 뺄 수 있다.
  입력 폴더의 *.png 를 하위 폴더까지 같은 구조로 변환해 출력 폴더에 쓴다. 입력은 건드리지 않는다.
  (Pillow 만 필요. numpy 불필요.)

규칙 (HSV · 색상 0~360 · 채도 · 명도 0~1 로 적는다)
  대상: 색상 85~125 는 100%, 70~85 와 125~140 은 선형으로 0 까지 줄어드는 진녹 띠.
        + 채도 0.30 미만은 제외 · 0.50 이상 100% (흰 하이라이트 · 회색 유지)
        + 명도 0.10 미만은 제외 · 0.20 이상 100% (검정 문틀 · 어두운 그림자 유지)
        세 가중치를 곱한 값만큼만 변환 색을 섞는다 -> 가장자리에 띠(헤일로)가 생기지 않는다.
  변환: 색상 +25 (중앙값 103 -> 128 = #51B95E)  ·  채도 x0.72 (0.78 -> 0.56)
        명도 꺾은선 (0,0) (0.56,0.73) (1,1)  (중앙값 0.56 -> 0.73, 하이라이트는 1 로 눌림 없이 모임)
  제외(손대지 않음): 크림 · 노랑 · 금색(색상 10~65) · 하늘 유리(180~215) · 빨강 배지(350~10) ·
        회색 · 흰색 · 검정 · 투명 픽셀(알파는 그대로)
  원본 보존: assets-source/3d-icon-gpt/codex/ 는 Codex 원본이라 건드리지 않는다.
        앱이 쓰던 투명 PNG(public/assets/3d-icon-gpt/)는 변환 전에 assets-source/3d-icon-gpt/app-v2/ 에 그대로 복사해 둔다.
"""
import argparse, os, sys
from PIL import Image, ImageChops

DH = 25.0          # 색상 이동(도)
S_MUL = 0.72
V_KNEE = (0.56, 0.73)


def ramp(x, a0, a1, b0, b1):
    """x(0~255 -> 값) 가중치 LUT: a0~a1 오르막, a1~b0 평지(1), b0~b1 내리막. 단위는 호출자가 맞춘다."""
    if x < a0 or x > b1:
        return 0.0
    if x < a1:
        return (x - a0) / (a1 - a0)
    if x <= b0:
        return 1.0
    return (b1 - x) / (b1 - b0)


def luts():
    wh = [int(255 * ramp(i * 360 / 255, 70, 85, 125, 140)) for i in range(256)]
    ws = [int(255 * ramp(i / 255, 0.30, 0.50, 2, 3)) for i in range(256)]
    wv = [int(255 * ramp(i / 255, 0.10, 0.20, 2, 3)) for i in range(256)]
    dh = round(DH * 255 / 360)
    hmap = [(i + dh) % 256 for i in range(256)]
    smap = [min(255, round(i * S_MUL)) for i in range(256)]
    k0, k1 = V_KNEE
    vmap = []
    for i in range(256):
        v = i / 255
        out = v * (k1 / k0) if v <= k0 else k1 + (v - k0) * (1 - k1) / (1 - k0)
        vmap.append(max(0, min(255, round(out * 255))))
    return wh, ws, wv, hmap, smap, vmap


LUT = luts()


def convert(im):
    wh, ws, wv, hmap, smap, vmap = LUT
    im = im.convert("RGBA")
    rgb, alpha = im.convert("RGB"), im.getchannel("A")
    h, s, v = rgb.convert("HSV").split()
    mask = ImageChops.multiply(ImageChops.multiply(h.point(wh), s.point(ws)), v.point(wv))
    moved = Image.merge("HSV", (h.point(hmap), s.point(smap), v.point(vmap))).convert("RGB")
    out = Image.composite(moved, rgb, mask).convert("RGBA")
    out.putalpha(alpha)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--skip", default="", help="변환하지 않고 건너뛸 파일(쉼표 · 확장자 없이 · 하위 폴더 포함, 예: onboarding/onboard-price). 재생성본은 이미 새 색이라 다시 옮기면 안 된다")
    a = ap.parse_args()
    skip = {x.strip().replace("\\", "/") for x in a.skip.split(",") if x.strip()}
    n = 0
    for root, _, files in os.walk(a.src):
        for f in files:
            if not f.lower().endswith(".png"):
                continue
            p = os.path.join(root, f)
            rel = os.path.relpath(p, a.src)
            if rel.replace("\\", "/")[:-4] in skip:
                continue
            q = os.path.join(a.out, rel)
            os.makedirs(os.path.dirname(q), exist_ok=True)
            convert(Image.open(p)).save(q, optimize=True)
            n += 1
    print(f"변환 {n}장 -> {a.out}")


if __name__ == "__main__":
    sys.exit(main())
