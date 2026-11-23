// 파이썬과학 암기카드 (문제은행과 별개). q=앞면, k=코드, a=뒷면 정답(단답), e=보충 설명
(window.CARDS = window.CARDS || {}).py = [
  // ── 16강 함수: **kwargs · import · __main__ ──
  {c:16,q:"**kwargs로 받은 인수는 어떤 자료형이 되는가?",a:"딕셔너리",e:"이름=값 인수들이 모인다 (키 = 인수 이름). 키워드 가변 인수."},
  {c:16,q:"*args로 받은 인수는 어떤 자료형이 되는가?",a:"튜플",e:"def fcnarg4(arg1, *arg2, **arg3) 순서."},
  {c:16,q:"딕셔너리 · 리스트 · 튜플의 괄호는?",a:"{ } · [ ] · ( )",e:"딕셔너리는 key:value (콜론)."},
  {c:16,q:"출력은?",k:`def fcnarg3(x, **kwargs):
    print(x, kwargs)

fcnarg3(0, first=1, second=2, third=3)`,a:"0 {'first': 1, 'second': 2, 'third': 3}",e:""},
  {c:16,q:"return이 없는 함수를 print(함수())로 부르면 마지막에 찍히는 값은?",a:"None",e:"오류가 아니다."},
  {c:16,q:"출력의 arg2 줄은?",k:`def fcnarg4(arg1, *arg2, **arg3):
    print("arg2 :", arg2)

fcnarg4(0, 2, 4, 8, t1=1, t2=3)`,a:"arg2 : (2, 4, 8)",e:"arg3 = {'t1': 1, 't2': 3}."},
  {c:16,q:"filename의 값은?",k:`date_info = {'year': "2020", 'month': "01", 'day': "01"}
filename = "{year}-{month}-{day}.txt".format(**date_info)`,a:"'2020-01-01.txt'",e:"**date_info가 이름=값으로 풀려 전달."},
  {c:16,q:"다른 .py 파일을 별칭으로 가져오는 구문의 빈칸은?",k:`import trapezium_def (   ) ta`,a:"as",e:"생략하면 trapezium_def.addition처럼 매번 전체 이름."},
  {c:16,q:"ta.addition(5,10) · ta.multiplication(5,10) · ta.divided_by_2(11)의 값은?",a:"15 · 50 · 5.5",e:""},
  {c:16,q:"‘이 프로그램이 직접 실행될 때’를 뜻하는 구문은?",a:"if __name__ == '__main__':",e:"import 당할 때는 실행되지 않음."},
  {c:16,q:"모듈을 import 할 때 불필요한 print가 실행되지 않게 하려면 어디에 넣는가?",a:"if __name__ == '__main__': 안",e:""},
  {c:16,q:"실행 코드를 묶어 맨 아래에서 호출하는 관례 함수 이름은?",a:"main()",e:"if __name__ == \"__main__\": main()"},
  {c:16,q:"밑변 20, 윗변 10, 높이 3인 사다리꼴 넓이는?",a:"45.0",e:"(밑변+윗변)/2×높이. input()은 float()로 변환."},

  // ── 17강 문자열 ──
  {c:17,q:"문자열은 어떤 자료형인가?",a:"시퀀스 자료형",e:"작은따옴표·큰따옴표로 표시. 인덱싱·슬라이싱 가능."},
  {c:17,q:"ASCII는 한 문자를 몇 bits로 저장하는가?",a:"7bits",e:"로마자가 아닌 문자는 표현 불가."},
  {c:17,q:"한·중·일 문자 표현에 쓰인 인코딩은?",a:"EUC (euc-kr 등)",e:"Extended Unix Code."},
  {c:17,q:"전세계 문자를 하나로 표현하는 인코딩은?",a:"UTF-8",e:"MS Windows는 CP949도 사용."},
  {c:17,q:"'Hello'의 음수 인덱스에서 'H'는?",a:"-5",e:"H=-5 e=-4 l=-3 l=-2 o=-1."},
  {c:17,q:"mystr0[2:4]의 값은? (mystr0 = '0123456789')",a:"'23'",e:"끝 인덱스 미포함."},
  {c:17,q:"mystr0[-1:-11:-1]의 값은?",a:"'9876543210'",e:"역순 전체."},
  {c:17,q:"'안녕하세요? 내 문자열입니다'[2:4]는?",a:"'하세'",e:"한글도 한 글자가 원소 하나."},
  {c:17,q:"문자열 연산자 + · * · in 의 역할은?",a:"연결 · 반복 · 포함 확인",e:"'Hello' * 3 = 'HelloHelloHello'."},
  {c:17,q:"줄바꿈 · 탭 · 역슬래시 이스케이프는?",a:"\\n · \\t · \\\\",e:"\\b backspace, \\\" 큰따옴표, \\' 작은따옴표."},
  {c:17,q:"\\xFF 형태 이스케이프의 뜻은?",a:"16진수 FF에 해당하는 문자",e:"\"\\x22\" = 큰따옴표."},
  {c:17,q:"문자열 길이를 구하는 함수는?",a:"len()",e:"upper() 대문자, lower() 소문자."},
  {c:17,q:"각 단어의 첫 글자를 대문자로 바꾸는 메서드는?",a:"title()",e:"'hello world'.title() = 'Hello World'."},
  {c:17,q:"문자열의 첫 문자만 대문자로 바꾸는 메서드는?",a:"capitalize()",e:"'hello world'.capitalize() = 'Hello world'."},
  {c:17,q:"'  hello'.capitalize()에서 h가 그대로인 이유는?",a:"첫 문자가 공백이라서",e:"나머지는 소문자로 바뀜."},
  {c:17,q:"양쪽 빈칸을 모두 지우는 메서드는?",a:"strip()",e:"lstrip() 왼쪽만, rstrip() 오른쪽만."},
  {c:17,q:"숫자인지 판정하는 메서드는?",a:"isdigit()",e:"islower() 소문자, isupper() 대문자."},
  {c:17,q:"sep 기준으로 문자열을 나눠 리스트로 만드는 메서드는?",a:"split(sep)",e:"생략하면 빈칸 기준."},
  {c:17,q:"'  a b'.split()과 split(' ')의 차이는?",a:"split(' ')은 빈 문자열('')이 생긴다",e:"split()은 연속 공백을 하나로 처리."},
  {c:17,q:"몇 번 있는지 세는 메서드는?",a:"count(str)",e:"find 왼쪽부터 처음 위치, rfind 오른쪽부터 처음 위치."},
  {c:17,q:"문자열이 str로 시작/끝나는지 확인하는 메서드는?",a:"startswith · endswith",e:"True/False 반환."},

  // ── 18강 파일 읽기·쓰기 ──
  {c:18,q:"파일을 여는 함수와 형식은?",a:"open(file, mode)",e:"Windows 경로는 \\를 \\\\로 쓰거나 /를 사용."},
  {c:18,q:"open의 mode \"r\" · \"a\" · \"w\" · \"x\" 는?",a:"읽기(기본, 없으면 에러) · 추가(없으면 생성) · 쓰기(없으면 생성, 덮어씀) · 새 파일 생성(있으면 에러)",e:"read / append / write / create."},
  {c:18,q:"파일을 닫는 메소드는?",a:"close()",e:"자동으로 닫히긴 하지만 프로그램 안에서 닫는 것이 원칙."},
  {c:18,q:"파일의 전체 내용을 줄 단위 리스트로 읽는 메소드는?",a:"readlines()",e:"큰 파일은 메모리 부담 → for line in f: 또는 readline()."},
  {c:18,q:"파일에서 한 줄만 읽는 메소드는?",a:"readline()",e:"빈 문자열이면 파일의 끝."},
  {c:18,q:"큰 파일에서 단어 개수를 세는 메모리 절약 방식은?",a:"for line in f: 로 한 줄씩 읽어 line.lower().count(단어)를 합산",e:"wordcount2.py."},
  {c:18,q:"대소문자 구분 없이 단어를 세려면?",a:"upper() 또는 lower()로 통일한 뒤 count()",e:"allwords.upper().count(\"DYNAMITE\") → 14."},
  {c:18,q:"파일에 쓰는 메소드 두 가지는?",a:"write · writelines",e:"\"w\" 모드로 연 파일. fr.close(); fw.close()."},

  // ── 19강 문자열 서식 ──
  {c:19,q:"% 서식의 type: %s %d %f %c %o %x %% 는?",a:"문자열 · 정수 · 실수 · 문자 1개 · 8진수 · 16진수 · % 문자",e:"\"%s %d\" % (v1, v2)."},
  {c:19,q:"format 메소드의 중괄호 인덱스는 어디서 시작하는가?",a:"0",e:"\"{1} {0}\".format(\"Sonata\", 2020) → 2020 Sonata. 같은 인덱스 반복 가능."},
  {c:19,q:"%10d · %05d · %.2f · %5.2f 는?",a:"10칸 정수 · 5칸 0채움(30→00030) · 소수 2자리 · 전체 5칸·소수 2자리",e:"format: {0:4d} {0:04d} {2:5.2f}."},
  {c:19,q:"\"%.3f\" % (5/3) 와 \"{:5.2f}\".format(5/3) 의 결과는?",a:"1.667 · ' 1.67'",e:""},
  {c:19,q:"왼쪽 / 오른쪽 정렬 표기는? (% / format)",a:"%-10s, %10s / {:<10s}, {:>10s}",e:"% 서식은 − 부호, format은 <, >."},
  {c:19,q:"이름으로 지정하는 서식 두 가지의 차이는?",a:"%: 딕셔너리 %(key)s (key에 따옴표) / format: name=value, {name} (따옴표 없음)",e:""},
  {c:19,q:"천 단위 콤마 서식은?",a:"f'{var:,}'",e:"12345. → '12,345.0'."},

  // ── 20강 자료구조 ──
  {c:20,q:"스택과 큐는?",a:"스택: 나중에 들어온 값이 먼저 나감(LIFO) / 큐: 먼저 들어온 값이 먼저 나감(FIFO)",e:"스택 = 화물차 짐, 큐 = 줄서기."},
  {c:20,q:"리스트로 스택 / 큐를 구현하는 out 메소드는?",a:"pop() / pop(0)",e:"in은 append. pop은 값을 반환·삭제 (인자 없으면 마지막)."},
  {c:20,q:"튜플의 특징과 모양은?",a:"( ), 리스트와 유사하나 값 변경 불가 (t[1]=4 → 에러)",e:"t+t, t*2 = 연결·반복."},
  {c:20,q:"원소가 1개인 튜플은 어떻게 만드는가?",a:"tpl = (0,)",e:"(0)은 수식 괄호로 해석되어 0."},
  {c:20,q:"세트의 특징과 모양은?",a:"{ }, 원소 중복 불허, 집합 연산 가능",e:"{1,2,3,4,4} = {1,2,3,4}. set()으로 리스트·튜플을 변환."},
  {c:20,q:"세트 메소드: 추가 / 삭제 / 비우기 / 여러 개 추가?",a:"add / remove·discard / clear / update",e:"remove는 없는 값이면 에러, discard는 에러 없음."},
  {c:20,q:"합집합·교집합·차집합의 메소드와 연산자는?",a:"union | , intersection & , difference -",e:"s1={2..7,10,11}, s3={1,3,5,7,9} → 교집합 {3,5,7}, 차집합 {2,4,6,10,11}."},

  // ── 21강 딕셔너리 · deque · OrderedDict · sorted ──
  {c:21,q:"딕셔너리의 구성과 key 조건은?",a:"key:value 짝, { }, key는 중복 불가",e:"c_code['Korea'] → 82."},
  {c:21,q:"keys() · values() · items() 는?",a:"key들 · value들 · (key, value) 짝들",e:"for k, v in d.items():"},
  {c:21,q:"collections를 import 하는 두 가지 방식은?",a:"import collections as cln (cln.deque) / from collections import deque (deque)",e:"deque · OrderedDict · defaultdict · Counter · namedtuple."},
  {c:21,q:"deque의 특징은?",a:"스택·큐·circular array, pop()은 마지막 원소만, appendleft·popleft로 앞쪽",e:"circular array = 마지막 원소 다음이 첫 번째."},
  {c:21,q:"deque([4,3,2,1,0]).rotate(2) 결과와 되돌리는 법은?",a:"deque([1,0,4,3,2]) / rotate(-2)",e:""},
  {c:21,q:"OrderedDict란?",a:"입력한 순서를 기억하는 딕셔너리",e:"일반 딕셔너리는 순서가 다를 수 있음."},
  {c:21,q:"sorted 함수의 형식과 reverse는?",a:"sorted(iterable, key=None, reverse=False) / reverse=True가 내림차순",e:"슬라이드 문구와 반대로 적혀 있어도 실제는 True=내림차순(예제 500,300,200,100)."},
  {c:21,q:"딕셔너리를 key 기준 / value 기준으로 정렬하려면?",a:"sorted(d.items(), key=…) — key 기준은 item[0], value 기준은 item[1] 반환 함수",e:"OrderedDict(sorted(...)).items()로 순서 유지."},

  // ── 22강 defaultdict · Counter · namedtuple · lambda ──
  {c:22,q:"defaultdict란?",a:"key가 없을 때 반환할 값(함수)을 지정하는 딕셔너리",e:"defaultdict(lambda: 0)은 빈도수 세기에 유용."},
  {c:22,q:"Counter란?",a:"시퀀스 값의 빈도를 딕셔너리로 반환 (빈도 큰 순서로 출력)",e:"Counter(list('collections')) → c:2 o:2 l:2 e:1 ..."},
  {c:22,q:"텍스트의 단어 빈도를 구하는 한 줄은?",a:"cln.Counter(text.lower().split())",e:"콤마·괄호 등 특수문자는 고려하지 않음."},
  {c:22,q:"Counter 연산: dd(red3,blue4) + cc(red4,blue3) / dd − cc ?",a:"red 7, blue 7 / blue 1",e:"뺄셈에서 0 이하는 사라짐. subtract는 원본 갱신. elements()로 펼침."},
  {c:22,q:"Counter를 만드는 두 방식은?",a:"Counter({'red':4,'blue':3}) · Counter(red=3, blue=4)",e:""},
  {c:22,q:"namedtuple이란?",a:"이름 붙은 속성(.x .y .z)을 가진 tuple 개체, 값 변경 불가",e:"Point = namedtuple('Point', 'x, y z'). 거리 (0,0,0)-(1,1,1) = 1.732…"},
  {c:22,q:"lambda 함수란?",a:"이름 없는 작은 함수: lambda arguments : expression",e:"lambda: 0 → 0 반환, lambda t: t[1] → 두 번째 값."},
  {c:22,q:"단어 빈도 LAB의 핵심 흐름은?",a:"defaultdict(lambda:0) → readline 루프로 lower().split() 단어마다 +=1 → OrderedDict(sorted(items, key=lambda t:t[1], reverse=True))",e:"결과 the 33, i'm 14, so 14, and 14, up 13 …"}
];
