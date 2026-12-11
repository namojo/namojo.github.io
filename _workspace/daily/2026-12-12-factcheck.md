# Fact Check Report: orjson-unpatched-key-cache

- **대상:** `_posts/2026-12-12-orjson-unpatched-key-cache.md`
- **발행일:** 2026-12-12 (KST) / 사건 공개 2026-12-10
- **검증일:** 2026-12-11
- **종합 판정:** **수정 후 발행** (치명 1건, 중대 1건, 경미 5건 / 발행 보류 사유 없음)

---

## A. 시점 일관성 (최우선 검사)

| 본문 언급 | 실제 일자 | 발행일 대비 | 판정 |
|---|---|---|---|
| orjson 취약점 공개 "12월 10일" | 2026-12-10 (Trail of Bits 공동 공개) | 이전 ✓ | 유지 |
| 메인테이너 회신 "8월 26일" | 2026-08-26 | 이전 ✓ | 유지 |
| orjson 3.12.0 릴리스 | 2026-08-14 | 이전 ✓ | 유지 |
| orjson 3.13.0 릴리스 | 2026-10-07 | 이전 ✓ | 유지 |
| CERT/CC 공지 "12월 8일" | VU#691395 최초 공개 2026-12-08, 개정 2판 2026-12-10 | 이전 ✓ | 유지 |
| orjson 3.10.6 "2024년 7월" | 2024-07 | 이전 ✓ | 유지 |
| meteorjson 지원 종료 "2027년 5월 31일" | 2027-05-31 (미래 약속, 출처 명시) | 미래이나 출처가 선언한 일정 ✓ | 유지 |

- **사후 시점 표현:** "훗날", "결국 드러났듯" 류 없음. 42줄 "결국 포크를 떠서"는 사건 경과 서술이며 사후 시점 표현 아님. ✓
- **용어 시점성:** meteorjson·jiter·VU#691395·CVE-2026-111182 계열 모두 발행일 시점에 존재. ✓
- **12-11 블로그 갱신(pydantic_core → jiter) 반영 여부:** 본문은 `jiter`를 권고 — **갱신 후 상태를 정확히 반영**. (CSO 기사(12-11자)는 여전히 pydantic_core로 적고 있으므로 본문 쪽이 맞음.) ✓

**시점 규율 위반 없음.**

---

## B. 사실 검증

### B-1. 핵심 사실

