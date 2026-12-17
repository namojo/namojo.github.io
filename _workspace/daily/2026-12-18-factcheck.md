# Fact Check Report: google-ftc-coppa-search-off-switch

- **대상 초고:** `_posts/2026-12-18-google-ftc-coppa-search-off-switch.md`
- **발행 예정일:** 2026-12-18 (KST)
- **검증일:** 2026-12-17~18
- **1차 출처(원전) 확보 상태:** FTC 보도자료 + **법원 제출 원문 2건 전문 확인 완료**
  - 소장: `FTC v. Google LLC`, Case No. **5:26-cv-16100**, Doc 1, Filed 12/16/26, 49pp
    https://www.ftc.gov/system/files/ftc_gov/pdf/2423011-AlphabetInc-Complaint.pdf
  - [제안] 합의 명령: 같은 사건 Doc 2, Filed 12/16/26, 29pp
    https://www.ftc.gov/system/files/ftc_gov/pdf/2423011-Alphabet-StipulatedOrder.pdf
  - 사건 페이지: https://www.ftc.gov/legal-library/browse/cases-proceedings/2423011-google-gemini
  - 보도자료: https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-will-require-google-pay-record-1-billion-settle-charges-it-violated-childrens-privacy-law

> **총평 먼저:** 의뢰인이 "가장 중요"라고 지목한 4번(검색 내 AI 모드 비대칭)은 **소장 원문에 축자적으로 존재**한다. 글의 논지 중심축은 안전하다.
> 그러나 **글의 마지막 논증(42~44줄)과 도입의 핵심 대구(16~18줄)는 명령서 원문과 충돌**한다. 명령서는 "설정이 아니라 별도 버전을 만들라"고 하지 않았고, 오히려 **"이미 존재하는 Web 탭"을 AI 없는 모드로 인정하면서 '설정(control)'을 만들라**고 했다. 발행 전 수정 필수.

---

## A. 시점 일관성 (최우선 검사)

**발행일: 2026-12-18 / 사건일: 2026-12-16 → 이틀 전. 시점 규율 위반 없음.**

| 본문에 인용된 사건 | 실제 일자 (원전 확인) | 발행일 대비 | 판정 |
|---|---|---|---|
| FTC-구글 합의안 공개 | 2026-12-16 (보도자료 게시일 / 소장·명령서 Filed 12/16/26) | 2일 전 ✓ | 유지 |
| 2025년 4월 직접 고지(direct notice) 개정 | 2025-04-01경 (소장 ¶45~47) | 이전 ✓ | 유지 |
| 기존 계정 부모 대상 이메일(MSA) | 2025-04-30경 (소장 ¶54) | 이전 ✓ | 유지 |
| (본문 미언급) 아동 대상 제미나이 기본 켜짐 출시 | 2025-05-06 (소장 ¶3, ¶54) | 이전 ✓ | — |
| (본문 미언급) 검색 내 AI Overviews·AI Mode 아동 적용 | 2025년 5월 (소장 ¶84~85) | 이전 ✓ | — |

- **사후 시점 표현 검사:** "훗날", "결국", "돌이켜보면" 등 **0건**. ✓
- **용어·약어 시점성:** FTC, COPPA, Family Link, AI Overviews, AI 모드, 제미나이 — 2026-12-18 시점에 전부 유효. ✓
- **참고(오류 아님):** 2026-09-29 행정명령 14434호 이후 미 연방 문서는 생성형 AI를 **"Super Intelligence(SI)"**로 표기한다(소장 2쪽 각주 1, 91 Fed. Reg. 63129). 명령서의 정의 조항도 "Conversational **SI** Service"다. 본문이 "AI"로 쓴 것은 독자 가독성상 문제없으나, 원문을 인용할 때 "SI"가 나와도 오기가 아니다.

---

## B. 사실 검증

### B-1. 숫자·날짜·관할 (의뢰 항목 1·2)

