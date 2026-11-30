// 빅데이터개론 암기카드 (문제은행과 별개). q=앞면, k=코드, a=뒷면 정답(단답), e=보충 설명
// 시험이 ‘코드를 보여주고 하는 일을 묻는’ 유형이라 대부분 코드 읽기 카드로 구성
(window.CARDS = window.CARDS || {}).bd = [
  // ── 7장 그래프가 사진으로 온다 ──
  {c:7,q:"이 코드가 하는 일은? (한 줄)",k:`def send_telegram_photo(photo_buffer: io.BytesIO, caption: str) -> bool:`,a:"메모리 이미지+캡션을 텔레그램으로 전송, 성공 여부 반환",e:"-> bool은 반환 타입 힌트."},
  {c:7,q:"io.BytesIO란?",a:"메모리 안의 가상 이진 파일",e:"디스크에 쓰지 않고 file-like object로 동작."},
  {c:7,q:"files 튜플 세 값은 각각 무엇인가?",k:`files = {"photo": ("chart.png", photo_buffer, "image/png")}`,a:"(파일이름, 파일내용, MIME 타입)",e:"\"chart.png\"는 텔레그램에 알려주는 이름일 뿐 실제 파일이 아님."},
  {c:7,q:"이 data 딕셔너리의 세 키가 뜻하는 것은?",k:`data = {"chat_id": TELEGRAM_CHAT_ID, "caption": caption, "parse_mode": "HTML"}`,a:"수신 방 · 캡션 · 캡션 서식(HTML)",e:"photo는 data가 아니라 files에 들어간다."},
  {c:7,q:"timeout=15의 의미와 성공 판정 기준은?",k:`response = requests.post(url, data=data, files=files, timeout=15)
return response.status_code == 200`,a:"15초 무응답이면 중단 · HTTP 200이면 True",e:"예외는 except에서 False."},
  {c:7,q:"sendMessage 대비 sendPhoto 호출에서 추가된 인자는?",k:`requests.post(url, data=data)
requests.post(url, data=data, files=files)`,a:"files=",e:""},
  {c:7,q:"캡션의 <b>가 굵은 글씨가 되게 하는 옵션은?",k:`"parse_mode": "HTML"`,a:"parse_mode=\"HTML\"",e:"html.escape()는 종목명 특수문자가 태그를 깨지 않게 함."},
  {c:7,q:"이 코드의 결과(intraday_by_code)의 자료형은?",k:`intraday_by_code = {code: fetch_naver_intraday_minutes(code)
                    for code in current_prices}`,a:"딕셔너리 {종목코드: 분봉}",e:"딕셔너리를 for로 돌면 키가 나온다."},
  {c:7,q:"이 코드가 꺼내는 값은?",k:`first_code = next(iter(current_prices))`,a:"맨 처음 키(종목코드)",e:"대표 종목 하나로 추이 문구를 한 번만."},
  {c:7,q:"for code, info in current_prices.items()에서 code와 info는?",a:"종목코드 · 가격 정보 딕셔너리",e:"items()는 (키, 값) 쌍."},
  {c:7,q:"7장에서 [] 자리는 무엇인가?",k:`chart_buffer = build_price_chart([], info["price"], intraday_minutes)`,a:"daily_closes (과거 종가, 아직 없음)",e:"그래서 왼쪽이 빈 그래프."},
  {c:7,q:"빈칸은?",k:`buffer = io.BytesIO()
fig.savefig(buffer, format="png")
plt.close(fig)
buffer.(   )(0)
return buffer`,a:"seek",e:"없으면 커서가 끝이라 0바이트를 읽어 전송 실패. plt.close는 메모리 회수."},
  {c:7,q:"matplotlib.use(\"Agg\")가 하는 일은?",k:`import matplotlib
matplotlib.use("Agg")`,a:"화면 없이 이미지로만 저장",e:""},
  {c:7,q:"plt.subplots()가 돌려주는 두 가지와 그리기·저장 대상은?",k:`fig, ax = plt.subplots()`,a:"fig(저장) · ax(그리기)",e:""},
  {c:7,q:"이 코드가 하는 일은?",k:`if intraday_minutes:
    today_prices = [m["price"] for m in intraday_minutes]
elif current_price is not None:
    today_prices = [current_price]
else:
    today_prices = []`,a:"오늘 가격 우선순위: 분봉 > 현재가 한 점 > 없음",e:"어떤 경우에도 멈추지 않음."},
  {c:7,q:"출력은?",k:`yi = 71500
print(f"{yi:,}")`,a:"71,500",e:"천 단위 콤마."},
  {c:7,q:"xytext=(0, 8)의 의미는?",k:`ax.annotate(f"{yi:,}", (xi, yi), textcoords="offset points",
            xytext=(0, 8), ha="center", fontsize=13)`,a:"점 위로 8포인트 띄운 값 라벨",e:""},
  {c:7,q:"이 코드가 강조하는 것은?",k:`ax.plot(x[-1], prices[-1], marker="o", color="#d62728")`,a:"마지막 지점(현재가) 빨간 점",e:"과거 종가는 파란 점."},
  {c:7,q:"이 코드가 하는 일은?",k:`for xi, m in zip(today_x, intraday_minutes):
    if m["time"].endswith("00"):
        tick_positions.append(xi)
        tick_labels.append(f"{m['time'][:2]}:{m['time'][2:]}")`,a:"정각 분봉만 09:00 형태 눈금으로",e:"분봉 300~400개를 다 표시하면 겹치므로."},
  {c:7,q:"반환값은?",k:`_evenly_spaced(0.0, 1.0, 5)`,a:"[0.0, 0.25, 0.5, 0.75, 1.0]",e:"n ≤ 0 → [], n == 1 → [start]."},
  {c:7,q:"7장에서 이 코드의 결과는? (daily_prices가 [])",k:`daily_x = _evenly_spaced(0.0, 0.5, len(daily_prices))`,a:"[] (빈 리스트)",e:"그래서 왼쪽 절반이 빈다."},
  {c:7,q:"이 코드가 하는 일은?",k:`today_str = datetime.now(KST).strftime("%Y%m%d")
return [e for e in daily_closes if e["date"] != today_str]`,a:"오늘 날짜 항목 제거 (중복 방지)",e:"7장은 [] 입력이라 아무 일도 안 함."},
  {c:7,q:"분봉만 있을 때(7장) 이 함수의 반환값은?",k:`if daily_closes:
    return f"최근 {len(daily_closes)}일 종가 + 현재가 추이"
if intraday_minutes:
    return "오늘 현재가 추이(종가 히스토리 누적 전)"
return "현재가(종가 히스토리 누적 전)"`,a:"오늘 현재가 추이(종가 히스토리 누적 전)",e:"daily_closes를 먼저 확인해 ‘최근 0일’을 막음."},
  {c:7,q:"이 코드가 하는 일은?",k:`minutes = [{"time": ts[8:], "price": int(p)} for ts, p in rows]
minutes.reverse()`,a:"시:분과 가격을 묶고 시간 오름차순으로 뒤집기",e:"응답이 최신순이라 reverse."},
  {c:7,q:"? 와 & 의 역할은?",k:`params = {"symbol": code, "requestType": 1, "startTime": date_str}
# → ?symbol=005930&requestType=1&startTime=…`,a:"? 쿼리 시작 · & 구분자",e:""},
  {c:7,q:"이 코드가 하는 일은?",k:`korean_fonts = [name for name in ("Malgun Gothic", "NanumGothic", "AppleGothic")
                if name in installed_fonts]
plt.rcParams["font.family"] = korean_fonts or ["sans-serif"]`,a:"설치된 한글 폰트만 지정, 없으면 sans-serif",e:"하나도 없으면 한글이 □로 깨짐."},
  {c:7,q:"이 except가 하는 일은?",k:`except Exception as e:
    print(f"분봉 조회 실패: {e}")
    return []`,a:"오류가 나도 빈 리스트로 계속 진행",e:""},
  {c:7,q:"‘사진은 안 오고 텍스트만’일 때 의심할 두 가지는?",a:"캡션 1024자 초과 · seek(0) 누락",e:""},
  {c:7,q:"7장에서 왼쪽이 빈 그래프는 정상인가 오류인가?",a:"정상",e:"과거 종가를 아직 저장하지 않았기 때문. 9장 이후에는 오류 신호."},

  // ── 8장 종가가 DB에 쌓인다 ──
  {c:8,q:"이 코드가 하는 일은?",k:`client.execute(
    "CREATE TABLE IF NOT EXISTS price_history ("
    "code TEXT NOT NULL, date TEXT NOT NULL, close INTEGER NOT NULL, "
    "PRIMARY KEY (code, date))"
)`,a:"종가 표가 없으면 생성 (기본키 code+date)",e:"IF NOT EXISTS라 몇 번 실행해도 안전."},
  {c:8,q:"PRIMARY KEY (code, date)의 약속은?",a:"같은 종목·같은 날짜는 한 줄만",e:"upsert가 성립하는 근거."},
  {c:8,q:"date를 TEXT(\"20260729\")로 두는 이유는?",a:"크기 비교·정렬이 그대로 되므로",e:""},
  {c:8,q:"이 코드가 하는 일은?",k:`url = TURSO_DATABASE_URL.replace("libsql://", "https://", 1)`,a:"WebSocket 막힘으로 인한 무한 대기 방지 (https로 접속)",e:"에러 없이 멈추는 함정."},
  {c:8,q:"이 코드가 하는 일은?",k:`if not TURSO_DATABASE_URL:
    raise RuntimeError("TURSO_DATABASE_URL 환경변수가 설정되지 않았습니다.")`,a:"값이 비면 즉시 중단",e:"잘못된 상태면 일찍 멈추는 것이 디버깅을 쉽게 함."},
  {c:8,q:"이 SQL이 하는 일은?",k:`INSERT INTO price_history (code, date, close) VALUES (?, ?, ?)
ON CONFLICT (code, date) DO UPDATE SET close = excluded.close`,a:"없으면 넣고 있으면 종가 덮어쓰기 (upsert)",e:"? 자리에 [code, date_str, close_price]가 순서대로."},
  {c:8,q:"빈칸은?",k:`INSERT ... (   ) (code, date) DO UPDATE SET close = (   ).close`,a:"ON CONFLICT · excluded",e:""},
  {c:8,q:"SQL의 ? 가 하는 일은?",a:"값 자리표시자 (값 개수·순서 일치 필요)",e:"문자열로 끼우면 쿼리 구조가 깨질 수 있다."},
  {c:8,q:"이 SQL이 하는 일은?",k:`DELETE FROM price_history WHERE code = ? AND date NOT IN (
  SELECT date FROM price_history WHERE code = ?
  ORDER BY date DESC LIMIT ?)`,a:"종목별 최근 N개 날짜만 남기고 삭제",e:"안쪽 SELECT = 남길 최신 날짜."},
  {c:8,q:"이 SQL을 웹 콘솔에서 실행하면 보이는 것은?",k:`SELECT * FROM price_history ORDER BY date DESC, code;`,a:"저장된 종가를 최신 날짜 순으로",e:"행이 종목 수만큼 보이면 성공."},
  {c:8,q:"finally가 하는 일은?",k:`try:
    client.execute(...)
except Exception as e:
    print(f"❌[{code}] Turso DB에 종가 저장 실패: {e}")
finally:
    if own_client:
        client.close()`,a:"예외가 나도 직접 만든 연결은 닫음",e:"own_client = 이 함수가 만들었는지."},
  {c:8,q:"own_client를 두는 이유는?",k:`own_client = client is None`,a:"밖에서 받은 연결을 닫지 않으려고",e:"닫으면 호출부가 다음 종목에서 에러."},
  {c:8,q:"이 코드가 하는 일은?",k:`with get_turso_client() as client:
    for code in watchlist_codes:
        info = fetch_naver_current_price(code)
        if info is None:
            continue
        if info["is_open"]:
            continue
        update_price_history(code, date_str, info["price"], client=client)`,a:"연결 1회로 종목별 종가 저장 (실패·장중 종목은 건너뜀)",e:""},
  {c:8,q:"이 코드가 하는 일은?",k:`if info["is_open"]:
    print(f"⚠️ [{code}] 아직 장중입니다. 기록하지 않습니다.")
    continue`,a:"장중이면 저장 안 하고 다음 종목으로",e:"종가가 아직 확정되지 않음."},
  {c:8,q:"이 코드가 하는 일은?",k:`traded_at = info.get("traded_at") or ""
if len(traded_at) >= 10:
    date_str = traded_at[:10].replace("-", "")
else:
    date_str = datetime.now(KST).strftime("%Y%m%d")`,a:"체결 시각의 날짜로 저장 (없으면 실행 날짜 KST)",e:"폴백을 지우면 필드가 빠질 때 프로그램이 죽는다."},
  {c:8,q:"date_str의 값은?",k:`traded_at = "2026-07-29T16:10:20+09:00"
date_str = traded_at[:10].replace("-", "")`,a:"20260729",e:""},
  {c:8,q:"자정 이후 이 줄의 문제는?",k:`date_str = datetime.now(KST).strftime("%Y%m%d")`,a:"전날 종가를 오늘 날짜로 저장",e:"체결 시각으로 날짜를 정해 해결."},
  {c:8,q:"이 재시도 코드가 하는 일은?",k:`def fetch_naver_current_price(code, retries=2):
    for attempt in range(1, retries + 1):
        ...
        if attempt < retries:
            time.sleep(1)
    return None`,a:"실패하면 1초 쉬고 최대 retries번 시도, 끝내 실패하면 None",e:"종가 수집은 하루 한 번이라 되돌릴 수 없는 실패를 막으려고."},
  {c:8,q:"TURSO_DATABASE_URL 줄은 무엇을 담는가?",k:`TURSO_DATABASE_URL=libsql://...
TURSO_AUTH_TOKEN=eyJ...`,a:"DB 주소",e:"AUTH_TOKEN은 접속 토큰. = 앞뒤 공백·따옴표 금지."},
  {c:8,q:"토요일에 실행하면 저장되는 날짜는?",k:`date_str = traded_at[:10].replace("-", "")`,a:"금요일 (마지막 거래일)",e:"체결 시각 기준 + upsert라 중복 없음."},
  {c:8,q:"실행 환경에 상태가 남지 않는 성질은?",a:"stateless",e:"그래서 파일 대신 DB."},
  {c:8,q:"수집 쪽에 휴장일 필터를 넣으면 나쁜 이유는?",a:"밀린 날 종가가 영구히 사라짐",e:"안 보내는 건 되돌릴 수 있지만 안 모은 건 못 되돌림."},
  {c:8,q:"‘Turso DB에 종가 저장 실패’의 흔한 원인은?",a:".env 값 앞뒤 공백·줄바꿈",e:"FAQ 2절 12번."},

  // ── 9장 그래프 왼쪽이 채워진다 ──
  {c:9,q:"이 함수가 하는 일은?",k:`def load_price_history() -> dict:
    try:
        with get_turso_client() as client:
            result = client.execute("SELECT code, date, close FROM price_history"
                                    " ORDER BY code, date")
    except Exception as e:
        print(f"❌ Turso DB에서 종가 히스토리를 읽지 못했습니다: {e}")
        return {}`,a:"DB 종가를 날짜순으로 읽음 (실패하면 {} 반환)",e:"실패해도 화면엔 에러가 안 뜸. 터미널 ❌가 유일한 신호."},
  {c:9,q:"history의 형태는?",k:`history = {}
for code, date, close in result.rows:
    history.setdefault(code, []).append({"date": date, "close": close})`,a:"{종목코드: [{date, close}, …]}",e:"한 줄에 사실 하나인 표를 종목별로 묶음."},
  {c:9,q:"setdefault(code, [])의 동작은?",k:`history.setdefault(code, []).append({"date": date, "close": close})`,a:"키가 없으면 빈 리스트 넣고 반환",e:"if code not in history: history[code] = [] 세 줄과 같다."},
  {c:9,q:"with 문의 효과는?",a:"블록이 끝나면 연결 자동 종료",e:"예외가 나도."},
  {c:9,q:"resolve_today_price가 None을 반환하는 조건은?",k:`return price if (is_open or intraday_minutes or not daily_closes) else None`,a:"장 닫힘 + 분봉 없음 + 과거 종가 있음",e:"휴장일에 어제 종가를 오늘 가격처럼 쓰는 것을 막음."},
  {c:9,q:"과거 종가가 하나도 없을 때(처음 실행) 반환값은?",k:`return price if (is_open or intraday_minutes or not daily_closes) else None`,a:"현재가 (price)",e:"빈 그래프 방지."},
  {c:9,q:"이 코드가 하는 일은?",k:`price_history = load_price_history()
daily_closes = price_history.get(code, [])
today_price = resolve_today_price(info["price"], info["is_open"],
                                  intraday_minutes, daily_closes)
chart_buffer = build_price_chart(daily_closes, today_price, intraday_minutes)`,a:"DB 과거 종가 + 오늘 점으로 그래프 생성",e:"7장과 달라진 것은 daily_closes, today_price 두 값."},
  {c:9,q:"today_price가 None이면 그래프는?",a:"‘오늘’ 점을 따로 그리지 않음",e:""},
  {c:9,q:"이 경고의 의미는?",k:`if not daily_closes:
    print(f"⚠️ [{code}] 저장된 종가 히스토리가 없어 현재가만으로 그래프를 그립니다.")`,a:"그 종목 종가가 DB에 아직 없음",e:"collect_daily_close.py를 한 번도 안 돌렸을 수 있음."},
  {c:9,q:"이 import 구문이 하는 일은?",k:`from stock_utils import (
    read_watchlist,
    load_price_history,
    fetch_naver_current_price,
)`,a:"stock_utils.py의 함수를 이름으로 가져옴",e:"목록에 없는 이름을 쓰면 NameError."},
  {c:9,q:"stock_utils.py가 같은 폴더에 없으면 나는 오류는?",k:`from stock_utils import read_watchlist`,a:"ModuleNotFoundError",e:""},
  {c:9,q:"이 줄들이 stock_utils.py 앞부분에 필요한 이유는?",k:`load_dotenv()
TURSO_DATABASE_URL = os.getenv("TURSO_DATABASE_URL")
KST = ZoneInfo("Asia/Seoul")`,a:"함수가 쓰는 환경변수·상수를 함께 옮겨야 NameError가 안 남",e:""},
  {c:9,q:"이 코드가 하는 일은?",k:`daily_x = _evenly_spaced(0.0, 0.5, len(daily_prices))
today_x = _evenly_spaced(0.5, 1.0, len(today_prices))
x = daily_x + today_x`,a:"과거는 왼쪽 절반, 오늘 분봉은 오른쪽 절반에 배치",e:"의미 단위로 자리를 나눔."},
  {c:9,q:"이 코드가 하는 일은?",k:`first_daily_closes = dedupe_daily_closes(first_daily_closes, first_today_price,
                                         first_intraday_minutes)
telegram_message += describe_price_trend(first_daily_closes, first_intraday_minutes)`,a:"그래프와 같은 필터를 거친 목록으로 헤더 문구 생성",e:"헤더 ‘최근 N일’과 점 개수를 맞춤."},
  {c:9,q:"중복 함수를 한 곳으로 모은 파일은?",a:"stock_utils.py",e:"read_watchlist, fetch_naver_current_price가 한 벌만 남음."},
  {c:9,q:"옮기기가 성공했다는 증거는?",a:"지난장과 똑같은 로그",e:"새 기능이 아니라 자리 이동."},

  // ── 10장 가만히 있어도 온다 (GitHub Actions) ──
  {c:10,q:"10장에서 새로 바뀌는 것은 기능이 아니라 무엇인가?",a:"「누가 실행하나?」 — 내 터미널 → GitHub가 대신 실행",e:"9장까지 ‘만들기’, 10장부터 ‘운영’."},
  {c:10,q:"GitHub Actions란?",a:"GitHub이 빌려주는 컴퓨터(우분투 리눅스)에서 내 코드를 실행해 주는 기능",e:"‘내 저장소에서 돌아가는 남의 컴퓨터’. public 저장소 무료."},
  {c:10,q:"Actions가 실행하려면 코드가 어디 있어야 하는가?",a:"GitHub 저장소 (올려두는 것이 실행의 조건)",e:"내 컴퓨터에만 있는 코드는 못 봄."},
  {c:10,q:"워크플로 파일의 형식과 위치는?",a:"YAML · .github/workflows/",e:"점 폴더 — 맥은 Cmd+Shift+. 로 표시. 옮기면 GitHub가 에러 없이 무시."},
  {c:10,q:"YAML은 무엇인가? 실행할 수 있나?",a:"실행되지 않는 지시서 — 읽히기만 함(읽는 쪽은 GitHub)",e:"실행 버튼이 없다. 확인은 GitHub에 올리고 Actions 탭."},
  {c:10,q:"YAML의 세 덩어리는?",a:"on(언제) · jobs(누가 무엇을) · steps(어떤 순서로)",e:""},
  {c:10,q:"on에 적힌 두 가지 계기는?",a:"schedule(시간이 되면) · workflow_dispatch(버튼 Run workflow)",e:"workflow_dispatch 줄이 없으면 버튼이 안 생김."},
  {c:10,q:"cron 다섯 칸과 네 기호는?",a:"분 시 일 월 요일 / * 전부 · , 나열 · - 범위 · / 간격",e:"요일 0=일. 1-5 = 월~금."},
  {c:10,q:"cron: \"5 1,3,5 * * 1-5\" 의 뜻은?",a:"월~금 UTC 1·3·5시 5분 = KST 10:05·12:05·14:05",e:""},
  {c:10,q:"UTC와 KST의 관계와 변환은?",a:"UTC는 KST보다 9시간 느림 → KST − 9 (음수면 +24)",e:"20:15 → 11:15 (\"15 11 * * 1-5\"). KST 05:00 → 20시로 날짜 하루 앞."},
  {c:10,q:"종가 수집이 20:15인 이유는?",a:"20:00까지 애프터마켓이 열려 네이버가 ‘장중’으로 답함",e:""},
  {c:10,q:"분을 0분이 아닌 5·15분으로 정한 이유는?",a:"정시에는 전 세계 워크플로가 몰려 밀리거나 회차가 건너뛰기 때문",e:"schedule = best-effort."},
  {c:10,q:"jobs의 runs-on: ubuntu-latest 의미와 주의점은?",a:"빌릴 컴퓨터(우분투) / 내 컴에선 되는데 Actions에선 안 되는 일 — 대표: 한글 폰트",e:"job 하나 = 컴퓨터 하나. sudo apt-get install -y fonts-nanum."},
  {c:10,q:"notify.yml의 steps 5단계?",a:"checkout@v4 → setup-python@v5 → pip install -r requirements.txt → fonts-nanum 설치 → python notify_stock_price.py",e:"하나라도 실패하면 멈추고 빨간 ✗."},
  {c:10,q:"uses와 run의 차이?",a:"uses: 남이 만든 동작을 가져다 씀 / run: 터미널에 직접 명령",e:"@v4·@v5는 버전 고정."},
  {c:10,q:"YAML 들여쓰기 규칙은?",a:"한 칸이 의미를 바꿈 · 탭 금지, 스페이스만",e:"runs-on이 notify 안/나란히."},
  {c:10,q:"Secrets 값을 스크립트에 넘기는 문법은?",a:"env: 블록의 ${{ secrets.이름 }} → 파이썬 os.environ.get()",e:"이름은 대소문자까지 같아야 함(다르면 None). 파일에 실제 값이 없어 공개돼도 안전."},
  {c:10,q:"Secrets 4개는?",a:"TELEGRAM_BOT_TOKEN · TELEGRAM_CHAT_ID · TURSO_DATABASE_URL · TURSO_AUTH_TOKEN",e:"값에 따옴표 넣지 말 것. 등록 후 값은 못 보고 이름만, 로그엔 ***."},
  {c:10,q:"Secrets 등록 위치는?",a:"저장소 Settings → Secrets and variables → Actions → New repository secret",e:""},
  {c:10,q:".env와 GitHub Secrets의 차이?",a:".env: 내 컴퓨터 실행용(.gitignore) / Secrets: GitHub 실행용 — 별개라 하나를 바꾸면 다른 것도",e:"11장에 세 번째 Streamlit Secrets."},
  {c:10,q:"collect_close.yml에서 빠진 것과 이유?",a:"폰트 설치 + TELEGRAM Secrets 2개 (그래프·메시지가 없으므로)",e:"필요한 만큼만 준다. Secrets 4개 vs 2개."},
  {c:10,q:"워크플로를 두 개로 나눈 이유?",a:"시각이 다름(알림 하루 3번 / 수집 1번) + 수집이 사람 손을 떠나야 종가가 안 빠짐",e:"하루 빠진 종가는 채울 방법이 없다."},
  {c:10,q:"is_trading_day()의 동작과 필요해진 이유?",a:"weekday() >= 5(토·일)이거나 holidays.KR()에 있으면 False / 스케줄이 주말에도 깨우므로",e:"requirements.txt에 holidays>=0.50."},
  {c:10,q:"휴장일에 알림 스크립트는 어떻게 끝나는가?",a:"return True — 정상 종료(실패 아님)",e:"Actions 초록 ✓, 텔레그램은 안 옴."},
  {c:10,q:"휴장일 가드를 어디에 넣고 어디에 안 넣나?",a:"알림에만 넣고 종가 수집에는 안 넣음",e:"수집은 traded_at에서 날짜를 뽑아 밀려도 안전. 가드를 넣으면 금요일 종가를 잃음."},
  {c:10,q:"가드 판단 기준은?",a:"「이 스크립트가 휴장일에 돌면 뭐가 나쁜가?」 (주말이냐가 아님)",e:"알림: 아무도 안 보는 알림 / 수집: 나쁠 게 없음."},
  {c:10,q:"실습 순서 5단계?",a:"Secrets 4개 등록 → 덮어쓰기(.github 포함) → 새 파일 확인 → Commit·Sync Changes → Actions에서 Run workflow",e:"올리는 순간 자동 실행이 켜짐. Secrets가 먼저."},
  {c:10,q:"종가 수집 워크플로를 장중에 누르면?",a:"빨간 ✗ ‘아직 장중입니다’ (정상)",e:"받을 수 있는 시간: 저녁 8시 뒤 ~ 다음 거래일 아침 8시 전."},
  {c:10,q:"schedule이 제때 안 돌 때 대응은?",a:"Run workflow 버튼으로 그 회차를 직접 돌린다",e:"내 잘못이 아님. 알림은 놓쳐도 다음 회차, 종가는 놓치면 끝."},
  {c:10,q:"실측(4거래일): cron-job.org vs GitHub schedule?",a:"12건 모두 정시(오차 11~12초) vs 5건만 실행·모두 4시간+ 지연(최대 460분)",e:"cron-job.org는 심화."},
  {c:10,q:"Actions가 초록·빨강을 정하는 기준은?",a:"스크립트 종료 코드 (0 성공, 그 외 실패)",e:"그냥 끝나면 0 = ‘끝까지 돌았다’일 뿐."},
  {c:10,q:"종료 코드 처리 코드는?",a:"sys.exit(0 if send_price_notification() else 1) / collect: exit(1) (exit()는 0)",e:"휴장일 True→0, 아무것도 못 보냄 False→1. 일부 종목 실패는 0."},
  {c:10,q:"해석표: 안 왔다 + (기록 없음 / 빨간 ✗ / 초록 ✓) 의 원인은?",a:"스케줄 스킵 / 네이버 조회·텔레그램 장애(로그 ❌) / 공휴일(정상 종료)",e:"Actions 탭을 같이 봐야 구분."},
  {c:10,q:"빨간 ✗가 떴을 때 1순위 원인과 확인법은?",a:"Secrets 이름 오타 / 로그에서 ❌로 시작하는 줄",e:""},
  {c:10,q:"기말고사 범위는 몇 장까지인가?",a:"11장까지 (12장은 자료만)",e:""},

  // ── 11장 웹에서도 본다 (Streamlit 대시보드) ──
  {c:11,q:"11장이 10장의 한계에 대한 답인 이유는?",a:"schedule이 밀리거나 건너뛰어도 원할 때 열어 보는 pull 방식이면 트리거를 기다릴 필요가 없음",e:"목적은 ‘원할 때 원하는 방식으로 본다’."},
  {c:11,q:"push와 pull의 차이?",a:"push(텔레그램): 정해진 시각에 보냄 · 기다려야 받음 / pull(대시보드): 내가 열 때 조회 · 스케줄과 무관",e:"같은 함수·같은 DB를 봐 내용이 어긋나지 않음."},
  {c:11,q:"11장의 새 파일·함수?",a:"dashboard.py · _cached_* 5개 · packages.txt · read_watchlist_names() · _load_watchlist_df()",e:"requirements.txt에 streamlit 추가."},
  {c:11,q:"packages.txt의 역할?",a:"배포 서버에 한글 폰트(fonts-nanum) 설치",e:"없으면 그래프 한글이 □. 저장소에 올려 두기만 하면 Cloud가 읽음."},
  {c:11,q:"Streamlit 실행 모델은?",a:"새로고침·클릭마다 dashboard.py 전체를 맨 위부터 다시 실행",e:"서버는 계속 떠 있음. import 된 모듈(stock_utils.py)은 다시 읽지 않음."},
  {c:11,q:"로컬 실행 명령과 끄는 법?",a:"python -m streamlit run dashboard.py (localhost:8501) / Ctrl+C",e:"처음 Email: 에서 Enter. 창만 닫으면 서버가 남아 포트가 8502·8503."},
  {c:11,q:"Secrets 다리란?",a:"dashboard.py 맨 위 try~except 5줄: st.secrets → os.environ.setdefault",e:"배포 서버 Secrets는 st.secrets로만 오고, stock_utils는 import 때 os.environ만 읽으므로 import 전에 옮김."},
  {c:11,q:"@st.cache_data(ttl=…)의 ttl 값은?",a:"현재가·분봉 1m / 히스토리·관심종목·종목명 5m",e:"같은 인자면 ttl 동안 함수를 다시 실행하지 않고 기억값 반환(종목마다 따로)."},
  {c:11,q:"캐싱 래퍼를 dashboard.py에 둔 이유는?",a:"stock_utils.py는 텔레그램·Actions도 쓰므로 streamlit을 설치하게 하지 않으려고",e:""},
  {c:11,q:"새로고침 버튼 코드 순서와 이유?",a:"_cached_*.clear() → st.rerun()",e:"rerun은 캐시를 안 비움 · rerun은 ‘여기서 멈추고 처음부터’라 뒤의 clear는 실행 안 됨."},
  {c:11,q:"F5 vs 🔄 vs 5분 후 F5 — 📋 줄이 찍히는가?",a:"F5 안 찍힘(캐시 기억) · 🔄 찍힘(.clear 후 rerun) · 5분 후 F5 찍힘(ttl 만료)",e:"캐시는 브라우저가 아니라 서버에 있어 새 탭에서도 같음."},
  {c:11,q:"Reboot app이 필요한 세 경우?",a:"① Deploy 뒤 Secrets 넣거나 고침 ② 그래프 한글 □ ③ packages.txt·requirements.txt 수정 후 그대로",e:"Manage app → ⋮ → Reboot app. F5·🔄로는 안 풀림."},
  {c:11,q:"Secrets 미반영의 화면 신호 두 가지?",a:"문구 끝 「(종가 히스토리 누적 전)」 · x축에 날짜 없이 시각·「현재」만",e:"에러 화면은 안 뜸 → Manage app 로그 ❌ 확인."},
  {c:11,q:"왜 Streamlit은 실패해도 에러가 안 나는가?",a:"load_price_history()가 except에서 ❌ 로그만 남기고 {}를 돌려줘서",e:"같은 except가 장점(안 죽음)이자 함정(실패를 못 알아챔)."},
  {c:11,q:"종목 카드에서 HTML을 쓰려면? 종목명은?",a:"st.markdown(…, unsafe_allow_html=True) / html.escape()로 감쌈",e:"‘S&T모티브’의 &."},
  {c:11,q:"상승·하락·보합의 색 기호는?",a:"▲ #ff2b2b 빨강 / ▼ #09ab3b 초록 / ▫ #888888",e:"st.metric 기본색은 반대 + 배치 조정 불가라 안 씀."},
  {c:11,q:"st.empty()와 trend_shown의 쓰임?",a:"제목 아래 추이 문구 자리를 잡아 두고 첫 성공 종목에서만 채움",e:"루프 안 st.markdown은 🔄 버튼 아래에 붙음."},
  {c:11,q:"네이버 조회 실패 시 폴백은?",a:"이름은 watchlist_names.get(code, code), 그래프는 DB 종가 / 둘 다 없으면 경고 후 continue",e:"폴백 = 차선책."},
  {c:11,q:"문구 「최근 N일」과 점 개수가 같은 이유?",a:"dedupe_daily_closes()를 문구와 build_price_chart() 모두에서 씀",e:""},
  {c:11,q:"dashboard.py가 stock_utils에서 가져오는 함수 9개 중 새로 생긴 것은?",a:"read_watchlist_names()",e:"나머지 8개는 기존 — 9장 공용 모듈 덕분."},
  {c:11,q:"배포 순서 핵심?",a:"덮어쓰기 → 로컬 실행 → Commit·Sync(배포보다 먼저) → share.streamlit.io Create app → Secrets 4줄 → Save → Deploy",e:"Main file path = dashboard.py. Secrets를 Deploy 전에 넣으면 Reboot 불필요."},
  {c:11,q:"Streamlit Secrets 형식은?",a:"TOML — TELEGRAM_BOT_TOKEN = \"…\" (등호 앞뒤 공백, 곧은 따옴표)",e:"둥근 따옴표면 Save 안 눌림."},
  {c:11,q:"토큰이 놓이는 세 곳?",a:".env(2장) · GitHub Secrets(10장) · Streamlit Secrets(11장)",e:"하나라도 빠지면 그 경로만 조용히 죽음."},
  {c:11,q:"토큰 노출 시 대응?",a:"무효화 → 재발급 → 세 곳 반영 + Reboot app",e:"지우거나 커밋을 되돌려도 이력엔 남음."},
  {c:11,q:"폰에서 ‘You do not have access…’가 뜨면?",a:"private 권한 문제 → Share → Make this app public",e:"public 저장소는 로그인 없이 열림."},
  {c:11,q:"11장 검증 원칙?",a:"「에러가 없다」≠「정상이다」 — 보여야 할 것이 보이는가(날짜 점·종가 기록)",e:"제출물: 배포 화면(주소창) + GitHub의 dashboard.py·packages.txt 화면."},

  // ── 12장 정상 흐름 코드로 되짚기 ──
  {c:12,q:"12장의 성격과 시험 범위는?",a:"새 기능 없는 되짚기 · 기말은 7~12장 (12장 포함)",e:"자료는 「정상 흐름 코드」 PDF."},
  {c:12,q:"정상 흐름 코드에서 걷어낸 것은?",a:"try/except · 재시도·sleep · 응답 코드 검사 · 대체 경로 · 설정 누락 검사 · 실패 세기와 exit(1) · 주석",e:"11장 완성본에서 예외 처리를 걷어낸 335줄."},
  {c:12,q:"정상 흐름 코드에서 남겨 둔 정상 분기 세 가지는?",a:"주말·공휴일 건너뜀 · 장중이면 종가 미기록 · 장 시작 전 오늘 분봉 없음",e:"오류가 아니라 ‘시각에 따라 당연히 달라지는 일’. is_trading_day, info[\"is_open\"]."},
  {c:12,q:"정상 흐름 코드에서 빠진 함수 하나는?",a:"read_watchlist_names()",e:"현재가 조회에 실패했을 때 종목명을 보여 주는 데만 쓰임."},
  {c:12,q:"읽는 순서 ① ~ ⑤ 파일은?",a:"①telebot ②collect_daily_close ③notify_stock_price ④dashboard ⑤stock_utils",e:"파일마다 22 / 50 / 71 / 182 / 335줄."},
  {c:12,q:"① telebot.py는 언제 무엇을 하는가?",a:"처음 한 번, 봇에 말을 건 뒤 돌려 chat id를 알아낸다",e:"getUpdates 호출. 알아낸 chat id를 .env/Secrets에 넣어야 ③이 메시지를 보낸다."},
  {c:12,q:"② collect_daily_close.py는 언제 무엇을 하는가?",a:"평일 20:15, 종가를 Turso DB에 쌓는다",e:"애프터마켓 마감(20:00) 뒤. 장중(is_open)이면 기록하지 않음."},
  {c:12,q:"③ notify_stock_price.py는 언제 무엇을 하는가?",a:"평일 10:05·12:05·14:05, 현재가와 그래프를 텔레그램으로",e:"주말·공휴일은 건너뜀."},
  {c:12,q:"④ dashboard.py는 언제 무엇을 하는가?",a:"아무 때나 브라우저에서 같은 내용을 본다 (Streamlit)",e:"사람이 연다. 캐시 ttl 1m/5m."},
  {c:12,q:"⑤ stock_utils.py가 따로 있는 이유는?",a:"②③④가 같은 함수·같은 DB를 함께 쓰기 때문 (9장 모듈화 효과)",e:"②가 쌓은 종가를 ③과 ④가 읽어 그래프를 그린다."},
  {c:12,q:"한국 시각 20:15를 GitHub Actions cron으로 쓰면?",a:"15 11 * * 1-5",e:"cron은 UTC 기준, 1-5 = 월~금."},
  {c:12,q:".env에 넣는 값 네 가지는?",a:"TELEGRAM_BOT_TOKEN · TELEGRAM_CHAT_ID · TURSO_DATABASE_URL · TURSO_AUTH_TOKEN",e:"깃허브에 올리면 안 됨. 같은 값을 GitHub Secrets(와 Streamlit Secrets)에 등록."},
  {c:12,q:"1~4장에서 눈에 보인 것은?",a:"1 저장소에 코드 · 2 폰에 봇 메시지 · 3 삼성전자 현재가 · 4 (화면 없음) 파이썬 문법",e:"Git·GitHub / 텔레그램 봇 / 네이버 API."},
  {c:12,q:"5~8장에서 눈에 보인 것은?",a:"5 첫 그래프 · 6 관심종목 전부 현재가 · 7 그래프가 사진으로 · 8 종가가 DB에 쌓임",e:"pandas·matplotlib / watchlist.csv / sendPhoto·BytesIO / Turso·SQL."},
  {c:12,q:"9~12장에서 눈에 보인 것은?",a:"9 그래프 왼쪽 채움 · 10 알림 자동 도착 · 11 웹 대시보드 · 12 335줄 한 번에 읽힘",e:"공용 모듈 / GitHub Actions·Secrets·종료 코드 / Streamlit(pull)."},
  {c:12,q:"함수 ↔ 장: send_telegram_message · fetch_naver_current_price · read_watchlist는?",a:"2장 · 3장 · 6장",e:""},
  {c:12,q:"함수 ↔ 장: build_price_chart · update_price_history · load_price_history · is_trading_day는?",a:"7장 · 8장 · 9장 · 10장",e:"dashboard.py는 11장."},
  {c:12,q:"8장 DB가 붙은 이유 / 11장 대시보드가 붙은 이유는?",a:"7장 그래프의 빈 왼쪽 때문 / 10장 스케줄(push)의 한계 때문",e:"필요할 때마다 하나씩 붙은 결과."},
  {c:12,q:"9장까지와 10장부터의 경계는?",a:"「만들기」 vs 「실제로 돌아가게 하기」",e:"학기 설계의 가장 중요한 경계."},
  {c:12,q:"10장에서 초록 ✓를 그냥 믿으면 안 되는 이유는?",a:"전송을 못 해도 종료 코드 0으로 끝날 수 있어서",e:"그래서 실패 수를 세어 exit(1)로 끝내게 했다."},
  {c:12,q:"schedule(스케줄 실행)의 한계와 대응은?",a:"best-effort — 제때 안 뜨거나 건너뜀 → push를 못 믿어 pull(대시보드) 추가",e:""},
  {c:12,q:"「에러가 없다」와 「정상이다」가 다른 예는?",a:"DB 연결 실패 시 예외를 잡아 빈 사전 {}을 돌려줘 에러 없이 빈 화면",e:"11장 load_price_history()."},
  {c:12,q:"구현 방식과 목적의 예는?",a:"방식: 텔레그램·Actions 스케줄·cron 시각 / 목적: 원하는 시점에 데이터를 확인한다",e:"방식 = 어떻게, 목적 = 왜. 막히면 목적을 다시 읽는다."},
  {c:12,q:"대시보드를 만든 판단의 성격은?",a:"도구를 바꾼 게 아니라 목적을 다시 본 엔지니어링 판단",e:"cron 옮기기·Run workflow는 ‘어떻게 고칠까’, 대시보드는 ‘무엇을 하려던 거였지’."},
  {c:12,q:"한 학기의 결론은?",a:"기능을 만드는 것과 그 기능이 실제로 동작하게 유지하는 것은 다른 일",e:"막힘의 대부분은 문법이 아니라 ‘계속 돌아가게 하는 일’."},
  {c:12,q:"‘계속 돌아가게 하는 일’의 사례 네 가지는?",a:"스케줄 안 뜸(10장) · 토큰·Secrets 누락 · 서버 한글 글꼴(11장 packages.txt) · try/except가 실패를 삼킴",e:"걷어낸 줄들이 바로 이런 줄."},
  {c:12,q:"자동 실행만 끄고 켜는 방법은?",a:"Actions 탭 → 워크플로 → ⋯ → Disable workflow / Enable workflow",e:"저장소를 지우면 코드도 사라진다."},
  {c:12,q:"12장 제출물은?",a:"GitHub 저장소 화면(커밋 이력) + 회고 5~10줄",e:"회고는 자기가 읽으려고 쓰는 것."}
];
