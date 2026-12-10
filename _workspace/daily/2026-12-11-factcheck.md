# Fact Check Report: whatsapp-ai-agent-two-doors

- **대상:** `_posts/2026-12-11-whatsapp-ai-agent-two-doors.md`
- **팩트 카드:** `_workspace/daily/2026-12-11-brief.md`
- **검증일:** 2026-12-10
- **종합:** **치명적 오류 없음. 경미 수정 2건 반영 후 발행 권고.**

---

## A. 시점 일관성 (최우선 검사)

- **발행일:** 2026-12-11 (작성 2026-12-10)

| 본문 표현 | 가리키는 실제 일자 | 발행일 대비 | 판정 |
|---|---|---|---|
| "12월 9일 ... 조사를 열었습니다" | 2026-12-09 (gov.uk "has today (9 December) launched") | 이전 ✓ | 유지 |
| "2025년 10월 15일 ... 약관을 고쳤습니다" | 2025-10-15 (Meta Terms 개정일, EC 결정문이 기준시점으로 인용) | 이전 ✓ | 유지 |
| "2026년 1월 15일부터 적용" | 2026-01-15 (전면 발효) | 이전 ✓ | 유지 |
| "올해 6월 ... 명령" | 2026-06-09 EC 잠정조치 | 이전 ✓ | 유지 |
| "튀르키예는 10월부터" | 2026-10-15 | 이전 ✓ | 유지 |
| "2019년 브로드컴 건" | 2019 | 이전 ✓ | 유지 |
| "Twin ... 12월 4일 ... 2027년 1월 4일까지" | 통보 2026-12-04 / 기한 2027-01-04 | 통보는 이전 ✓, 기한은 미래지만 **미래 기한의 통보**라 시점 위반 아님 | 유지 |
| "작년 가을" | 2025년 가을 | ✓ (2026년 발행 기준 2025년 = 작년) | 아래 C-2 참조 |

- **사후 시점 표현:** "훗날", "결국", "돌이켜보면" 등 **없음** ✓
- **용어 시점성:** CMA / Chapter II / interim measures / AI Provider / Muse — 모두 발행일 이전부터 존재 ✓
- **미래 단정:** 없음. 마무리도 "좁아지지 않을까 싶어"로 추정형 ✓
- **`_style/ai-timeline.md` 교차:** 281행 "2026-09-08 메타 개인 AI 에이전트 Muse 출시"와 충돌 없음 ✓

**→ 시점 규율 위반 0건.**

---

## B. 사실 검증