| # | 본문 주장 | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 1 | "12월 16일 구글과의 합의안을 공개했습니다" | ✓ 확인 | 보도자료 게시일 2026-12-16; 소장·명령서 모두 `Filed 12/16/26` | - |
| 2 | "민사 제재금은 10억 달러" | ✓ 확인 | 명령서 VII.A: "Judgment in the amount of One Billion Dollars ($1,000,000,000) ... as a civil penalty" | - |
| 3 | "COPPA 규칙 위반으로 받아낸 역대 최대 금액이라고 FTC는 적었습니다" | ✓ 확인 | 보도자료: 제목 "record $1 billion" + 본문 "largest amount ever obtained for a violation of the COPPA Rule". **FTC 주장으로 귀속한 서술 방식도 정확** | - |
| 4 | "캘리포니아 북부연방지방법원에 제출됐고" | ✓ 확인 | 두 문서 표제: `UNITED STATES DISTRICT COURT / NORTHERN DISTRICT OF CALIFORNIA / SAN JOSE DIVISION`. 소장 ¶6: 구글 LLC 본사가 Santa Clara County라 San Jose Division 배당 | - |
| 5 | "아직 법원 승인 전" | ✓ 확인 | 명령서 표제 `[PROPOSED] STIPULATED ORDER`; 보도자료: "Stipulated orders have the force of law when approved and signed by the District Court judge." | - |
| 6 | "구글은 혐의를 인정하지도 부인하지도 않았습니다" | ✓ 확인 | **명령서 FINDINGS 3 축자**: "Defendant **neither admits nor denies** any of the allegations in the Complaint, except as specifically stated in this Order. Only for purposes of this action, Defendant admits the facts necessary to establish jurisdiction." ※ 보도자료에는 이 문구가 **없다**. 2차 보도(Fortune·CBS)도 언급 없음 → **명령서 원문이 유일한 근거**이므로 출처를 명령서로 잡을 것 | - |
| 7 | "그러니 아래 내용은 전부 FTC 쪽 주장이라고 읽어 주세요" | ✓ 적절 | 위 6번과 정합. 사정거리 긋기 모범 | - |
| 8 | 피고 표기 "구글" | ✓ 확인 | 피고는 **Google LLC**(Alphabet Inc. 아님). PDF 파일명이 `AlphabetInc`로 돼 있으나 문서 본문은 Google LLC(소장 ¶11). 본문이 "구글"로만 쓴 것은 정확 | - |

### B-2. 2025년 4월 고지 (의뢰 항목 3)

| # | 본문 주장 | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 9 | "2025년 4월" 연도·월 | ✓ 확인 | 소장 ¶45: "on or around **April 1, 2025**" 직접 고지 개정 / ¶54: "on or around **April 30, 2025**" 이메일 발송 | - |
| 10 | "제미나이와 생성형 AI 언급은 '더 보기' 버튼 뒤에 간접적으로만 있었고" | ✓ 확인 | 소장 ¶47: "two oblique references to 'generative AI' and one to 'Gemini,' all three of which Google **buried beneath different 'Show more' expander buttons**". ¶48·¶50·¶52에 세 건 각각의 위치(계정 생성 20·22·26번째 화면)와 스크린샷(Figure C·D·E)까지 적시 | - |
| 11 | "기존 계정 부모들이 받은 이메일에는 제미나이가 기본으로 켜진다는 말이 없었다" | ✓ 확인 | 소장 ¶56 축자: "**Nowhere did the email tell parents** that Google would soon be turning the company's Gemini chatbot 'on' by default for their child..." 제목은 "Help your child get ready to use Gemini Apps"(¶55) | - |
| 12 | "**보낸** 고지" (고지의 전달 방식) | ⚠ 부정확 | 4월 1일 개정분은 **보낸 것이 아니라** 자녀 계정 **생성 과정에서 화면으로 제시되는** 직접 고지다(¶45: "presented to parents **creating new** Child Supervised Accounts ... as part of the company's account creation process"). '보낸' 것은 4월 30일 이메일 쪽 | **"2025년 4월에 보낸 고지" → "2025년 4월 계정을 만들 때 보여 준 고지"** 로 수정 권고 |
| 13 | (본문 미주장, 참고) 4월 1일 이전 계정 부모는 고지 자체가 없었음 | ✓ 추가 근거 | 소장 ¶46: 4월 1일 이전 직접 고지에는 "Gemini"·"generative AI" **참조가 전무**. 본문 24줄 "동의 테이블의 true는 그대로인데 그 true가 가리키던 관행이 바뀐 거예요"를 더 강하게 떠받치는 사실 | (선택) 보강 가능 |