| # | 본문 주장 | 상태 | 근거 |
|---|---|---|---|
| 1 | 취약점 "다섯 건"이 12월 10일 공개 | ⚠ 조건부 확인 | 1차 출처는 **CVE 5건**을 나열할 뿐 "결함 5건"이라고 명시하지 않음. 다만 CSO·다수 보안 매체가 "five flaws"로 보도, GHSA도 5건이 각각 별개 결함(CWE 상이)로 등록돼 있어 "다섯 건" 자체는 허용 범위. → C-2 참조 |
| 2 | "고친 상류 버전은 없다" | ✓ 확인 | GHSA 4건 모두 "Unfixed in upstream orjson as of 3.13.0", Trail of Bits·CERT 모두 패치 부재 명시 |
| 3 | 메인테이너 회신은 8월 26일 한 통이 전부 | ✓ 확인 | 블로그: "Seth Larson from the Python Software Foundation received **only a single reply** from the maintainer"(08-26), "the maintainer neither confirms the vulnerabilities nor shares a threat model". 기한 만료일 항목도 "without a further reply". CSO도 동일 |
| 4 | 그 사이 3.12.0·3.13.0이 나왔고 수정 없음 | ✓ 확인 | 블로그: 08-14 3.12.0 "with a refactor of the code, but without fixing the issue" / 10-07 3.13.0 "without acknowledgment or fixes" |
| 5 | CERT/CC 공지 12월 8일, 벤더 상태 미확인 | ✓ 확인(표현 수정 권고) | VU#691395: 최초 공개 2026-12-08, 최종 개정 2026-12-10, 벤더 통지 2026-10-19. 벤더 상태 **"Unknown"**, 벤더 성명 "We have not received a statement from the vendor" → C-5 참조 |
| 6 | 하루 내려받기 약 800만 회 | ✓ 확인 | 블로그: "downloaded around eight million times per day". CSO 동일. (The Hacker News의 "월 2억 3,800만 회"와도 정합: 238M/30 ≈ 7.9M/일) |
| 7 | 직접 의존 약 3,000개 / 간접 약 1만 7,000개 | ✓ 확인 | 블로그: "about 3,000 packages depend on orjson directly and 17,000 depend on it indirectly". CSO 동일 |
| 8 | 키를 **64비트** 해시로 캐시, 해시 일치 시 **문자열을 대조하지 않고** 재사용 | ✓ 확인 (단, 출처는 블로그가 아님) | → **B-2에서 별도 상술** |
| 9 | PyJWT HS256 데모 payload와 두 파서의 출력 | ✓ 확인 | 블로그: `{"admin": False, f"group:{attacker_chosen}": True}`, `attacker_chosen = "tkim2bobgfja6gmln7n"`. 표준 `json.loads` → `{'admin': False, 'group:tkim2bobgfja6gmln7n': True}` / `orjson.loads` → `{'admin': True}`. 본문의 "표준으로 읽으면 admin은 false" / "orjson으로 읽으면 `{'admin': True}`"는 정확 |
| 10 | 교차 요청 변종 — 캐시가 워커에 남아 뒤의 무관한 요청이 영향 | ✓ 확인 | 블로그: "The orjson deserialization cache persists data across deserialization operations" + 선행 `loads(b'{"admin":false}')` 후 `loads(b'{"group:tkim2bobgfja6gmln7n":true}')` → `{'admin': True}` 재현. GHSA-8w9h-qcf8-jg86: "in a later request handled by the same process" |
| 11 | 직렬화 결함 (a) 배열 닫는 괄호 전 용량 검사가 `debug_assert!`라 릴리스 빌드에서 사라짐 | ✓ 확인 | CERT VU#691395 / CVE-2026-120505: "these checks use `debug_assert!`, which is compiled out of release builds. Deeply nested arrays can then cause writes past the heap buffer" — 본문의 "중첩이 깊은 배열"까지 일치 |
| 12 | 직렬화 결함 (b) NumPy float64 원소당 8바이트 예약 vs 텍스트 최대 24바이트 | ✓ 확인 | CERT / CVE-2026-120506: "`NumpyF64Array::write` reserves only 8 bytes per float64 element, though its JSON text can need up to 24 bytes, and it performs no capacity check" |
| 13 | "보고자는 원격 코드 실행 **가능성**까지 시연" | ✓ 확인 (수위 적정) | CERT: reporter "has also demonstrated the **potential for** remote code execution". Trail of Bits는 더 강하게 "both teams **demonstrated code execution** in their tests"라고 적음 → 본문이 **보수적인 쪽**을 택한 것이므로 과장 아님. 수정 불요 |
| 14 | 영향 하한 3.10.6(2024년 7월), 그보다 옛 버전도 영향, 다운그레이드는 해법 아님 | ✓ 확인 | 블로그: "going back at least to orjson 3.10.6 (released in July 2024)… Older versions may also be affected, so do not downgrade as a workaround". 블로그는 "may"로 완화했으나 **GHSA-8w9h-qcf8-jg86이 키 캐시 결함의 영향 범위를 2.0.10부터로 확정**해 본문의 단정이 사후 근거를 얻음. 유지 가능 |
| 15 | meteorjson 지원 종료 2027-05-31, API 동일, 대안은 표준 `json`과 `jiter` | ✓ 확인 | 블로그: "From now until May 31, 2027" 유지 / orjson 3.13 포크, API 동일 / "migrate to the Python standard library's `json` module or to `jiter`". 12-11 갱신 노트: "Update the recommendation from `pydantic_core` to `jiter`" |
| 16 | "표준 라이브러리는 orjson보다 열 배쯤 느리다" | ✓ 확인 | 블로그: "orjson is approximately ten times faster than the standard JSON library in Python" (본문은 역방향 서술 — 등가) |
| 17 | 103일 | ✓ 수치 확인 / ✗ **의미 오기** | 블로그: 기한 만료는 "103 days from Trail of Bits' disclosure and 90 days from OpenAI's". 8/6 → 11/17 = 정확히 103일. 그러나 본문 표현이 틀림 → **C-1** |
| 18 | "1년 반짜리 수명" (meteorjson) | ✗ **치명적 오류** | 2026-12-10 → 2027-05-31 = **약 5개월 20일**. "1년 반"은 3배 과장 → **C-1** |
| 19 | CVE 번호와 개별 결함의 1:1 매핑 | ✓ 본문에 CVE 번호 자체가 없음 — 명시적 매핑 주장 없음 | 다만 **암묵적 매핑이 하나 있음** → **C-2** |
| 20 | 오픈AI의 역할 = 공동 보고자 | ✓ 적정 | 블로그상 오픈AI는 독립 발견자이자 공동 저자(Predrag Gruevski), CVE 3건을 CNA로 배정, 8/19 러스트 재단·PSF 접촉, 11/23부터 양 팀 협업. 본문은 1회 언급에 "각각 따로 찾아내"로만 처리 — **과장 없음**. 축소도 아님(사건 주체는 orjson 메인테이너의 무응답이므로 중심 배치가 맞음) |

