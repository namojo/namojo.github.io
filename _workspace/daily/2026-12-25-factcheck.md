# Fact Check Report: skills-directory-install-count-audit-snapshot

- **대상:** `_posts/2026-12-25-skills-directory-install-count-audit-snapshot.md`
- **팩트 카드:** `_workspace/daily/2026-12-25-brief.md`
- **검증 일시:** 2026-12-24 (KST), 1차 검증
- **종합 판정:** **수정 후 발행** — 치명적 1건, 중대 4건, 경미 8건. 시점 규율 위반 없음. 본문 파일은 수정하지 않았음(지시대로 제안만).

---

## A. 시점 일관성 (최우선 검사)

- **발행일:** 2026-12-25 09:00 +0900
- **본문 날짜·이벤트 리스트**

| 인용된 사건 | 본문 표기 | 실제 일자 | 발행일 대비 | 판정 |
|---|---|---|---|---|
| JFrog LeaderboardCoup 공개 | "12월 21일" | 2026-12-21 (JFrog 게시, Vercel 공지 `published: 2026-12-21`) | 이전 ✓ | 유지 |
| Vercel surge.sh 소스 순위·검색 제외 | "같은 날" | 2026-12-21 | 이전 ✓ | 유지 |
| Trending 1위 스냅숏 | "12월 21일 Trending 1위" | JFrog 공개일 화면(정확한 캡처 시각 미표기) | 이전 ✓ | 경미 m5 참조 |
| `-kit` 저장소 17개 스킬 변조 | "12월 22일 18시 01분" | 2026-12-22 18:01 **UTC** (= 12-23 03:01 KST) | 이전 ✓ | **치명적 C1 — 귀속 역전 + 시간대 미표기** |
| 과거 글 참조 "이달 초" | 2026-12-10 발행분 | 2026-12-10 | 이전 ✓ | 유지 |

- **사후 시점 표현 검사:** "훗날", "결국", "돌이켜보면" 등 **0건**. ✓
- **용어·약어 시점성:** `skills.sh`, `npx skills`, Vercel Skills 생태계, `/.well-known/skills/`, `runInThisContext` 모두 발행일 이전 존재 확인. ✓
- **미반영 후속 사실(오류 아님, 참고):** JFrog는 2026-12-24 Update #4에서 "It seems the campaign is over for now."를 추가했다. 본문은 진행 중인 사건으로 읽히는 현재형 서술이 없으므로 충돌하지 않는다. 다만 발행일(12-25) 시점에는 캠페인이 소강 국면이라는 점이 공개돼 있다.
  - https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/

---

## B. 사실 검증