### B-3. 비대칭 — 글의 논지 중심축 (의뢰 항목 4) **← 가장 중요**

| # | 본문 주장 | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 14 | "독립 실행형 제미나이 앱은 부모가 끌 수 있었습니다. Family Link에 토글이 있었으니까요." | ✓ 확인 | 소장 ¶56: 부모가 "Family Link 안의 새 'Gemini' 설정 구역에 있는 on/off 토글"을 찾아 꺼야 했다고 적시. 학교 쪽은 Admin Console의 Additional Service로 통제(¶68) | - |
| 15 | **"검색 안으로 들어간 제미나이 기반 AI 모드는 부모도 학교도 끌 수 없었다고 FTC는 적었습니다"** | ✓✓ **확인 (축자 일치)** | **소장 ¶86 원문:** "And in contrast to the company's standalone Gemini chatbot, which **_can_** be disabled, Google's **AI Mode and AI Overviews in Search features _cannot_ be disabled**. Indeed, children can (and do) continue to chat with Google's Gemini-branded foundation models through AI Mode and AI Overviews in Search **even where Gemini has been disabled** for the child's K12 GWFE account or Child Supervised Account."<br>**보도자료:** "Yet, unlike its Gemini chatbot, its Gemini-powered Search AI mode cannot be disabled by parents or schools."<br>**소장 Count 4 ¶100**에도 "integrated conversational SI features into Google Search for such users **that cannot be disabled**"로 청구원인에 직접 편입 | **유지. 논지 안전.** |
| 16 | "AI 모드"만 적고 AI Overviews를 뺀 범위 | ⚠ 경미 | 원문은 **AI Mode와 AI Overviews 둘 다** 끌 수 없다고 적는다. 본문 30줄에서는 둘을 같이 다루므로 큰 문제는 아니나, 26줄에서 "AI 모드"만 단수로 받으면 범위가 좁아 보인다 | (선택) 26줄을 "AI 개요와 AI 모드는"으로 넓히기 |
| 17 | "설정을 찾아보려던 기자들도 ... 문서상 없더라고 전했고요" | ⚠ 근거 약함 | 일반론으로는 교차 확인됨(AI Overviews 공식 off 스위치 부재, Search Labs 토글로도 안 꺼짐 — Futurism 2026-11, IONOS 2026-02, Search Engine Roundtable, Android Authority). **다만 이번 사건을 취재한 기자들이 그렇게 보도했다는 특정 근거는 못 찾았다.** 또한 같은 보도들이 "Web 탭을 쓰면 가려진다"는 우회로를 함께 적고 있어, '아무 수단도 없었다'로 읽히면 아래 20번과 충돌 | **"기자들도 ~ 전했고요" 삭제 권고.** 바로 앞 문장이 이미 소장 ¶86이라는 1차 출처를 들고 있어 이 문장은 논증에 보태는 것이 없고 리스크만 추가 |

### B-4. 시정 조치 (의뢰 항목 5) **← 마지막 논증의 근거**