### B-2. 항목 6 (64비트 / 문자열 미대조) — 별도 판정

의뢰 시 "1차 출처가 weak hash까지만 말한다면 반드시 지적"하라고 하셔서 집중 확인했습니다.

**결론: 기술적 서술은 사실이며 권위 있는 근거가 있습니다. 다만 근거는 Trail of Bits 블로그가 아니라 CVE 레코드입니다.**

- **Trail of Bits 블로그(1차 출처)에는 없습니다.** 전문 검색 결과 "64-bit"·"64 bit"는 0회, 해시 비트 폭 언급 0회, 문자열 비교 여부 서술 0회. 블로그가 말하는 것은 딱 이만큼입니다:
  - "a **weak hash function** in an orjson key-value caching optimization can be misused to forge or rewrite JSON payloads"
  - "The orjson deserialization cache persists data across deserialization operations"
  - "collisions, evictions, and overwrites of cached key-values at will"
- **CERT/CC VU#691395에도 없습니다.** 키 캐시 결함 자체를 다루지 않습니다(이 공지는 직렬화 2건, CVE-2026-120505·120506 전용).
- **CSO Online에도 없습니다.** "caches keys using a weak hash function"까지만.
- **그러나 GitHub Security Advisory / CVE 레코드에 명문으로 있습니다.** `GHSA-8w9h-qcf8-jg86` (CVE-2026-111182, 오픈AI CNA 배정, 2026-12-10 공개):
  - "orjson.loads() caches JSON object keys by their **64-bit hashes**."
  - "Releases beginning with 3.10.6 use XXH3, while earlier releases use WyHash or AHash; none of these hash functions are cryptographically secure."
  - "the decoder reuses a cached key on a hash match **without comparing the key strings**."
  - "…causing the decoder to assign a value to the wrong field within the same document **or in a later request handled by the same process**."
  - "This can overwrite or hide a field used for authorization, potentially bypassing access controls **even when the application first verifies a signature over the byte-level contents as in a JWT**."
  - CWE-328 (Use of Weak Hash), 영향 범위 2.0.10 ~ 3.13.0.

