// 빅데이터개론 문제은행 (기말고사 범위: 7~11장)
// 출처: bigd_07_chart · bigd_08_db · bigd_09_module · bigd_10_actions · bigd_11_dashboard (주가 데이터 파이프라인 제작)
BANK.push({
  id: "bd",
  name: "빅데이터개론",
  chapters: {
    7: "그래프가 사진으로 온다 (차트 전송)",
    8: "종가가 DB에 쌓인다 (Turso · SQL)",
    9: "그래프 왼쪽이 채워진다 (모듈화)",
    10: "가만히 있어도 온다 (GitHub Actions)",
    11: "웹에서도 본다 (Streamlit 대시보드)"
  },
  notes: {
    7: [
      "<b>파이프라인</b>: 수집 → 저장 → 가공 → 시각화 → 확인. 13장 중 7장 = 그래프가 사진으로 온다 (5장 pandas·matplotlib, 6장 관심종목 전부, 8장 종가 DB)",
      "결과물: 종목마다 <b>오늘 하루 흐름 그래프</b>가 텔레그램 사진으로 도착. 그래프는 <b>파일로 저장하지 않고 메모리에서 바로 전송</b>, 가격·등락 두 줄은 메시지 → <b>사진 캡션</b>으로 이동. 이번 장에서 새로 배우는 것은 그리는 법이 아니라 <b>보내는 법</b>",
      "새 함수: fetch_naver_intraday_minutes()(오늘 분봉 조회) · build_price_chart()(그래프 이미지 생성) · send_telegram_photo()(이미지 전송) · describe_price_trend()(그래프 설명 문구) · dedupe_daily_closes(), _evenly_spaced()(보조)",
      "ZIP: 이번 장부터 <b>watchlist.example.csv</b>만 포함 (내 watchlist.csv가 덮어써지지 않게). 파일이 없으면 example을 복사해 이름 변경. .env도 .env.example만 포함",
      "<b>sendMessage</b>(글자) vs <b>sendPhoto</b>(사진+캡션): 차이는 <b>files=</b> 하나뿐. 캡션은 짧게(<b>1024자</b>), 종목마다 한 장씩",
      "<b>send_telegram_photo(photo_buffer: io.BytesIO, caption: str) -> bool</b>: url(sendPhoto 주소) · files = {\"photo\": (\"chart.png\", photo_buffer, \"image/png\")} (파일이름, 내용, MIME) · data = chat_id, caption, parse_mode=\"HTML\"",
      "requests.post(url, data=data, files=files, <b>timeout=15</b>) → <b>status_code == 200</b>이면 True. try/except Exception as e로 오류가 나도 프로그램이 멈추지 않고 False 반환",
      "<b>io.BytesIO</b>: 메모리 안의 가상 이진 파일(file-like object). read·write·seek·tell·getvalue 제공. 디스크에 파일을 만들지 않음",
      "캡션: parse_mode=\"HTML\"이라 &lt;b&gt;가 굵은 글씨, <b>html.escape()</b>는 종목명 특수문자로 태그 구조가 깨지는 것 방지",
      "분봉은 종목마다 미리 한 번에 모아 둠: <code>{code: fetch…(code) for code in current_prices}</code>. <code>next(iter(딕셔너리))</code>로 첫 키 하나만 꺼내 추이 문구를 대표 종목 한 번만 붙임",
      "<b>build_price_chart(daily_closes, current_price=None, intraday_minutes=None) -> io.BytesIO</b>. 뒤의 둘은 기본값 None이라 생략 가능. matplotlib.use(\"Agg\") = 화면 없이 이미지(버퍼)로만 저장",
      "버퍼 반환 5줄: <b>io.BytesIO() → fig.savefig(buffer, format=\"png\") → plt.close(fig) → buffer.seek(0) → return buffer</b>. seek(0)이 없으면 커서가 맨 끝이라 0바이트를 읽어 전송 실패 (가장 쉬운 실수), close는 fig가 쌓이는 것 방지",
      "오늘 구간 데이터 우선순위: <b>분봉 &gt; 현재가 한 점 &gt; 없음(빈 리스트)</b>. 과거 종가는 점+값 라벨(ax.annotate, f\"{yi:,}\" 천단위 콤마), 오늘 분봉은 선, 마지막 점만 빨간 점",
      "plt.subplots() → fig(그림 전체)와 ax(좌표축). 그리기는 ax, 저장은 fig. x축은 <b>왼쪽 절반(과거) 0~0.5 / 오른쪽 절반(오늘) 0.5~1.0</b>으로 강제 분할 (점 개수가 15개 vs 수백 개라 그냥 이으면 과거가 왼쪽에 뭉침)",
      "<b>_evenly_spaced(start, end, n)</b>: n ≤ 0 → [], n == 1 → [start], 그 외 step = (end−start)/(n−1)로 n개의 균등 좌표. start=0, end=1, n=5 → [0, 0.25, 0.5, 0.75, 1]",
      "x축 눈금: 분봉은 하루 300~400개 → <b>정각(HH:00)만</b> 표시(\"0900\" → 슬라이싱 [:2], [2:]로 \"09:00\"), 라벨 45도 기울임. zip(today_x, intraday_minutes)로 좌표와 분봉을 묶어 순회",
      "<b>dedupe_daily_closes</b>: 오늘 날짜(KST, '20260815' 형식) 항목을 과거 목록에서 빼 장마감 뒤 같은 값이 두 번 찍히는 것 방지. <b>이번 장은 첫 인자가 []라 하는 일이 없음</b> (9장부터)",
      "<b>describe_price_trend</b> 문구 3가지: 과거 종가 있음 → ‘최근 N일 종가 + 현재가 추이’(9장부터) / 분봉만 → ‘오늘 현재가 추이(종가 히스토리 누적 전)’(이번 장) / 둘 다 없음 → ‘현재가(종가 히스토리 누적 전)’(장 시작 전). daily_closes를 먼저 확인해야 ‘최근 0일’이 안 나옴",
      "<b>그래프 왼쪽이 비어 있는 것은 정상</b>: 과거 종가를 아직 저장하지 않았기 때문 (daily_x가 빈 리스트라 if 블록이 건너뛰어짐 — 빈 리스트는 거짓). 8장에서 DB에 쌓아 채움. 단 9장 이후에 이 문구가 보이면 DB를 못 읽은 것",
      "실행: 종목 3개 → 텍스트 1통 + 사진 3장. 🎉 줄이 종목 수만큼 나오면 정상. 일부 종목만 ❌여도 실패가 아니며 <b>하나도 못 보냈을 때만 실패</b>",
      "분봉 API는 표준 JSON이 아님 (EUC-KR·깨진 문자가 섞임) → response.json()이 안 먹혀 <b>re.findall()</b>로 숫자 데이터 행(12자리 시각, 가격)만 뽑음. 응답이 최신순이라 <b>reverse()</b>로 시간 오름차순. 실패 시 빈 리스트 반환",
      "params 딕셔너리는 requests가 <code>?symbol=005930&amp;…</code>로 바꿔 URL 뒤에 붙임 (<b>?</b> 쿼리 시작, <b>키=값</b>, <b>&amp;</b> 파라미터 구분). 이 API는 그때그때 계산해 주므로 저장할 필요 없음",
      "한글 폰트: 환경에 실제 설치된 것(Malgun Gothic·NanumGothic·AppleGothic)만 걸러 지정 — 안 걸러면 findfont 경고가 수백 줄. 하나도 없으면 sans-serif로 떨어져 한글이 네모(□)로 깨짐",
      "자주 막히는 곳: 점이 하나뿐(7·8장에서는 정상) · 장 시작 전이면 현재가 한 점 · 한글이 □ → 폰트 없음 · <b>사진은 안 오고 텍스트만 → 캡션이 너무 길거나 buffer.seek(0)이 빠짐</b>"
    ],
    10: [
      "9장까지는 ‘만들기’, 10장부터는 ‘<b>운영</b>’. 새로 더하는 것은 기능이 아니라 「<b>누가 실행하나?</b>」. 9장까지는 내 터미널에서 직접 실행 → 10장부터는 <b>GitHub가 대신 실행</b> (평일 10:05·12:05·14:05 알림, 20:15 종가 수집). 내 컴퓨터가 꺼져 있어도 돈다",
      "<b>GitHub Actions</b> = GitHub이 빌려주는 컴퓨터(우분투 리눅스)에서 내 코드를 실행해 주는 기능. public 저장소는 무료. 코드가 GitHub에 올라가 있어야 실행 가능 (내 컴퓨터에만 있는 코드는 못 봄) → ‘올려두기’가 실행의 조건. 새로 배울 git 조작은 없음",
      "<b>워크플로 파일(YAML)</b> = 무엇을·언제·어떻게 실행할지 적어둔 <b>지시서</b>. 위치 <b>.github/workflows/</b> (점으로 시작하는 숨은 폴더 — 맥 Finder는 Cmd+Shift+. 로 표시). 이번 장 새 파일: notify.yml · collect_close.yml (합쳐 55줄), 새 함수 is_trading_day(), Secrets 4개. YAML은 실행되지 않고 <b>읽히기만</b> 한다 (실행 버튼 없음)",
      "YAML을 3덩어리로: <b>on</b>(언제 돌릴까) / <b>jobs</b>(누가 무엇을 할까) / <b>steps</b>(어떤 순서로). on 두 계기: <b>schedule</b>(시간이 되면) · <b>workflow_dispatch</b>(버튼 Run workflow). workflow_dispatch 줄이 없으면 버튼이 안 생김 → 이번 실습 검증은 반드시 이 버튼으로",
      "<b>cron 5칸</b> = 분 · 시 · 일 · 월 · 요일(0=일). 기호 4가지: <b>*</b> 전부 · <b>,</b> 나열 · <b>-</b> 범위 · <b>/</b> 간격. cron: \"5 1,3,5 * * 1-5\" = 월~금 1시·3시·5시 5분 (UTC)",
      "<b>UTC ↔ KST</b>: cron은 UTC로 적는다. UTC는 한국(KST)보다 <b>9시간 느림</b> → KST − 9 = UTC (음수면 +24). 10:05→01:05, 20:15→11:15 (\"15 11 * * 1-5\"). 05:00은 20시가 되고 날짜가 하루 앞으로. 종가 수집이 20:15인 이유: 20:00까지 애프터마켓이 열려 있어 네이버가 ‘장중’으로 답함",
      "분을 5·15처럼 어정쩡하게 정한 이유: 정시(0분)에는 전 세계 워크플로가 몰려 GitHub가 밀리거나 그 회차를 통째로 건너뜀. schedule은 <b>best-effort</b>(최선을 다할 뿐 시각을 약속하지 않음)",
      "<b>jobs</b>: 작업 이름(notify)은 내가 정함, <b>runs-on: ubuntu-latest</b> = 빌릴 컴퓨터. job 하나 = 빌린 컴퓨터 하나, 그 안에서 steps가 위→아래로 실행. 윈도우·맥을 써도 Actions에서 도는 것은 리눅스 → ‘내 컴퓨터에선 되는데 Actions에선 안 된다’ (대표: <b>한글 폰트</b> → sudo apt-get install -y fonts-nanum)",
      "<b>steps</b>의 다섯 단계(notify): uses actions/checkout@v4(코드 받기) → uses actions/setup-python@v5(파이썬 설치) → run pip install -r requirements.txt → run sudo apt-get install -y fonts-nanum → run python notify_stock_price.py. 빌린 컴퓨터는 매번 새것이라 1장에 한 번 한 세팅을 매번 반복. 하나라도 실패하면 거기서 멈추고 빨간 ✗",
      "<b>uses</b> = 남이 만든 동작을 가져다 씀(‘이거 좀 해줘’), <b>run</b> = 터미널에 직접 명령(‘이 명령을 쳐’). @v4·@v5는 버전 고정. <b>들여쓰기 한 칸이 곧 의미</b>(runs-on이 notify 안인지 나란한지), 탭 금지·스페이스만",
      "<b>Secrets</b>: .env가 하던 일을 GitHub이 대신. <b>${{ secrets.NAME }}</b> = 이 자리에 값을 채워라, <b>env:</b> 블록이 환경변수로 심으면 파이썬이 os.environ.get()으로 꺼냄(코드 한 글자도 안 고침). 실제 값이 파일에 없어 YAML이 공개돼도 안전. 이름이 대소문자까지 같아야 이어짐(다르면 None). 등록 위치: 저장소 Settings → Secrets and variables → Actions. 등록 후 값은 못 보고 이름만 보임, 로그엔 *** 로 가려짐",
      "Secrets 4개: TELEGRAM_BOT_TOKEN · TELEGRAM_CHAT_ID · TURSO_DATABASE_URL · TURSO_AUTH_TOKEN. 값에 따옴표를 넣지 말 것(.env는 파이썬이 따옴표를 벗겨 주지만 Secrets는 넣은 글자 그대로). <b>같은 값을 두 곳</b>(.env=내 컴퓨터 실행용, .gitignore로 GitHub엔 안 올라감 / Secrets=GitHub 실행용), 하나를 바꾸면 다른 것도 바꿔야 함. 11장에서 세 번째 장소 Streamlit Secrets",
      "<b>notify.yml vs collect_close.yml</b>: 골격이 거의 같음. collect에는 <b>폰트 설치와 TELEGRAM Secrets 2개가 없다</b> (그래프를 안 그리고 메시지를 안 보내므로). 필요한 것만 넘기는 것이 비밀 정보의 기본. Secrets에 등록해도 env:에 안 적으면 그 스크립트는 값을 못 봄. 워크플로를 두 개 두는 이유: 알림은 하루 3번, 수집은 하루 1번(시각이 다름), 그리고 수집이 사람 손을 떠나야 종가가 하루도 안 빠짐 — <b>하루 빠진 종가는 나중에 채울 방법이 없다</b>",
      "<b>is_trading_day()</b>: 자동 실행을 걸고서야 필요해진 함수(토요일 아침에도 깨어나므로). 6줄: date.weekday() >= 5(토·일)면 False, 아니면 date.date() not in holidays.KR(). requirements.txt에 holidays>=0.50 추가. 부르는 곳은 notify_stock_price.py의 send_price_notification() 맨 앞 한 곳 — 휴장일이면 <b>return True</b>(휴장일은 실패가 아니라 정상 종료)",
      "<b>휴장일 가드는 알림에만, 종가 수집에는 넣지 않는다</b>: 수집을 휴장일에 돌려도 traded_at에서 날짜를 뽑으므로 마지막 거래일 종가로 저장됨(8장). 금요일 20:15 실행이 토요일로 밀리면(4~8시간 밀림 실측) 가드가 있으면 금요일 종가를 영영 잃음. 판단 기준은 「주말이냐」가 아니라 <b>「이 스크립트가 휴장일에 돌면 뭐가 나쁜가?」</b>",
      "실습 순서: ①웹에서 Secrets 4개 등록 → ②완성본 덮어쓰기(.github 포함) → ③VS Code 소스제어에서 notify.yml·collect_close.yml 새 파일 확인 → ④Commit → Sync Changes(<b>이 순간 자동 실행이 켜짐</b>) → ⑤Actions 탭 → Run workflow → 초록 ✓와 텔레그램 확인. Secrets가 먼저, 올리기가 나중. 시작 전 확인: 내 저장소에 watchlist.csv가 올라가 있는가",
      "「종가 히스토리 수집」은 장중(애프터마켓 포함)에 누르면 빨간 ✗ ‘아직 장중입니다’ — 정상. 종가는 저녁 8시 뒤 ~ 다음 거래일 아침 8시 전까지만 받을 수 있음. 주말·공휴일에 누른 알림은 ‘개장일이 아닙니다’ + 초록 ✓(텔레그램 안 와도 정상). 알림은 놓쳐도 다음 회차가 오지만 종가는 놓치면 끝",
      "<b>제때 안 뜨는 게 정상</b>: schedule은 정확한 시각을 보장하지 않음. 교수자 실측(같은 4거래일): cron-job.org 경유 workflow_dispatch 12건 전부 정시(오차 11~12초) vs GitHub 네이티브 schedule 12번 중 5번만, 전부 4시간 넘게 지연(277·300·303·311·460분). cron-job.org는 심화(실습에서는 뺌). 그래서 11장에 원할 때 열어보는 대시보드",
      "<b>종료 코드</b>: Actions는 스크립트 종료 코드로 초록·빨강을 정함(0 = 성공, 0이 아닌 값 = 실패). 그냥 끝나면 0 = ‘끝까지 돌았다’일 뿐 ‘제대로 했다’가 아님 → 받은 코드는 아무것도 못 했으면 1로 끝나게 함: sys.exit(0 if send_price_notification() else 1), collect_daily_close.py는 exit(1) (exit()만 쓰면 0 = 성공으로 보임). 휴장일 True→0, 아무것도 못 보냈으면 False→1. 일부 종목만 실패한 것은 실패로 안 보고 로그에 ❌만 남음",
      "<b>해석표 ‘안 왔다’에서 원인까지</b> (텔레그램은 모두 ‘안 옴’): Actions 실행 기록 <b>아예 없음</b> → 스케줄 스킵(가장 흔함) / <b>빨간 ✗</b> → 네이버 조회 실패 또는 텔레그램 장애(로그의 ❌로 구분) / <b>초록 ✓</b> → 공휴일(보낼 게 없었던 정상 종료). 실패 시 로그에서 ❌로 시작하는 줄을 찾는다. 막히는 곳: 워크플로가 안 보임 → .github 빠짐(맥은 숨김 파일), 빨간 ✗ → Secrets 이름 오타가 1순위",
      "<b>기말고사 범위는 11장까지</b>. 12장(텔레그램 버튼 기능)은 서비스·자료만 제공. 제출물: ①Actions 초록 체크 화면 ②GitHub 저장소의 .github/workflows 폴더 화면. 10장 정리: Actions=남의 컴퓨터 · YAML=on·jobs·steps · .env 역할을 Secrets+env: 가 대신 · 휴장일 가드는 알림에만 · 종료코드 1로 초록 ✓의 신뢰성 확보"
    ],
    11: [
      "<b>10장의 한계의 답이 11장</b>: schedule이 밀리거나 건너뛰면 그 시각 메시지는 영영 안 옴 → 목적은 「원할 때 원하는 방식으로 본다」(텔레그램이 아님). 열어서 보는 방식이면 트리거를 기다리는 구조 자체가 사라짐. 결과물: 웹 대시보드(<b>dashboard.py</b>, Streamlit)를 인터넷에 배포해 폰에서도 열기",
      "<b>push vs pull</b> (둘 중 하나를 고르는 게 아님): push = 텔레그램(봇이 정해진 시각에 보냄, 기다려야 받음, 스케줄이 밀리면 못 받음, 새 시세 알림에 강함) · pull = 대시보드(내가 열 때 조회, 스케줄과 무관, 쌓인 데이터를 보는 데 강함). <b>같은 함수·같은 DB</b>를 보므로 내용이 어긋나지 않음 → 9장 공용 모듈 stock_utils.py 덕분",
      "이번 장 새로 생기는 것: <b>dashboard.py</b>(Streamlit 웹 대시보드, 166줄 중 실제 코드 90줄) · <b>_cached_*</b> 5개(같은 조회를 반복하지 않게 보관) · <b>packages.txt</b>(배포 서버에 한글 폰트 fonts-nanum 설치, 배포 서버엔 한글 폰트가 없음) · stock_utils.py의 read_watchlist_names()(코드→종목명 사전)·_load_watchlist_df()(둘이 함께 쓰는 CSV 읽기). requirements.txt에 streamlit 한 줄. 치지 않고 읽고 돌려 봄",
      "<b>실행 모델</b>(가장 중요한 개념): Streamlit 앱은 서버가 계속 떠 있고, 새로고침·버튼 클릭마다 <b>dashboard.py 전체를 맨 위부터 다시</b> 훑는다. 화면을 그리는 명령은 전부 st. 로 시작하며 순서대로 위→아래로 쌓임. 터미널이 안 돌아오는 것은 고장이 아니라 서버를 띄운 것 → 끌 때 Ctrl+C 한 번(맥도 Ctrl). 창만 닫으면 서버가 남아 포트가 8502·8503으로 바뀜. 실행은 python dashboard.py가 아니라 <b>python -m streamlit run dashboard.py</b> (localhost:8501, 처음 Email: 에서 Enter)",
      "<b>다시 실행되지 않는 것</b>: ‘전체가 다시 실행’은 dashboard.py 한 파일. import 된 stock_utils.py는 이미 불러온 모듈이라 다시 읽지 않음 → 맨 위의 TURSO_DATABASE_URL = os.environ.get(...)은 앱이 살아 있는 동안 딱 한 번만 실행. ‘무엇이 다시 실행되지 않는지’를 알아야 함",
      "<b>Secrets 다리</b>(dashboard.py 맨 위 try~except 다섯 줄): 배포 서버의 Secrets는 <b>st.secrets</b>로만 들어오고 os.environ에는 없음. stock_utils.py는 import 되는 순간 os.environ만 읽으므로 <b>그 전에</b> for key, value in st.secrets.items(): os.environ.setdefault(key, str(value))로 옮겨 담음. secrets.toml이 없는 로컬 실행은 except로 조용히 건너뜀(로컬은 .env가 읽힘)",
      "<b>Reboot app</b>이 필요한 때(F5·🔄로는 안 풀림, F5·🔄는 dashboard.py만 다시 돌림): ①Deploy 뒤에 Secrets를 넣거나 고쳤을 때(토큰 교체 포함, 가장 흔함) ②그래프 한글이 네모(□)일 때(packages.txt 글꼴 설치가 덜 됨) ③packages.txt·requirements.txt를 고쳤는데 화면이 그대로일 때. 방법: Manage app → ⋮ → Reboot app. Secrets는 Deploy 전에 넣으면 Reboot 필요 없음",
      "<b>화면 신호</b>(오류 화면은 안 뜸): 정상 = 제목 아래 「최근 N일 종가 + 현재가 추이」 + 그래프 x축에 종가 날짜(07/31 등). Secrets 미반영 = 문구 끝 「(종가 히스토리 누적 전)」 + 날짜 없이 시각(09:00…)·「현재」만. 확실히 하려면 Manage app 아래쪽 로그(❌ Turso DB에서 종가 히스토리를 읽지 못했습니다). 「에러가 없다」≠「정상이다」",
      "<b>캐싱</b>: 매번 다시 실행되니 네이버·Turso를 또 부르지 않게 <b>@st.cache_data(ttl=…)</b>로 결과를 잠시 기억하는 래퍼 _cached_* 5개 — 현재가·분봉 <b>ttl=\"1m\"</b>(자주 바뀜) / 히스토리·관심종목·종목명 <b>ttl=\"5m\"</b>. 종목 코드마다 따로 보관. stock_utils.py에 안 붙인 이유: 텔레그램·Actions도 쓰는 모듈이라 streamlit을 설치하게 하지 않으려고",
      "<b>캐싱의 새 함정</b>: st.rerun()은 스크립트를 다시 돌릴 뿐 캐시를 비우지 않음 → watchlist.csv에 종목을 추가해도 .clear() 없이 F5만 하면 ttl(5분) 동안 예전 목록. 그래서 🔄 새로고침 버튼이 _cached_*.clear() 다섯 번을 <b>먼저</b> 부르고 <b>그다음</b> st.rerun() (순서 바뀌면 clear가 실행되지 않음, rerun은 ‘여기서 멈추고 처음부터 다시’)",
      "<b>F5 vs 🔄 실험</b>(터미널의 📋 읽어온 관심종목 리스트 줄 = read_watchlist() 본문이 돌 때만 찍힘): 처음 실행 찍힘 · F5 안 찍힘(스크립트는 돌았지만 캐시가 5분 기억, 캐시는 브라우저가 아니라 서버에 있어 새 탭에서도 같음) · 🔄 찍힘(.clear() 후 rerun) · 5분 지나고 F5 찍힘(ttl 만료)",
      "dashboard.py에서 쓰는 stock_utils 함수 9개: read_watchlist · read_watchlist_names(이번 장 신규) · load_price_history · fetch_naver_current_price · fetch_naver_intraday_minutes · build_price_chart · describe_price_trend · resolve_today_price · dedupe_daily_closes. 8개는 이미 있던 함수 → 9장에 공용 모듈로 안 뗐다면 전부 다시 써야 했음. build_price_chart()가 돌려주는 PNG를 텔레그램은 sendPhoto로 보냈고 여기선 <b>st.image()</b>로 그림",
      "화면 코드: st.set_page_config(page_title=…, page_icon=…) · st.subheader(제목) · <b>trend_placeholder = st.empty()</b>(자리만 잡아 두고 첫 종목을 읽은 뒤 채움 — 루프 안에서 st.markdown을 쓰면 🔄 버튼 아래에 붙음) · for code in codes or [] (None이어도 안 죽게) · 종목마다 현재가·과거 종가·분봉 → resolve_today_price()로 ‘오늘’ 점 결정 · st.markdown + 인라인 CSS로 종목 카드, st.image(chart_buffer)",
      "<b>종목 카드</b>: st.markdown(f\"\"\"<div …>…</div>\"\"\", <b>unsafe_allow_html=True</b>)로 HTML을 직접 넣어 그림(끄면 태그가 글자 그대로). 밖에서 온 종목명은 <b>html.escape()</b>로 감쌈(‘S&T모티브’의 &). 한국 증시 관례 <b>상승 = 빨강(#ff2b2b) ▲ / 하락 = 초록(#09ab3b) ▼ / 보합 ▫(#888888)</b>. st.metric()의 기본색(상승 초록·하락 빨강)은 반대이고 배치·크기 조정이 안 돼서 쓰지 않음 — 도구의 기본값이 늘 내 상황에 맞는 것은 아님",
      "<b>조회 실패 폴백(fallback)</b>: current is None이면(네이버 조회 실패, 배포 서버에서 네이버 연결이 막히는 경우가 있음) 이름은 watchlist_names.get(code, code)로(이름 없으면 코드), 그래프는 DB 종가로 대신. 과거 종가 없음 → st.warning만 + continue / 있음 → 경고 + 과거 종가만으로 그래프 + continue. 폴백 = 원래 방법이 실패했을 때 쓰는 차선책",
      "<b>추이 문구는 한 번만, 점 개수는 똑같이</b>: trend_shown = False를 루프 밖에 두고 첫 성공 종목에서만 trend_placeholder.markdown(describe_price_trend(dedupe_daily_closes(...), intraday)). dedupe_daily_closes()는 build_price_chart() 안에서도 쓰이므로 문구의 「최근 N일」과 그래프의 점 개수가 같음",
      "<b>Streamlit은 실패해도 에러가 안 난다</b>: load_price_history()가 try~except에서 ❌ 로그만 남기고 <b>{}</b>를 돌려줌 → 토큰·Secrets가 틀려도 화면은 에러 없이 그려지고 과거 종가만 없음(그래프에 날짜 점 없음 + 문구 끝 「(종가 히스토리 누적 전)」). ❌ 로그는 브라우저가 아니라 Manage app 아래쪽 로그에만. 같은 except가 장점(프로그램이 안 죽음)이자 함정(실패를 못 알아챔)",
      "<b>배포 순서</b>: ①덮어쓰기(.env·watchlist.csv는 압축에 없음, 내 것 유지) ②로컬 실행 localhost:8501 ③F5·🔄 관찰 ④Ctrl+C ⑤<b>Commit → Sync Changes (배포보다 먼저</b> — Streamlit Cloud는 내 PC가 아니라 GitHub 저장소에서 읽음, .env는 .gitignore로 목록에 없어야 정상) ⑥share.streamlit.io → Create app → Deploy a public app from GitHub: Repository / Branch main / <b>Main file path dashboard.py</b> → Advanced settings → <b>Secrets 4줄 입력 → Save → Deploy</b> (Python version 기본값 3.14) ⑦그래프 왼쪽 과거 종가 확인·폰에서 열기 ⑧제출(화면 두 장)",
      "<b>Streamlit Secrets 형식</b>은 .env와 다름: <b>TOML</b> — TELEGRAM_BOT_TOKEN = \"8xxx…\" 처럼 등호 앞뒤 공백과 <b>곧은 따옴표(\")</b>. 둥근 따옴표면 Save가 안 눌림. 같은 토큰이 <b>세 곳</b>: .env(2장) · GitHub Secrets(10장) · Streamlit Secrets(11장) — 하나라도 빠지면 그 경로만 조용히 죽음. 토큰이 노출됐다면 지우지 말고 ①무효화 ②재발급 ③세 곳 반영 + Reboot app. .env를 연 채 AI 도구를 쓰지 않는다, 제출 캡처에 토큰이 없어야 함",
      "폰에서 열기: 배포 주소(https://…streamlit.app)를 PC에서 복사해 폰으로(카카오톡 ‘나와의 채팅’ 등) → 홈 화면에 추가(아이폰 사파리 공유 □↑, 안드로이드 크롬 ⋮). public 저장소는 로그인 없이 열림. private으로 바꾼 경우만 ‘You do not have access…’ → Share → Make this app public (공개해도 종목·가격뿐, Secrets는 안 보임). 제출물: ①배포된 대시보드 화면(주소창 보이게, 종목 카드·그래프·과거 종가) ②GitHub 저장소의 dashboard.py·packages.txt 화면. 기말고사는 11장 기능까지"
    ]
  },
  qs: [
    // ══ 7장 그래프가 사진으로 온다 ══
    {t:"mc", c:7, q:"다음 코드가 하는 일은?", k:`def send_telegram_photo(photo_buffer: io.BytesIO, caption: str) -> bool:`, o:["메모리의 이미지와 캡션을 텔레그램으로 보내고 성공 여부(True/False)를 돌려준다","이미지를 파일로 저장한다","캡션을 bool로 바꾼다","사진을 다운로드한다"], a:0, e:"-> bool은 반환 타입 힌트(전송 성공 여부).", src:"강의", s:1},
    {t:"mc", c:7, q:"다음 코드가 하는 일은?", k:`files = {"photo": ("chart.png", photo_buffer, "image/png")}`, o:["메모리 버퍼를 chart.png라는 이름의 PNG 이미지로 전송 준비한다","chart.png 파일을 디스크에서 읽는다","이미지를 삭제한다","PNG를 JPG로 변환한다"], a:0, e:"튜플은 (파일이름, 파일내용, MIME 타입). 이름은 텔레그램에 알려주는 이름일 뿐.", src:"강의", s:1},
    {t:"mc", c:7, q:"다음 코드에서 timeout=15의 역할은?", k:`response = requests.post(url, data=data, files=files, timeout=15)
return response.status_code == 200`, o:["15초 넘게 응답이 없으면 요청을 중단하고, HTTP 200이면 True를 돌려준다","15번 재시도한다","15장까지 전송한다","15바이트만 전송한다"], a:0, e:"예외는 except에서 False 처리.", src:"강의", s:1},
    {t:"mc", c:7, q:"다음 코드가 하는 일은?", k:`data = {"chat_id": TELEGRAM_CHAT_ID, "caption": caption, "parse_mode": "HTML"}`, o:["수신 방, 캡션, 캡션 서식(HTML 태그 허용)을 지정한다","사진을 지정한다","토큰을 지정한다","URL을 지정한다"], a:0, e:"photo는 data가 아니라 files에 들어간다.", src:"강의"},
    {t:"sa", c:7, q:"다음 코드의 결과(intraday_by_code)는 어떤 자료형인가?", k:`intraday_by_code = {code: fetch_naver_intraday_minutes(code)
                    for code in current_prices}`, a:"딕셔너리", al:["dict","딕셔너리 {종목코드: 분봉}"], e:"{종목 코드: 오늘 분봉}. 딕셔너리를 for로 돌면 키가 나온다.", src:"강의", s:1},
    {t:"sa", c:7, q:"다음 코드가 꺼내는 값은?", k:`first_code = next(iter(current_prices))`, a:"맨 처음 키(종목코드)", al:["첫 번째 종목코드","첫 종목 코드","첫 번째 키"], e:"대표 종목 하나로 추이 문구를 한 번만 붙이기 위해.", src:"강의"},
    {t:"mc", c:7, q:"다음 코드에서 빈 리스트 [] 자리가 나타내는 것은?", k:`for code, info in current_prices.items():
    chart_buffer = build_price_chart([], info["price"], intraday_minutes)`, o:["과거 종가 목록(7장은 아직 없음)","오늘 분봉","종목 코드","캡션"], a:0, e:"첫 인자 daily_closes. 그래서 왼쪽이 빈 그래프.", src:"강의", s:1},
    {t:"mc", c:7, q:"다음 코드의 마지막 두 줄이 하는 일은?", k:`buffer = io.BytesIO()
fig.savefig(buffer, format="png")
plt.close(fig)
buffer.seek(0)
return buffer`, o:["그래프를 메모리 버퍼에 PNG로 저장하고 커서를 맨 앞으로 돌려 반환한다","그래프를 파일로 저장한다","그래프를 삭제한다","버퍼를 비운다"], a:0, e:"seek(0)이 없으면 0바이트를 읽어 전송 실패. plt.close(fig)는 메모리 회수.", src:"강의", s:1},
    {t:"sa", c:7, q:"위 코드에서 buffer.seek(0)을 빼면 일어나는 일은?", k:`buffer = io.BytesIO()
fig.savefig(buffer, format="png")
return buffer`, a:"0바이트를 읽어 전송 실패", al:["빈 이미지","전송 실패","사진이 안 간다","커서가 끝에 있어 읽을 데이터가 없다"], e:"savefig 직후 커서가 맨 끝이다.", src:"강의", s:1},
    {t:"mc", c:7, q:"다음 코드가 하는 일은?", k:`if intraday_minutes:
    today_prices = [m["price"] for m in intraday_minutes]
elif current_price is not None:
    today_prices = [current_price]
else:
    today_prices = []`, o:["오늘 구간에 그릴 가격을 분봉 > 현재가 한 점 > 없음 순으로 고른다","분봉을 삭제한다","현재가를 0으로 만든다","과거 종가를 만든다"], a:0, e:"어떤 경우에도 프로그램은 멈추지 않는다.", src:"강의", s:1},
    {t:"mc", c:7, q:"다음 코드의 출력 결과는?", k:`yi = 71500
print(f"{yi:,}")`, o:["71,500","71500","71.500","7,1500"], a:0, e:"천 단위 콤마 서식.", src:"강의"},
    {t:"mc", c:7, q:"다음 코드가 하는 일은?", k:`ax.annotate(f"{yi:,}", (xi, yi), textcoords="offset points",
            xytext=(0, 8), ha="center", fontsize=13)`, o:["점 위 8포인트 자리에 천 단위 콤마가 붙은 값 라벨을 가운데 정렬로 단다","점을 삭제한다","y축 눈금을 만든다","그래프 제목을 만든다"], a:0, e:"", src:"강의"},
    {t:"sa", c:7, q:"다음 코드가 강조하는 것은?", k:`if today_prices:
    ax.plot(x[-1], prices[-1], marker="o", color="#d62728")`, a:"마지막 지점(현재가)을 빨간 점으로", al:["현재가","마지막 점","현재가 빨간 점"], e:"과거 종가는 파란 점(#1f77b4).", src:"강의"},
    {t:"mc", c:7, q:"다음 코드가 하는 일은?", k:`for xi, m in zip(today_x, intraday_minutes):
    if m["time"].endswith("00"):
        tick_positions.append(xi)
        tick_labels.append(f"{m['time'][:2]}:{m['time'][2:]}")`, o:["정각(HH:00)인 분봉만 골라 09:00 형태의 x축 눈금으로 만든다","모든 분봉을 눈금으로 만든다","분봉을 삭제한다","시간을 초로 바꾼다"], a:0, e:"분봉이 300~400개라 전부 표시하면 겹친다.", src:"강의", s:1},
    {t:"mc", c:7, q:"_evenly_spaced(0.0, 1.0, 5)의 반환값은?", k:`def _evenly_spaced(start, end, n):
    if n <= 0: return []
    if n == 1: return [start]
    step = (end - start) / (n - 1)
    return [start + step * i for i in range(n)]`, o:["[0.0, 0.25, 0.5, 0.75, 1.0]","[0.0, 0.2, 0.4, 0.6, 0.8]","[0, 1, 2, 3, 4]","[1.0]"], a:0, e:"구간을 n개 점으로 균등하게 나눈다.", src:"강의", s:1},
    {t:"sa", c:7, q:"7장에서 이 코드의 결과는? (daily_prices가 빈 리스트)", k:`daily_x = _evenly_spaced(0.0, 0.5, len(daily_prices))`, a:"[]", al:["빈 리스트","빈리스트"], e:"n ≤ 0 → []. 그래서 왼쪽 절반이 빈다.", src:"강의", s:1},
    {t:"mc", c:7, q:"다음 코드가 하는 일은?", k:`today_str = datetime.now(KST).strftime("%Y%m%d")
return [e for e in daily_closes if e["date"] != today_str]`, o:["오늘 날짜 항목을 과거 목록에서 빼 같은 값이 두 번 찍히는 것을 막는다","오늘 날짜만 남긴다","날짜를 정렬한다","DB에 저장한다"], a:0, e:"7장은 daily_closes가 []라 아무 일도 안 한다.", src:"강의", s:1},
    {t:"mc", c:7, q:"7장에서 분봉만 있을 때 이 함수가 돌려주는 문구는?", k:`if daily_closes:
    return f"최근 {len(daily_closes)}일 종가 + 현재가 추이"
if intraday_minutes:
    return "오늘 현재가 추이(종가 히스토리 누적 전)"
return "현재가(종가 히스토리 누적 전)"`, o:["오늘 현재가 추이(종가 히스토리 누적 전)","최근 0일 종가 + 현재가 추이","현재가(종가 히스토리 누적 전)","빈 문자열"], a:0, e:"daily_closes를 먼저 확인해 ‘최근 0일’이 나오지 않게 한다.", src:"강의", s:1},
    {t:"mc", c:7, q:"다음 코드가 하는 일은?", k:`minutes = [{"time": ts[8:], "price": int(p)} for ts, p in rows]
minutes.reverse()`, o:["시각에서 시:분만 떼어 price와 묶고, 최신순 응답을 시간 오름차순으로 뒤집는다","가격을 문자열로 바꾼다","분봉을 삭제한다","rows를 정렬한다"], a:0, e:"결과 [{\"time\":\"0900\",\"price\":71000}, …].", src:"강의", s:1},
    {t:"sa", c:7, q:"다음 params가 URL에 붙을 때 ? 와 & 의 역할은?", k:`params = {"symbol": code, "requestType": 1, "startTime": date_str}`, a:"? 쿼리 시작, & 파라미터 구분", al:["?는 시작 &는 구분","쿼리 시작과 구분자"], e:"?symbol=005930&requestType=1&startTime=…", src:"강의"},
    {t:"mc", c:7, q:"다음 코드가 하는 일은?", k:`korean_fonts = [name for name in ("Malgun Gothic", "NanumGothic", "AppleGothic")
                if name in installed_fonts]
plt.rcParams["font.family"] = korean_fonts or ["sans-serif"]`, o:["설치된 한글 폰트만 골라 지정하고, 하나도 없으면 sans-serif로 둔다","세 폰트를 모두 설치한다","폰트를 삭제한다","폰트 크기를 바꾼다"], a:0, e:"없는 이름을 나열하면 findfont 경고가 수백 줄. sans-serif면 한글이 □로 깨진다.", src:"강의", s:1},
    {t:"mc", c:7, q:"fetch_naver_intraday_minutes 안의 이 코드가 하는 일은?", k:`except Exception as e:
    print(f"분봉 조회 실패: {e}")
    return []`, o:["오류가 나도 빈 리스트를 돌려 프로그램이 계속 가게 한다","프로그램을 종료한다","재시도한다","오류를 숨기고 None을 반환한다"], a:0, e:"그래프는 과거 종가 또는 현재가로 계속 그려진다.", src:"강의"},
    {t:"sa", c:7, q:"requests.post에서 sendMessage와 sendPhoto의 코드 차이는?", k:`requests.post(url, data=data)
requests.post(url, data=data, files=files)`, a:"files= 인자", al:["files","files=","files 하나"], e:"차이는 files= 하나뿐.", src:"강의"},
    {t:"mc", c:7, q:"다음 코드에서 html.escape()를 쓰는 이유는?", k:`caption = f"<b>{html.escape(name)}</b> {price:,}원"`, o:["종목명에 특수문자가 있어도 HTML 태그 구조가 깨지지 않게 하려고","글자를 굵게 하려고","글자를 지우려고","한글을 영어로 바꾸려고"], a:0, e:"굵게 되는 것은 parse_mode=\"HTML\" + <b> 태그 덕분.", src:"강의"},

    // ══ 8장 종가가 DB에 쌓인다 ══
    {t:"mc", c:8, q:"다음 코드가 하는 일은?", k:`client.execute(
    "CREATE TABLE IF NOT EXISTS price_history ("
    "code TEXT NOT NULL, date TEXT NOT NULL, close INTEGER NOT NULL, "
    "PRIMARY KEY (code, date))"
)`, o:["표가 없으면 (종목코드, 날짜)를 기본키로 하는 종가 표를 만들고, 있으면 그대로 둔다","표를 지우고 새로 만든다","종가를 조회한다","표에 행을 추가한다"], a:0, e:"몇 번 실행해도 안전. PRIMARY KEY (code, date) = 같은 종목·날짜는 한 줄.", src:"강의", s:1},
    {t:"mc", c:8, q:"다음 코드가 하는 일은?", k:`url = TURSO_DATABASE_URL.replace("libsql://", "https://", 1)`, o:["WebSocket이 막힌 네트워크에서 무한 대기하지 않도록 접속 주소를 https로 바꾼다","토큰을 숨긴다","DB를 삭제한다","주소를 암호화한다"], a:0, e:"에러 없이 멈추는 함정.", src:"강의", s:1},
    {t:"mc", c:8, q:"다음 코드가 하는 일은?", k:`if not TURSO_DATABASE_URL:
    raise RuntimeError("TURSO_DATABASE_URL 환경변수가 설정되지 않았습니다.")`, o:["값이 비어 있으면 즉시 멈춰 뒤늦은 엉뚱한 오류를 막는다","값을 자동으로 채운다","경고만 출력한다","DB를 만든다"], a:0, e:"잘못된 상태면 일찍 멈추는 것이 디버깅을 쉽게 한다.", src:"강의"},
    {t:"mc", c:8, q:"다음 코드가 하는 일은?", k:`client.execute(
    "INSERT INTO price_history (code, date, close) VALUES (?, ?, ?) "
    "ON CONFLICT (code, date) DO UPDATE SET close = excluded.close",
    [code, date_str, close_price],
)`, o:["같은 종목·날짜가 없으면 넣고, 있으면 종가를 새 값으로 덮어쓴다(upsert)","항상 새 행을 추가한다","같은 행이 있으면 오류를 낸다","행을 삭제한다"], a:0, e:"? 자리에 [code, date_str, close_price]가 순서대로 들어간다.", src:"강의", s:1},
    {t:"sa", c:8, q:"위 INSERT의 ON CONFLICT (code, date)는 무엇을 판정하는 기준인가?", k:`ON CONFLICT (code, date) DO UPDATE SET close = excluded.close`, a:"같은 종목·같은 날짜 행이 이미 있는 경우", al:["충돌 판정","같은 종목 같은 날짜","기본키 충돌"], e:"PRIMARY KEY (code, date) 덕분에 성립.", src:"강의"},
    {t:"mc", c:8, q:"다음 코드가 하는 일은?", k:`client.execute(
    "DELETE FROM price_history WHERE code = ? AND date NOT IN ("
    "SELECT date FROM price_history WHERE code = ? "
    "ORDER BY date DESC LIMIT ?)",
    [code, code, num_days],
)`, o:["종목별로 최근 num_days개 날짜만 남기고 오래된 행을 지운다","최근 날짜를 지운다","모든 행을 지운다","종목을 삭제한다"], a:0, e:"안쪽 SELECT가 남길 최신 날짜를 뽑고, 바깥 DELETE가 NOT IN으로 나머지 삭제.", src:"강의", s:1},
    {t:"sa", c:8, q:"위 DELETE에서 안쪽 SELECT가 뽑는 것은?", k:`SELECT date FROM price_history WHERE code = ? ORDER BY date DESC LIMIT ?`, a:"남길 최신 날짜들", al:["최신 날짜","남겨야 할 최신 N개 날짜","최근 15개 날짜"], e:"", src:"강의"},
    {t:"mc", c:8, q:"다음 SQL을 Turso 웹 콘솔에 넣으면 보이는 것은?", k:`SELECT * FROM price_history ORDER BY date DESC, code;`, o:["저장된 종가 행들이 최신 날짜 순(같은 날은 코드 순)으로 나온다","표가 삭제된다","행이 추가된다","표 구조만 나온다"], a:0, e:"행이 종목 수만큼 보이면 성공.", src:"강의"},
    {t:"mc", c:8, q:"다음 코드의 try / except / finally 구조에서 finally가 하는 일은?", k:`try:
    client.execute(...)
except Exception as e:
    print(f"❌[{code}] Turso DB에 종가 저장 실패: {e}")
finally:
    if own_client:
        client.close()`, o:["예외가 나도 직접 만든 연결이면 반드시 닫는다","예외를 다시 일으킨다","저장을 재시도한다","프로그램을 종료한다"], a:0, e:"own_client는 이 함수가 직접 만들었는지 기억한다. 밖에서 받은 것은 닫지 않는다.", src:"강의", s:1},
    {t:"mc", c:8, q:"다음 코드가 하는 일은?", k:`with get_turso_client() as client:
    for code in watchlist_codes:
        info = fetch_naver_current_price(code)
        if info is None:
            continue
        if info["is_open"]:
            continue
        update_price_history(code, date_str, info["price"], client=client)`, o:["클라이언트를 한 번만 만들어 종목마다 돌리고, 조회 실패·장중 종목은 건너뛰며 종가를 저장한다","종목마다 DB에 새로 접속한다","장중에도 종가를 저장한다","종목을 삭제한다"], a:0, e:"종목이 늘어도 연결·CREATE TABLE을 반복하지 않는다.", src:"강의", s:1},
    {t:"mc", c:8, q:"다음 코드가 하는 일은?", k:`traded_at = info.get("traded_at") or ""
if len(traded_at) >= 10:
    date_str = traded_at[:10].replace("-", "")
else:
    date_str = datetime.now(KST).strftime("%Y%m%d")`, o:["체결 시각의 날짜를 20260729 형태로 바꿔 저장 날짜로 쓰고, 없으면 실행 날짜(KST)로 대체한다","실행 시각을 항상 쓴다","traded_at을 삭제한다","시간을 초로 바꾼다"], a:0, e:"\"2026-07-29T16:10:20+09:00\"의 앞 10자리. 폴백을 지우면 필드가 빠질 때 프로그램이 죽는다.", src:"강의", s:1},
    {t:"sa", c:8, q:"traded_at이 \"2026-07-29T16:10:20+09:00\"일 때 date_str은?", k:`date_str = traded_at[:10].replace("-", "")`, a:"20260729", al:["20260729"], e:"", src:"강의", s:1},
    {t:"mc", c:8, q:"다음 코드(재시도)가 하는 일은?", k:`def fetch_naver_current_price(code, retries=2):
    for attempt in range(1, retries + 1):
        ...
        if attempt < retries:
            time.sleep(1)
    return None`, o:["실패하면 1초 쉬고 최대 retries번 시도하고, 끝내 실패하면 None을 반환한다","한 번만 시도한다","무한 반복한다","성공해도 계속 반복한다"], a:0, e:"종가 수집은 하루 한 번뿐이라 되돌릴 수 없는 실패를 막으려고 재시도를 넣는다.", src:"강의"},
    {t:"mc", c:8, q:"다음 코드에서 장중(is_open=True)일 때의 동작은?", k:`if info["is_open"]:
    print(f"⚠️ [{code}] 아직 장중입니다. 기록하지 않습니다.")
    continue`, o:["경고를 출력하고 그 종목은 저장하지 않고 다음 종목으로 넘어간다","종가로 저장한다","프로그램을 종료한다","재시도한다"], a:0, e:"종가가 아직 확정되지 않았다.", src:"강의"},
    {t:"mc", c:8, q:"자정이 지난 새벽에 이 코드(수정 전)를 돌리면 생기는 문제는?", k:`date_str = datetime.now(KST).strftime("%Y%m%d")`, o:["전날 종가를 오늘 날짜로 저장해 이틀 종가가 같아진다","날짜가 저장되지 않는다","오류가 난다","종가가 0이 된다"], a:0, e:"체결 시각(traded_at)으로 날짜를 정해 해결.", src:"강의", s:1},
    {t:"sa", c:8, q:"다음 .env 두 줄 중 DB 주소를 담은 변수 이름은?", k:`TURSO_DATABASE_URL=libsql://...
TURSO_AUTH_TOKEN=eyJ...`, a:"TURSO_DATABASE_URL", al:["DATABASE_URL"], e:"= 앞뒤 공백·따옴표 금지, 토큰은 한 줄.", src:"강의"},
    {t:"mc", c:8, q:"다음 코드를 토요일에 실행하면 저장되는 날짜는?", k:`date_str = traded_at[:10].replace("-", "")
update_price_history(code, date_str, info["price"], client=client)`, o:["금요일 (마지막 거래일)","토요일","일요일","저장되지 않음"], a:0, e:"체결 시각 기준 + upsert라 중복도 안 생긴다.", src:"강의"},

    // ══ 9장 그래프 왼쪽이 채워진다 ══
    {t:"mc", c:9, q:"다음 코드가 하는 일은?", k:`def load_price_history() -> dict:
    try:
        with get_turso_client() as client:
            result = client.execute("SELECT code, date, close FROM price_history"
                                    " ORDER BY code, date")
    except Exception as e:
        print(f"❌ Turso DB에서 종가 히스토리를 읽지 못했습니다: {e}")
        return {}`, o:["DB에서 종가를 날짜순으로 읽고, 실패하면 오류를 출력한 뒤 빈 딕셔너리를 반환한다","DB에 종가를 저장한다","실패하면 프로그램을 종료한다","종가를 삭제한다"], a:0, e:"실패해도 화면엔 에러가 안 뜬다(그래프는 오늘 하루치). 터미널 ❌ 한 줄이 유일한 신호.", src:"강의", s:1},
    {t:"mc", c:9, q:"다음 코드가 만드는 history의 형태는?", k:`history = {}
for code, date, close in result.rows:
    history.setdefault(code, []).append({"date": date, "close": close})`, o:["{종목코드: [{date, close}, …]} 형태의 딕셔너리","종가 리스트","DataFrame","튜플의 리스트"], a:0, e:"한 줄에 사실 하나인 DB 표를 종목별로 묶는다.", src:"강의", s:1},
    {t:"sa", c:9, q:"다음 코드에서 setdefault(code, [])의 역할은?", k:`history.setdefault(code, []).append({"date": date, "close": close})`, a:"키가 없으면 빈 리스트를 넣고 반환, 있으면 기존 리스트 반환", al:["없으면 빈 리스트 생성","키 없으면 빈 리스트 추가"], e:"if code not in history: history[code] = [] 세 줄을 한 줄로.", src:"강의", s:1},
    {t:"mc", c:9, q:"resolve_today_price가 None을 돌려주는 경우는?", k:`def resolve_today_price(price, is_open, intraday_minutes, daily_closes):
    return price if (is_open or intraday_minutes or not daily_closes) else None`, o:["장이 닫혔고, 분봉이 없고, 과거 종가가 있을 때","장이 열려 있을 때","분봉이 있을 때","과거 종가가 하나도 없을 때"], a:0, e:"휴장일에 어제 종가를 오늘 가격처럼 그리는 중복을 막는다.", src:"강의", s:1},
    {t:"sa", c:9, q:"위 함수에서 과거 종가가 하나도 없으면(처음 실행) 반환되는 값은?", k:`return price if (is_open or intraday_minutes or not daily_closes) else None`, a:"현재가 (price)", al:["price","현재가"], e:"빈 그래프를 막기 위해 현재가를 살린다.", src:"강의"},
    {t:"mc", c:9, q:"다음 코드(notify_stock_price.py)가 하는 일은?", k:`price_history = load_price_history()
daily_closes = price_history.get(code, [])
today_price = resolve_today_price(info["price"], info["is_open"],
                                  intraday_minutes, daily_closes)
chart_buffer = build_price_chart(daily_closes, today_price, intraday_minutes)`, o:["DB의 과거 종가를 읽어 오늘 점을 정한 뒤, 과거 종가+오늘 분봉이 있는 그래프를 만든다","현재가만 그린다","종가를 DB에 저장한다","그래프를 삭제한다"], a:0, e:"7장과 달라진 것은 daily_closes, today_price 두 값뿐.", src:"강의", s:1},
    {t:"mc", c:9, q:"다음 코드가 하는 일은?", k:`daily_closes = price_history.get(code, [])
if not daily_closes:
    print(f"⚠️ [{code}] 저장된 종가 히스토리가 없어 현재가만으로 그래프를 그립니다.")`, o:["그 종목의 종가가 DB에 아직 없을 때 경고를 출력한다","종목을 삭제한다","오류를 일으킨다","DB에 저장한다"], a:0, e:"collect_daily_close.py가 한 번도 안 돌았을 수 있다.", src:"강의"},
    {t:"mc", c:9, q:"다음 import 구문이 하는 일은?", k:`from stock_utils import (
    read_watchlist,
    load_price_history,
    fetch_naver_current_price,
)`, o:["같은 폴더의 stock_utils.py에 정의된 함수들을 이름으로 가져온다","stock_utils.py를 실행한다","함수를 삭제한다","파일을 복사한다"], a:0, e:"가져온 함수는 직접 정의한 것과 똑같이 호출. 목록에 없는 이름을 쓰면 NameError.", src:"강의", s:1},
    {t:"sa", c:9, q:"위 import에서 stock_utils.py가 같은 폴더에 없으면 발생하는 오류는?", k:`from stock_utils import (read_watchlist)`, a:"ModuleNotFoundError", al:["modulenotfounderror"], e:"", src:"강의"},
    {t:"mc", c:9, q:"다음 코드가 하는 일은? (stock_utils.py 앞부분)", k:`load_dotenv()
TURSO_DATABASE_URL = os.getenv("TURSO_DATABASE_URL")
KST = ZoneInfo("Asia/Seoul")`, o:[".env의 환경변수를 읽고 한국 시간대를 정의한다","DB를 만든다","그래프를 그린다","토큰을 출력한다"], a:0, e:"함수가 쓰는 상수·환경변수도 함께 옮겨야 NameError가 안 난다.", src:"강의"},
    {t:"mc", c:9, q:"다음 코드가 하는 일은?", k:`daily_x = _evenly_spaced(0.0, 0.5, len(daily_prices))
today_x = _evenly_spaced(0.5, 1.0, len(today_prices))
x = daily_x + today_x`, o:["과거 종가는 왼쪽 절반, 오늘 분봉은 오른쪽 절반에 균등하게 배치한다","전부 같은 간격으로 배치한다","오른쪽 끝에 몰아서 배치한다","정렬한다"], a:0, e:"점 개수가 아니라 보여주고 싶은 의미 단위로 자리를 나눈다.", src:"강의"},
    {t:"mc", c:9, q:"다음 코드(notify_stock_price.py)가 하는 일은?", k:`first_daily_closes = dedupe_daily_closes(first_daily_closes, first_today_price,
                                         first_intraday_minutes)
telegram_message += describe_price_trend(first_daily_closes, first_intraday_minutes)`, o:["그래프와 같은 필터를 거친 종가 목록으로 헤더 문구를 만들어 점 개수와 맞춘다","메시지를 삭제한다","종가를 저장한다","오늘 값을 두 번 넣는다"], a:0, e:"헤더가 ‘최근 15일’인데 점이 14개면 이상하므로.", src:"강의"},

    // ── 10장 GitHub Actions (자동 실행) ──
    {t:"ox", c:10, q:"10장부터는 내 컴퓨터가 꺼져 있어도 GitHub가 대신 파이썬을 실행해 알림을 보낸다.", a:"O", e:"GitHub이 빌려주는 리눅스 컴퓨터에서 실행. public 저장소는 Actions 무료.", src:"강의"},
    {t:"ox", c:10, q:"GitHub Actions는 내 컴퓨터에만 있는 코드도 실행할 수 있다.", a:"X", e:"GitHub 저장소에 올라간 코드를 읽어 실행한다. 그래서 ‘올려두는 것(Commit → Sync Changes)’이 실행의 조건.", src:"강의"},
    {t:"ox", c:10, q:"YAML 파일은 실행되는 코드이며, 내 컴퓨터에서 실행해 볼 수 있다.", a:"X", e:"YAML은 ‘지시서’일 뿐 읽히기만 한다(읽는 쪽은 GitHub). 실행 버튼이 없으며 확인은 GitHub에 올리고 Actions 탭을 보는 것뿐.", src:"강의", s:1},
    {t:"ox", c:10, q:"YAML에서 들여쓰기는 의미가 있으며 탭(Tab)은 쓰면 안 되고 스페이스만 써야 한다.", a:"O", e:"runs-on이 notify 안에 있는지 나란한지에 따라 뜻이 달라진다.", src:"강의"},
    {t:"ox", c:10, q:"cron에는 한국 시간(KST)을 그대로 적는다.", a:"X", e:"UTC로 적는다. KST − 9시간 = UTC.", src:"강의", s:1},
    {t:"ox", c:10, q:"GitHub Actions의 schedule은 정확히 그 시각에 실행되는 것을 보장한다.", a:"X", e:"best-effort. 지연되거나 회차가 통째로 건너뛰기도 한다 (실측: 12번 중 5번만, 전부 4시간 이상 지연).", src:"강의", s:1},
    {t:"ox", c:10, q:"workflow_dispatch 줄이 없으면 Actions 탭에 Run workflow 버튼이 생기지 않는다.", a:"O", e:"그러면 시간이 될 때까지 확인할 수 없다. 이번 실습 검증은 이 버튼으로.", src:"강의"},
    {t:"ox", c:10, q:"GitHub Secrets에 등록한 값은 이후 다시 확인할 수 있다.", a:"X", e:"이름만 보이고 값은 다시 못 본다. 잘못 넣었으면 새 값으로 덮어쓴다. 로그에도 ***로 가려진다.", src:"강의"},
    {t:"ox", c:10, q:"Secrets에 값을 등록하면 워크플로의 env: 블록에 적지 않아도 모든 스크립트가 그 값을 볼 수 있다.", a:"X", e:"env:에 적은 것만 그 스크립트가 본다. 필요한 만큼만 주는 것이 기본.", src:"강의", s:1},
    {t:"ox", c:10, q:"종가 수집 스크립트에도 휴장일 가드(is_trading_day)를 넣어야 안전하다.", a:"X", e:"휴장일에 돌아도 traded_at(체결 시각)에서 날짜를 뽑아 마지막 거래일 종가로 저장된다. 가드를 넣으면 밀려서 토요일에 돈 금요일 종가를 잃는다.", src:"강의", s:1},
    {t:"ox", c:10, q:"휴장일에 알림 스크립트가 돌 때 return True로 끝내는 것은 휴장일이 ‘실패’가 아니라 ‘보낼 게 없는 정상 종료’이기 때문이다.", a:"O", e:"그래서 Actions에서 초록 ✓.", src:"강의"},
    {t:"ox", c:10, q:"스크립트가 그냥 끝나면 종료 코드 0이므로 Actions에서 초록 ✓가 뜨고, 이는 ‘제대로 했다’를 뜻한다.", a:"X", e:"0은 ‘끝까지 돌았다’일 뿐. 전 종목 조회 실패해도 초록일 수 있어 받은 코드는 아무것도 못 했으면 1로 끝나게 했다.", src:"강의", s:1},
    {t:"ox", c:10, q:"기말고사 범위는 12장까지이다.", a:"X", e:"12장(텔레그램 버튼)은 자료만 제공. 기말고사는 11장 기능까지.", src:"강의", s:1},
    {t:"mc", c:10, q:"GitHub Actions를 가장 잘 설명한 것은?", o:["GitHub이 빌려주는 컴퓨터에서 내 코드를 실행해 주는 기능","내 컴퓨터를 원격으로 켜 주는 기능","코드를 자동으로 작성하는 기능","텔레그램 봇 서비스"], a:0, e:"‘내 저장소에서 돌아가는 남의 컴퓨터’.", src:"강의", s:1},
    {t:"mc", c:10, q:"워크플로 파일(YAML)이 위치해야 하는 폴더는?", o:[".github/workflows/","workflows/","src/actions/",".git/hooks/"], a:0, e:"점으로 시작하는 숨은 폴더. 폴더 이름을 바꾸거나 옮기면 GitHub가 에러 없이 무시한다. 맥 Finder는 Cmd+Shift+.", src:"강의", s:1},
    {t:"mc", c:10, q:"YAML을 세 덩어리로 읽을 때 on · jobs · steps는 각각 무엇을 정하는가?", o:["언제 돌릴까 / 누가 무엇을 할까 / 어떤 순서로 할까","무엇을 / 언제 / 누가","누가 / 순서 / 언제","순서 / 시각 / 컴퓨터"], a:0, e:"on: 평일 10:05·12:05·14:05 + 버튼, jobs: 우분투 컴퓨터 하나를 빌려 작업, steps: 코드 받기 → 파이썬 설치 → 설치 → 폰트 → 실행.", src:"강의", s:1},
    {t:"mc", c:10, q:"on 아래에 적힌 ‘실행되는 계기’ 두 가지는?", o:["schedule(시간이 되면)과 workflow_dispatch(버튼을 누르면)","push와 pull","cron과 yaml","jobs와 steps"], a:0, e:"둘 중 어느 쪽으로 돌아도 하는 일은 같다.", src:"강의"},
    {t:"mc", c:10, q:"cron 값의 다섯 칸 순서는?", o:["분 · 시 · 일 · 월 · 요일","시 · 분 · 일 · 월 · 요일","초 · 분 · 시 · 일 · 월","일 · 월 · 요일 · 시 · 분"], a:0, e:"요일은 0~6 (0=일).", src:"강의", s:1},
    {t:"mc", c:10, q:"cron 기호 *, ‘,’, -, / 의 뜻은?", o:["전부 / 여러 개 나열 / 범위 / 간격","곱하기 / 쉼표 / 빼기 / 나누기","모든 날 / 월 / 연 / 시","반복 / 건너뜀 / 종료 / 시작"], a:0, e:"1,3,5 = 1시와 3시와 5시, 1-5 = 월~금, 2-59/5 = 2분부터 5분 간격.", src:"강의", s:1},
    {t:"mc", c:10, q:"cron: \"5 1,3,5 * * 1-5\" 는 언제 실행되는가?", o:["월~금 UTC 1시·3시·5시 5분 (KST 10:05·12:05·14:05)","매일 5분마다","월~금 5시 1분·3분·5분","토·일 1시·3시·5시"], a:0, e:"1-5 = 월~금. UTC + 9 = KST.", src:"강의", s:1},
    {t:"mc", c:10, q:"KST 20:15에 실행하려면 cron의 시(時) 칸에 적는 값은?", o:["11","20","29","9"], a:0, e:"20 − 9 = 11 → \"15 11 * * 1-5\". 음수가 나오면 24를 더하고 날짜가 하루 앞으로 간다 (KST 05:00 → 20시).", src:"강의", s:1},
    {t:"mc", c:10, q:"종가 수집을 20:00이 아니라 20:15에 돌리는 이유는?", o:["20:00까지 애프터마켓이 열려 있어 네이버가 ‘장중’으로 답하기 때문","GitHub가 20:00에 쉬어서","UTC 변환 때문","주말이라서"], a:0, e:"", src:"강의"},
    {t:"mc", c:10, q:"cron의 분(分)을 0분이 아닌 5분·15분 같은 어정쩡한 값으로 정한 이유는?", o:["정시에는 전 세계 워크플로가 몰려 GitHub가 밀리거나 그 회차를 건너뛰기 때문","5분이 기본값이라서","UTC와 맞추려고","요금을 줄이려고"], a:0, e:"그래도 회차가 통째로 건너뛰는 날이 관측됨 (best-effort).", src:"강의", s:1},
    {t:"mc", c:10, q:"jobs에서 runs-on: ubuntu-latest 의 의미는?", o:["작업을 돌릴 컴퓨터로 우분투 리눅스를 빌린다","우분투를 내 PC에 설치한다","최신 파이썬을 설치한다","리눅스를 삭제한다"], a:0, e:"job 하나 = 빌린 컴퓨터 하나. 윈도우·맥 사용자도 Actions에선 리눅스 → 한글 폰트처럼 ‘내 컴퓨터에선 되는데 Actions에선 안 되는’ 일이 생김.", src:"강의", s:1},
    {t:"mc", c:10, q:"steps에서 uses와 run의 차이는?", o:["uses는 남이 만든 동작을 가져다 쓰고, run은 터미널에 직접 명령을 친다","uses는 명령, run은 설정","둘은 같다","uses는 Windows 전용"], a:0, e:"uses: actions/checkout@v4(코드 받기), actions/setup-python@v5(파이썬 설치) · run: pip install -r requirements.txt, python notify_stock_price.py. @v4는 버전 고정.", src:"강의", s:1},
    {t:"mc", c:10, q:"notify.yml의 steps 순서로 옳은 것은?", o:["checkout → setup-python → pip install → fonts-nanum 설치 → python notify_stock_price.py","python 실행 → checkout → 설치","setup-python → 실행 → checkout","pip install → 폰트 → checkout"], a:0, e:"빌린 컴퓨터는 매번 새것이라 1장에서 한 번 하던 세팅을 매번 반복. 하나라도 실패하면 거기서 멈추고 빨간 ✗.", src:"강의", s:1},
    {t:"mc", c:10, q:"워크플로에서 Secrets 값을 스크립트에 넘기는 올바른 방법은?", k:"- env:\n    TELEGRAM_BOT_TOKEN: ${{ secrets.TELEGRAM_BOT_TOKEN }}\n  run: python notify_stock_price.py", o:["env: 블록의 ${{ secrets.이름 }}이 환경변수로 심고, 파이썬은 os.environ.get()으로 읽는다","파이썬 코드에 토큰을 직접 적는다","YAML에 토큰을 평문으로 적는다","Secrets는 자동으로 읽힌다"], a:0, e:"파이썬 코드는 2장 그대로 한 글자도 안 고친다. 이름이 대소문자까지 같아야 이어진다(다르면 None).", src:"강의", s:1},
    {t:"mc", c:10, q:"같은 비밀값을 .env와 GitHub Secrets 두 곳에 넣는 이유는?", o:["실행 주체가 둘(내 컴퓨터 / GitHub)이고 .env는 .gitignore로 GitHub에 올라가지 않기 때문","백업용","보안 규정","파이썬이 두 번 읽어서"], a:0, e:"둘은 별개라 하나를 바꾸면 다른 하나도 바꿔야 한다. 11장에는 Streamlit Secrets까지 세 곳.", src:"강의", s:1},
    {t:"mc", c:10, q:"GitHub Secrets를 등록하는 위치는?", o:["저장소 → Settings → Secrets and variables → Actions → New repository secret","프로필 → Billing","저장소 → Insights","Actions 탭 → Run workflow"], a:0, e:"Name은 .env의 이름 그대로 대문자, Secret 칸에는 따옴표 빼고 내용만.", src:"강의"},
    {t:"mc", c:10, q:"Secrets 값을 \"123:ABC\"처럼 따옴표까지 넣으면?", o:["따옴표도 값의 일부가 되어 실패한다","파이썬이 알아서 벗겨 준다","경고만 뜬다","정상 동작"], a:0, e:".env는 파이썬이 따옴표를 벗겨 주지만 Secrets는 넣은 글자 그대로(앞뒤 공백도 마찬가지).", src:"강의", s:1},
    {t:"mc", c:10, q:"notify.yml에는 있고 collect_close.yml에는 없는 것은?", o:["한글 폰트 설치(fonts-nanum)와 TELEGRAM Secrets 2개","pip install","setup-python","TURSO Secrets"], a:0, e:"collect는 그래프를 안 그리고 텔레그램 메시지를 안 보내므로. notify는 Secrets 4개, collect는 2개 (TURSO).", src:"강의", s:1},
    {t:"mc", c:10, q:"워크플로를 두 개로 나누는 이유가 아닌 것은?", o:["GitHub는 워크플로를 하나만 허용하기 때문","알림은 하루 3번·수집은 하루 1번으로 시각이 다르기 때문","각자 다른 스크립트를 돌리기 때문","수집이 사람 손을 떠나야 종가가 하루도 안 빠지기 때문"], a:0, e:"워크플로는 여러 개 둘 수 있다. 하루 빠진 종가는 나중에 채울 방법이 없다.", src:"강의"},
    {t:"mc", c:10, q:"is_trading_day()가 하는 일은?", o:["평일이면서 한국 공휴일이 아닌지 확인 (weekday() >= 5면 False, holidays.KR()에 있으면 False)","주가를 조회","DB에 저장","텔레그램 전송"], a:0, e:"6줄. requirements.txt에 holidays>=0.50 추가. 토요일(5)·일요일(6).", src:"강의", s:1},
    {t:"mc", c:10, q:"is_trading_day()가 10장에서 처음 필요해진 이유는?", o:["스케줄을 걸면 주말·공휴일에도 알아서 깨어나기 때문 (9장까지는 내가 직접 실행)","네이버가 휴장일에 응답하지 않아서","DB가 느려서","UTC 때문에"], a:0, e:"", src:"강의"},
    {t:"mc", c:10, q:"휴장일 가드를 넣을지 말지 정하는 기준은?", o:["「이 스크립트가 휴장일에 돌면 뭐가 나쁜가?」","주말이냐 아니냐","파일 크기","실행 시간"], a:0, e:"알림: 아무도 안 보는 알림이 감 → 막음. 수집: 나쁠 게 없고 막으면 데이터를 잃음 → 안 막음.", src:"강의", s:1},
    {t:"mc", c:10, q:"금요일 20:15 실행이 토요일로 밀렸을 때 종가 수집 스크립트에 휴장일 가드가 있으면?", o:["‘토요일이니 건너뜀’ → 금요일 종가를 영영 잃는다","금요일 종가가 정상 저장","토요일 종가가 저장","에러가 난다"], a:0, e:"가드가 없으면 traded_at이 금요일이라 제대로 저장된다 (4~8시간 밀림은 실제 관측).", src:"강의", s:1},
    {t:"mc", c:10, q:"종가히스토리 수집 워크플로를 장중에 Run workflow로 누르면?", o:["빨간 ✗ ‘아직 장중입니다’ — 정상","초록 ✓","현재가가 저장","DB가 삭제"], a:0, e:"수집은 저녁 8시(애프터마켓 마감) 뒤 ~ 다음 거래일 아침 8시 전까지만 가능.", src:"강의", s:1},
    {t:"mc", c:10, q:"실습 순서로 옳은 것은?", o:["Secrets 4개 등록 → 완성본 덮어쓰기 → 새 파일 확인 → Commit·Sync → Actions에서 Run workflow","Commit → Secrets → 덮어쓰기","Run workflow → 덮어쓰기 → Secrets","덮어쓰기 → Run workflow → Secrets"], a:0, e:"Secrets가 먼저, 올리기가 나중 (거꾸로 하면 Secrets를 넣기 전까지 예약 시각마다 실패 메일). 올리는 순간 자동 실행이 켜진다.", src:"강의", s:1},
    {t:"mc", c:10, q:"Actions 탭에서 워크플로가 안 보일 때 가장 먼저 의심할 것은?", o:[".github 폴더가 빠졌는지 (맥은 숨김 파일)","Secrets 오타","cron 문법","UTC 변환"], a:0, e:"VS Code 소스제어에 notify.yml·collect_close.yml 두 줄이 새 파일로 보이는지 확인. 맥은 Cmd+Shift+. 후 다시.", src:"강의"},
    {t:"mc", c:10, q:"Actions에서 빨간 ✗가 떴을 때 1순위 원인과 확인 방법은?", o:["Secrets 이름 오타 / 로그에서 ❌로 시작하는 줄 찾기","cron 문법 오류 / 로그 삭제","UTC 오류 / 재부팅","포트 충돌 / Ctrl+C"], a:0, e:"이 프로젝트 코드는 실패할 때 반드시 ❌로 시작하는 설명을 남긴다.", src:"강의"},
    {t:"mc", c:10, q:"해석표: 텔레그램 알림이 안 왔고 Actions 탭에 실행 기록이 아예 없다면 원인은?", o:["스케줄 스킵 (가장 흔함, 내 잘못이 아님)","네이버 조회 실패","공휴일","Secrets 오타"], a:0, e:"빨간 ✗ = 네이버 조회 실패 또는 텔레그램 장애(로그의 ❌로 구분), 초록 ✓ = 공휴일(정상 종료).", src:"강의", s:1},
    {t:"mc", c:10, q:"해석표: 텔레그램은 안 왔는데 Actions는 초록 ✓다. 가장 가능성 높은 원인은?", o:["공휴일 — 보낼 게 없었던 정상 종료","스케줄 스킵","Secrets 오타","네이버 장애"], a:0, e:"종료 코드 덕분에 ‘공휴일 하나’로 좁혀진다.", src:"강의", s:1},
    {t:"mc", c:10, q:"스케줄이 제때 안 돌았을 때의 올바른 대응은?", o:["기다리지 말고 Run workflow 버튼으로 그 회차를 직접 돌린다","cron을 계속 고친다","저장소를 지운다","Secrets를 다시 등록"], a:0, e:"초록 ✓ + 텔레그램 도착 = 코드와 Secrets는 정상. 알림은 놓쳐도 다음 회차가 오지만 종가는 놓치면 끝.", src:"강의", s:1},
    {t:"mc", c:10, q:"실측 비교(같은 워크플로, 같은 4거래일)에서 cron-job.org 경유 vs GitHub schedule의 결과는?", o:["12건 모두 정시(오차 11~12초) vs 5건만 실행, 모두 4시간 이상 지연(최대 460분)","둘 다 정시","schedule이 더 정확","둘 다 12건 실행"], a:0, e:"cron-job.org는 workflow_dispatch를 대신 눌러 주는 외부 서비스(심화, 실습에선 뺌). 460분 = 7시간 40분.", src:"강의"},
    {t:"mc", c:10, q:"Actions가 초록·빨강을 정하는 기준은?", o:["스크립트의 종료 코드 (0 = 성공, 0이 아닌 값 = 실패)","로그에 ❌가 있는지","텔레그램 도착 여부","실행 시간"], a:0, e:"그냥 끝나면 0 → ‘끝까지 돌았다’만 뜻함.", src:"강의", s:1},
    {t:"mc", c:10, q:"notify_stock_price.py의 마지막 줄 sys.exit(0 if send_price_notification() else 1)에서 휴장일과 아무것도 못 보냈을 때의 종료 코드는?", o:["휴장일 0 / 아무것도 못 보냄 1","둘 다 0","둘 다 1","휴장일 1 / 못 보냄 0"], a:0, e:"일부 종목만 실패한 것은 실패로 보지 않음 — 로그에 ❌만 남고 0으로 끝난다.", src:"강의", s:1},
    {t:"mc", c:10, q:"collect_daily_close.py에서 exit() 대신 exit(1)을 쓰는 이유는?", o:["exit()만 쓰면 종료 코드 0 = ‘성공’으로 보이기 때문","속도","메모리","로그 크기"], a:0, e:"watchlist_codes is None이거나 collected == 0이면 exit(1).", src:"강의"},
    {t:"sa", c:10, q:"cron에서 UTC는 한국(KST)보다 몇 시간 느린가?", a:"9시간", al:["9","9시간 느리다"], e:"KST − 9 = UTC.", src:"강의"},
    {t:"sa", c:10, q:"Actions 탭에서 수동 실행하는 버튼 이름은?", a:"Run workflow", al:["run workflow","workflow_dispatch"], e:"저장소 → Actions 탭 → 워크플로 선택 → Run workflow.", src:"강의"},
    {t:"sa", c:10, q:"주말·공휴일을 걸러내는 함수 이름은?", a:"is_trading_day", al:["is_trading_day()","is_trading_day 함수"], e:"holidays 패키지의 holidays.KR() 사용.", src:"강의"},
    {t:"bl", c:10, q:"YAML의 세 덩어리는 (①)(언제) / (②)(누가 무엇을) / (③)(어떤 순서로)이다.", a:"① on ② jobs ③ steps", e:"", src:"강의", s:1},
    {t:"bl", c:10, q:"GitHub schedule은 (①) 방식으로 그 시각을 약속하지 않으므로, 즉시 검증은 (②) 버튼으로 한다.", a:"① best-effort ② Run workflow", e:"", src:"강의"},

    // ── 11장 웹 대시보드 (Streamlit) ──
    {t:"ox", c:11, q:"push(텔레그램)와 pull(대시보드) 중 하나만 골라야 한다.", a:"X", e:"둘 중 하나를 고르는 게 아니라 두 경로가 같은 함수·같은 DB를 본다.", src:"강의"},
    {t:"ox", c:11, q:"대시보드는 스케줄과 무관하게 내가 열 때 조회하므로 schedule이 밀려도 ‘조금 오래된 데이터가 보이는’ 정도로 완화된다.", a:"O", e:"트리거를 기다리는 구조 자체가 사라진다.", src:"강의"},
    {t:"ox", c:11, q:"Streamlit 앱은 새로고침이나 버튼 클릭 때마다 dashboard.py 전체를 맨 위부터 다시 실행한다.", a:"O", e:"단 import 된 stock_utils.py 모듈은 다시 읽지 않는다.", src:"강의", s:1},
    {t:"ox", c:11, q:"python dashboard.py 로 실행하면 Streamlit 대시보드가 정상적으로 뜬다.", a:"X", e:"python -m streamlit run dashboard.py 로 띄운다 (맥은 python3).", src:"강의", s:1},
    {t:"ox", c:11, q:"터미널이 안 돌아오는 것은 고장이며, 창만 닫아도 서버가 꺼진다.", a:"X", e:"서버를 띄운 것이므로 정상. 끌 때는 그 터미널에서 Ctrl+C 한 번. 창만 닫으면 서버가 남아 포트가 8502·8503으로 바뀔 수 있다.", src:"강의"},
    {t:"ox", c:11, q:"F5(새로고침)를 하면 캐시가 비워져 함수 본문이 다시 실행된다.", a:"X", e:"스크립트는 다시 돌지만 캐시가 ttl 동안 기억. 캐시는 브라우저가 아니라 서버에 있다. 🔄 버튼은 .clear() 후 rerun이라 본문이 다시 돈다.", src:"강의", s:1},
    {t:"ox", c:11, q:"st.rerun()은 스크립트를 다시 돌릴 뿐 캐시는 비우지 않는다.", a:"O", e:"그래서 새로고침 버튼은 .clear()를 먼저 부르고 그다음 st.rerun()을 호출한다.", src:"강의", s:1},
    {t:"ox", c:11, q:"Streamlit Cloud에 배포한 뒤 Secrets를 고치면 F5나 🔄 버튼만으로 반영된다.", a:"X", e:"F5·🔄는 dashboard.py만 다시 돌림 → Manage app → ⋮ → Reboot app이 필요.", src:"강의", s:1},
    {t:"ox", c:11, q:"토큰이나 Secrets가 틀려도 대시보드는 에러 화면 없이 그려지고 과거 종가만 빠진다.", a:"O", e:"load_price_history()가 예외를 잡고 {}를 돌려주기 때문. 로그(❌)는 Manage app 아래쪽 로그에만 남는다.", src:"강의", s:1},
    {t:"ox", c:11, q:"Streamlit Secrets의 형식은 .env와 같이 KEY=value 이다.", a:"X", e:"TOML 형식 — 등호 앞뒤 공백과 곧은 따옴표(\") : TELEGRAM_BOT_TOKEN = \"…\". 둥근 따옴표면 Save가 안 눌림.", src:"강의"},
    {t:"ox", c:11, q:"packages.txt는 내 PC에서 실행해 폰트를 설치하는 파일이다.", a:"X", e:"저장소에 올려 두기만 하면 배포·Reboot 때 Streamlit Cloud가 읽어 서버에 설치(fonts-nanum). 내 PC에선 안 쓰인다. 없으면 그래프 한글이 □로 나온다.", src:"강의", s:1},
    {t:"ox", c:11, q:"한국 증시 관례는 상승을 빨강, 하락을 초록으로 표시하며, st.metric()의 기본색(상승 초록·하락 빨강)과 반대이다.", a:"O", e:"그래서 st.markdown + 인라인 CSS로 직접 그림 (#ff2b2b ▲ / #09ab3b ▼).", src:"강의", s:1},
    {t:"mc", c:11, q:"11장 대시보드를 만든 가장 큰 이유는?", o:["10장의 schedule은 best-effort라 밀리거나 건너뛰면 그 시각 메시지가 영영 안 오므로, 원할 때 열어 보는 방식(pull)이 필요해서","텔레그램이 유료가 되어서","DB를 바꾸려고","GitHub가 느려서"], a:0, e:"목적은 ‘원할 때 원하는 방식으로 본다’였지 텔레그램이 아니었다.", src:"강의", s:1},
    {t:"mc", c:11, q:"push와 pull의 비교로 옳은 것은?", o:["push(텔레그램): 정해진 시각에 보냄·기다려야 받음 / pull(대시보드): 내가 열 때 조회·스케줄과 무관","push는 내가 열 때 조회","pull은 봇이 보냄","둘 다 스케줄에 의존"], a:0, e:"push는 새 시세를 알리는 데, pull은 쌓인 데이터를 보는 데 강하다. 같은 함수·같은 DB라 내용이 어긋나지 않는다.", src:"강의", s:1},
    {t:"mc", c:11, q:"텔레그램(push)과 대시보드(pull)가 같은 함수·같은 DB를 쓸 수 있는 이유는?", o:["9장에서 공용 모듈 stock_utils.py로 함수를 모아 두었기 때문","10장의 Secrets 때문","Streamlit이 자동 변환해서","두 프로그램이 같은 파일이어서"], a:0, e:"이번 장 새 함수는 read_watchlist_names() 하나뿐, 나머지 8개는 기존 함수.", src:"강의", s:1},
    {t:"mc", c:11, q:"11장에서 새로 생기는 파일/함수가 아닌 것은?", o:["notify.yml","dashboard.py","packages.txt","read_watchlist_names()"], a:0, e:"notify.yml은 10장. 11장: dashboard.py, _cached_* 5개, packages.txt(fonts-nanum), read_watchlist_names(), _load_watchlist_df(), requirements.txt에 streamlit.", src:"강의"},
    {t:"mc", c:11, q:"Streamlit 앱이 10장까지의 스크립트와 다른 점은?", o:["서버가 계속 떠 있고 갱신될 때마다 dashboard.py 전체를 맨 위부터 다시 훑는다","한 번 실행되고 끝난다","GUI가 없다","파이썬이 아니다"], a:0, e:"10장까지는 위→아래 한 번 실행 후 프롬프트 복귀.", src:"강의", s:1},
    {t:"mc", c:11, q:"‘전체가 다시 실행’에서 다시 실행되지 않는 것은?", o:["import 된 stock_utils.py가 이미 읽어 둔 값 (예: TURSO_DATABASE_URL = os.environ.get(...))","dashboard.py의 st. 명령","for 루프","st.title"], a:0, e:"이미 불러온 모듈은 파이썬이 다시 읽지 않는다. ‘무엇이 다시 실행되지 않는지’를 알아야 한다.", src:"강의", s:1},
    {t:"mc", c:11, q:"dashboard.py 맨 위에 ‘Secrets 다리’ try~except 다섯 줄을 두는 이유는?", o:["배포 서버의 Secrets는 st.secrets로만 들어오는데 stock_utils.py는 import 때 os.environ만 읽으므로, import 전에 옮겨 담아야 해서","코드를 길게 하려고","에러를 숨기려고","로컬에서만 쓰려고"], a:0, e:"for key, value in st.secrets.items(): os.environ.setdefault(key, str(value)). secrets.toml이 없는 로컬 실행은 except로 조용히 건너뛴다.", src:"강의", s:1},
    {t:"mc", c:11, q:"Secrets 다리에서 os.environ.setdefault를 쓰는 효과는?", o:["이미 값이 있으면 그대로 둔다 (로컬에서는 건너뛰고 import 때 .env가 읽힌다)","항상 덮어쓴다","값을 삭제한다","에러를 낸다"], a:0, e:"", src:"강의"},
    {t:"mc", c:11, q:"_cached_* 래퍼 함수에 붙은 @st.cache_data(ttl=\"1m\")의 효과는?", o:["같은 인자면 1분 동안은 함수를 다시 실행하지 않고 기억한 값을 돌려준다 (종목 코드마다 따로)","1분 뒤 프로그램 종료","1분마다 DB 저장","1분 동안 대기"], a:0, e:"현재가·분봉은 자주 바뀌어 1m, 히스토리·관심종목·종목명은 5m.", src:"강의", s:1},
    {t:"mc", c:11, q:"_cached_current_price와 _cached_history의 ttl은?", o:["1분 / 5분","5분 / 1분","둘 다 1분","둘 다 1시간"], a:0, e:"현재가·분봉(_cached_current_price, _cached_intraday) = 1m, 히스토리·관심종목·종목명 = 5m.", src:"강의", s:1},
    {t:"mc", c:11, q:"@st.cache_data 래퍼를 stock_utils.py에 붙이지 않고 dashboard.py에 둔 이유는?", o:["stock_utils.py는 텔레그램·Actions도 쓰는 모듈이라 streamlit을 설치하게 하지 않으려고","문법 제한","속도","Streamlit이 요구해서"], a:0, e:"", src:"강의"},
    {t:"mc", c:11, q:"새로고침 버튼 코드의 올바른 순서는?", k:"if st.button(\"🔄 새로고침\"):\n    ???", o:["_cached_*.clear() 다섯 개 → st.rerun()","st.rerun() → _cached_*.clear()","st.rerun()만","clear()만"], a:0, e:"rerun은 ‘여기서 멈추고 처음부터 다시’라 뒤에 둔 clear()는 한 번도 실행되지 않는다.", src:"강의", s:1},
    {t:"mc", c:11, q:"watchlist.csv에 종목을 추가한 뒤 F5만 눌렀는데 5분 동안 예전 목록이 보이는 이유는?", o:["_cached_watchlist의 ttl(5분) 동안 캐시가 기억하기 때문","CSV가 업로드되지 않아서","브라우저 캐시 때문","Streamlit 버그"], a:0, e:"🔄 버튼(.clear() 후 rerun)으로 해결. 캐싱 전에는 없던 증상.", src:"강의", s:1},
    {t:"mc", c:11, q:"터미널의 📋 읽어온 관심종목 리스트 줄은 언제 찍히는가?", o:["read_watchlist() 본문이 실제로 돌 때 — 처음 실행·🔄·ttl 만료 후 새로고침","새로고침(F5)할 때마다","캐시가 있을 때만","종목마다"], a:0, e:"F5는 스크립트는 다시 돌지만 캐시가 5분 기억해 안 찍힌다.", src:"강의", s:1},
    {t:"mc", c:11, q:"배포한 대시보드에서 Reboot app이 필요한 경우가 아닌 것은?", o:["watchlist.csv에 종목을 추가한 뒤 화면 새로고침","Deploy 뒤에 Secrets를 넣거나 고쳤을 때","그래프 한글이 □로 나올 때","packages.txt·requirements.txt를 고쳤는데 화면이 그대로일 때"], a:0, e:"종목 추가는 🔄 버튼(.clear())으로 해결. Reboot = 앱을 끄고 설치부터 import까지 처음부터 다시.", src:"강의", s:1},
    {t:"mc", c:11, q:"그래프 한글이 네모(□)로 나오는 원인과 해결은?", o:["배포 서버에 한글 폰트가 없음 → packages.txt(fonts-nanum) 확인 후 Reboot app","matplotlib 버전 문제 → 재설치","글꼴 파일 삭제","DB 오류"], a:0, e:"배포 서버에는 한글 폰트가 없어 packages.txt로 설치한다.", src:"강의", s:1},
    {t:"mc", c:11, q:"배포된 대시보드가 ‘Secrets 미반영’ 상태일 때 화면 신호 두 가지는?", o:["제목 아래 문구 끝 「(종가 히스토리 누적 전)」, 그래프 x축에 날짜 없이 시각·「현재」만","빨간 에러 화면, 흰 화면","로그인 요구, 404","그래프가 없음, 제목이 없음"], a:0, e:"정상은 「최근 N일 종가 + 현재가 추이」 + x축에 날짜(07/31). 오류 화면은 뜨지 않으므로 Manage app 로그의 ❌ 줄로 확인.", src:"강의", s:1},
    {t:"mc", c:11, q:"배포 전에 반드시 먼저 해야 하는 것은?", o:["Commit → Sync Changes (Streamlit Cloud는 내 PC가 아니라 GitHub 저장소에서 읽음)","Reboot app","Ctrl+C","Secrets 삭제"], a:0, e:"올리지 않으면 Main file path에서 dashboard.py를 찾지 못한다. .env는 .gitignore로 목록에 없어야 정상.", src:"강의", s:1},
    {t:"mc", c:11, q:"share.streamlit.io에서 앱을 만들 때 입력하는 값으로 옳은 것은?", o:["Repository(내 저장소) · Branch main · Main file path dashboard.py","Repository 아무거나 · Main file path notify.yml","Branch dev · Main file path main.py","Secrets 파일 업로드"], a:0, e:"Advanced settings → Secrets 4줄 → Save → Deploy (Python version 기본값). Secrets를 Deploy 전에 넣으면 Reboot가 필요 없다.", src:"강의"},
    {t:"mc", c:11, q:"같은 토큰을 넣어 두는 세 곳은?", o:[".env(2장) · GitHub Secrets(10장) · Streamlit Secrets(11장)","1·2·3장","DB · 텔레그램 · 네이버","VS Code · 터미널 · 브라우저"], a:0, e:"하나라도 빠지면 그 경로만 조용히 죽는다. 노출되면 ①무효화 ②재발급 ③세 곳 반영 + Reboot app.", src:"강의", s:1},
    {t:"mc", c:11, q:"토큰이 노출됐을 때 올바른 대응 순서는?", o:["무효화 → 재발급 → 세 곳(.env·GitHub·Streamlit) 반영 + Reboot app","지우기만 한다","커밋을 되돌리기만 한다","무시"], a:0, e:"커밋을 되돌려도 이력에는 남는다.", src:"강의"},
    {t:"mc", c:11, q:"종목 카드를 그릴 때 st.markdown에 HTML을 넣으려면 필요한 옵션은?", o:["unsafe_allow_html=True","html=True","allow_tags=True","escape=False"], a:0, e:"끄면 태그가 글자 그대로 나온다. 대신 밖에서 온 종목명은 html.escape()로 감싼다 (‘S&T모티브’의 &).", src:"강의", s:1},
    {t:"mc", c:11, q:"종목명을 html.escape()로 감싸는 이유는?", o:["밖에서 온 문자열에 &, < 같은 HTML 특수문자가 섞여 있으면 화면 구조가 깨질 수 있어서","속도 향상","한글 변환","암호화"], a:0, e:"", src:"강의"},
    {t:"mc", c:11, q:"st.metric() 대신 st.markdown + 인라인 CSS로 종목 카드를 그린 이유는?", o:["기본색이 한국 관례(상승=빨강, 하락=초록)와 반대이고 배치·크기를 세밀하게 조정할 수 없어서","st.metric이 유료라서","느려서","한글이 안 나와서"], a:0, e:"도구의 기본값이 늘 내 상황에 맞는 것은 아니다. 바꿀 수 없으면 그 도구를 쓰지 않는 것도 선택지.", src:"강의", s:1},
    {t:"mc", c:11, q:"trend_placeholder = st.empty()를 쓰는 이유는?", o:["제목 아래에 추이 문구 자리를 먼저 잡아 두고 첫 종목을 읽은 뒤 채워 한 번만 보여 주려고","화면을 비우려고","캐시를 비우려고","에러를 숨기려고"], a:0, e:"루프 안에서 st.markdown을 쓰면 🔄 버튼 아래에 붙는다(st. 명령은 실행된 순서대로 쌓임). trend_shown 플래그로 첫 성공 종목에서만 채움.", src:"강의", s:1},
    {t:"mc", c:11, q:"네이버 현재가 조회가 실패(current is None)했을 때 대시보드의 처리는?", o:["이름은 CSV(watchlist_names.get(code, code)), 그래프는 DB 과거 종가로 대신 그리고 경고를 띄운다 (과거 종가도 없으면 경고 후 continue)","프로그램이 죽는다","빈 화면","재시도 무한 반복"], a:0, e:"폴백(fallback) = 원래 방법이 실패했을 때 쓰는 차선책. 배포 서버에서 네이버 연결이 막히는 경우가 있다.", src:"강의", s:1},
    {t:"mc", c:11, q:"read_watchlist_names()가 돌려주는 값과 read_watchlist()와의 관계는?", o:["{코드: 종목명} 사전 / 둘 다 watchlist.csv를 읽으므로 공통 부분을 _load_watchlist_df()로 뽑아 함께 씀","코드 목록 / 별개","DB 종가 / 무관","종목 개수 / 같음"], a:0, e:"read_watchlist() = ['005930', …]. name 열이 없으면 빈 사전 {}.", src:"강의"},
    {t:"mc", c:11, q:"제목 아래 추이 문구의 「최근 N일」과 그래프의 점 개수가 같은 이유는?", o:["dedupe_daily_closes()를 문구에도, build_price_chart() 안에서도 같이 쓰기 때문","우연","DB가 같아서","캐시 때문"], a:0, e:"resolve_today_price()가 장마감 뒤 분봉도 없으면 None을 주어 ‘오늘’ 점이 두 번 안 찍힌다.", src:"강의"},
    {t:"mc", c:11, q:"load_price_history()가 DB 오류에서 except로 ❌ 로그를 남기고 {}를 돌려주는 설계의 장·단점은?", o:["프로그램이 안 죽는 장점 / 실패를 못 알아채는 함정 (화면에는 에러가 안 뜸)","장점만 있다","단점만 있다","속도가 느려진다"], a:0, e:"로그는 Manage app 아래쪽 로그에만 찍힌다.", src:"강의", s:1},
    {t:"mc", c:11, q:"로컬 실행 시 처음 터미널이 Email: 에서 멈추면?", o:["아무것도 치지 말고 Enter (처음 한 번뿐)","이메일을 입력","Ctrl+C","재설치"], a:0, e:"Enter를 눌러야 다음 줄(Local URL)이 나온다.", src:"강의"},
    {t:"mc", c:11, q:"로컬 실행에서 대시보드 주소는?", o:["http://localhost:8501","http://localhost:5173","http://127.0.0.1:3000","https://share.streamlit.io"], a:0, e:"주소 끝 번호가 포트. 서버가 남아 있으면 8502·8503으로 바뀐다.", src:"강의"},
    {t:"mc", c:11, q:"폰에서 ‘You do not have access to this app or it does not exist’가 뜨는 경우와 해결은?", o:["private 저장소로 바꾼 경우의 권한 문제 → Share → Make this app public","주소 오타 → 다시 입력","서버 다운 → 기다림","폰 OS 문제"], a:0, e:"‘does not exist’는 오타가 아니라 권한 문제. 공개해도 종목과 가격뿐이고 Secrets는 안 보인다. 현재 수업 저장소(public)는 로그인 없이 열림.", src:"강의"},
    {t:"mc", c:11, q:"검증 원칙으로 옳은 것은?", o:["「에러가 없다」가 「정상이다」를 뜻하지 않으므로 ‘보여야 할 것이 보이는가’(날짜 점·종가 기록)로 확인","에러가 없으면 정상","로그는 보지 않는다","캡처만 하면 된다"], a:0, e:"내 컴퓨터 ✅ 종가 기록 / Actions 초록 ✓ / 대시보드 그래프 왼쪽 과거 종가.", src:"강의", s:1},
    {t:"sa", c:11, q:"Streamlit 대시보드를 로컬에서 띄우는 명령은?", a:"python -m streamlit run dashboard.py", al:["streamlit run dashboard.py","python3 -m streamlit run dashboard.py"], e:"python dashboard.py가 아니다.", src:"강의", s:1},
    {t:"sa", c:11, q:"서버를 띄운 터미널에서 서버를 끄는 키는?", a:"Ctrl+C", al:["ctrl c","컨트롤 씨"], e:"맥도 Cmd가 아닌 Ctrl+C. 프롬프트($)가 돌아오면 꺼진 것.", src:"강의"},
    {t:"sa", c:11, q:"배포된 화면에서 앱을 껐다 켜는 메뉴 경로는?", a:"Manage app → ⋮ → Reboot app", al:["Reboot app","reboot"], e:"Secrets 변경·한글 □·packages.txt/requirements.txt 변경 때.", src:"강의"},
    {t:"sa", c:11, q:"한국 증시 관례에서 상승과 하락을 나타내는 색은?", a:"상승 빨강(▲), 하락 초록(▼)", al:["상승=빨강, 하락=초록","빨강 초록"], e:"#ff2b2b / #09ab3b, 보합 #888888 ▫.", src:"강의"},
    {t:"sa", c:11, q:"배포 서버에 한글 폰트를 설치하도록 하는 파일의 이름과 내용은?", a:"packages.txt (fonts-nanum 한 줄)", al:["packages.txt","fonts-nanum"], e:"배포 서버엔 한글 폰트가 없다.", src:"강의"},
    {t:"bl", c:11, q:"push는 (①), pull은 (②)이며, 두 경로는 같은 (③)와 같은 (④)를 본다.", a:"① 텔레그램 ② 대시보드 ③ 함수 ④ DB", e:"", src:"강의"},
    {t:"bl", c:11, q:"현재가·분봉 캐시의 ttl은 (①), 히스토리·관심종목·종목명 캐시의 ttl은 (②)이다.", a:"① 1m(1분) ② 5m(5분)", e:"", src:"강의", s:1},
    {t:"bl", c:11, q:"F5·🔄로는 안 풀리는 문제는 (①) → Manage app → ⋮ → (②)로 푼다. 이는 import 된 (③)나 Secrets는 다시 읽지 않기 때문이다.", a:"① Reboot app 메뉴 ② Reboot app ③ stock_utils.py 모듈", e:"", src:"강의"}
  ]
});