| # | 본문 주장 | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 18 | (b) "그 모드를 고른 쪽에 더 비싼 값을 매기거나 불이익을 주는 것을 함께 금지했다" | ✓✓ **확인 (축자 일치)** | **명령서 Provision V.B 원문:** "Must not **charge higher prices** to, **otherwise retaliate against**, or **threaten to take any such actions** regarding, any (i) Parent, (ii) Child User, or (iii) Covered School **as a direct result of** a Parent's or Covered School's decision to elect to provide the Child User with Google Search Web Mode." | **사실관계는 유지.** 단 아래 21번(단서 조항) 반영 필요 |
| 19 | (a) "13세 미만에게 챗봇 모드 없는 검색 버전 제공" | ✓ 확인(단, 정확한 형태는 '선택권') | **명령서 V.A:** "Must make available a **control** through which (1) ... the Covered School Administrator, or (2) ... the Child's Parent, **has the option to elect** to provide the Child User with Google Search Web Mode". IV.C에도 동일 취지의 Supervisory Control 의무 | 무조건 제공이 아니라 **부모·학교가 고를 수 있는 통제 수단** 제공임을 반영 |
| 20 | **"설정을 열어 주라는 게 아니라 만들어 내라는 겁니다"(18줄) / "FTC가 AI 없는 검색 모드를 만들라고 명령해야 했다는 것. 이미 있었으면 켜 주라고 했겠죠."(44줄) / excerpt "설정 하나가 아니라 AI 없는 검색 버전을 만들라는 것"(7줄)** | ✗ **오류 (치명적)** | **명령서 정의 P 원문:** "'Google Search Web Mode' means a mode of the Covered Search Service that displays search results ... in the form of links to web pages and accompanying snippets ... and does not include any modes that are a Conversational SI Service. For the avoidance of doubt: **(1) the 'Web' results tab of the Covered Search Service _as it exists on the entry date of this Order_, or any substantially similar mode, _satisfies this definition_**..."<br>→ **AI 없는 모드는 이미 존재한다(Web 탭).** 명령서가 요구하는 것은 그 모드를 아이 계정에 지정할 수 있는 **control(설정)**이다(V.A). 즉 본문의 대구가 **정확히 거꾸로**다 | **반드시 수정.** 대안 문장은 C-1 참조 |
| 21 | "위원회가 끄는 길이 언젠가 **가격이나 품질로** 열화되리라고 미리 내다봤다" | ✗ **'품질' 부분 오류** | **명령서 V.C 단서:** "(1) Defendant's **failure to include services or features in Google Search Web Mode that are made available in other modes** of a Covered Search Service **shall not be deemed a violation of sub-Provision V.B**". 즉 명령서는 **Web Mode에 다른 모드의 기능이 빠지는 것을 명시적으로 허용**한다. '가격'은 금지, '품질(기능 누락)'은 보복으로 보지 않겠다고 못 박은 것 | **"가격이나 품질로" → "가격으로"** 로 축소. 원하면 단서 조항을 역이용해 한 문장 추가(C-2) |
| 22 | (본문 미언급) 그 밖의 시정 조치 | ✓ 원전 확인 | I 허위표시 금지(아동 대상 설계 범위·부모 통제 범위), II 고지·동의 금지명령(중대 변경 포함), III 수집된 아동 개인정보 삭제 + 선서 진술서, IV.B 제미나이 앱 on/off Supervisory Control, VI 10년 컴플라이언스 프로그램, VII 10억 달러 | 팩트 카드와 일치. 본문 미사용 — 문제없음 |

### B-5. COPPA 중대 변경 요건 (의뢰 항목 6)

| # | 본문 주장 | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 23 | "그 관행을 중대하게 바꾸면 새로 고지하고 동의를 다시 받아야 합니다" | ✓ 확인 | **16 C.F.R. § 312.5(a)(1):** "An operator is required to obtain verifiable parental consent before any collection, use, or disclosure of personal information from children, **including consent to any material change in the collection, use, or disclosure practices to which the parent has previously consented.**" (Cornell LII 교차 확인) | - |
| 24 | "FTC가 운영하는 COPPA 안내 문서도 같은 말을 합니다" | ✓ 확인 | FTC *Complying with COPPA: FAQ*: "...**you will have to send a new parental notice and obtain an updated consent to the new practices**" / 섹션 C FAQ 9: 직접 고지에 "notice of any material changes to practices to which the parent previously consented" 포함 | - |
| 25 | "FTC가 문제 삼은 것은 ... 이미 동의를 받아 둔 계정들 위에 새로운 처리 목적을 기본 켜짐으로 얹었다는 쪽" | ✓ 확인 | **소장 ¶106:** "Google's collection and use of children's personal information through Gemini was **a material change** in how Google handled the personal information of children..." + Count 5(2025-04-01 이전 생성 계정)·Count 6(이후 생성 계정)이 각각 § 312.4(b), § 312.4(d), **§ 312.5(a)(1)** 위반을 청구원인으로 적시 | - |