→ **본문 28줄의 "64비트 해시" 및 "문자열을 대조하지 않고"는 수정 불필요.** 본문 30줄("서명은 바이트가 변조되지 않았다는 것까지만 보증합니다")도 GHSA 문장과 사실상 같은 내용이라 안전합니다.
→ 단, 이 글의 **기술적 중심축이 블로그가 아닌 CVE 레코드에 의존**한다는 점은 기록해 둘 가치가 있어 아래 D에 출처를 남깁니다. 본문에 출처를 적는 관행이 아니므로 본문 수정은 권고하지 않습니다.
→ 부수 확인: "64비트 해시의 충돌을 일부러 만들어 내는 건 어려운 일이 아니다"(28줄)는 CWE-328 지정 + 연구진이 19자짜리 짧은 충돌 키(`tkim2bobgfja6gmln7n`)를 실제로 제시한 사실로 뒷받침됩니다. ✓

---

## C. 수정 권고 (우선순위 순)

### C-1. [치명적] 42줄 — "1년 반짜리 수명"

> 기한을 103일이나 미루고, CVE를 받고, CERT 공지를 내고, 결국 포크를 떠서 **1년 반짜리 수명**을 붙여 내놓는 것.

- **오류:** meteorjson 지원은 2026-12-10 공개 시점부터 **2027-05-31까지, 약 5개월 20일**입니다. "1년 반"은 약 3배 틀립니다. 본문 38줄이 같은 날짜를 정확히 적고 있어 **한 편 안에서 자기모순**이기도 합니다("2027년 5월 31일까지만 지원" ↔ "1년 반짜리 수명").
- **권고:** "**반년도 안 되는 수명**" 또는 "**다섯 달 반짜리 수명**".

### C-2. [치명적] 34줄 — "나머지 두 건은 … 둘 다 파싱이 아니라 직렬화"

> **나머지 두 건은** 성격이 다릅니다. **둘 다** 파싱이 아니라 직렬화 쪽이에요.

두 가지가 동시에 어긋납니다.

**(a) 산술이 맞지 않습니다.** 본문은 16줄에서 "다섯 건 중 하나"로 키 캐시를 꺼냈습니다. 남는 것은 네 건인데 "나머지 두 건"이라고 적어 두 건이 공중에 뜹니다.

**(b) 사실과도 다릅니다.** GHSA/CVE 레코드로 확인한 다섯 건의 실제 구성은 **파싱 2 + 직렬화 3**입니다.

| CVE | 경로 | 내용 | CWE |
|---|---|---|---|
| CVE-2026-111182 | `loads()` 파싱 | 키 캐시 64비트 해시 충돌 (2.0.10~3.13.0) | CWE-328 |
| CVE-2026-111189 | `loads()` 파싱 | 해제된 memoryview의 주소·길이를 검사 없이 읽음, use-after-free (3.5.0~3.13.0) | CWE-416 |
| CVE-2026-111186 | `dumps()` 직렬화 | compact 직렬화기가 리스트/튜플 공간을 미리 예약하는데, 인코딩된 문자열이 뒤 숫자 몫을 잠식 (3.12.0·3.13.0) | CWE-122 |
| CVE-2026-120505 | `dumps()` 직렬화 | 배열 닫는 `]` 앞 용량 검사가 `debug_assert!` | — |
| CVE-2026-120506 | `dumps()` 직렬화 | NumPy float64 8바이트 예약 vs 최대 24바이트 | — |

즉 본문이 설명한 두 건(120505·120506)은 **직렬화 세 건 중 둘**이고, 언급되지 않은 두 건(111186 — 역시 직렬화, 111189 — 파싱)이 남습니다. "나머지 두 건 = 직렬화 전부"라는 **암묵적 1:1 매핑**이 성립해 버리는데, 1차 출처는 매핑을 공개하지 않았고 CVE 레코드는 오히려 이 구도를 반박합니다. (의뢰 14번에서 우려하신 바로 그 지점입니다.)