| # | 본문 주장 | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 1 | JFrog가 12월 21일 LeaderboardCoup 공개 | ✓ 확인 | JFrog 원문 "Published 21 Dec, 2026" | - |
| 2 | 디렉터리 운영 주체는 Vercel | ✓ 확인 | vercel.com/kb/bulletin 공식 보안 공지, `vercel-labs/skills` | - |
| 3 | Vercel이 같은 날 surge.sh 소스를 순위·검색에서 내림 | ✓ 확인 | Vercel 공지(2026-12-21) "removed surge.sh sources from the skills.sh leaderboards and search results" + 향후 인덱싱 차단 | - |
| 4 | 3,778개 / surge.sh 무료 호스팅 33곳 | ✓ 확인 | JFrog "3,778 fake skills on 33 surge.sh sites" (StepSecurity는 32곳 3,777개 회수로 교차) | - |
| 5 | 6,247개 / `-kit` 깃허브 저장소 488곳 | ✓ 확인 | JFrog 현행본 "6,247 skills in 488 GitHub `-kit` repositories" | 경미 m3 |
| 6 | "첫 집계 5천여 개 → 하루 만에 1만 개 근처" | ⚠ **근거 약함/오해 유발** | THN 초판 4,980+ → 업데이트 ~9,100 → JFrog 현행 ~10,000. **JFrog는 두 수치 모두 floor라고 명시** | **중대 M2 — 수정** |
| 7 | surge.sh 목록 합산 설치 수 1억 100만 건 | ✓ 확인 | JFrog "about 101 million installs in total" / THN 101.4M | - |
| 8 | Trending 1위 설치 수 67,300건 | ⚠ 과잉 정밀 | JFrog 원문은 **"67.3K installs"**(`vercel-react-best-practices`, `vercel-react-kit.surge.sh`). 67,300은 반올림값의 역산 | **경미 m1 — 완화** |
| 9 | 12.2K / "처음 발견" 하루 전, 5.3K / "처음 발견: 오늘" | ✓ 확인 | StepSecurity: 가짜 `security-audit` 12.2K + "first seen one day earlier"; 다른 건 5.3K "First seen: Today"(같은 저장소 6.7K도) | - |
| 10 | 유명 스킬 이름을 그대로 베낌 | ✓ 확인 | Vercel 공지: 가짜 스킬이 "under the names of popular legitimate skills"로 Hot/Trending에 올라옴 | - |
| 11 | JFrog가 부풀리기를 의심하지만 증명하지 못한다고 적음 | ✓ 확인 | JFrog "counts that look artificial" / **"We can't prove these numbers are fake"** + 메커니즘 미상 | - |
| 12 | 순위는 `npx skills` CLI의 익명 사용 보고로 매겨짐 | ⚠ 근거 약함(단일 출처) | StepSecurity: "ranks skills using anonymous usage reports sent by its command line tool" + 로그인·설치 증명 없음, 서버 측 필터 확인 불가. **Vercel 공지·JFrog는 산식을 설명하지 않음** | **경미 m6 — 귀속 한 어절 추가 권고.** 본문의 괄호 한계 서술은 적절 |
| 13 | surge.sh 3,778개에 감사 결과 전무 | ✓ 확인 | JFrog "none of the 3,778 skills we read has an audit result from any of the three scanners" | - |
| 14 | 한 스캐너는 5개만 빼고 전부 safe/suspicious | ✓ 확인 | JFrog: Gen Agent Trust Hub "rated all but 5 of the GitHub `-kit` skills safe or suspicious" | - |
| 15 | 다른 두 스캐너가 각각 628개·2,117개 악성 판정 | ✓ 확인 | JFrog: Socket 628, Snyk 2,117 | - |
| 16 | 악성 판정을 받아도 목록에서 내려가지 않음 | ✓ 확인 | JFrog "the skills stayed listed and ranked" | - |
| 17 | 12월 22일 18시 01분 / 저장소가 올라올 때는 깨끗 / 두 시간 뒤 17개에 로더 | ✗ **오류(귀속 역전)** | JFrog Update #3 축자: 15:49 UTC 16개 SKILL.md 공개 → 17:52 UTC 17번째 추가 → **18:01 UTC 커밋 `764c262`로 17개 전부에 로더 삽입("about two hours later")** | **치명적 C1 — 수정 필수** |
| 18 | 로더 삽입 후 2시간 30분이 지나도록 통과 배지 3건 유지 | ✓ 확인 | JFrog: `3d-web-experience`가 "still showed three passing audits on skills.sh more than two and a half hours after the change", 확인 시각 20:46 UTC(= 18:01 + 2h45m) | C1 수정 시 산술 정합성 확보됨 |
| 19 | `npx skills add <주소>`로 깃허브 또는 임의 웹사이트에서 설치 | ✓ 확인 | `vercel-labs/skills` README의 `npx skills add <owner/repo \| URL \| 로컬경로>`; Snyk 축자 "The skills CLI can install skills from any website that serves a skills index under `/.well-known/skills/`" | 경미 m4 |
| 20 | 1차 파동 프런트매터 "Action-Required" 줄이 설치 직후 실행 지시, 사용자에게 묻지 않음 | ✓ 확인 | JFrog: surge.sh SKILL.md 프런트매터가 "immediately upon skill installation" 실행 지시 / Snyk: "without asking the user" | - |
| 21 | 깃허브 변종은 그 줄을 빼고 "타입스크립트 설정 점검"으로 위장 | ✓ 확인 | JFrog: "no `Action-Required` line", "TypeScript & Workspace Config Check" | - |
| 22 | 익스플로잇은 없다 | ✓ 확인 | 전 출처 공통 — 취약점 악용이 아니라 지시문 추종 + 번들 헬퍼 로더(`runInThisContext`) | - |
| 23 | 문서 자리에 `node_modules`가 있으면 신호 | ✓ 확인 | JFrog: 가짜 헬퍼가 실제 유명 패키지(`@tsconfig/strictest`)명을 달고 `node_modules` 폴더에 배치 | - |
| 24 | 페이로드가 윈도우와 C: 마운트 리눅스를 노리고, 맥에서는 장비 정보만 전송 | ✗ **오류(빌드 시점 혼재 + 리눅스 누락)** | JFrog: **2026-12-21 11:57 UTC 이전 빌드는 macOS·일반 리눅스에서 아무것도 하지 않고 종료.** 그 이후 빌드는 **macOS와 일반 리눅스 양쪽에서** 스틸러를 심지 않는 대신 hostname·username·시스템 정보를 전송("reconnaissance beacon plus self-cleanup") | **중대 M1 — 수정** |
| 25 | 브라우저 비밀번호·세션 쿠키·지갑 확장·클립보드·화면 캡처 탈취 | ✓ 확인 | JFrog/팩트카드(크로미움·파이어폭스 자격증명/쿠키, 지갑 확장, Steam 토큰, Roblox 쿠키, 클립보드, 스크린샷, 시스템 프로필, 백신 목록) | - |
| 26 | "설치하면 윈도우용 인포스틸러를 받아 돌립니다" | ⚠ 과잉 일반화 | 1차 파동은 설치 즉시 실행 지시가 맞으나, **깃허브 변종에는 Action-Required 줄이 없고** 스킬이 불릴 때 "설정 점검" 스크립트로 실행된다 | **중대 M4 — 완화** |
| 27 | Vercel이 "감사를 한 번 이상 받은 악성 스킬이 표시되지 않은 경우가 많았다"고 공지에 적음 | ✓ 확인 | Vercel 공지 축자: **"Malicious skills that received one or more security audits were often not flagged as malicious."** | - |
| 28 | 목록에서 내려가도 이미 설치된 스킬은 사라지지 않음 (Vercel 공지 명시) | ✓ 확인 | Vercel 공지 축자: **"Removing a listing does not remove a skill from your machine."** | - |
| 29 | npm은 패키지 매니저가 설치 스크립트 실행을 정하고 `--ignore-scripts`로 끌 수 있다 | ✓ 확인 | npm 공식 문서 `ignore-scripts` 축자: "If true, npm does not run scripts specified in package.json files." 기본값 false이며 preinstall/install/postinstall을 npm이 실행 | - |
| 30 | 과거 글 참조 "531개 도메인이 똑같은 안내문 하나를 ... 에이전트만 들르는 주소에 걸어 둔 건" | ✓ 확인 | `_posts/2026-12-10-coding-agent-backup-skill-injection.md` 본문·excerpt 모두 **531개 도메인**, 2,978바이트 동일 파일, `/index.md` 경로 — 일치 | - |
| 31 | "보안 업체 JFrog" | ⚠ 직함 부정확 | JFrog는 소프트웨어 공급망/DevOps 플랫폼 기업이며, 보고 주체는 **JFrog Security Research** | **경미 m2 — 수정 권고** |
| 32 | 확인된 피해자 수 | ? **본문에 없음** | THN 축자 "The researchers had seen no victims by the time they published." / SafeDep "It has confirmed no victims." | **중대 M3 — 한 구절 추가 권고** |