### B-6. 적용 시기 (의뢰 항목 7)

| # | 본문 주장 | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 26 | "적용 시기는 아직 **앞으로 몇 달 안이라고만 돼 있어서** 실제로 언제 생길지는 모릅니다" | ⚠ 절반만 맞음 | **구글 쪽은 맞다** — 12/16 블로그에서 K-12 학교 선택권을 "in the coming months"라고만 밝힘(Fortune 2026-12-16 확인). **그러나 명령서에는 기한이 있다:** 정의 F "'Compliance Date' means **120 days after entry of this Order**"(선의의 사유 시 최대 150일 연장 통보 가능), V 본문 "**by the Compliance Date** for accounts for Child Users provisioned by a Covered School, and **within 90 days after the Compliance Date** for all other accounts ... and for a period of 5 years thereafter", IV.C "Beginning **90 days after** the Compliance Date". 즉 '학교 계정은 승인 +120일, 그 외 계정은 +210일'이 명령서에 박혀 있다 | **수정.** "명령서에 기한이 없다"가 아니라 "기준점인 법원 승인일이 아직 없다"로 바꿔야 정확. 문장안은 C-3 |

### B-7. 단정 금지 지점 (의뢰 항목 8)

| # | 지점 | 판정 | 비고 |
|---|---|---|---|
| 27 | 12줄 "그러니 아래 내용은 전부 FTC 쪽 주장이라고 읽어 주세요" | ✓ **모범** | 법원 승인 전 + 인정/부인 없음을 근거로 사정거리를 먼저 그었다 |
| 28 | 30줄 "(구글 내부 구현이 실제로 그랬다고 단정하는 건 아닙니다. ... 거꾸로 읽은 것이고요.)" | ✓ **모범** | 제품/경로 구분은 저자 추론인데 그 사실을 명시했다. 다만 이 추론이 기대는 두 전제 중 하나(20번)가 틀렸으므로, 전제를 고치면 이 괄호도 자연히 더 단단해진다 |
| 29 | 42줄 "여기서부터는 명령서에 없는 제 가정입니다. 예측은 아니고요." | ✓ **모범** | 스타일 가이드의 '출처 바깥의 사고' 요건 충족 |
| 30 | 26·30·44줄의 "명령서" 지칭 | ⚠ 출처 혼동 | **비대칭(¶86)은 '명령서'가 아니라 '소장(complaint)'에 있다.** 시정 조치·가격 금지는 명령서가 맞다. 두 문서를 하나로 뭉뚱그리면, 바로 앞에서 "FTC 주장일 뿐"이라고 그어 둔 선이 흐려진다(소장=주장, 명령서=합의된 의무) | 26줄만 "FTC 소장"으로 바꾸면 해결 |
| 31 | 20줄 "엔지니어 입장에서 동의는 대체로 관문입니다 ... 어느 테이블에 불린 하나가 true로 남아 있죠" | ✓ 문제없음 | 일반론 비유, 구글 내부 구현 주장 아님 |
| 32 | 32~38줄 사내 문서 검색 가정 사례 | ✓ 문제없음 | "가정해 보죠"로 명시된 가상 시나리오 |

### B-8. 고유명사·표기