- **권고(최소 수정, CVE 번호를 끌어들이지 않는 방향):**
  > "직렬화 쪽에도 결함이 있습니다. 그중 두 건은 성격이 이렇습니다. 하나는 …"

  또는 분류를 아예 포기하고 "**설명이 필요한 건 하나 더 있습니다. 이번엔 파싱이 아니라 직렬화 쪽이에요.**"
- 16줄의 "다섯 건 중 하나는"은 그대로 둬도 무방합니다(정확함).

### C-3. [중대] 42줄 — "기한을 103일이나 미루고"

- **오류:** 103일은 **기한을 미룬 일수가 아니라, 트레일오브비츠의 최초 보고(8월 6일)부터 공지 기한(11월 17일)까지 흐른 일수**입니다. 블로그 원문은 "103 days from Trail of Bits' disclosure and 90 days from OpenAI's"이고, 기한은 9월 8일에 한 번 정해진 뒤 연장된 적이 없습니다. 실제로 "미뤄진" 것은 기한이 아니라 **공개 시점**이며(11/17 기한 경과 → 12/10 공개), 그 폭은 23일입니다.
- 지금 문장은 "연구진이 기한을 103일 연장해 줬다"로 읽힙니다 — 출처가 뒷받침하지 않는 서술입니다.
- **권고:** "**최초 보고로부터 103일을 기다려 기한을 주고,**" 또는 "**103일짜리 공개 기한을 주고,**"

### C-4. [경미] 12줄 — "오픈AI 연구진이 각각 따로 찾아내 넉 달 넘게 메인테이너에게 알렸는데"

- 두 주체를 한 문장에 묶으면서 기간이 한쪽에만 맞습니다. 트레일오브비츠는 8/6 최초 메일 → 12/10 공개로 **4개월 4일**이지만, 오픈AI는 **8/19 독립 발견**이라 3개월 3주로 "넉 달 넘게"에 미달합니다. 또 오픈AI는 메인테이너에게 직접 알린 것이 아니라 러스트 재단·PSF를 통해 조율에 들어갔고, 두 팀의 협업 시작은 11/23입니다.
- **권고:** "**트레일오브비츠와 오픈AI 연구진이 각각 따로 찾아냈고, 8월 초부터 넉 달 넘게 메인테이너를 두드렸는데**" 정도로 주어를 사건에 맞춰 느슨하게.

### C-5. [경미] 12줄 — CERT 벤더 상태 표기

> 미국 CERT/CC가 12월 8일 따로 낸 공지에는 벤더 상태란이 **"확인 불가"로 비어 있습니다**.

- VU#691395의 실제 필드 값은 **"Unknown"**이고, 벤더 성명란은 "We have not received a statement from the vendor"입니다. 칸이 비어 있는 게 아니라 **Unknown으로 채워져 있는** 상태입니다. 따옴표를 써서 "확인 불가"라고 적으면 원문 인용으로 읽히는데 그런 표기는 없습니다.
- **권고:** "벤더 상태란이 **'알 수 없음'으로 남아 있고, 벤더 측 입장은 받지 못했다고 적혀 있습니다**." (따옴표 강조는 스타일 가이드상 실제 인용구에만 쓰는 규칙이기도 합니다.)
- 덧붙여 CERT/CC는 카네기멜런대 SEI 소속이라 "미국 CERT/CC"는 틀리진 않으나, 보안 독자에게는 "**미 카네기멜런대 CERT/CC**"가 더 정확합니다. (선택)

### C-6. [경미] 38줄 — 옛 버전 영향의 단정 수위

> 2024년 7월에 나온 3.10.6까지 거슬러 올라가고 **그보다 옛 버전도 영향 범위에 있거든요.**

