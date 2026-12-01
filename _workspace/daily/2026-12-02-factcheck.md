# Fact Check Report: 2026-12-02-anthropic-lattice-quantum-two-axes

검증일: 2026-12-02 (KST) / 검증자: fact-checker

---

## A. 시점 일관성 (최우선 검사)

- **발행일(프런트매터):** 2026-12-02 09:00 +0900

| 인용된 사건·표현 | 본문 표기 | 실제 일자 | 발행일 대비 | 판정 |
|---|---|---|---|---|
| 앤트로픽 격자 논문 4편 공개 | "11월 30일" | 2026-11-30 (월) 밤, 미국 시각. X 게시 + GitHub | 이전 ✓ | **유지** (아래 주1) |
| CIRG 초기 평가 발표 | (날짜 미표기) | 2026-11-30 (cirg.org/statements/1/ 문서 날짜) | 이전 ✓ | 유지 |
| "어느 AI 연구소가 RSA를 깼다" 소문 | "발표 직전 주말에는" | 11-28(토) 개발자 게시 → 11-29(일) 머스크 증폭 | 이전 ✓ | **유지 — 정확** |
| 독일 BSI 반응 | "근거 없다고 정리했고" | 2026-11-30 (월) 로이터에 "검토 중" 입장 | 이전 ✓ (날짜는 맞음) | **내용 오류 → B-7 참조** |
| CIRG 사전 수령 | (본문 "미리 받아 본") | 2026-11-16 | 이전 ✓ | 유지 |
| 리만 가설 증명 주장 | "얼마 전 … 다룰 때도" | 이 블로그 2026-11-23 발행분 (사건 자체는 11-20) | 9일 전, 이전 ✓ | **유지 — 정확** |

**주1 (날짜 판정의 근거와 한계).** 공개는 미국 시각 **11월 30일 월요일 밤**이다 — CNBC(12/01 03:30 EST)가 "announced Monday", BleepingComputer가 "published four papers Monday night", The Hacker News(12/01)가 "announced yesterday", CIRG 성명 문서 날짜도 11-30. 즉 **"11월 30일"은 정확**하다. 다만 월요일 밤 미국 시각은 KST로는 12월 1일이므로, 일부 매체(MIT Tech Review·CNBC·Fortune·The Block URL)가 12월 1일로 적는 것도 틀린 게 아니다. 이 레포 관례는 '현지시각' 병기를 쓰지 않고 미국 날짜를 그대로 쓰는 것이므로(2026-10-13 개정) **현행 "11월 30일" 유지 권고**. 수정 불필요.

**사후 시점 표현 검사:** "훗날", "결국", "돌이켜보면" 등 **없음** ✓. 마지막 문단의 "소문은 며칠 만에 가라앉았고"는 12-02 시점에서 사실 서술로 성립(11-28~11-30 소동 → 발표 후 진정) ✓.

**용어·약어 시점성:** ML-KEM(FIPS 203, 2024-08) · ML-DSA(FIPS 204, 2024-08) · CIRG(2026-11 신설) · Lean 4 · formal-math 저장소 — 모두 발행일 시점에 존재 ✓.