| # | 주장 (본문 위치) | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 1 | CMA가 2026-12-09 메타 조사 개시 (12줄) | ✓ 확인 | gov.uk 보도자료 "has today (9 December) launched an investigation" | - |
| 2 | 법적 근거 = **1998년** 경쟁법 Chapter II 시장지배적 지위 남용 (12줄) | ✓ 확인 | gov.uk 원문 "Competition Act **1998**", Chapter II prohibition. **팩트 카드의 판단이 맞고 UPI의 "Competition Act 1988"은 오기** | - |
| 3 | 등재 사건명 = "왓츠앱에서 제3자 AI 어시스턴트와 에이전트를 어떻게 대우했는가" (12줄) | ✓ 확인 | CMA 사건명 "Suspected abuse of a dominant position by Meta in relation to its treatment of third-party AI assistants and agents on its WhatsApp platform in the UK" | - |
| 4 | **세라 카델 = CMA 최고경영자**, "경쟁 에이전트 이용을 막고 있는 것은 아닌지 우려" (12줄) | ✓ 확인 | gov.uk 직함 "Chief Executive of the CMA". 원문 "We're concerned that Meta may be preventing consumers from accessing competing AI agents through WhatsApp, reducing consumer choice and weakening competition at the critical moment these services first come to market." 본문은 충실한 축약 | - |
| 5 | "아직 위법이라는 판단은 나오지 않았습니다" (12줄) | ✓ 확인 | gov.uk "no decision has yet been made on whether Meta has broken the law" | - |
| 6 | CMA는 잠정조치를 **"부과할 뜻이 있다"**는 단계이고 아직 부과 전, 메타 의견진술이 선행 (14·36줄) | ✓ 확인 | gov.uk: "informed Meta that we're **minded to impose** interim measures"; 다음 절차는 메타 representations + 제3자 증거 수집 후 결정 | - |
| 6b | ⚠ theinference.org의 "CMA가 잠정조치를 철회했다" 보도 | ✗ **근거 없음 — 본문 미반영이 옳음** | 검색 결과 CMA 철회 보도 전무. 애초에 **부과된 적이 없어 철회 대상 자체가 없다.** (Steptoe 분석에 "Commission ultimately withdrew the measures"라는 문장 단편이 있으나 이는 **EU 집행위** 문맥이고 다른 출처 뒷받침 없음) | 본문 유지. 인용 금지 |
| 7 | 메타 반박: "비즈니스 API에 CMA가 개입할 이유가 없다" / "Muse는 그 API를 쓰지 않는다" (18줄) | ✓ 확인 | Meta 공식 코멘트 "There is no reason for the CMA to intervene in the WhatsApp Business API." + The Next Web 경유 "CMA가 API를 챗봇의 주요 유통 경로로 잘못 전제한다", "Muse는 API를 쓰지 않는다". EU 단계에서도 동일 논리 ("incorrectly assumes the WhatsApp Business API is a key distribution channel for these chatbots") | - |
| 8 | 서드파티가 왓츠앱 사용자에게 닿는 통로는 비즈니스 솔루션(비즈니스 API) 하나 (20줄) | ✓ 확인 | EU·CMA 양쪽 사건의 전제. 메시지 건당 과금 구조도 Meta 공식 pricing 문서와 일치 | - |
| 9 | **약관 4.7조**가 AI Provider(주력 제공물이 AI인 회사)를 금지 (22줄) | ✓ 확인 (**1차 출처**) | Meta 공식 약관 원문(facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform) **Section 4.7** = AI Providers 조항. "strictly prohibited from accessing or using the WhatsApp Business Platform, whether directly or indirectly" when such technologies are **the primary functionality offered** | - |
| 10 | 개정일 **2025-10-15** (22줄) | ✓ 확인 | Meta 약관 Last Modified 2025-10-15 판본 + EC 2026-06-09 결정이 "the terms that applied **before October 15, 2025**"를 복원 기준으로 지정 | - |
| 11 | 기존 사업자 전면 발효 **2026-01-15** (22줄) | ✓ 확인 | TechCrunch(2025-10-18 + 2026-01-15 업데이트) "Meta's new rules go into effect from today", ppc.land, Meta 개발자 문서 "Terms of Service update ... January 15, 2026" | - |
| 12 | **"신규 사업자에게는 그날(2025-10-15)부터"** 적용 (22줄) | ⚠ **근거 약함** | 어떤 보도도 신규/기존 이원 적용을 명시하지 않음. TechCrunch·ppc.land·Meta 개발자 문서 모두 **발효일을 2026-01-15 하나로만** 기술. 약관 5.1·7.1("수락한 날부터 효력", "갱신 후 계속 사용 시 수락")에서 **법리상 추론**은 가능하나 보도된 사실은 아님 | **C-1 수정 권고** |
| 13 | 자기 고객 응대용 AI를 쓰는 일반 기업은 해당 없음 (22줄) | ✓ 확인 | ppc.land("a travel company's support bot" 예시), TechCrunch에 메타 코멘트 "doesn't affect businesses that are using AI to serve customers" | - |
| 14 | **Meta AI와 Muse는 비즈니스 API를 거치지 않고 앱에 내장** (24줄) — *글의 축* | ✓ 확인 (3중 교차) | (a) 메타 자신의 항변 "Muse does not use the API and is built directly into WhatsApp"(ppc.land/TNW), (b) **CMA 보도자료**가 Muse를 두고 "prominent, **direct access** to millions of WhatsApp users"라고 기술, (c) EU 집행위의 핵심 논거 자체가 "**Meta 자사 AI인 Meta AI는 계속 접근 가능**하고 자사 서비스에는 제한이 없다"는 비대칭(heise 보도) — 즉 자사 에이전트가 4.7조 레일 밖에 있다는 것은 **규제당국 양쪽이 전제로 삼은 사실**. WhatsApp 공식 FAQ도 Meta AI·Muse를 "WhatsApp integrates and makes AI experiences from Meta available"로, 검색창 내장 경로를 포함해 1차 기능으로 서술 | - (본문 유지) |
| 15 | 허용 지역 = **EEA·브라질·튀르키예**, **영국 제외** (30줄) | ✓ 확인 (**1차 출처**) | Meta 개발자 문서(AI Providers)의 허용 국가 목록: 튀르키예(2026-10-15 발효), 브라질(2026-03-11), 이탈리아(2026-02-16), 그 외 **29개국**(2026-03-11) = EEA 30개국. **영국 없음.** ppc.land는 영국을 "Not permitted"로 명시 | - |
| 16 | EC가 2026-06-09에 2025-10-15 이전 조건으로 복원 명령 (30줄) | ✓ 확인 | EC 2026-06-09 잠정조치 결정(AT.41034). ppc.land가 명령 문언을 "restore access on the terms that applied before October 15, 2025"로 인용. 효력은 조사 종료 또는 늦어도 2029-06까지 | - |
| 17 | **"닷새 안에"** (30줄) | ⚠ **부정확(경미)** | 원 결정은 **5 working days(5영업일)**. "닷새"는 역일로 읽힘 | **C-2 수정 권고** |
| 18 | 브라질 CADE **일 25만 헤알** 이행강제금 (30줄) | ✓ 확인 | ppc.land: CADE daily fine R$250,000, 2026-04-23 유지 결정 | - |
| 19 | 튀르키예 **10월부터 허용** (30줄) | ✓ 확인 (**1차 출처**) | Meta 개발자 문서 "Türkiye (+90), effective **October 15, 2026**", 무과금 | - |
| 20 | 세 지역 모두 경쟁당국이 시정을 받아낸 곳 (30줄) | ✓ 확인 | EEA = EC(AT.41034) + 이탈리아 AGCM, 브라질 = CADE 잠정조치, 튀르키예 = 2026-05-14 결정. 허용 목록과 관할이 정확히 겹침 | - |
| 21 | EC 잠정조치는 **2019년 브로드컴 이후 두 번째** (36줄) | ✓ 확인 | EC 집행부위원장 테레사 리베라 "we do not use these powers very often. The last time was in 2019"(= 브로드컴). ppc.land "the only earlier occasion ... under Regulation 1/2003" | - |
| 22 | 잠정조치는 부과 전 당사자 의견청취가 필수 (36줄) | ✓ 확인 | CMA 절차(CA98 s.35) 및 gov.uk 보도자료의 next steps와 일치 | - |
| 23 | **Twin**(파리 스타트업), 2026-12-04 통보, 2027-01-04까지 중단, **영국 포함** (38줄) | ✓ 확인 | ppc.land: 2026-12-04 통보, "must stop sending free-form messages by January 4, 2027, in every region except the EEA, Türkiye, and Brazil"(영국 포함). 공동창업자 Hugo Mercier가 2026-12-05 공개 | - |
| 24 | "한 달짜리 통보" (38줄) | ✓ 확인 | 12-04 → 01-04 = 31일 | - |

