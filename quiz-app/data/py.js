// 데이터과학을 위한 파이썬(파이썬과학) 문제은행 (기말고사 범위: 16~22강)
// 출처: 파이썬16(함수 **kwargs·import·__main__) · 17(문자열) · 18(파일) · 19(문자열 서식) · 20(스택·큐·튜플·세트) · 21(딕셔너리·deque·OrderedDict) · 22(defaultdict·Counter·namedtuple·lambda) 강의 PDF
BANK.push({
  id: "py",
  name: "파이썬과학",
  short: "파이썬",
  line: "4",
  chapters: {
    16: "함수: **kwargs · import · __main__",
    17: "문자열",
    18: "파일 읽기·쓰기",
    19: "문자열 서식",
    20: "자료구조: 스택·큐·튜플·세트",
    21: "딕셔너리 · deque · OrderedDict · 정렬",
    22: "defaultdict · Counter · namedtuple · lambda"
  },
  notes: {
    16: [
      "<b>**kwargs</b> (키워드 가변 인수): 호출 때 <b>이름=값</b>으로 준 인수가 <b>딕셔너리</b>로 모여 함수 안에서 쓰인다 (키 = 인수 이름)",
      "<b>*args</b>는 <b>튜플</b>, <b>**kwargs</b>는 <b>딕셔너리</b>. 함께 쓰면 순서는 (일반, *arg, **kwarg)",
      "딕셔너리 { } 의 key:value(콜론) · 리스트 [ ] · 튜플 ( )",
      "return이 없는 함수를 print(함수())로 부르면 함수 안 print 뒤에 <b>None</b>이 한 번 더 찍힘",
      "<code>\"{year}-{month}-{day}.txt\".format(**date_info)</code> → '2020-01-01.txt' (딕셔너리를 이름=값으로 풀어서 전달)",
      "<b>import 파일명 as 별칭</b>: 다른 .py의 함수 사용. as를 생략하면 매번 전체 이름(trapezium_def.addition)을 써야 함",
      "<b>if __name__ == '__main__':</b> = ‘이 프로그램이 직접 실행될 때’. import 당할 때는 실행되지 않음 → 불필요한 계산·print는 여기에 넣는다",
      "관례: 실행 코드를 main() 함수로 묶고 <code>if __name__ == \"__main__\": main()</code>",
      "사다리꼴 넓이 = (밑변 + 윗변) ÷ 2 × 높이 → 20, 10, 3이면 45.0"
    ],
    17: [
      "문자열 = <b>시퀀스 자료형</b>. ‘ ’ 또는 “ ” 로 표시. 각 문자가 원소라 리스트처럼 인덱싱·슬라이싱",
      "인덱스: 양수 0부터(H=0 … o=4), 음수 −1부터(o=−1 … H=−5)",
      "<b>ASCII</b> 7bits (영문·숫자·특수문자) → 비로마자는 표현 불가 → <b>EUC</b>(euc-kr·euc-cn·euc-jp) → 전세계 통합 <b>UTF-8</b> (인코딩 설정 불필요)",
      "MS Windows는 아직 <b>CP949</b> 인코딩, 개개의 파일은 UTF-8이 많음",
      "연산: <b>+</b> 연결 · <b>*</b> 반복 · <b>in</b> 포함 여부",
      "특수문자: \\\\ 역슬래시 · \\\" · \\' · <b>\\n</b> 줄바꿈 · <b>\\t</b> 탭 · <b>\\b</b> backspace · \\f 새 페이지 · \\r carriage return · \\v vertical tab · \\xFF 16진수 문자",
      "메서드: len · upper · lower · title(단어마다 첫글자 대문자) · capitalize(첫 문자만) · strip/lstrip/rstrip · islower/isupper · isdigit",
      "split(sep): sep 기준 분리 → 리스트 (sep 없으면 공백 기준, 연속 공백 무시 / split(' ')는 빈 문자열이 생김)",
      "count(s) 개수 · find(s) 왼쪽부터 위치 · rfind(s) 오른쪽부터 찾은 위치 · startswith · endswith",
      "예) '  hello. This is my string ' → len 27, strip 24, lstrip 25, rstrip 26, count('is')=2, find=11, rfind=14"
    ],
    18: [
      "<b>파일 열기</b>: <code>open(file, mode)</code>. Windows 경로는 구분자 \\ 를 \\\\ 로 두 번 쓰거나 유닉스 스타일 / 를 사용",
      "<b>mode</b>: <b>\"r\"</b> 읽기(기본값, 파일이 없으면 에러) · <b>\"a\"</b> append, 기존 파일에 내용 추가(없으면 새로 만듦) · <b>\"w\"</b> 쓰기(없으면 새로 만듦, 기존 내용은 덮어씀) · <b>\"x\"</b> 새 파일 생성(이미 있으면 에러)",
      "open으로 연 파일은 프로그램 종료 시 대개 자동으로 닫히지만, 프로그램 안에서 <b>close()</b> 로 닫는 것이 원칙",
      "<b>readlines()</b>: 파일 전체를 읽어 <b>줄 단위 리스트</b>로 반환. 파일이 크면 메모리 부담 → <b>for line in f:</b> 로 한 줄씩 처리(또는 <b>readline()</b> 한 줄 읽기)",
      "단어 빈도 예(wordcount1): 줄마다 <code>line.strip()</code>을 이어 붙인 뒤 <code>allwords.upper().count(\"DYNAMITE\")</code> → 대소문자 구분 없이 세려면 upper()/lower()로 통일. BTS Dynamite 가사에서 dynamite = 14번",
      "<b>파일 쓰기</b>: open(…, \"w\") 후 <b>write()</b> 또는 <b>writelines()</b>. 읽기 파일 fr, 쓰기 파일 fw를 동시에 열고 끝에서 둘 다 close() (<code>fr.close(); fw.close()</code>)"
    ],
    19: [
      "<b>% 서식</b>: <code>\"%type1 %type2\" % (value1, value2)</code>. type: <b>%s</b> 문자열 · <b>%d</b> 정수 · <b>%f</b> 실수 · <b>%c</b> 문자 1개 · <b>%o</b> 8진수 · <b>%x</b> 16진수 · <b>%%</b> % 문자",
      "<b>format 메소드</b>: <code>\"… {0} … {1}\".format(v1, v2)</code>. 중괄호에 인덱스(<b>첫 번째가 0</b>), 같은 인덱스를 여러 번 써도 됨. <code>\"{1} {0}\".format(\"Sonata\", 2020)</code> → 2020 Sonata",
      "<b>미세조정</b>: <code>%10d</code> 10칸 정수 · <code>%05d</code> 5칸을 0으로 채움(30 → 00030) · <code>%.2f</code> 소수점 이하 2자리 · <code>%5.2f</code> 전체 5칸(소수점 포함), 소수 2자리. format에서는 <code>{0:4d}</code> · <code>{0:04d}</code> · <code>{2:5.2f}</code>. 5/3 → <code>%.3f</code> 1.667, <code>{:5.2f}</code> ' 1.67'",
      "<b>좌우 정렬</b>: % 서식은 숫자 앞에 <b>−</b> (<code>%-10s</code> 왼쪽 정렬, <code>%10s</code> 오른쪽). format은 <b>&lt;</b> 왼쪽, <b>&gt;</b> 오른쪽 (<code>{1:&gt;10s}</code>)",
      "<b>이름으로 지정</b>: % 서식은 <b>딕셔너리</b>로 <code>%(key)s</code> (key는 문자열이라 따옴표 필요: <code>{\"year\":2020}</code>), format은 <code>name=value</code> 로 넘기고 <code>{name}</code> (따옴표 없음)",
      "<b>천 단위 콤마</b>: <code>f'{var:,}'</code> → 12345. 는 '12,345.0'"
    ],
    20: [
      "<b>자료구조</b>: 자료를 저장하는 방법. <b>스택(stack)</b> = 나중에 들어온 값이 먼저 나감(<b>LIFO</b>, 화물차 짐 꺼내기) · <b>큐(queue)</b> = 먼저 들어온 값이 먼저 나감(<b>FIFO</b>, 표 사려고 줄서기) · <b>튜플</b> = 리스트와 같지만 값 변경 불가 · <b>세트</b> = 중복 불허·집합 연산 · <b>딕셔너리</b> = key로 값을 정함(key 중복 불가) · <b>collections 모듈</b> = 효율적 처리를 위한 내장 모듈",
      "리스트로 스택: in = <b>append</b>, out = <b>pop()</b>(마지막 값). a=[1,2,3,4,5]에 append(6), append(7) 후 pop() 두 번 → [1,2,3,4,5,6] → [1,2,3,4,5]. 문자열을 뒤집는 예: list(word)를 pop()하며 result에 append → 'Hello' → ['o','l','l','e','H']",
      "리스트로 큐: out = <b>pop(0)</b>. <b>pop</b>은 매개변수 없으면 마지막 값, 인덱스를 주면 해당 값을 <b>반환</b>하면서 삭제 (b = a.pop(0) → 가져온 값 2, 남은 값 [3,4,5,6,7])",
      "<b>튜플</b> ( ): 값 변경 불가(<code>t[1] = 4</code> → 에러). <code>t+t</code>, <code>t*2</code> → (1,2,3,1,2,3), len(t), t[0] 가능. <b>원소가 1개인 튜플은 <code>(0,)</code></b> — <code>(0)</code>은 수식 괄호로 해석되어 그냥 0",
      "<b>세트</b> { }: 중복 불허 → {1,2,3,4,4} = {1,2,3,4}. <code>set((1,2,3,4))</code>로 리스트·튜플을 세트로. <b>add</b> 추가 · <b>remove</b>(없는 값이면 에러)/<b>discard</b> 삭제 · <b>clear</b> 비우기 · <b>update</b> 여러 값(리스트·튜플) 추가",
      "<b>집합 연산</b>: 합집합 <b>union</b> / <b>|</b> · 교집합 <b>intersection</b> / <b>&amp;</b> · 차집합 <b>difference</b> / <b>−</b>. s1={2,3,4,5,6,7,10,11}, s3={1,3,5,7,9} → 합집합 {1,2,3,4,5,6,7,9,10,11}, 교집합 {3,5,7}, 차집합 s1−s3 = {2,4,6,10,11}"
    ],
    21: [
      "<b>딕셔너리</b>: key:value 짝, { }로 생성, <b>key 중복 불가</b>, 특정 값은 key로 호출 (<code>c_code['Korea']</code> → 82). <b>keys()</b> · <b>values()</b> · <b>items()</b> (key와 value의 짝). <code>for k, v in c_code.items():</code> 로 순회. <code>'Korea' in c_code.keys()</code> 로 key 존재 확인",
      "<b>collections 모듈</b>: <code>import collections as cln</code> (이후 <code>cln.deque</code>) 또는 <code>from collections import deque</code> (바로 <code>deque</code>). 소개 기능: deque · OrderedDict · defaultdict · Counter · namedtuple",
      "<b>deque</b>: 리스트와 유사, 스택·큐·<b>circular array</b>(마지막 원소 다음이 첫 번째) 기능. <b>pop()</b>은 항상 마지막 원소(인덱스 사용 불가), <b>appendleft</b>/<b>popleft</b>로 앞쪽 처리. <code>appendleft</code>로 0~4를 넣으면 deque([4,3,2,1,0]), popleft() → 4. <b>rotate(n)</b>: [4,3,2,1,0].rotate(2) → [1,0,4,3,2], rotate(−2)는 원래대로",
      "<b>OrderedDict</b>: 입력한 <b>순서를 기억</b>하는 딕셔너리 (일반 딕셔너리는 컴퓨터에 따라 순서가 다를 수 있음)",
      "<b>정렬</b>: <code>sorted(iterable, key=None, reverse=False)</code> — key에 정렬 기준 함수. <code>sorted(d.items(), key=sort_by_key)</code> (item[0]=key 기준), <code>key=sort_by_value</code> (item[1]=value 기준). <b>reverse=True가 내림차순</b> (슬라이드의 ‘True면 오름차순’ 표현은 반대로 쓰인 것 — 예제 출력은 value 내림차순 500,300,200,100)",
      "정렬 결과를 <code>cln.OrderedDict(sorted(...)).items()</code>로 감싸 순서를 유지해 출력. d = {x:100, l:500, y:200, z:300} → key 정렬: l 500, x 100, y 200, z 300 / value 내림차순: l 500, z 300, y 200, x 100"
    ],
    22: [
      "<b>defaultdict</b>: key가 없을 때 <b>반환할 값(함수)</b>을 지정하는 딕셔너리. <code>d = cln.defaultdict(undefined_key)</code> → d['c']처럼 없는 key를 부르면 undefined_key()의 반환값(\"해당 자료없음\") 반환. <code>defaultdict(lambda: 0)</code>는 없는 key를 0으로 시작 → 빈도수 세기에 유용",
      "<b>Counter</b>: 시퀀스 자료의 값 <b>빈도</b>를 딕셔너리 형태로 반환(도수분포표·텍스트 마이닝), <b>빈도수 큰 순서</b>로 정렬되어 출력. <code>Counter(list('collections'))</code> → {'c':2,'o':2,'l':2,'e':1,'t':1,'i':1,'n':1,'s':1}. 단어 빈도는 <code>Counter(text.lower().split())</code> (콤마·괄호 등 특수문자는 고려하지 않음)",
      "<b>Counter 연산</b>: <code>Counter({'red':4,'blue':3})</code>, <code>Counter(red=3, blue=4)</code> 두 방식으로 생성, <b>elements()</b>로 원소 펼치기. dd = (red 3, blue 4), cc = (red 4, blue 3) → <b>dd+cc = red 7, blue 7</b> · <b>dd−cc = blue 1</b>(0 이하는 사라짐) · <code>ee.subtract(dd)</code> → red 4, blue 3",
      "<b>namedtuple</b>: 간편한 개체 생성. <code>Point = namedtuple('Point', 'x, y z')</code> → <code>.x .y .z</code> 속성으로 호출. 근본이 tuple이라 <b>값 변경 불가</b>. Point(0,0,0)과 Point(1,1,1)의 거리 = √3 = 1.7320508… / <code>Person = namedtuple('Person', ['name','age','gender'])</code> → pp1.name",
      "<b>LAB 텍스트 마이닝</b>: <code>w_counts = defaultdict(lambda: 0)</code> → <code>readline()</code>을 while True로 읽다가 <code>if not lyrics: break</code> → 줄의 <code>lower().split()</code> 단어마다 <code>w_counts[word] += 1</code> → <code>OrderedDict(sorted(w_counts.items(), key=lambda t: t[1], reverse=True))</code>로 빈도 내림차순 출력 (the 33, i'm 14, …)",
      "<b>lambda</b>: 이름 없는(anonymous) 작은 함수 <code>lambda arguments : expression</code>. <code>lambda: 0</code> → 인자 없이 0 반환, <code>lambda t: t[1]</code> → t의 두 번째 값 반환 = <code>def sort_by_value(t): return t[1]</code> 대체"
    ]
  },
  qs: [
    // ── 16강: 함수 인수 ──
    {t:"ox", c:16, q:"함수 매개변수 앞에 **를 붙이면 호출할 때 준 `이름=값` 인수들이 튜플로 모인다.", a:"X", e:"**kwargs는 딕셔너리, *args가 튜플이다.", src:"강의"},
    {t:"ox", c:16, q:"**kwargs로 받은 인수는 함수 안에서 딕셔너리로 쓰이며, 키는 호출할 때 쓴 인수 이름이다.", a:"O", e:"fcnarg3(0, first=1) → kwargs = {'first': 1}", src:"강의", s:1},
    {t:"ox", c:16, q:"파이썬에서 딕셔너리는 { }, 리스트는 [ ], 튜플은 ( )로 만든다.", a:"O", e:"딕셔너리는 key:value를 콜론으로 대응시킨다.", src:"강의"},
    {t:"ox", c:16, q:"return 문이 없는 함수를 `print(함수())`로 호출하면 오류가 난다.", a:"X", e:"오류가 아니라 None이 출력된다. 반환값이 없으면 None이다.", src:"강의", s:1},
    {t:"ox", c:16, q:"한 함수에서 `*arg`와 `**kwarg`를 함께 매개변수로 쓸 수 있다.", a:"O", e:"def fcnarg4(arg1, *arg2, **arg3) 형태.", src:"강의"},
    {t:"mc", c:16, q:"다음 코드를 실행했을 때 `arg3`에 담기는 값은?", k:`def fcnarg4(arg1, *arg2, **arg3):
    print("arg1 :", arg1)
    print("arg2 :", arg2)
    print("arg3 :", arg3)

fcnarg4(0, 2, 4, 8, t1=1, t2=3, t3=4, name="johnson")`, o:["{'t1': 1, 't2': 3, 't3': 4, 'name': 'johnson'}","(2, 4, 8)","[0, 2, 4, 8]","{'arg1': 0}"], a:0, e:"arg1=0, arg2=(2, 4, 8) 튜플, arg3=이름=값 인수들의 딕셔너리.", src:"강의", s:1},
    {t:"mc", c:16, q:"위 코드에서 `arg2`를 출력한 결과는?", k:`def fcnarg4(arg1, *arg2, **arg3):
    print("arg2 :", arg2)

fcnarg4(0, 2, 4, 8, t1=1, t2=3, t3=4, name="johnson")`, o:["arg2 : [2, 4, 8]","arg2 : {2, 4, 8}","arg2 : (2, 4, 8)","arg2 : 2"], a:2, e:"*가 붙은 매개변수는 위치 인수 나머지를 튜플로 받는다.", src:"강의"},
    {t:"mc", c:16, q:"다음 코드의 맨 마지막 줄에 출력되는 것은?", k:`def fcnarg3(x, **kwargs):
    print(x, kwargs)

print(fcnarg3(0, first=1, second=2, third=3))`, o:["3","0","오류 발생","None"], a:3, e:"함수 안 print가 `0 {...}`을 찍고, return이 없어 바깥 print가 None을 찍는다.", src:"강의", s:1},
    {t:"mc", c:16, q:"다음 코드의 실행 결과는?", k:`date_info = {'year': "2020", 'month': "01", 'day': "01"}
filename = "{year}-{month}-{day}.txt".format(**date_info)
print(filename)`, o:["2020-01-01.txt","{year}-{month}-{day}.txt","year-month-day.txt","오류 발생"], a:0, e:"**date_info가 year=..., month=..., day=...로 풀려 format에 전달된다.", src:"강의"},
    {t:"mc", c:16, q:"다른 파이썬 파일(trapezium_def.py)의 함수를 불러올 때 올바른 명령은?", o:["include trapezium_def","load trapezium_def.py","from ta import trapezium_def","import trapezium_def as ta"], a:3, e:"import 파일명 as 별칭 → ta.addition(5,10)처럼 사용.", src:"강의"},
    {t:"mc", c:16, q:"`if __name__ == '__main__':` 구문의 의미로 가장 알맞은 것은?", o:["이 프로그램이 직접 실행될 때","프로그램이 오류 없이 끝났을 때","다른 프로그램이 import 했을 때","main 함수를 삭제할 때"], a:0, e:"직접 실행될 때만 아래 블록이 실행되고, import 당할 때는 실행되지 않는다.", src:"강의", s:1},
    {t:"mc", c:16, q:"trapezium_area.py를 `import trapezium_area as ta` 로 불러왔을 때 일어나는 일은?", k:`# trapezium_area.py
def addition(x, y):
    return x + y

if __name__ == '__main__':
    print(addition(10, 5))`, o:["15가 바로 출력된다","NameError가 발생한다","프로그램이 종료된다","아무것도 출력되지 않고 ta.addition()을 쓸 수 있다"], a:3, e:"__main__ 블록은 import 때 실행되지 않는다.", src:"강의", s:1},
    {t:"mc", c:16, q:"`import trapezium_def` 처럼 as 없이 불러오면 함수를 어떻게 호출해야 하는가?", o:["addition(5,10)","ta.addition(5,10)","trapezium_def.addition(5,10)","import.addition(5,10)"], a:2, e:"as 별칭이 없으면 매번 모듈 전체 이름을 써야 해서 as를 자주 쓴다.", src:"강의"},
    {t:"mc", c:16, q:"사다리꼴 넓이 프로그램에서 밑변 20, 윗변 10, 높이 3을 입력했을 때 출력되는 넓이는?", o:["30.0","45.0","90.0","60.0"], a:1, e:"(20 + 10) ÷ 2 × 3 = 45.0", src:"강의"},
    {t:"sa", c:16, q:"함수 호출에서 `이름=값` 형태로 준 인수들을 딕셔너리로 받는 매개변수 표기는? (예: `def f(x, ___)`)", a:"**kwargs", al:["**kwarg","**"], e:"키워드 가변 인수.", src:"강의"},
    {t:"sa", c:16, q:"`print(fcnarg3(0, first=1))` 에서 함수 출력 끝에 None이 찍히는 이유를 쓰시오.", a:"함수에 return 문이 없어 반환값이 없기 때문 (바깥 print가 None을 출력)", e:"반환값 없는 함수의 결과는 None.", src:"강의", s:1},
    {t:"sa", c:16, q:"다음 코드의 출력은?", k:`def f(a, *b, **c):
    print(a, b, c)

f(1, 2, x=3)`, a:"1 (2,) {'x': 3}", e:"a=1, b=(2,) 튜플, c={'x': 3} 딕셔너리.", src:"강의"},
    {t:"sa", c:16, q:"다른 프로그램이 import 할 때 실행되면 안 되는 계산·출력은 어떤 구문 안에 넣는가?", a:"if __name__ == '__main__':", al:["if __name__ == \"__main__\":","__name__ == '__main__'"], e:"직접 실행될 때만 동작.", src:"강의", s:1},
    {t:"bl", c:16, q:"함수의 매개변수에서 *가 하나 붙으면 (①)로, **가 두 개 붙으면 (②)로 전달 인수가 모인다.", a:"① 튜플 ② 딕셔너리", e:"*arg2 → (2, 4, 8), **arg3 → {'t1': 1, ...}", src:"강의", s:1},
    {t:"bl", c:16, q:"파이썬에서 리스트는 (①), 튜플은 (②), 딕셔너리는 (③) 기호로 값을 둘러싼다.", a:"① [ ] ② ( ) ③ { }", e:"딕셔너리는 key:value를 콜론(:)으로 대응.", src:"강의"},
    {t:"bl", c:16, q:"다른 파이썬 파일을 불러오는 명령은 (①)이고, 긴 이름 대신 짧은 이름을 붙이려면 (②) 뒤에 별칭을 쓴다.", a:"① import ② as", e:"import trapezium_def as ta", src:"강의"},

    // ── 17강: 문자열 ──
    {t:"ox", c:17, q:"파이썬의 문자열은 시퀀스 자료형이라 리스트처럼 인덱싱과 슬라이싱을 할 수 있다.", a:"O", e:"'Hello'[0] = 'H', 'Hello'[-1] = 'o'", src:"강의"},
    {t:"ox", c:17, q:"ASCII는 한 문자를 저장하는 데 7bits를 사용하며 한글을 표현할 수 있다.", a:"X", e:"ASCII는 영문·숫자·특수문자만 가능. 비로마자는 표현할 수 없어 EUC, UTF-8 등이 필요.", src:"강의", s:1},
    {t:"ox", c:17, q:"UTF-8은 어떤 문자의 인코딩인지 따로 설정할 필요가 없도록 만든 전세계 문자 공통 인코딩이다.", a:"O", e:"euc-kr, euc-jp처럼 나라별로 지정하지 않아도 된다.", src:"강의"},
    {t:"ox", c:17, q:"MS Windows는 기본적으로 CP949 인코딩을 사용한다.", a:"O", e:"다만 개개의 파일은 UTF-8을 쓰는 경우가 많다.", src:"강의"},
    {t:"ox", c:17, q:"`'  hello. This is my string '.capitalize()`는 앞의 공백을 무시하고 h를 H로 바꾼다.", a:"X", e:"capitalize()는 문자열의 첫 문자만 대문자로 바꾸는데, 첫 문자가 공백이라 변화가 없다.", src:"강의", s:1},
    {t:"ox", c:17, q:"`split()`과 `split(' ')`은 항상 같은 결과를 돌려준다.", a:"X", e:"앞뒤·연속 공백이 있으면 split(' ')은 빈 문자열('')이 리스트에 생긴다.", src:"강의", s:1},
    {t:"ox", c:17, q:"`'abc' * 3`은 'abcabcabc'이다.", a:"O", e:"* 는 문자열 반복.", src:"강의"},
    {t:"mc", c:17, q:"다음 코드의 출력 결과는?", k:`mystr0 = '0123456789'
print(mystr0[0], mystr0[2:4], mystr0[9])`, o:["0 234 9","0 23 9","1 23 9","0 23 10"], a:1, e:"[2:4]는 인덱스 2, 3 → '23'. 끝 인덱스는 포함하지 않는다.", src:"강의", s:1},
    {t:"mc", c:17, q:"다음 코드의 출력 결과는?", k:`mystr0 = '0123456789'
print(mystr0[-1:-11:-1])`, o:["0123456789","9876543210","987654321","9"], a:1, e:"-1부터 -10까지 한 칸씩 뒤로 가므로 역순 전체.", src:"강의", s:1},
    {t:"mc", c:17, q:"다음 코드의 출력 결과는?", k:`mystr1 = 'Hello. This is my string'
print(mystr1[0], mystr1[2:4], mystr1[9])`, o:["H el i","H ll h","H ll i","e ll i"], a:2, e:"[0]='H', [2:4]='ll', [9]='i' (Hello.=0~5, 공백=6, T=7, h=8, i=9)", src:"강의"},
    {t:"mc", c:17, q:"`'안녕하세요? 내 문자열입니다'`에 대해 `s[0], s[2:4]`의 결과는?", o:["안 하세","안 녕하","녕 하세","안 하"], a:0, e:"한글도 한 글자가 원소 하나. [2:4]는 3번째~4번째 글자 '하세'.", src:"강의"},
    {t:"mc", c:17, q:"문자열 'Hello'에서 음수 인덱스 -4가 가리키는 문자는?", o:["H","l","o","e"], a:3, e:"-5=H, -4=e, -3=l, -2=l, -1=o", src:"강의"},
    {t:"mc", c:17, q:"`print('Hello' * 2 + '!')`의 출력은?", o:["Hello2!","Hello!Hello!","HelloHello!","오류 발생"], a:2, e:"* 가 + 보다 먼저 계산된다.", src:"강의"},
    {t:"mc", c:17, q:"탭(tab)을 나타내는 이스케이프 문자는?", o:["\\n","\\t","\\b","\\r"], a:1, e:"\\n 줄바꿈, \\t 탭, \\b backspace, \\r carriage return.", src:"강의"},
    {t:"mc", c:17, q:"각 단어의 첫 글자를 대문자로 바꾸는 문자열 메서드는?", o:["capitalize()","upper()","strip()","title()"], a:3, e:"capitalize()는 문자열 첫 문자 하나만 대문자로 바꾼다.", src:"강의", s:1},
    {t:"mc", c:17, q:"`mystr = '  hello. This is my string '` (앞 공백 2칸, 뒤 공백 1칸)일 때 `len(mystr)`는?", o:["24","27","25","26"], a:1, e:"strip()한 길이 24 + 앞 2칸 + 뒤 1칸 = 27", src:"강의"},
    {t:"mc", c:17, q:"같은 문자열에서 `len(mystr.lstrip())`의 값은?", k:`mystr = '  hello. This is my string '`, o:["24","25","26","27"], a:1, e:"lstrip은 앞(왼쪽) 공백 2칸만 지운다 → 27 − 2 = 25.", src:"강의"},
    {t:"mc", c:17, q:"같은 문자열에서 `mystr.count('is')`, `mystr.find('is')`, `mystr.rfind('is')`의 값은?", k:`mystr = '  hello. This is my string '`, o:["2, 14, 11","3, 11, 14","2, 11, 14","2, 12, 15"], a:2, e:"'This'의 is와 단독 'is' 두 번 → count 2. 왼쪽에서 처음 11, 오른쪽에서 처음 14.", src:"강의", s:1},
    {t:"mc", c:17, q:"`mystr.split()`의 결과로 알맞은 것은?", k:`mystr = '  hello. This is my string '`, o:["['hello.', 'This', 'is', 'my', 'string']","['', '', 'hello.', 'This', 'is', 'my', 'string', '']","['hello.This is my string']","['h','e','l','l','o']"], a:0, e:"인수가 없으면 공백(연속 공백 포함)을 기준으로 나누고 빈 문자열은 만들지 않는다.", src:"강의", s:1},
    {t:"mc", c:17, q:"`mystr.split(' ')`의 결과로 알맞은 것은?", k:`mystr = '  hello. This is my string '`, o:["['', '', 'hello.', 'This', 'is', 'my', 'string', '']","['hello.', 'This', 'is', 'my', 'string']","['  hello.', 'This is my string ']","오류 발생"], a:0, e:"공백 하나하나로 자르기 때문에 앞 공백 2칸과 뒤 공백 1칸에서 빈 문자열이 생긴다.", src:"강의", s:1},
    {t:"mc", c:17, q:"문자열 `s`가 'He'로 시작하는지 확인하는 메서드는?", o:["s.find('He')","s.endswith('He')","s.startswith('He')","s.count('He')"], a:2, e:"startswith 시작, endswith 끝 확인 (True/False).", src:"강의"},
    {t:"sa", c:17, q:"문자열의 시작과 끝 부분의 빈칸을 모두 지우는 메서드는?", a:"strip()", al:["strip"], e:"lstrip() 왼쪽만, rstrip() 오른쪽만.", src:"강의"},
    {t:"sa", c:17, q:"문자열에서 특정 문자열이 몇 번 나오는지 세는 메서드는?", a:"count()", al:["count","count(str)"], e:"find는 위치, count는 횟수.", src:"강의"},
    {t:"sa", c:17, q:"문자열을 ',' 기준으로 나누어 리스트로 만드는 코드를 쓰시오. (문자열 변수명 s)", a:"s.split(',')", al:["s.split(\",\")"], e:"split(sep)", src:"강의"},
    {t:"sa", c:17, q:"`'banana'.find('an')`, `'banana'.rfind('an')`의 값을 순서대로 쓰시오.", a:"1, 3", e:"왼쪽부터 처음 위치 1, 오른쪽부터 처음 위치 3.", src:"추가"},
    {t:"sa", c:17, q:"다음 코드의 출력은?", k:`s = 'abc'
print(s * 2 + 'd', 'bc' in s)`, a:"abcabcd True", e:"* 반복 → 'abcabc' + 'd', in은 포함 여부.", src:"추가"},
    {t:"sa", c:17, q:"ASCII, EUC 이후 전세계 문자를 하나의 인코딩으로 표현하기 위해 등장한 인코딩 방식 이름은?", a:"UTF-8", al:["utf-8","UTF8","utf8","유니코드"], e:"Unicode Transformation Format-8.", src:"강의"},
    {t:"bl", c:17, q:"문자열 'Hello'에서 H의 양수 인덱스는 (①), 음수 인덱스는 (②)이다.", a:"① 0 ② -5", e:"o는 양수 4, 음수 -1.", src:"강의"},
    {t:"bl", c:17, q:"문자열 연산에서 연결은 (①), 반복은 (②), 포함 여부 확인은 (③)이다.", a:"① + ② * ③ in", e:"print('Hello' * 3), 'He' in mystr1", src:"강의"},
    {t:"bl", c:17, q:"줄바꿈은 (①), 탭은 (②), 한 칸 지우기(backspace)는 (③)로 쓴다.", a:"① \\n ② \\t ③ \\b", e:"\\\\ 는 역슬래시 자체.", src:"강의"},
    {t:"bl", c:17, q:"ASCII는 한 문자에 (①) bits를 쓰고, 한국·중국·일본 문자는 (②)로, 전세계 문자는 (③)로 표현한다.", a:"① 7 ② EUC ③ UTF-8", e:"MS Windows는 CP949 사용.", src:"강의", s:1},

    // ── 18강 파일 읽기·쓰기 ──
    {t:"mc", c:18, q:"open(file, mode)에서 mode \"r\"의 의미는?", o:["읽기 모드(기본값), 파일이 없으면 에러","쓰기 모드, 파일이 없으면 새로 만듦","추가 모드","새 파일 생성 모드"], a:0, e:"\"a\" append(없으면 새로 만듦), \"w\" write(없으면 새로 만듦), \"x\" create(이미 있으면 에러).", src:"강의", s:1},
    {t:"mc", c:18, q:"파일이 이미 존재하면 에러를 내는 open 모드는?", o:["\"x\"","\"w\"","\"a\"","\"r\""], a:0, e:"x = 새 파일 생성 전용. \"r\"은 파일이 없으면 에러.", src:"강의", s:1},
    {t:"mc", c:18, q:"기존 파일 내용 뒤에 이어서 쓰려면(없으면 새로 만듦) 어떤 모드를 쓰는가?", o:["\"a\"","\"w\"","\"r\"","\"x\""], a:0, e:"\"w\"는 쓰기 모드(기존 내용을 지우고 새로 씀).", src:"강의", s:1},
    {t:"ox", c:18, q:"open으로 연 파일은 프로그램 종료 시 대개 자동으로 닫히지만, 프로그램 안에서 close()로 닫는 것이 원칙이다.", a:"O", e:"", src:"강의"},
    {t:"ox", c:18, q:"Windows에서 경로를 쓸 때 \\ 대신 /(유닉스 스타일)를 써도 된다.", a:"O", e:"경로 구분 \\는 \\\\로 두 번 쓰거나 /를 사용한다.", src:"강의"},
    {t:"mc", c:18, q:"f.readlines()가 반환하는 것은?", o:["파일의 모든 줄을 담은 리스트","첫 줄 문자열","파일 크기","줄의 개수"], a:0, e:"파일이 크면 메모리 부담 → for line in f: 로 한 줄씩 처리하거나 readline() 사용.", src:"강의", s:1},
    {t:"mc", c:18, q:"파일이 클 때 메모리 부담을 줄이는 방법은?", o:["for line in f: 로 한 줄씩 읽어 처리한다","readlines()로 전부 읽는다","파일을 닫지 않는다","리스트에 전부 저장한다"], a:0, e:"wordcount2.py: 한 줄씩 dynamite 개수를 세어 합산. 한 줄만 읽는 메소드는 readline().", src:"강의", s:1},
    {t:"sa", c:18, q:"파일에서 한 줄만 읽어 들이는 메소드는?", a:"readline()", al:["readline","readline 메소드"], e:"전부는 readlines().", src:"강의"},
    {t:"mc", c:18, q:"가사에서 dynamite 개수를 대소문자 구분 없이 세는 코드로 옳은 것은?", k:"allwords = \"\"\nfor line in lyrics:\n    allwords = allwords + line.strip()\ncounter = ???", o:["allwords.upper().count(\"DYNAMITE\")","allwords.count(\"DYNAMITE\")","allwords.find(\"dynamite\")","len(allwords)"], a:0, e:"대소문자를 맞추려면 upper()/lower() 후 count. 결과 14.", src:"강의", s:1},
    {t:"mc", c:18, q:"다음 코드가 하는 일은?", k:"fr = open(\"in.txt\", \"r\")\nfw = open(\"out.lis\", \"w\")\nfor line in fr:\n    if line.lower().count(\"dynamite\") > 0:\n        fw.writelines(line)\nfr.close(); fw.close()", o:["dynamite가 들어간 줄만 out.lis에 저장한다","in.txt를 삭제한다","out.lis를 읽는다","모든 줄을 in.txt에 추가한다"], a:0, e:"파일 쓰기는 write/writelines. 열었던 파일은 둘 다 close.", src:"강의"},
    {t:"sa", c:18, q:"파일에 문자열을 쓰는 메소드 두 가지는?", a:"write, writelines", al:["write와 writelines","writelines, write"], e:"쓰기 모드(\"w\")로 연 파일에 사용.", src:"강의"},

    // ── 19강 문자열 서식 ──
    {t:"mc", c:19, q:"% 서식에서 %s, %d, %f는 각각 무엇인가?", o:["문자열 / 정수 / 실수","정수 / 실수 / 문자열","문자 / 정수 / 8진수","문자열 / 실수 / 정수"], a:0, e:"%c 문자 1개, %o 8진수, %x 16진수, %% 퍼센트 문자.", src:"강의", s:1},
    {t:"mc", c:19, q:"다음 코드의 출력은?", k:"print(\"My car is Hyundai %s model year %d.\" % (\"Sonata\", 2020))", o:["My car is Hyundai Sonata model year 2020.","My car is Hyundai 2020 model year Sonata.","My car is Hyundai %s model year %d.","에러"], a:0, e:"%type과 % (value)를 순서대로 대응.", src:"강의", s:1},
    {t:"mc", c:19, q:"다음 출력은?", k:"print(\"My car is {1} Hyundai {0}\".format(\"Sonata\", 2020))", o:["My car is 2020 Hyundai Sonata","My car is Sonata Hyundai 2020","My car is Hyundai 2020 Sonata","에러"], a:0, e:"format의 첫 번째 값의 인덱스는 0 → {0}=Sonata, {1}=2020. 같은 인덱스를 여러 번 써도 된다.", src:"강의", s:1},
    {t:"mc", c:19, q:"\"%05d\" % 30 의 결과는?", o:["00030","   30","30000","30.00"], a:0, e:"5칸을 차지하고 앞의 빈칸을 0으로 채움. %10d는 10칸 정수.", src:"강의", s:1},
    {t:"mc", c:19, q:"\"%.2f\" % (5/3) 의 결과는?", o:["1.67","1.6","1.667","2"], a:0, e:"소수점 이하 2자리만 출력. %.3f → 1.667.", src:"강의"},
    {t:"mc", c:19, q:"\"{0:5.2f}\".format(5/3) 의 결과는?", o:[" 1.67 (앞에 공백 1칸)","1.67","1.667","01.67"], a:0, e:"전체 5칸(소수점 포함), 소수 이하 2자리 → ' 1.67'.", src:"강의", s:1},
    {t:"mc", c:19, q:"\"{0:04d}\".format(5) 의 결과는?", o:["0005","   5","5000","5"], a:0, e:"{0:4d}는 ‘   5’ (4칸), {0:04d}는 0으로 채움.", src:"강의"},
    {t:"mc", c:19, q:"왼쪽 정렬 10칸 문자열을 출력하는 서식은? (% / format)", o:["%-10s / {0:<10s}","%10s / {0:>10s}","%+10s / {0:^10s}","%010s / {0:010s}"], a:0, e:"% 서식은 숫자 앞에 − 부호, format은 <(왼쪽)·>(오른쪽).", src:"강의", s:1},
    {t:"mc", c:19, q:"다음 두 출력 중 오른쪽 정렬로 나오는 것은?", k:"print(\"%-10s|\" % \"Sonata\")   # (가)\nprint(\"%10s|\" % \"Sonata\")    # (나)", o:["(나)","(가)","둘 다","둘 다 아님"], a:0, e:"%10s는 10칸 오른쪽 정렬, %-10s는 왼쪽 정렬(‘Sonata    |’).", src:"강의"},
    {t:"mc", c:19, q:"이름으로 지정하는 방법의 차이로 옳은 것은?", o:["% 서식은 딕셔너리(key는 문자열이라 따옴표)로 %(key)s, format은 name=value로 {name}","% 서식은 name=value, format은 딕셔너리","둘 다 딕셔너리","둘 다 불가"], a:0, e:"\"%(model)6s %(year)4d\" % {\"year\":2020, \"model\":\"Sonata\"} / \"{model} {year}\".format(year=2020, model=\"Sonata\") — format은 변수 이름처럼 따옴표 없음.", src:"강의", s:1},
    {t:"sa", c:19, q:"숫자에 천 단위 콤마를 붙이는 f-문자열 서식은? (변수 var)", a:"f'{var:,}'", al:["f\"{var:,}\"","{var:,}"], e:"var = 12345. → '12,345.0'.", src:"강의"},
    {t:"ox", c:19, q:"format 메소드에서 첫 번째 값의 인덱스는 1이다.", a:"X", e:"0부터 시작.", src:"강의"},
    {t:"bl", c:19, q:"\"%5.2f\"에서 5는 (①), 2는 (②)를 뜻한다.", a:"① 전체 자리수(소수점 포함) ② 소수점 이하 자리수", e:"", src:"강의"},

    // ── 20강 자료구조: 스택·큐·튜플·세트 ──
    {t:"mc", c:20, q:"스택(stack)과 큐(queue)의 차이는?", o:["스택: 나중에 들어온 값이 먼저 나감(LIFO) / 큐: 먼저 들어온 값이 먼저 나감(FIFO)","스택: FIFO / 큐: LIFO","둘 다 LIFO","둘 다 FIFO"], a:0, e:"스택 = 화물차 짐 꺼내기, 큐 = 표 사려고 줄서기.", src:"강의", s:1},
    {t:"mc", c:20, q:"리스트로 스택을 구현할 때 in/out에 쓰는 메소드는?", o:["append / pop()","insert / remove","pop / append","add / delete"], a:0, e:"in은 append, out은 pop(마지막 값 반환).", src:"강의", s:1},
    {t:"mc", c:20, q:"다음 코드의 출력은?", k:"a = [1,2,3,4,5]\na.append(6); a.append(7)\na.pop(); print(a)\na.pop(); print(a)", o:["[1, 2, 3, 4, 5, 6] 그리고 [1, 2, 3, 4, 5]","[2, 3, 4, 5, 6, 7] 그리고 [3, 4, 5, 6, 7]","[1, 2, 3, 4, 5, 6, 7] 두 번","[1, 2, 3, 4, 5] 그리고 [1, 2, 3, 4]"], a:0, e:"pop()은 마지막 값을 꺼낸다. 7 → 6 순서로 제거.", src:"강의", s:1},
    {t:"mc", c:20, q:"a = [1,2,3,4,5,6,7]에서 b = a.pop(0) 후 b와 a는?", o:["b = 1, a = [2,3,4,5,6,7]","b = 7, a = [1,...,6]","b = 0","에러"], a:0, e:"pop은 매개변수 없으면 마지막 값, 인덱스를 주면 해당 값을 반환·삭제 (큐처럼 사용). 슬라이드는 앞서 pop(0)을 한 번 더 해서 b=2, a=[3,4,5,6,7].", src:"강의", s:1},
    {t:"mc", c:20, q:"문자열 ‘Hello’를 list로 만들어 pop()을 반복하며 result에 append하면 result는?", o:["['o', 'l', 'l', 'e', 'H']","['H', 'e', 'l', 'l', 'o']","['H', 'o']","에러"], a:0, e:"스택(LIFO)의 성질 → 역순.", src:"강의"},
    {t:"mc", c:20, q:"튜플(tuple)의 특징은?", o:["리스트와 유사하지만 ( )로 만들고 한 번 설정한 값은 변경할 수 없다","중복을 허용하지 않는다","key:value 짝이다","순서가 없다"], a:0, e:"t = (1,2,3); t[1] = 4 → 에러. t+t, t*2, len(t), t[0]은 가능.", src:"강의", s:1},
    {t:"mc", c:20, q:"t = (1, 2, 3) 일 때 print(t+t, t*2)의 출력은?", o:["(1, 2, 3, 1, 2, 3) (1, 2, 3, 1, 2, 3)","(2, 4, 6) (2, 4, 6)","(1, 2, 3) (1, 2, 3)","에러"], a:0, e:"튜플의 + 와 *는 연결·반복(요소 연산이 아님).", src:"강의", s:1},
    {t:"mc", c:20, q:"원소가 하나인 튜플을 만드는 올바른 방법은?", o:["tpl = (0,)","tpl = (0)","tpl = [0]","tpl = {0}"], a:0, e:"(0)은 수식의 괄호로 해석되어 그냥 0. tpl=(0); tpl+tpl → 0, tpl=(0,); tpl+tpl → (0, 0).", src:"강의", s:1},
    {t:"mc", c:20, q:"s1 = {1, 2, 3, 4, 4} 를 출력하면?", o:["{1, 2, 3, 4}","{1, 2, 3, 4, 4}","[1, 2, 3, 4]","에러"], a:0, e:"세트는 원소의 중복이 허용되지 않는다.", src:"강의", s:1},
    {t:"mc", c:20, q:"세트의 메소드 설명으로 옳은 것은?", o:["add 추가 · remove/discard 삭제 · clear 비우기 · update 여러 값 추가","append 추가 · pop 삭제","insert 추가 · del 삭제","push 추가 · pop 삭제"], a:0, e:"remove는 없는 값이면 에러, discard는 없어도 에러 없음.", src:"강의", s:1},
    {t:"mc", c:20, q:"s1.update([4,5,6,7])의 효과는?", o:["리스트의 값들을 세트에 추가한다(중복 제외)","s1을 리스트로 바꾼다","값 4,5,6,7을 삭제","에러"], a:0, e:"update는 여러 개의 값(리스트나 튜플) 추가.", src:"강의"},
    {t:"mc", c:20, q:"s1 = {2,3,4,5,6,7,10,11}, s3 = {1,3,5,7,9} 일 때 s1 & s3 와 s1 - s3 는?", o:["{3, 5, 7} / {2, 4, 6, 10, 11}","{1,2,3,4,5,6,7,9,10,11} / {3,5,7}","{2,4,6,10,11} / {3,5,7}","{1, 9} / {2,3,4}"], a:0, e:"합집합 union / | = {1,2,3,4,5,6,7,9,10,11}, 교집합 intersection / &, 차집합 difference / −.", src:"강의", s:1},
    {t:"sa", c:20, q:"세트의 합집합·교집합·차집합 연산자는?", a:"| , & , -", al:["|, &, -","| & -"], e:"메소드: union, intersection, difference.", src:"강의", s:1},
    {t:"ox", c:20, q:"세트(set)는 리스트나 튜플을 set() 함수로 변환해 만들 수 있다.", a:"O", e:"s2 = set((1,2,3,4)).", src:"강의"},
    {t:"ox", c:20, q:"스택은 나중에 들어온 값이 먼저 나오는 FIFO 구조이다.", a:"X", e:"스택은 LIFO, 큐가 FIFO.", src:"강의"},
    {t:"bl", c:20, q:"원소의 중복을 허용하지 않고 집합 연산이 가능한 자료구조는 (①)이고, 값 변경이 불가능한 리스트 같은 자료구조는 (②)이다.", a:"① 세트(set) ② 튜플(tuple)", e:"", src:"강의"},

    // ── 21강 딕셔너리 · deque · OrderedDict · sorted ──
    {t:"mc", c:21, q:"딕셔너리(dictionary)의 특징은?", o:["key:value 짝으로 구성되고 key는 중복될 수 없다","중복 key 허용","순서가 숫자 인덱스","값 변경 불가"], a:0, e:"{ }로 생성, 특정 값은 key로 호출: c_code['Korea'] → 82.", src:"강의", s:1},
    {t:"mc", c:21, q:"딕셔너리의 keys(), values(), items()가 돌려주는 것은?", o:["key들 / value들 / (key, value) 짝들","value / key / 짝","모두 key","모두 짝"], a:0, e:"for k, v in c_code.items(): 로 짝을 순회.", src:"강의", s:1},
    {t:"mc", c:21, q:"딕셔너리 d에 key 'Korea'가 있는지 확인하는 코드는?", o:["'Korea' in d.keys()","d.has('Korea')","'Korea' == d","d.find('Korea')"], a:0, e:"", src:"강의"},
    {t:"mc", c:21, q:"collections 모듈을 import 하는 두 방식과 deque 호출법으로 옳은 것은?", o:["import collections as cln → cln.deque() / from collections import deque → deque()","import collections → deque() / from collections → collections.deque()","import cln → cln.deque","from collections import cln"], a:0, e:"전자는 점(.)을 사용, 후자는 바로 사용.", src:"강의", s:1},
    {t:"mc", c:21, q:"deque의 특징으로 옳은 것은?", o:["스택·큐·circular array 기능, pop()은 항상 마지막 원소를 꺼내고 appendleft/popleft로 앞쪽을 다룬다","pop(index)로 임의 위치 삭제","중복 불허","순서 없음"], a:0, e:"deque는 pop 메소드로 인덱스를 쓸 수 없다. circular array = 마지막 원소 다음이 첫 번째.", src:"강의", s:1},
    {t:"mc", c:21, q:"다음 코드의 출력은?", k:"ldeque = cln.deque()\nfor i in range(5):\n    ldeque.append(i)\nb = ldeque.pop()\nprint(b, ldeque)", o:["4 deque([0, 1, 2, 3])","0 deque([1, 2, 3, 4])","4 deque([4, 3, 2, 1, 0])","에러"], a:0, e:"append는 뒤에 추가, pop은 마지막 원소.", src:"강의", s:1},
    {t:"mc", c:21, q:"appendleft로 0~4를 차례로 넣은 deque에서 popleft()를 하면 꺼낸 값과 남은 deque는?", o:["4, deque([3, 2, 1, 0])","0, deque([4, 3, 2, 1])","4, deque([0, 1, 2, 3])","0, deque([1,2,3,4])"], a:0, e:"appendleft로 넣으면 [4,3,2,1,0].", src:"강의", s:1},
    {t:"mc", c:21, q:"deque([4,3,2,1,0]).rotate(2)의 결과는? 그리고 rotate(-2)를 이어 하면?", o:["deque([1, 0, 4, 3, 2]) / 원래대로 [4,3,2,1,0]","deque([3, 2, 1, 0, 4]) / [4,3,2,1,0]","deque([0, 4, 3, 2, 1]) / [2,1,0,4,3]","에러"], a:0, e:"rotate(n): 오른쪽으로 n칸 회전(circular array).", src:"강의", s:1},
    {t:"mc", c:21, q:"OrderedDict의 특징은?", o:["입력한 순서를 기억하는 딕셔너리","key 순으로 자동 정렬","중복 key 허용","값 변경 불가"], a:0, e:"일반 딕셔너리는 컴퓨터에 따라 출력 순서가 입력 순서와 다를 수 있다.", src:"강의", s:1},
    {t:"mc", c:21, q:"sorted(iterable, key=None, reverse=False)에서 reverse=True의 의미는?", o:["내림차순으로 정렬","오름차순으로 정렬","정렬하지 않음","key 기준 정렬"], a:0, e:"주의: 슬라이드 문장은 ‘True이면 오름차순, False이면 내림차순’으로 반대로 적혀 있으나 실제 동작과 예제 출력(500,300,200,100)은 reverse=True가 내림차순.", src:"강의", s:1},
    {t:"mc", c:21, q:"딕셔너리를 value 기준으로 내림차순 정렬한 결과를 얻는 코드는? (sort_by_value는 mydict[1] 반환)", o:["sorted(d.items(), key=sort_by_value, reverse=True)","sorted(d, key=sort_by_value)","sorted(d.keys(), reverse=True)","d.sort(value)"], a:0, e:"items의 0번째가 key, 1번째가 value. d={x:100,l:500,y:200,z:300} → l 500, z 300, y 200, x 100.", src:"강의", s:1},
    {t:"mc", c:21, q:"sorted(d.items(), key=sort_by_key) 로 정렬한 d={'x':100,'l':500,'y':200,'z':300}의 순서는?", o:["l, x, y, z","x, l, y, z","z, y, x, l","l, z, y, x"], a:0, e:"key(문자열) 오름차순. 결과는 l 500, x 100, y 200, z 300.", src:"강의"},
    {t:"sa", c:21, q:"입력한 순서를 기억하는 딕셔너리의 이름은?", a:"OrderedDict", al:["ordereddict","collections.OrderedDict"], e:"", src:"강의"},
    {t:"ox", c:21, q:"deque의 pop()은 인덱스를 지정해 첫 원소를 뽑을 수 있다.", a:"X", e:"pop은 항상 마지막 원소만. 앞은 popleft.", src:"강의"},

    // ── 22강 defaultdict · Counter · namedtuple · lambda ──
    {t:"mc", c:22, q:"defaultdict의 특징은?", o:["key가 없을 때 반환할 값(함수)을 지정할 수 있다","key 순서를 기억한다","빈도를 센다","값 변경 불가"], a:0, e:"d = cln.defaultdict(undefined_key): 없는 key를 부르면 undefined_key() 호출 결과를 반환.", src:"강의", s:1},
    {t:"mc", c:22, q:"다음 코드의 출력은?", k:"def undefined_key(): return \"해당 자료없음\"\nd = cln.defaultdict(undefined_key)\nd[\"a\"] = 1; d[\"b\"] = 2\nprint(d[\"a\"], d[\"b\"], d[\"c\"])", o:["1 2 해당 자료없음","1 2 KeyError","1 2 None","1 2 0"], a:0, e:"key 'c'가 없으니 undefined_key()의 반환값.", src:"강의", s:1},
    {t:"mc", c:22, q:"defaultdict(lambda: 0)을 빈도수 세기에 쓰는 이유는?", o:["없는 단어의 기본값이 0이라 w_counts[word] += 1 이 바로 가능하다","정렬이 되어서","순서를 기억해서","메모리가 적어서"], a:0, e:"일반 dict는 없는 key에 += 하면 KeyError.", src:"강의", s:1},
    {t:"mc", c:22, q:"Counter의 역할은?", o:["시퀀스 자료의 값 빈도를 딕셔너리 형태로 반환하고 빈도가 큰 순서로 정렬해 출력한다","순서 기억","중복 제거","key 기본값"], a:0, e:"도수분포표·텍스트 마이닝에 유용.", src:"강의", s:1},
    {t:"mc", c:22, q:"Counter(list('collections'))의 결과는?", o:["Counter({'c': 2, 'o': 2, 'l': 2, 'e': 1, 't': 1, 'i': 1, 'n': 1, 's': 1})","Counter({'c': 1, ...})","{'collections': 1}","에러"], a:0, e:"c, o, l이 각각 2번.", src:"강의", s:1},
    {t:"mc", c:22, q:"텍스트의 단어별 빈도를 구하는 코드로 옳은 것은? (mywords는 하나의 문자열)", o:["cln.Counter(mywords.lower().split())","cln.Counter(mywords)","cln.defaultdict(mywords.split())","cln.OrderedDict(mywords)"], a:0, e:"readlines() 리스트는 ''.join(lyrics)로 문자열로 합친다. 콤마·괄호 등 특수문자는 고려하지 않음(‘dynamite,’와 ‘dynamite’가 다른 단어).", src:"강의", s:1},
    {t:"mc", c:22, q:"dd = Counter(red=3, blue=4), cc = Counter({'red':4,'blue':3}) 일 때 dd+cc 와 dd-cc 는?", o:["Counter({'red': 7, 'blue': 7}) / Counter({'blue': 1})","Counter({'red': 7, 'blue': 7}) / Counter({'red': -1, 'blue': 1})","Counter({'red': 1, 'blue': 1}) / Counter({'blue': 1})","에러"], a:0, e:"뺄셈 결과가 0 이하인 항목(red 3−4)은 사라진다.", src:"강의", s:1},
    {t:"sa", c:22, q:"ee = dd + cc (red 7, blue 7) 에서 ee.subtract(dd)를 하면 ee는? (dd는 red 3, blue 4)", a:"Counter({'red': 4, 'blue': 3})", al:["red 4, blue 3","{'red': 4, 'blue': 3}"], e:"subtract는 개수를 빼서 갱신(원본 변경). 7−3=4, 7−4=3.", src:"강의"},
    {t:"mc", c:22, q:"Counter 객체를 만드는 두 가지 방법은?", o:["딕셔너리 Counter({'red':4,'blue':3}) 와 key=freq Counter(red=3, blue=4)","리스트만","문자열만","튜플만"], a:0, e:"elements()로 원소를 펼쳐 볼 수 있다: ['red','red','red','red','blue','blue','blue'].", src:"강의"},
    {t:"mc", c:22, q:"namedtuple에 대한 설명으로 옳은 것은?", o:["간편하게 개체를 만들며 .x .y .z처럼 속성 이름으로 접근하지만, tuple이라 속성값을 바꿀 수 없다","속성값을 자유롭게 바꾼다","딕셔너리다","순서를 기억한다"], a:0, e:"Point = cln.namedtuple('Point', 'x, y z'), Person = namedtuple('Person', ['name','age','gender']).", src:"강의", s:1},
    {t:"mc", c:22, q:"Point(0,0,0)과 Point(1,1,1) 사이의 거리를 dist3D로 구하면?", o:["1.7320508075688772 (√3)","3","1","0"], a:0, e:"((0−1)²+(0−1)²+(0−1)²) ** 0.5.", src:"강의"},
    {t:"mc", c:22, q:"pp1 = Person('김서은', 24, 'F') 일 때 이름을 얻는 방법은?", o:["pp1.name","pp1['name']","pp1(name)","pp1.get('name')"], a:0, e:"namedtuple은 점(.) 속성으로 호출 (pp1[0]도 가능).", src:"강의"},
    {t:"mc", c:22, q:"lambda 함수란?", o:["이름이 없는(anonymous) 작은 함수 — lambda arguments : expression","이름이 있는 함수","클래스","모듈"], a:0, e:"lambda: 0 → 인자 없이 0 반환. lambda t: t[1] → t의 두 번째 값.", src:"강의", s:1},
    {t:"mc", c:22, q:"sorted(w_counts.items(), key=lambda t: t[1], reverse=True)와 같은 것은?", o:["def sort_by_value(t): return t[1] 후 key=sort_by_value, reverse=True","def sort_by_key(t): return t[0]","reverse=False","Counter로 대체 불가"], a:0, e:"단어 빈도 내림차순 출력 (the 33, i'm 14, so 14, ...).", src:"강의", s:1},
    {t:"mc", c:22, q:"LAB(단어 빈도) 코드에서 줄 끝을 처리하는 부분으로 옳은 것은?", k:"while True:\n    lyrics = f.readline()\n    if not lyrics: break\n    for word in lyrics.lower().split():\n        w_counts[word] += 1", o:["readline()이 빈 문자열을 반환하면 파일의 끝이라 break","readline()이 None을 반환할 때까지","for 문이 끝나면 자동 종료","f.close() 때 break"], a:0, e:"빈 문자열은 거짓(not lyrics). 이후 OrderedDict(sorted(...)).items()로 출력.", src:"강의"},
    {t:"sa", c:22, q:"key가 없을 때 반환할 값을 지정할 수 있는 collections 딕셔너리는?", a:"defaultdict", al:["default dict","collections.defaultdict"], e:"", src:"강의"},
    {t:"sa", c:22, q:"시퀀스 자료의 값 빈도를 세는 collections 클래스는?", a:"Counter", al:["collections.Counter"], e:"", src:"강의", s:1},
    {t:"bl", c:22, q:"collections의 (①)는 빈도를 세고, (②)는 없는 key의 기본값을 지정하며, (③)는 입력 순서를 기억한다.", a:"① Counter ② defaultdict ③ OrderedDict", e:"", src:"강의"}
  ]
});