**별건 혼동 검사 (지시사항 #2 — 중요):**
- **본문에 HAWK·클로드 미토스(Claude Mythos) 언급이 전혀 없다. 혼동 없음 ✓** (grep 확인).
- 다만 **팩트 카드(브리프)의 날짜가 틀렸다.** 브리프는 "11-28(별건): 클로드 미토스가 HAWK 공격법 발견"이라고 적었으나, 실제는 **2026-07-28** 앤트로픽 「Discovering cryptographic weaknesses」(Claude Mythos Preview, HAWK + 7라운드 축소 AES-128 'Möbius Bridge')이고, 보안뉴스 idx=144918 기사도 **2026-07-29**자다. HAWK는 그 공격으로 **2026-07-29 NIST 추가 서명 표준화에서 철회**됐다. 브리프의 "11-28"과 "2026-07"은 같은 사건이 두 줄로 중복 기재된 것 → **브리프 수정 권고**(이 글 발행과 무관하나 재사용 시 오염 위험).
- 11월 28일에 실제로 일어난 일은 HAWK가 아니라 **RSA-2048 소문의 발단**(개발자 게시)이다.

---

## B. 사실 검증

| # | 주장 (본문 줄) | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 1 | 논문 **네 편** 공개 (12줄) | ✓ 확인 | MIT TR: 283쪽 주논문 + 114·95·49쪽 동반 3편. CNBC·BleepingComputer·QCR 일치. GitHub README `lattices/`: "Main theorems of four lattice papers" | - |
| 2 | **"사내 미공개 클로드 모델"**이 찾아냄 (12줄) | ✓ 확인 | CNBC "an unreleased, internal version of Claude"; MIT TR "an internal research Claude model, not named"; BleepingComputer·HackerNews "unreleased Claude models". **모델명 비공개 맞음** | 경미: 출처는 복수형(models)·"미공개 클로드 모델들" — 단수 표기도 허용 범위 |
| 3 | ML-KEM·ML-DSA가 "**미국 표준으로 채택된 양자내성암호 두 개**" (12줄) | ⚠ 근거 약함(과도한 한정) | FIPS 203(ML-KEM)·204(ML-DSA) 맞음. 그러나 FIPS 205(SLH-DSA, 해시 기반)도 같은 날 표준화됐고 HQC도 선정됨 → "두 개"가 전부로 읽힘 | 완화 권고 (C-4) |
| 4 | "**점근적으로** 빠르게 푼다" (12줄) | ✓ 확인 | 논문 자체가 "galactic: the bounds … are asymptotic, and the algorithms are not practical for the parameter sets of ML-KEM and ML-DSA" | - |
| 5 | CIRG = **외부 암호학자 21명**의 검토 그룹, 결과를 미리 받아 봄 (18줄) | ✓ 확인 (일부 완화 필요) | MIT TR "newly formed panel of 21 experts"; BleepingComputer "21 prominent cryptographers… personal capacity, Stanford·MIT·EPFL·IBM Research"; 앤트로픽 엔지니어 Steve Weis가 **앤트로픽 소속 조직 아님**을 확인. 단 CIRG 성명 원문은 "On November 16th, Anthropic shared with **several of us**" — **21명 전원이 아니라 일부** | 경미 (C-5) |
| 6 | **"앤트로픽도 CIRG도 (키 증대·알고리즘 교체) 둘 다 필요 없다고 했습니다"** (18줄) | ✗ **오류** | CIRG 성명 원문: "We recommend that those adopting the current NIST standards **choose the highest security level each application can support**" + "we **strongly recommend that NIST and other bodies prioritize standardizing additional public-key cryptosystems based on diverse designs**" + 서로 다른 수학적 기반의 하이브리드 권고. **보안 수준을 올려 잡으라고 했고, 대안 알고리즘 표준화를 강하게 권고했다** — "둘 다 필요 없다"의 정반대에 가깝다. 앤트로픽 쪽도 "필요 없다"는 취지의 발언 미확인 | **치명적 — 수정 필수 (C-1)** |
| 7 | **"독일 BSI가 근거 없다고 정리했고, 앤트로픽 발표는 그 소동이 가라앉던 자리에 떨어졌죠"** (14줄) | ✗ **오류** | BSI 실제 입장(11-30, 로이터): "**Die Kryptografie-Experten des BSI prüfen die Angelegenheit intensiv**" — 집중 검토 중이며 **검토가 끝난 뒤에 입장을 밝히겠다**. 경고·기술문서·어드바이저리 **발표 없음**. 즉 '근거 없다고 정리'한 사실이 없다. 또한 BleepingComputer는 "**앤트로픽도 CIRG도 공개 전에 소문을 해명하지 않았다**"는 비판을 전한다 → 소동은 **가라앉던 중이 아니라 한창이었고**, 가라앉힌 것은 발표 자체 | **치명적 — 수정 필수 (C-2)** |
| 8 | 소문 내용이 "RSA를 깼다"이고 발표 직전 주말이었다 (14줄) | ✓ 확인 | 11-28(토) 개발자 Franz Bruckhoff 게시 → 11-29(일) 머스크 "I've heard this from a few people" → 11-30(월) 공개. **"발표 직전 주말" 정확**. 머스크 미언급은 사실관계상 문제 없음 | - |
| 9 | **알고리즘 비용이 조각 크기(n)에는 로그로, 쌓은 개수(k)에는 네제곱으로 붙는다** (28줄) | ⚠ **메커니즘 단순화 오류** | 논문의 양은 **2^O(k⁴ + k² log n)** — alphaXiv에 실린 논문 본문의 샘플링 랭크 `m* = ⌈(2n)^{Ck²} · 2^{Ck⁴}⌉`가 브리프의 식과 정확히 일치(지수 = Ck² log(2n) + Ck⁴). 즉 **n·k는 비용 자체가 아니라 '2의 거듭제곱의 지수'에 들어간다.** n 방향 실제 비용은 n^{O(k²)}(로그가 아니라 다항), k 방향은 2^{O(k⁴)}(네제곱이 아니라 네제곱의 지수). 현 문장을 글자 그대로 읽으면 "log n 대 k⁴" 비교가 되어 **뒤 문장의 '비용이 폭발한다'가 근거를 잃는다** | **치명적(메커니즘) — 수정 필수 (C-3)** |
| 10 | k가 작고 n이 클 때만 빠르다 / k를 쌓을수록 폭발 (28줄) | ✓ 확인 (지수 명시 조건부) | 논문: 랭크 k ≤ log^O(1) n 일 때 n에 대해 준다항. 방향성 자체는 정확 | C-3 적용 시 성립 |
| 11 | ML-KEM은 **n=256 고정**, 안전성은 **k를 2→3→4**로 (30줄) | ✓ 확인 | FIPS 203: R_q = Z_q[X]/(X²⁵⁶+1), q=3329, k=2/3/4 → ML-KEM-512/768/1024. 다수 2차 출처 교차 | - |
| 12 | **"ML-KEM과 ML-DSA는 … 쌓는 개수만 둘에서 셋, 넷으로 늘립니다"** (30줄) | ✗ 오류(부분) | **ML-DSA는 2·3·4가 아니다.** FIPS 204의 (k, ℓ)은 ML-DSA-44=(4,4), -65=(6,5), -87=(8,7). n=256 고정과 "k를 키운다"는 공통이지만 **숫자는 ML-KEM 전용** | 수정 권고 (C-6) |
| 13 | "ML-KEM-512, 768, 1024라는 이름이 … 쌓은 개수에 붙은 이름표" (30줄) | ✓ 확인 (더 정확히 가능) | 512=256×2, 768=256×3, 1024=256×4 — 비트 수가 아니라 **격자 차원(k·n)**. 취지 정확 | 선택적 보강 (C-7) |
| 14 | CIRG: **2의 1000제곱** 양자 연산으로도 ML-KEM-512 공격 비용에 한참 못 미친다 (32줄) | ✓ 확인 (원전) | CIRG 성명 각주 2: "even (say) 2^1000 quantum operations would be far below **its cost** for the smallest parameter sets (**ML-KEM-512 and ML-DSA-44**)". 자릿수·방향 모두 정확 | - |
| 15 | 내결함성 양자 컴퓨터가 아직 없다 (32줄) | ✓ 확인 | 논문이 fault-tolerant quantum computer를 전제. 상용 내결함성 기기 부재는 공지 사실 | - |
| 16 | **고전 공격은 개선 없음** (32줄) | ✓ 확인 (원전) | CIRG: "found **no improvement in classical (non-quantum) attacks** on any mainstream lattice cryptosystems of either flavor" | - |
| 17 | **비구조화 격자에도 개선 없음** (32줄) | ✓ 확인 (원전) | CIRG: 비구조화 격자 양자 공격 개선 없음 + 동반 3편은 "**meaningful evidence in support of** the post-quantum security of mainstream unstructured-lattice systems". MIT TR: worst-case 경도 기반 강화 | 선택적 보강 (C-8) |
| 18 | CIRG 권고의 논리 = **전환을 미루면 훨씬 적은 양자 자원으로 깨지는 지금 암호에 더 오래 기댄다** (34줄) | ✓ 확인 (원전, 거의 직역) | CIRG: "delaying the transition would prolong reliance on existing systems that can be broken with **far fewer quantum resources than this new attack requires**" | - |
| 19 | 하이브리드 키 교환 유지 / 교체 가능한 구조 (34줄) | ✓ 확인 (표현 미세 차이) | CIRG: "hybrids that combine schemes based on **different mathematical foundations**" + "designing **agile** systems so that individual schemes can be replaced quickly". 본문의 "기존 암호와 함께 거는"은 실무상 X25519+ML-KEM을 가리켜 성립하나 원문은 더 넓다 | 경미 (C-9) |
| 20 | 매개변수 집합 인벤토리 (34줄) | ⚠ 출처 밖(저자 실무 권고) | CIRG·앤트로픽 권고문에 '인벤토리' 항목은 없음. 본문이 CIRG에 귀속시키지 않고 "같이 챙길 것"으로 적어 문제 없음 | 유지 |
| 21 | **앤트로픽 자평: "구조화 격자에 대한 장기 신뢰를 낮췄다"** (18·36줄) | ✓ 확인 (직접 인용) | MIT TR 인용: Anthropic — "These results do, however, **lower our long-term confidence in structured lattices**" | - |
| 22 | **CIRG: 가까운 시일 안에 개선되리라 보는 편이 합리적** (36줄) | ✓ 확인 (원전, 직역) | CIRG 성명: "**It is reasonable to expect that the attack will be improved in the near future.**" | - |
| 23 | ML-KEM=키 교환, ML-DSA=서명, 둘 다 같은 구조화 격자 (36줄) | ✓ 확인 | FIPS 203 = KEM, FIPS 204 = 서명. 둘 다 2-거듭제곱 원분환 위 모듈 격자(MLWE/MSIS) | - |
| 24 | "대부분의 전환 로드맵도 이 둘로 **단일화**돼 있고요" (36줄) | ⚠ 근거 약함 | NSA CNSA 2.0은 전 등급 ML-KEM-1024 + ML-DSA-87로 수렴하나, **펌웨어·소프트웨어 서명에는 해시 기반 LMS/XMSS를 별도 허용**한다 → 서명이 완전히 단일화된 것은 아님 | 완화 권고 (C-10) |
| 25 | 논문이 **arXiv가 아니라 깃허브 formal-math**에 올라옴 (38줄) | ✓ 확인 | `anthropics/formal-math`의 `lattices/papers/` (PDF 직접 확인). arXiv 등재 없음 | - |
| 26 | **네 논문의 주요 정리가 Lean 4로 형식화** (38줄) | ✓ 확인 | README 표: `lattices/` — "Main theorems of four lattice papers", Lean v4.34.1 / Mathlib d13f23b7. MIT TR: 주요 정리 진술 132개 + 중간 190개 | - |
| 27 | **"증명에 구멍이 남아 있으면 빌드가 떨어지는 구조"** (38줄) | ✓ 확인 (경미 단서) | README CI 규정: `lake build` 성공 + **신뢰 기준 파일(`Challenge.lean` 등) 밖에 `sorry` 없음**. 단 `lattices/`는 현재 **수동 실행(workflow_dispatch) 검증**이고 Palomar 미제출(`formalization.yaml` 없음) | 선택적 단서 (C-11) |
| 28 | 형식화는 '정리가 참'만 보증, 위협 여부는 아님 (38줄) | ✓ 확인 | 앤트로픽 스스로 "형식 진술이 논문과 얼마나 충실히 대응하는지는 독자 판단"이라 적음. MIT TR·BleepingComputer 동일 취지 | **이 포스트의 가장 정확한 대목** |
| 29 | 리만 가설 증명 주장 글에서 비슷한 이야기 (38줄) | ✓ 확인 | 이 레포 `_posts/2026-11-23-riemann-lean-proof-verification.md` — 11-20 두 건(바킬/마술로 940쪽, 알푀게 Lean 전용)과 기계 검증. 9일 전이므로 "얼마 전" ✓, 날짜·'이 블로그' 미표기 관례 ✓ | - |
| 30 | 제목·excerpt 정합 | ✓ | 제목 "앤트로픽, 격자 암호 양자 알고리즘 공개" — 콜론 없음·명사형 종결·21자, 기사 헤드라인형 ✓. excerpt의 "더 빠르게 푼다"는 본문 "점근적으로"가 받아 줌 | - |

---

## C. 수정 권고 (우선순위 순)

### 1. [치명적] 18줄 — CIRG에 없는 평가를 귀속

**원문:**
> "그런데 이번에는 앤트로픽도, 결과를 미리 받아 본 외부 암호학자 21명의 검토 그룹(Cryptography Incident Review Group, CIRG)도 둘 다 필요 없다고 했습니다."

CIRG는 "둘 다 필요 없다"고 하지 않았다. **"애플리케이션이 감당할 수 있는 가장 높은 보안 수준을 고르라"**(= 키/매개변수를 올려 잡으라)고 했고, **"서로 다른 설계에 기반한 공개키 암호를 추가로 표준화하라고 강력히 권고"**(= 대안 알고리즘을 준비하라)했다. 현 문장은 출처의 권고를 반대로 요약한다.

**대안:**
> "그런데 이번에는 앤트로픽도, 결과를 미리 받아 본 외부 암호학자들의 검토 그룹(Cryptography Incident Review Group, CIRG. 암호학자 21명으로 구성됐습니다)도 지금 쓰는 표준을 급히 갈아엎을 일은 아니라고 했습니다. 그러면서 동시에 '구조화 격자에 대한 장기 신뢰는 낮아졌다'고 적었고요."

※ 앞의 "대응은 둘 중 하나예요. 키를 늘리거나, 알고리즘을 갈아엎거나." 틀을 유지하고 싶다면, CIRG가 실제로는 **"쓸 수 있는 가장 높은 보안 수준을 고르라"**고 한 점을 34줄 실무 항목에 한 줄 추가하는 편이 안전하다(현재 네 번째 항목으로 빠져 있음).

### 2. [치명적] 14줄 — BSI가 하지 않은 발표 + 뒤집힌 전개

**원문:**
> "독일 연방정보보안청(BSI)이 근거 없다고 정리했고, 앤트로픽 발표는 그 소동이 가라앉던 자리에 떨어졌죠."

BSI는 11월 30일 로이터에 "암호 전문가들이 사안을 집중적으로 검토 중이며 검토가 끝난 뒤 입장을 밝히겠다"고만 했다. 경고문·기술문서·어드바이저리를 낸 적이 없다. 또 공개 전까지 앤트로픽도 CIRG도 소문을 해명하지 않았다는 비판이 보도됐으므로, 소동은 **가라앉던 중이 아니라 한창이었다**.

**대안:**
> "근거로 제시된 것은 아무것도 없었는데도 소문은 커졌고, 독일 연방정보보안청(BSI)은 암호 전문가들이 사안을 집중적으로 검토하고 있다는 말만 내놨습니다. 앤트로픽 발표는 그 소동이 한창이던 자리에 떨어졌죠."

### 3. [치명적·메커니즘] 28줄 — 비용식의 '지수'가 빠져 폭발 근거가 사라짐

**원문:**
> "앤트로픽 알고리즘의 비용은 이 두 축에 전혀 다르게 붙습니다. 조각 크기 쪽에는 로그로 붙고, 쌓은 개수 쪽에는 네제곱으로 붙어요. 조각이 아주 크고 적게 쌓은 격자에서는 빠르지만, 많이 쌓을수록 비용이 폭발한다는 뜻입니다."

실제 양은 **2의 거듭제곱**이고, 그 **지수**가 (쌓은 개수)⁴ + (쌓은 개수)² × log(조각 크기)다. 글자 그대로 읽으면 "log n 대 k⁴"가 되어 둘 다 완만한 증가가 되고, 바로 뒤의 "비용이 폭발한다"가 근거를 잃는다. **"지수에"** 한 마디가 들어가면 수식과 정확히 일치하고 폭발 주장도 성립한다.

**대안:**
> "앤트로픽 알고리즘의 비용은 이 두 축에 전혀 다르게 붙습니다. 비용은 2를 몇 번 곱하느냐 꼴로 적히는데, 그 횟수에 조각 크기는 로그로만 들어가고 쌓은 개수는 네제곱으로 들어가요. 조각이 아주 크고 적게 쌓은 격자에서는 거의 다항식 수준까지 내려오지만, 한 겹 더 쌓을 때마다 2를 곱하는 횟수가 네제곱으로 불어나 비용이 폭발한다는 뜻입니다."

※ 수식 자체는 검증 완료: `m* = ⌈(2n)^{Ck²} · 2^{Ck⁴}⌉` (지수 = Ck²·log(2n) + Ck⁴ = O(k⁴ + k² log n)). k = 모듈 랭크, n = 고리 차수(2-거듭제곱 원분환 Z[x]/(xⁿ+1)) — **브리프 표기 그대로 정확**. 본문에 수식을 노출할 필요는 없다.

### 4. [경미] 12줄 — "두 개"가 전부로 읽힘

**원문:** "미국 표준으로 채택된 양자내성암호 두 개, ML-KEM과 ML-DSA가"
**대안:** "미국 표준으로 채택된 양자내성암호 가운데 격자를 쓰는 둘, ML-KEM과 ML-DSA가"
(해시 기반 SLH-DSA도 같은 시기 표준이 됐고 코드 기반 HQC도 선정돼 있어, 격자 계열로 한정해 주는 편이 정확하다. 이 수정은 36줄의 '한꺼번에 온다' 논지와도 아귀가 맞는다 — 격자 밖 대안이 존재한다는 사실이 그 문단의 긴장을 오히려 선명하게 한다.)

### 5. [경미] 18줄 — "21명이 미리 받아 봤다"는 과장

CIRG 성명 원문은 "11월 16일 앤트로픽이 **우리 중 몇 사람에게** 공유했다"이다. 21명 전원이 사전 수령한 것은 아니다. C-1 대안 문장은 이 점을 이미 반영했다("결과를 미리 받아 본 외부 암호학자들의 검토 그룹 … 암호학자 21명으로 구성됐습니다").

### 6. [경미] 30줄 — 2·3·4는 ML-KEM만의 숫자

**원문:** "그리고 ML-KEM과 ML-DSA는 정확히 후자로 설계돼 있습니다. 조각 크기를 256으로 고정해 두고, 안전성을 올릴 때는 쌓는 개수만 둘에서 셋, 넷으로 늘립니다."
ML-DSA는 (4,4) → (6,5) → (8,7)이다. n=256 고정과 "쌓는 개수를 늘린다"는 공통이지만 숫자가 다르다.
**대안:** "그리고 ML-KEM과 ML-DSA는 정확히 후자로 설계돼 있습니다. 둘 다 조각 크기를 256으로 고정해 두고, 안전성을 올릴 때는 쌓는 개수를 늘립니다. ML-KEM이라면 둘에서 셋, 넷이죠."

### 7. [경미·선택] 30줄 — 이름표 설명을 한 번 더 못 박기

"비트 수처럼 보이지만 실제로는 쌓은 개수에 붙은 이름표에 가깝습니다" 뒤에 "256 곱하기 둘이 512, 셋이 768, 넷이 1024예요"를 붙이면 독자가 직접 검산할 수 있다. 사실관계도 정확하다(512/768/1024 = 격자 차원 k·n).

### 8. [경미·선택] 32줄 — 동반 논문의 방향을 한 마디로

"규칙적인 구조를 쓰지 않는 일반 격자에도 개선이 없었습니다"는 정확하다. 다만 동반 3편은 **비구조화 격자의 양자내성 근거를 오히려 보강**했다는 것이 CIRG 평가이므로, "개선이 없었고, 오히려 그쪽 안전성 근거는 조금 더 단단해졌습니다" 정도로 한 마디 덧붙이면 36줄의 '한꺼번에 온다' 가정에 출구를 하나 보여 줄 수 있다. 필수는 아니다.

### 9. [경미] 34줄 — 하이브리드의 범위

CIRG 원문은 "서로 다른 수학적 기반에 선 방식들을 결합한 하이브리드"다. "기존 암호와 함께 거는"은 실무의 X25519+ML-KEM을 정확히 가리키므로 틀리지 않으나, 엄밀히는 더 넓다. 바꾸지 않아도 무방.

### 10. [경미] 36줄 — "단일화" 완화

**원문:** "대부분의 전환 로드맵도 이 둘로 단일화돼 있고요."
NSA CNSA 2.0은 전 등급을 ML-KEM-1024 + ML-DSA-87로 수렴시키지만, 펌웨어·소프트웨어 서명에는 해시 기반 LMS/XMSS를 따로 허용한다.
**대안:** "대부분의 전환 로드맵도 사실상 이 둘을 중심으로 짜여 있고요."

### 11. [경미·선택] 38줄 — Lean CI의 단서

"증명에 구멍이 남아 있으면 빌드가 떨어지는 구조예요"는 저장소 CI 규정(신뢰 기준 파일 밖 `sorry` 금지 + `lake build` 성공)과 일치한다. 다만 `lattices/`는 현재 자동 CI가 아니라 **수동 실행으로만 검증**되고 외부 수용 검사(Palomar)에는 제출되지 않았다. 본문이 이미 "정리가 참인지는 기계가 확인해 주지만 위협인지까지는 아니다"로 수위를 잡고 있어 추가 서술 없이 넘어가도 되지만, 굳이 한 겹 더 조인다면 "앤트로픽이 돌려 본 빌드 기준으로"를 넣을 수 있다.

### 12. [브리프 수정] `_workspace/daily/2026-12-02-brief.md`

- "**11-28(별건): 클로드 미토스 / HAWK**" → 실제는 **2026-07-28** 앤트로픽 공개(보안뉴스 보도 07-29), HAWK는 07-29 NIST 추가 서명 표준화에서 철회. 브리프의 "2026-07(별건)" 줄과 **동일 사건**이므로 한 줄로 합칠 것. 11월 28일에 있었던 일은 RSA 소문의 발단이다.
- "소문 소동: 머스크가 … 가담 → **독일 BSI가 '근거 없음' 반박**" → BSI는 반박한 적이 없다. "BSI가 '집중 검토 중'이라고만 밝힘, 어떤 어드바이저리도 내지 않음"으로 교정. 이 줄이 본문 오류 C-2의 발원지다.
- "상수도 금지적: 랭크 1,024에서 class-state 사본 약 **2^840** 필요" → 이번 검증에서 **확인하지 못했다**(논문 요약 페이지·보도 어디에도 없음). 본문은 쓰지 않았으니 발행에는 지장이 없으나, 재사용 전 원 논문 확인 필요. 대신 확인된 galactic 수치는 **"ML-KEM-512에서 일부 가우시안 샘플링 호출이 2^10400을 넘는 정수 격자 랭크를 요구한다"**(논문)이다.

---

## D. 종합 판정

- [ ] 발행 가능
- [x] **수정 후 발행** — C-1·C-2·C-3 세 건을 고치면 발행 가능
- [ ] 발행 보류

**요약.** 시점 규율 위반 없음(11월 30일·발표 직전 주말·11월 23일 자기 글 참조 전부 정확). 별건(HAWK·클로드 미토스)과의 혼동도 본문에는 없다. 핵심 수치는 원전 대조에서 모두 살아남았다 — **2^1000 / ML-KEM-512·ML-DSA-44 / n=256 고정, k=2·3·4 / 2^O(k⁴ + k² log n) / 고전 공격 개선 없음 / 비구조화 격자 개선 없음 / "장기 신뢰를 낮춘다" 직접 인용 / "가까운 시일 안에 개선되리라 보는 편이 합리적" / Lean 4 `sorry` 없는 빌드**. 이 글의 중심 논지인 '두 축' 프레임 자체는 논문과 CIRG 평가가 그대로 떠받친다.

고칠 곳은 셋이다. (1) **CIRG가 "키 증대도 알고리즘 교체도 필요 없다"고 했다는 서술** — 실제로는 "쓸 수 있는 가장 높은 보안 수준을 고르라", "대안 알고리즘 표준화를 서두르라"고 했으므로 출처를 거의 반대로 요약했다. (2) **BSI가 '근거 없다'고 정리했다는 서술** — BSI는 "집중 검토 중"이라고만 했고, 소동도 발표 전에 가라앉지 않았다. (3) **비용식에서 '지수'가 빠진 것** — 한 마디 차이지만, 빠진 채로는 글 자신의 '비용 폭발' 주장이 성립하지 않는다. 나머지(ML-DSA의 4·6·8, "표준 두 개", "21명이 미리 받아 봤다", "단일화")는 완화·한정 수준의 경미 지적이다.

---

## 참고 출처

- CIRG, "Initial Assessment of Anthropic's Findings on Lattice Cryptography" (2026-11-30) — https://cirg.org/statements/1/ **(원전)**
- `anthropics/formal-math` README 및 `lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf` — https://github.com/anthropics/formal-math **(원전)**
- 주논문 초록·러닝타임 — https://www.alphaxiv.org/abs/2611.quantum-algorithms-module-lattices
- CNBC (2026-12-01) — https://www.cnbc.com/2026/12/01/anthropic-ai-math-security-shortcut.html
- MIT Technology Review (2026-12-01) — https://www.technologyreview.com/2026/12/01/1150237/anthropics-bombshell-cryptography-breakthrough-is-kind-of-fine-actually/
- BleepingComputer (2026-12-01) — https://www.bleepingcomputer.com/news/security/anthropic-cryptography-disclosure-draws-backlash-after-rsa-panic/
- The Hacker News (2026-12) — https://thehackernews.com/2026/12/anthropics-ai-discovers-new-attack-on.html
- Quantum Computing Report — https://quantumcomputingreport.com/anthropic-publishes-ai-discovered-quasi-polynomial-quantum-algorithm-for-structured-lattices/
- Fortune (2026-12-01) — https://fortune.com/2026/12/01/elon-musk-rsa-encryption-rumor-anthropic-claude-post-quantum-lattice-cryptography/
- BSI 입장 보도 — https://securityaffairs.com/204348/hacking/bsi-reviews-unproven-rsa-2048-cracking-claim.html , https://www.netz-trends.de/rsa-2048-bsi-pruefung-november-2026/
- 별건(HAWK, 2026-07-28) — https://www.anthropic.com/research/discovering-cryptographic-weaknesses , https://hawk-sign.info/ , 보안뉴스 2026-07-29 https://www.boannews.com/html/detail.html?idx=144918
- FIPS 203 (ML-KEM) — https://nvlpubs.nist.gov/nistpubs/fips/nist.fips.203.pdf
- CNSA 2.0 FAQ — https://media.defense.gov/2022/Sep/07/2003071836/-1/-1/1/CSI_CNSA_2.0_FAQ_.PDF