**상태 집계:** ✓ 22건 / ⚠ 2건 / ✗ 0건 / ? 0건

---

## C. 수정 권고 (우선순위 순)

### C-1. [중간] 22줄 — 근거 없는 신규/기존 이원 발효일

현재:
> 신규 사업자에게는 그날부터, 이미 쓰고 있던 사업자에게는 2026년 1월 15일부터 적용됐습니다.

문제: "신규 사업자에게는 2025-10-15부터"를 뒷받침하는 보도·1차 자료가 없습니다. 공개된 모든 출처(TechCrunch, ppc.land, Meta 개발자 문서)는 **발효일을 2026-01-15 하나로만** 말합니다. 조항 번호나 날짜가 틀린 건 아니지만, 확인되지 않은 적용 구분을 단정하고 있습니다.

권고 문구(택1):
- (A, 권장) `약관은 2025년 10월 15일 자로 바뀌었고, 이미 쓰고 있던 사업자까지 포함해 전면 적용된 것은 2026년 1월 15일부터입니다.`
- (B) `개정은 2025년 10월 15일, 실제로 기존 사업자들이 떨어져 나간 것은 2026년 1월 15일입니다.`

※ 두 날짜를 뭉뚱그리지 말라는 팩트 카드 지시는 (A)·(B) 모두 충족합니다(개정일과 발효일을 여전히 분리).

### C-2. [경미] 30줄 — "닷새" → 영업일 명시

현재:
> 유럽위원회는 올해 6월 2025년 10월 15일 이전 조건으로 닷새 안에 되돌리라고 명령했고

문제: 원 결정은 **5 working days**입니다. "닷새"는 역일(曆日)로 읽혀 기한이 실제보다 짧게 전달됩니다.

권고 문구:
> 유럽위원회는 올해 6월 2025년 10월 15일 이전 조건으로 **닷새(영업일 기준) 안에** 되돌리라고 명령했고

(간결함을 더 두신다면 `5영업일 안에`도 가능합니다.)

### C-3. [경미·선택] 7줄(excerpt)·26줄 — "작년 가을에 닫혔습니다"

사실관계상 **약관이 바뀐 것**이 작년 가을(2025-10)이고, **문이 실제로 닫힌 것**(기존 사업자 배제)은 올해 1월입니다. 틀렸다고 보긴 어렵고(개정 시점을 '닫힘'으로 보는 서술), 본문 22줄에서 두 날짜를 정확히 구분해 두었기 때문에 독자가 오독할 여지는 작습니다. 다만 엄밀히 가려면:

- 26줄: `그 문이 작년 가을에 닫혔다는 뜻이니까요.` → `그 문이 작년 가을 약관 개정으로 닫혔다는 뜻이니까요.`
- excerpt는 리듬상 현행 유지해도 무방합니다.

### C-4. [정보·수정 불요] 가정 표시의 강도 점검

32줄:
> 그렇다면 열어 주는 범위를 정하는 것이 제품 판단이 아니라 규제 대응 지도일 수 있다는 얘기가 됩니다. 메타가 그렇게 설계했다고 밝힌 적은 없으니 이건 어디까지나 가정입니다.

판정: **적정.** `~일 수 있다 → 밝힌 적 없음 → 어디까지나 가정 → 다만 가정이 맞다면`의 4단 완충이 걸려 있어 단정으로 읽히지 않습니다. 근거(허용 지역 = 시정 관할)는 1차 출처로 확인된 사실이고, 동기(메타의 의도)만 가정으로 분리돼 있어 구분이 명확합니다. 수정 불필요.

38줄 "파리의 에이전트 스타트업 Twin은 ... 통보를 받았습니다" 역시 **CMA가 염두에 둔 회사라고 암시하지 않아** 안전합니다(팩트 카드의 "밝혀지지 않음" 유의사항 준수).

### C-5. [정보] 본문이 쓰지 않아서 안전한 것들

- 차단당한 회사(OpenAI·퍼플렉시티·마이크로소프트) 미지명 ✓ — CMA도 지명하지 않았으므로 올바른 판단.
- Muse 영국 출시일(CMA 11-23 vs 메타 공지 11-24) 미언급 ✓ — 출처 불일치를 회피.
- theinference.org의 잠정조치 철회설 미반영 ✓ — 재검증 결과 뒷받침 출처 없음.
- 과징금 상한(전 세계 매출 10%) 미언급 ✓ — CMA 발표에 없는 내용.

---

## D. 종합 판정

- [ ] 발행 가능 (모든 항목 ✓)
- [x] **수정 후 발행** — ⚠ 2건(C-1 중간, C-2 경미). **치명적 오류 0건.**
- [ ] 발행 보류

**요지:** 날짜·조항 번호·직함·수치·단계 구분 전부 정확합니다. 특히 ① 1998년 경쟁법(UPI의 1988은 오기), ② 4.7조, ③ "minded to impose"(부과 전), ④ 허용 지역 3곳과 영국 제외, ⑤ 튀르키예 2026-10-15는 **Meta·CMA 1차 자료로 직접 확인**했습니다. 글의 축인 "Meta AI·Muse는 비즈니스 API 밖에 있다"는 메타 자신의 항변, CMA의 "direct access" 표현, EU 집행위의 자기우대 논거라는 **세 방향에서 뒷받침**됩니다. 남은 두 건만 고치면 발행 가능합니다.

---

## 주요 출처

- https://www.gov.uk/government/news/cma-launches-investigation-into-meta-preventing-rival-ai-agents-being-used-via-whatsapp (CMA 공식 보도자료 — 개시일·법적 근거·카델 직함/발언·minded to impose)
- https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform (**1차** — Section 4.7 AI Providers 조항 원문)
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/ai-providers (**1차** — 허용 국가 목록·튀르키예 2026-10-15·브라질 2026-03-11·이탈리아 2026-02-16·EEA 29개국, 영국 부재)
- https://ppc.land/meta-faces-uk-probe-over-blocking-rival-ai-agents-on-whatsapp/ (4.7조 해설·지역 목록·EC 5영업일·CADE 25만 헤알·브로드컴·Twin·메타 항변)
- https://ppc.land/whatsapp-bars-ai-chatbots-as-meta-solidifies-messaging-monopoly/ (2026-01-15 전면 발효)
- https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform (AI Providers 정의 원문·발효일)
- https://faq.whatsapp.com/1111412106858632 (Meta AI·Muse의 앱 내장 경로)
- EC 2026-06-09 잠정조치 관련: https://www.thestar.com.my/tech/tech-news/2026/06/10/eu-orders-meta-to-restore-whatsapp-access-for-rival-ai-chatbots , https://www.houthoff.com/insights/news/a-rare-show-offorce-commission-deploys-interim-measures-against-meta-to-safeguard-ai-competition/ , https://www.concurrences.com/en/bulletin/news-issues/preview/free-access-to-whatsapp-for-rival-ai-assistants-the-ec-imposes-interim-measures (5영업일·브로드컴 이후 두 번째·리베라 발언)
- https://www.heise.de/-11170504 (EU 논거: Meta AI는 제한 없이 접근 가능 — 자기우대 비대칭)