| 표기 | 판정 |
|---|---|
| 연방거래위원회(FTC) / 아동온라인개인정보보호법(COPPA) | ✓ |
| 제미나이 / Family Link / AI Overviews / AI 모드 | ✓ (Family Link·AI Overviews는 원문 고유명이라 영문 유지 타당) |
| 캘리포니아 북부연방지방법원 | ✓ |
| "구글"(피고 Google LLC) | ✓ |
| 본문에 `OpenAI`·`현지시각`·굽은 따옴표 | 0건 ✓ |

---

## C. 수정 권고 (우선순위 순)

### C-1. [치명적] 16·18줄 + 7줄(excerpt) — 명령서가 명령한 것의 방향이 반대

**문제:** 명령서 정의 P(1)은 **"현재 존재하는 'Web' 결과 탭이 Google Search Web Mode 정의를 충족한다"**고 못 박았고, 조치 V.A는 **"control(통제 수단)을 제공하라"**고 적는다. 따라서 "설정이 아니라 버전을 만들라"는 대구와 "이미 있었으면 켜 주라고 했겠죠"는 원문과 정면 충돌한다. 글의 도입과 결론을 동시에 떠받치는 문장이라 이대로 나가면 1차 출처를 확인한 독자에게 바로 걸린다.

다행히 **사실관계를 바로잡아도 글의 통찰은 살아남는다.** 진짜 구조는 이렇다 — AI 없는 화면은 **있었다(Web 탭)**. 없었던 것은 **그 상태를 한 아이 계정에 고정해 두는 통제 수단**이었다. 즉 "모드는 있는데 그 모드를 기본값으로 **지정할 자리**가 없었다."

- 16줄 현재: `구글더러 AI 없는 검색 버전을 만들어서 제공하라고 적혀 있습니다.`
  → 권고: `구글더러 AI 없는 검색을 아이 계정에 지정할 수 있게 하라고 적혀 있습니다.`
- 18줄 현재: `설정을 열어 주라는 게 아니라 만들어 내라는 겁니다. 그 차이가 오늘 이야기의 전부예요.`
  → 권고(예): `재미있는 건 그 'AI 없는 검색'이 없던 물건이 아니라는 점입니다. 명령서는 지금의 '웹' 결과 탭이면 조건을 충족한다고 못 박아 뒀어요. 화면은 이미 있었는데, 그 화면을 한 아이의 기본값으로 지정해 둘 자리가 없었던 겁니다. 그 차이가 오늘 이야기의 전부예요.`
- 44줄 현재: `하나는 FTC가 AI 없는 검색 모드를 만들라고 명령해야 했다는 것. 이미 있었으면 켜 주라고 했겠죠.`
  → 권고(예): `하나는 모드는 이미 있는데도 FTC가 '그 모드를 고를 수 있는 통제 수단'을 따로 명령해야 했다는 것. 끌 자리가 있었으면 쓰라고 했겠죠.`
- 7줄 excerpt 현재: `...함께 명령한 것은 설정 하나가 아니라 AI 없는 검색 버전을 만들라는 것이었습니다.`
  → 권고(예): `...함께 명령한 것은 AI 없는 검색을 아이 계정에 지정할 수 있게 만들라는 것이었습니다.`

### C-2. [치명적] 44줄 — "가격이나 품질로 열화" 중 '품질'은 명령서가 명시적으로 허용

**문제:** 바로 다음 조항 V.C(1)이 "Web Mode에 다른 모드의 기능이 빠지는 것은 V.B 위반으로 보지 않는다"고 단서를 달았다. 위원회가 품질 열화를 내다봤다는 독해는 원문과 어긋난다.