- Trail of Bits 원문은 "**Older versions may also be affected**"로 완화돼 있습니다. 다만 CVE-2026-111182의 영향 범위가 **2.0.10부터**로 확정돼 있어 사실 자체는 성립합니다. 그대로 둬도 오류는 아니지만, 1차 출처만 읽은 독자와 어긋나므로 "**그보다 옛 버전도 영향을 받습니다**" 정도로 근거를 분명히 하거나 "**있을 수 있고요**"로 낮추는 선택지가 있습니다. **저자 재량.**

### C-7. [경미/발행 차단 가능] 프런트매터 `coverImage`가 비어 있음

- 8줄 `coverImage: ""`인데 46줄에 커버 크레딧 한 줄이 붙어 있습니다. 현 상태로 빌드하면 **hero 폴백이 뜨고 크레딧만 남아** 표기와 화면이 어긋납니다.
- 파일은 존재합니다: `/home/user/namojo.github.io/public/images/covers/orjson-unpatched-key-cache.jpg` (1200×630, 실사 — VS Code에 파이썬/matplotlib 코드가 떠 있는 화면). `_workspace/image-credits-2026.md` 227줄 기록도 일치합니다 (Wikimedia Commons "Screen-python-code-matplotlib-physics-simulation.jpg", MikeRun, CC BY-SA 4.0).
- **권고:** `coverImage: "/images/covers/orjson-unpatched-key-cache.jpg"`로 채우기. (크레딧 줄 자체는 정확하므로 유지.)

---

## D. 검증에 사용한 출처

**1차**
- Trail of Bits, "Unpatched Critical Vulnerabilities in orjson" (2026-12-10, 12-11 갱신) — https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/
- CERT/CC VU#691395 (2026-12-08 공개, 12-10 개정 2판) — https://kb.cert.org/vuls/id/691395

**CVE 레코드 (본문 기술 서술의 실질적 근거)**
- GHSA-8w9h-qcf8-jg86 / CVE-2026-111182 — 64비트 해시·문자열 미대조·교차 요청 — https://github.com/advisories/GHSA-8w9h-qcf8-jg86
- GHSA-gxwc-9pfr-x84p / CVE-2026-111186 — dumps() 리스트/튜플 예약 힙 오버플로 — https://github.com/advisories/GHSA-gxwc-9pfr-x84p
- GHSA-xx49-6mph-j9xm / CVE-2026-111189 — loads() memoryview use-after-free — https://github.com/advisories/GHSA-xx49-6mph-j9xm
- GHSA-x24x-6cph-g679 / CVE-2026-120506

**2차 교차 확인**
- CSO Online (2026-12-11) — https://www.csoonline.com/article/4259694/unpatched-orjson-flaws-expose-python-apps-to-code-execution-and-forged-tokens.html
- The Hacker News — 월 2억 3,800만 회 내려받기 (일 800만 회와 정합)

**미확인/인덱싱 전**
- NVD·cve.org의 CVE-2026-111182 상세는 공개 2일차라 아직 미색인. GHSA 본문으로 대체 확인했고, GHSA는 CNA(오픈AI)가 제출한 기술 서술이라 권위에 문제 없음.

---

## E. 종합 판정

- [ ] 발행 가능
- [x] **수정 후 발행** — C-1(1년 반 → 반년 남짓), C-2(나머지 두 건 → 직렬화 쪽 두 건), C-3(103일 의미), C-7(coverImage) 반영 필요
- [ ] 발행 보류

**시점 규율 위반 없음. 날짜 오기 없음. 존재하지 않는 발언 없음.** 핵심 메커니즘(64비트 해시 캐시·문자열 미대조·교차 요청·직렬화 2건·RCE 수위)은 모두 사실로 확인됐고, 오픈AI의 비중도 적정합니다. 문제는 **숫자의 의미를 잘못 붙인 두 곳(1년 반, 103일)과 결함 개수의 산술**에 몰려 있습니다.

> 본문을 고친 뒤에는 `node scripts/lint-post.mjs _posts/2026-12-12-orjson-unpatched-key-cache.md` 재실행이 필요합니다(daily-post 절대 규칙 7).