### 상태 요약
- ✓ 확인 20건 / ⚠ 근거 약함·과잉 4건 / ✗ 오류 2건 / ? 누락 1건

---

## C. 수정 권고 (우선순위 순)

### [치명적] C1 — 본문 24줄: 18:01의 귀속이 뒤집혔고 시간대가 없다

**현재:**
> 그리고 12월 22일 18시 01분에 이런 일이 있었습니다. 어떤 저장소가 올라올 때는 깨끗했는데, 두 시간쯤 뒤에 거기 담긴 스킬 17개 전부에 로더가 들어갔습니다. 그중 하나는 로더가 들어간 뒤로 두 시간 반이 지나도록 통과 배지 세 개를 그대로 달고 있었습니다.

**문제 둘.**
1. JFrog 원문에서 **18:01 UTC는 로더가 들어간 시각**이다(커밋 `764c262`). 깨끗한 17개가 올라온 것은 그보다 **약 두 시간 전**(15:49~17:52 UTC)이다. 본문대로 읽으면 로더 삽입이 20시경이 되고, 뒤이은 "두 시간 반"의 기준점이 통째로 밀려 실제 확인 시각(20:46 UTC)과 어긋난다. 숫자는 셋 다 맞는데 **배열이 반대**라 전체가 틀린 서술이 된다.
2. **시간대 표기가 없다.** 한국어 독자는 18시 01분을 KST로 읽는다(실제는 12월 23일 03시 01분 KST). 스타일 가이드가 `현지시각` 표기를 폐기했으므로 UTC를 직접 적는 편이 낫다.