- 44줄 현재: `...위원회가 끄는 길이 언젠가 가격이나 품질로 열화되리라고 미리 내다봤다는 뜻으로 읽힙니다.`
  → 권고(예): `...위원회가 끄는 길이 언젠가 가격으로 막히리라고 미리 내다봤다는 뜻으로 읽힙니다. 다만 같은 조항에 단서가 하나 붙어 있는데, 그 모드에 다른 모드의 기능이 빠지는 것은 불이익으로 보지 않겠다고 적어 뒀어요. 값은 못 올리지만 덜 주는 건 된다는 뜻입니다. 끄는 길이 남아 있느냐와, 그 길이 쓸 만하냐는 역시 다른 문제인 셈이죠.`

  (※ 이 보강은 글의 주제인 '끄는 경로'와 정확히 같은 결이라 논지를 약화시키지 않고 오히려 강화한다. 채택 여부는 저자 판단.)

### C-3. [중대] 46줄 — 적용 시기 서술

- 현재: `적용 시기는 아직 앞으로 몇 달 안이라고만 돼 있어서 실제로 언제 생길지는 모릅니다.`
- 권고(예): `구글은 앞으로 몇 달 안이라고만 밝혔습니다. 명령서 쪽은 좀 더 구체적이어서, 법원이 승인한 날로부터 120일 안에 학교 계정부터, 나머지 계정은 거기서 90일을 더 두게 돼 있고요. 다만 기준이 되는 승인일이 아직 없으니 달력에 적을 날짜는 여전히 없습니다.`

### C-4. [중대] 26줄 — 출처를 '명령서'에서 '소장'으로

비대칭 서술(¶86)은 소장에 있다. 12줄에서 "전부 FTC 쪽 주장"이라고 선을 그어 둔 것과도 정합한다.
- 현재: `명령서에는 묘한 비대칭이 하나 적혀 있는데요.`
- 권고: `FTC 소장에는 묘한 비대칭이 하나 적혀 있는데요.`
- (연쇄 확인) 30·42·44줄의 "명령서"는 시정 조치·금지 조항을 가리키므로 **그대로 두어도 맞다.**

### C-5. [경미] 26줄 — 기자 인용 삭제

- 현재: `설정을 찾아보려던 기자들도 AI Overviews나 AI 모드만 빼고 일반 결과는 남기는 설정은 문서상 없더라고 전했고요.`
- 권고: **삭제.** 바로 앞 문장이 소장 ¶86이라는 1차 출처를 이미 들고 있어 보탬이 없고, "기자들"의 특정 보도를 확인하지 못했으며, 일반 보도들은 동시에 "Web 탭으로 우회 가능"을 적고 있어 C-1 수정본과 미묘하게 충돌한다.

### C-6. [경미] 22줄 — 고지의 전달 방식

- 현재: `2025년 4월에 보낸 고지에서`
- 권고: `2025년 4월, 계정을 만들 때 보여 준 고지에서`
  (4월 1일 개정분은 계정 생성 화면에 제시된 직접 고지이고, '보낸' 것은 4월 30일 이메일이다. 바로 뒤 문장이 그 이메일을 따로 다루므로 지금 표현은 두 가지가 겹쳐 읽힌다.)

### C-7. [경미·선택] 26줄 — 범위

- `검색 안으로 들어간 제미나이 기반 AI 모드는` → `검색 안으로 들어간 AI 개요와 AI 모드는`
  (소장 ¶86은 AI Mode와 AI Overviews 둘 다를 적는다. 30줄에서는 이미 둘을 같이 다루고 있어 앞뒤가 맞아떨어진다.)

### C-8. [선택] 보강 가능한 1차 출처 사실

채택하지 않아도 무방하나, 24줄 "동의 테이블의 true는 그대로인데, 그 true가 가리키던 관행이 바뀐 거예요"를 떠받칠 원문이 있다 — 소장 ¶46: 2025년 4월 1일 이전에 계정을 만든 부모의 고지에는 "Gemini"도 "generative AI"도 **단 한 번도 등장하지 않았다**(그런 서비스가 계정 생성 당시 존재하지도 않았다). 글의 메커니즘 설명과 정확히 맞물리는 디테일이다.

---

## D. 종합 판정

- [ ] 발행 가능 (모든 항목 ✓)
- [x] **수정 후 발행** — C-1·C-2는 발행 전 **필수**, C-3·C-4 권장, C-5~C-7 재량
- [ ] 발행 보류

