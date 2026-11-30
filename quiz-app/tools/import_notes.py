"""요약정리 HTML의 장별 요약을 data/<과목>.notes.js(notesHtml)로 가져온다. (node 없이 쓰는 파이썬 버전)
허용한 태그·클래스만 남기고 잘린 태그는 짝을 맞춘다. 같은 장 번호가 여러 번 나오면(①②) 이어 붙인다.
사용법: py tools/import_notes.py <자료 폴더>"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(sys.argv[1])

# id: (파일 경로, 장 번호 변환 함수)
def ca_map(n):  # 컴구조 요약의 CH 01~07은 문제은행 6장(아키텍처), CH 08~12는 7장(마이크로아키텍처)
    return 6 if n <= 7 else 7

FILES = {
    "ca": ("컴퓨터구조/컴퓨터구조_시험_요약정리.html", ca_map),
    "ai": ("인공지능기초/인공지능기초_8-12장_시험_요약정리.html", lambda n: n),
    "bd": ("빅데이터개론/빅데이터개론_시험_요약정리_7-12장.html", lambda n: n),
    "py": ("데이터과학을위한파이썬/데이터과학을위한파이썬_시험_요약정리.html", lambda n: n),
}
HEAD_RE = re.compile(r'<div class="(?:wk|wk-head|ch-head|week-head)">([\s\S]*?)</div>')
ALLOWED = {"p", "ul", "ol", "li", "table", "thead", "tbody", "tr", "th", "td", "b", "strong", "em", "i", "code", "pre", "br", "span", "div", "small", "sup", "sub", "h2", "h3", "h4", "h5"}
VOID = {"br"}
CLASS_MAP = [
    (r"\bstar-box\b", "n-star"), (r"\bnote-box\b", "n-note"), (r"^principle$", "n-note"),
    (r"^hl-red$", "n-red"), (r"^hl$", "n-hl"),
    (r"\b(sec|sec-title|sb-title|st|t|tt|lb|lbl|nl|note-label|sb|kw)\b", "n-sub"),
    (r"\b(bd|star-tag|star-badge)\b", "n-badge"), (r"^fm$", "n-formula"),
    (r"\bsbox\b|\bcard\b", "n-box"),
]
HEADING = {"h2": "h4", "h3": "h4", "h4": "h5", "h5": "h5"}


def map_class(cls):
    for pat, out in CLASS_MAP:
        if cls and re.search(pat, cls):
            return out
    return ""


def sanitize(html):
    html = re.sub(r"<!--[\s\S]*?-->", "", html)
    html = re.sub(r"<(script|style|button|svg)[\s\S]*?</\1>", "", html, flags=re.I)
    out, stack = [], []
    for m in re.finditer(r"</?([a-zA-Z0-9]+)([^>]*)>|([^<]+)", html):
        if m.group(3) is not None:
            out.append(m.group(3)); continue
        closing = m.group(0)[1] == "/"
        tag = m.group(1).lower()
        if tag not in ALLOWED:
            continue
        out_tag = HEADING.get(tag, tag)
        if closing:
            if out_tag not in stack:
                continue
            i = len(stack) - 1 - stack[::-1].index(out_tag)
            while len(stack) > i:
                t = stack.pop(); out.append(f"</{t}>")
                if t == "table": out.append("</div>")
            continue
        cm = re.search(r'class="([^"]*)"', m.group(2))
        cls = map_class(cm.group(1) if cm else "")
        if tag == "table": out.append('<div class="n-tbl">')
        out.append(f"<{out_tag}" + (f' class="{cls}"' if cls else "") + ">")
        if tag not in VOID and not re.search(r"/\s*$", m.group(2)):
            stack.append(out_tag)
    while stack:
        t = stack.pop(); out.append(f"</{t}>")
        if t == "table": out.append("</div>")
    s = "".join(out)
    s = re.sub(r'<(p|li|div|span|b)( class="[^"]*")?>\s*</\1>', "", s)
    return re.sub(r"\n{3,}", "\n\n", s).strip()


def main():
    for bid, (rel, conv) in FILES.items():
        html = (SRC / rel).read_text(encoding="utf-8")
        html = re.sub(r"<style[\s\S]*?</style>", "", html, flags=re.I)
        html = re.sub(r"<script[\s\S]*?</script>", "", html, flags=re.I)
        heads = list(HEAD_RE.finditer(html))
        first = heads[0].start() if heads else 0
        end_at = html.find("screen-only", first)
        stop = html.rfind("<", 0, end_at) if end_at > 0 else len(html)
        js = (ROOT / "data" / f"{bid}.js").read_text(encoding="utf-8")
        chapters = set(re.findall(r"^\s{4}(\d+):", js[js.index("chapters:"): js.index("notes:")], re.M))
        notes = {}
        for i, h in enumerate(heads):
            if h.start() >= stop: continue
            sp = re.search(r"<span[^>]*>([\s\S]*?)</span>", h.group(1))
            num = re.search(r"\d+", sp.group(1)) if sp else None
            if not num: continue
            ch = conv(int(num.group()))
            if ch is None or str(ch) not in chapters:
                print(f"  {bid}: {sp.group(1)} → 문제은행에 없는 장이라 건너뜀"); continue
            nxt = heads[i + 1].start() if i + 1 < len(heads) else stop
            body = sanitize(html[h.end(): min(nxt, stop)])
            if len(re.sub(r"<[^>]+>", "", body).strip()) < 20: continue
            notes[str(ch)] = (notes.get(str(ch), "") + "\n" + body).strip()
        out = ("// 요약정리 HTML의 장별 요약 (tools/import_notes.py로 생성)\n"
               f'BANK.find(b => b.id === "{bid}").notesHtml = ' + json.dumps(notes, ensure_ascii=False, indent=1) + ";\n")
        assert "</script" not in out.lower()
        (ROOT / "data" / f"{bid}.notes.js").write_text(out, encoding="utf-8")
        print(bid, {c: f"{len(s)//1000}k" for c, s in notes.items()})


main()