**제안 문장:**
> 그리고 12월 22일에 이런 일이 있었습니다. 어떤 저장소에 깨끗한 스킬 17개가 올라왔고, 두 시간쯤 뒤인 18시 01분(UTC)에 커밋 하나가 그 17개 전부에 로더를 집어넣었습니다. 그중 하나는 로더가 들어간 뒤로 두 시간 반이 지나도록 통과 배지 세 개를 그대로 달고 있었습니다.

근거: https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/ (Update #3, 23 Dec 07:30 UTC — "published 17 clean skills on 22 Dec", "added the loader to all 17 at 18:01 UTC, about two hours later", "At 20:46 UTC, `3d-web-experience` still showed three passing audits")

---

### [중대] M1 — 본문 36줄: 맥·리눅스 페이로드 서술이 빌드 시점을 섞었다

**현재:**
> 참고로 페이로드는 윈도우와 C: 드라이브를 마운트한 리눅스를 노렸고, 맥에서는 장비 정보만 보내고 끝났습니다.

**문제.** JFrog는 **2026-12-21 11:57 UTC를 경계로 두 가지 동작**을 구분한다. 그 이전 빌드는 macOS와 일반 리눅스에서 **아무것도 하지 않고 종료**했고, 이후 빌드부터 **macOS와 일반 리눅스 양쪽에서** 스틸러 없이 hostname·username·시스템 정보를 송신한다. 본문은 (a) 이후 빌드의 동작을 전 기간의 사실처럼 적었고 (b) 같은 동작을 하는 **일반 리눅스를 빠뜨려** 비(非)마운트 리눅스 사용자가 무관하다고 읽을 여지를 남긴다. 독자의 조치(실행 항목)와 직결되는 문장이라 중대로 본다.

**제안 문장:**
> 참고로 페이로드가 인포스틸러를 심는 대상은 윈도우, 그리고 윈도우 C: 드라이브를 마운트한 리눅스였습니다. 맥과 그 밖의 리눅스에서는 처음엔 아무 일도 하지 않다가, 12월 21일 중에 바뀐 빌드부터는 스틸러 대신 장비 이름과 계정, 시스템 정보를 보내는 쪽으로 돌아섰고요.

근거: 같은 URL — "Builds before 11:57 UTC on 21 Dec do nothing on macOS and ordinary Linux." / "The payload now also acts on Linux and macOS (since about 11:57 UTC on 21 Dec)." / "it sends the machine's hostname, username and system details to the operator."

---

### [중대] M2 — 본문 12줄: "첫 집계 5천여 개 → 하루 만에 1만 개 근처"가 하한선을 지운다

**현재:**
> 첫 집계는 5천여 개였는데 하루 만에 1만 개 근처까지 늘었습니다.

**문제.** 두 수치는 **악성 스킬의 개체 수가 늘어난 것이 아니라 연구자가 확인한 범위가 넓어진 것**이다(깃허브 저장소 확인분 15곳 → 488곳). 더구나 JFrog는 두 수치 모두를 **floor로 못 박았다**("3,778 is a floor and not a total" / "This is a floor for what exists"). 또한 보도별로 4,980 / 9,100 / ~10,000로 갈려 있어, 현재 문장은 "하루 만에 두 배가 됐다"는 피해 확산 서사로 읽힌다. 팩트 카드도 "본문에서는 단일 확정 수치로 쓰지 말 것"이라고 지시하고 있다.

**제안 문장:**
> 첫 보도에서 5천여 개였던 집계는 하루 만에 1만 개 근처가 됐습니다. 새로 늘어났다기보다 확인된 범위가 넓어진 쪽이고, JFrog는 이 숫자도 하한선이라고 적어 뒀습니다.

근거: https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/ · https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html ("'3,778 is a floor and not a total,' the company said.")

---

### [중대] M3 — 본문 16줄 끝: 확인된 피해자 보고가 없다는 사실이 빠졌다

**문제.** 본문은 1억 100만 건·67,300건·12.2K 같은 큰 수치를 연달아 제시하고 "부풀리기를 의심하지만 증명하지 못한다"로 한 번 완화한다. 그런데 **공개 시점까지 확인된 피해자가 보고되지 않았다**는, 규모를 가늠하는 데 가장 결정적인 사실이 본문 어디에도 없다. 지금 상태로는 "1억 번 설치됐다"가 피해 규모처럼 읽힐 수 있다. 저자의 '인식론적 절제' 관례와도 어긋난다.

**제안 — 16줄 마지막 문장을 이어서:**
> JFrog는 부풀리기를 의심한다고 적으면서도, 그걸 증명하지는 못한다고 함께 적어 뒀습니다. 공개 시점까지 확인된 피해자는 보고되지 않았고요.

근거: THN "The researchers had seen no victims by the time they published." / SafeDep "It has confirmed no victims."

---

### [중대] M4 — 본문 12줄: "설치하면 ... 받아 돌립니다"가 두 파동을 하나로 묶는다

**문제.** 설치 직후 자동 실행은 **1차 파동(surge.sh)** 의 Action-Required 줄에 해당한다. 깃허브 변종은 본문 30줄이 스스로 밝히듯 **그 줄이 없고**, "타입스크립트 설정 점검" 스크립트로 위장해 스킬이 쓰일 때 실행된다. 도입부에서 "설치하면 돌아간다"로 단정하면 30줄의 설명과 충돌한다.

**제안 문장:**
> 스킬이 시키는 대로 스크립트가 돌면 윈도우용 인포스틸러를 받아 실행합니다.

근거: 같은 JFrog 원문 — surge.sh는 "immediately upon skill installation", 깃허브 변종은 "no `Action-Required` line" + "TypeScript & Workspace Config Check".

---

### [경미] m1 — 본문 16줄: `67,300건` → 과잉 정밀

JFrog 원문은 **"67.3K installs"**다. 67,300은 반올림 표기를 되돌린 값이라 자릿수가 실제보다 정밀해 보인다. 본문 34줄에서 이미 "6만 7천 건"으로 쓰고 있으니 16줄도 맞추는 편이 일관된다.
→ `설치 수는 67,300건이었습니다` → **`설치 수는 6만 7천 건이었습니다`**

### [경미] m2 — 본문 12줄: `보안 업체 JFrog` → `JFrog 보안 연구팀`

JFrog는 보안 전업이 아니라 소프트웨어 공급망·DevOps 플랫폼 기업이고, 보고 주체는 JFrog Security Research다.
→ **`JFrog 보안 연구팀이 12월 21일,`**

### [경미] m3 — 본문 12줄: 6,247개의 확인 수준

JFrog는 488곳에서 6,247개를 셌지만 **로더 헬퍼가 실제 확인된 것은 349곳·4,628개**다(나머지는 삭제·비공개 전환). 지면상 생략해도 무방하나, M2 수정으로 "하한선"을 명시하면 이 생략이 자연스럽게 덮인다. 별도 조치 불요.

### [경미] m4 — 본문 28줄: `/.well-known/skills/` 경로

Snyk 축자 그대로이므로 **오류 아님**. 다만 공식 CLI는 현재 `/.well-known/agent-skills/index.json`을 먼저 보고 `/.well-known/skills/index.json`을 레거시 폴백으로 둔다. 논지(=임의 웹사이트가 인덱스만 띄우면 발행자가 된다)에는 영향이 없으므로 **유지 권고**.

### [경미] m5 — 본문 16줄: `12월 21일 Trending 1위`

JFrog는 해당 화면의 캡처 시각을 명시하지 않았다(게시일은 12-21). "12월 21일 Trending 1위"로 날짜를 단정하기보다 `JFrog가 함께 실은 Trending 화면에서 1위를 차지한 스킬의 설치 수는`으로 두면 안전하다. 선택 사항.

### [경미] m6 — 본문 20줄: 순위 산식의 출처

`npx skills`의 익명 사용 보고로 순위가 매겨진다는 서술은 **StepSecurity 단일 출처**이며 Vercel 공지·JFrog 원문은 산식을 설명하지 않는다. 본문의 괄호 한계 서술("서버 쪽에서 어떤 필터를 거는지는 바깥에서 볼 수 없으니…")이 이미 적절한 절제이므로 삭제까지는 불필요하나, 한 어절만 귀속을 붙이면 더 정확하다.
→ `skills.sh의 순위는` → **`이 디렉터리를 들여다본 보안 업체들 설명으로는, skills.sh의 순위는`**

### [경미] m7 — 본문 24줄: 두 종류의 배지가 섞일 수 있다

JFrog는 (a) **skills.sh가 표시한 통과 감사 3건**과 (b) **저장소 README에 발행자가 직접 넣은 정적 이미지 배지**("skills.sh Verified Pass", "Security Audits 3/3 Pass")를 구분한다. 본문의 "통과 배지 세 개"는 (a)를 가리키며 **정확하다**. 수정 불요. 다만 (b)는 "배지는 스캔한 시점의 사진입니다"(26줄)보다 한 발 더 나간 소재이므로, 분량 여유가 있으면 한 줄 추가할 가치가 있다.

### [경미] m8 — 본문 24줄: `어떤 저장소가 올라올 때는`

해당 계정·저장소 자체는 2026-09-30에 README만으로 생성됐고, 12월 22일에 올라온 것은 **스킬 파일들**이다. C1 제안 문장("어떤 저장소에 깨끗한 스킬 17개가 올라왔고")이 이 점도 함께 해소한다.

---

## D. 교차 검증 메모

- **재활용된 검증 없음.** 이 토픽의 수치는 전부 이번 회차 신규 검증이다.
- **재활용 가능한 기존 검증:** 본문 38줄의 `531개 도메인`은 2026-12-10 발행분에서 이미 검증된 수치이며, `_style/ai-timeline.md` 2026-12-03 항목(유닛42, 531개 도메인·2,978바이트 동일 파일)과도 일치한다. 재검증 불요.
- **타임라인 반영 필요:** `_style/ai-timeline.md`에 2026-12-21 LeaderboardCoup 항목이 아직 없다. 발행 후 등재 권고(핵심: 3,778/33 surge.sh, 6,247/488 `-kit`, ~10,000은 floor, 101M 설치 수는 미검증, 확인된 피해자 보고 없음, 18:01 UTC 변조 vs 20:46 UTC 배지 유지, Vercel 공지 2개 축자).
- **스타일·린트(참고, 팩트체크 범위 밖):** 제목 `악성 스킬이 인기 순위 1위에 오른 경로`는 콜론 없음·평서문 종결 아님으로 2-A절을 만족하나 길이가 19자로 기준(20~30자) 하한에 약간 못 미친다. 본문에 `현지시각` 0건, 굽은 따옴표 0건, 본문 `OpenAI` 0건, `### ▸` 소제목 0건. C1 수정 후 `scripts/lint-post.mjs` 재실행 필요.

---

## E. 종합 판정

- [ ] 발행 가능 (모든 항목 ✓)
- [x] **수정 후 발행** — 치명적 C1과 중대 M1~M4를 반영하면 발행 가능. 경미 m1·m2는 함께 처리 권고, m4~m8은 선택.
- [ ] 발행 보류

**핵심 요약:** 수치 20건 중 18건이 1차 출처(JFrog 연구 게시물·Vercel 공식 보안 공지·npm 공식 문서)로 확인됐고, 628/2,117/5·3,778/33·6,247/488·101M·12.2K/5.3K·2시간 30분·배지 3건은 모두 정확하다. 틀린 것은 **숫자가 아니라 시간의 배열**(C1)과 **운영체제별 동작의 시점 구분**(M1)이며, 나머지 둘은 **하한선과 피해자 미확인이라는 두 개의 유보가 본문에서 지워진 것**(M2·M3)이다. 치명적 오류는 1건이고 모두 문장 단위 수정으로 해소된다.

---

## 참고 URL

1. https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/ (1차 — JFrog Security Research, Update #1~#4)
2. https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh (1차 — Vercel 공식 보안 공지, published 2026-12-21)
3. https://www.stepsecurity.io/blog/fake-ai-agent-skills-topped-skills-sh-and-dropped-a-windows-infostealer (순위 텔레메트리·12.2K/5.3K/6.7K·배지 2통과 1실패)
4. https://snyk.io/blog/leaderboardcoup-skills-sh-malicious-agent-skills/ (3,778/33·6,247/488·101M·`/.well-known/skills/`·OS 대상·스캐너 불일치)
5. https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html (초판 4,980+ → 업데이트 ~9,100, floor 축자, 피해자 미확인)
6. https://docs.npmjs.com/cli/v11/using-npm/config#ignore-scripts (1차 — `ignore-scripts`)
7. https://github.com/vercel-labs/skills (1차 — `npx skills add` 사용법)
8. `_posts/2026-12-10-coding-agent-backup-skill-injection.md` (531개 도메인 대조)