**판단 근거**

1. **시점 규율 위반 없음.** 사건은 발행 이틀 전이고 본문의 모든 날짜가 발행일 이전이다.
2. **의뢰인이 가장 중요하다고 한 4번(비대칭)은 소장 ¶86에 축자적으로 존재한다.** 글의 중심축은 무너지지 않는다. 5번(b)의 가격·보복 금지도 명령서 V.B에 그대로 있다.
3. **다만 그 두 축을 잇는 추론(C-1·C-2)이 명령서 원문과 충돌한다.** 특히 C-1은 도입의 대구와 결말의 근거 ①을 동시에 떠받치는 문장이라, 수정 없이 나가면 1차 출처를 펼친 독자에게 글 전체의 신뢰가 흔들린다. 수치나 날짜가 아니라 **논증의 전제**가 틀린 경우라서 치명으로 분류했다.
4. **수정은 논지를 깎지 않는다.** 오히려 정확한 구조("화면은 있었는데 그 화면을 기본값으로 지정할 자리가 없었다")가 글의 주제인 '끄는 경로 vs 켜는 플래그'와 더 정확히 포개진다. C-2의 단서 조항도 같은 주제의 연장선이다.
5. 단정 금지 지점(12·30·42줄)의 처리는 **원전 대조 후에도 과하거나 모자람이 없었다.** 특히 30줄 괄호는 내부 구현 추측을 스스로 차단하고 있어 그대로 유지 권고.

**본문 수정 후 `scripts/lint-post.mjs` 재실행 필요** (팩트체크 반영으로 본문이 바뀌므로 데일리 절대 규칙 7번 적용).

---

## E. 재활용 메모 (다음 포스트용)

- `FTC v. Google LLC`, **N.D. Cal. No. 5:26-cv-16100** (filed 2026-12-16), 민사 제재금 10억 달러, 위원회 표결 2-0, 주무 Andrew Hasty. **COPPA 규칙 위반 역대 최대.** 직전 기록은 2019년 구글·유튜브 1억 7천만 달러(FTC 1억 3,600만 + 뉴욕주 3,400만, No. 1:19-cv-02642, D.D.C.).
- 명령서 Compliance Date = **법원 승인 +120일**(최대 150일 연장), Web Mode 통제는 학교 계정 +120일 / 그 외 +210일, 효력 5년, 컴플라이언스 프로그램 10년.
- 2026-09-29 **행정명령 14434호**(91 Fed. Reg. 63129)로 미 연방 문서의 생성형 AI 공식 표기가 **"Super Intelligence(SI)"**. 향후 미 규제 문서 인용 시 'SI'가 나와도 오기가 아니다.
- 소장에 담긴 미사용 수치(향후 글감): 2025-10-06 기본 꺼짐 전환 후 미국 일일 제미나이 대화 아동 **7,000명+ → 279명**(10/08), 2026-05-01 기준 Child Supervised Account의 **99% 이상**이 꺼짐 유지; K-12 GWFE는 2025-08-01 기본 켜짐 전환 후 일일 **1.7만(8/15) → 7.8만(9/10) → 10만(9/16)**, 누적 **100만 명 이상**의 아동이 대화; 사전 고지 이메일 개봉률 **27%**(2025-06-17 발송 ~100만 통) / 재발송 **26%** / 10월 설정 점검 메일 **35%**.
- 교차 확인했으나 본문 미사용: 2026-11-03 구글 블로그(Chris Phillips)의 '학교가 AI를 끄면 검색도 못 쓴다' 정책은 **보도로 충분히 확인된다**(TechCrunch 2026-11-03, Michigan Advance 2026-12-12, EdWeek). 팩트 카드에는 "교차 확인 실패"로 적혀 있으나 **실제로는 확인 가능**하며, 이번 합의가 그 정책을 뒤집은 것이라는 맥락(CBS)도 쓸 수 있다. 다음에 이 소재를 다룰 때 재사용 가능.
