# Fact Check Report: migration-assistant-offboarding-blind-spot

- **검증 대상:** `_posts/2026-12-03-migration-assistant-offboarding-blind-spot.md`
- **팩트 카드:** `_workspace/daily/2026-12-03-brief.md`
- **발행 예정일:** 2026-12-03 (KST)
- **검증 수행일:** 2026-12-02~03
- **종합:** **수정 후 발행** — 치명적 오류 1건(법원이 이미 수정 허가), 법리 서술 과장 1건, 기술·포렌식 서술 과장 1건. 나머지 사실관계는 대부분 교차 확인됨.

---

## A. 시점 일관성

- 본문의 모든 날짜가 발행일(2026-12-03) 이전이며, 미래 사건을 과거형으로 쓴 곳은 없다.
- "11월 30일", "11월 27일", "지난 8월 30일", "올해 7월" 모두 2026년 기준으로 정합.
- "재판은 2027년 7월에 잡혀 있습니다" — 미래 사건을 미래형으로 바르게 서술. ✓
- "오늘", "이번 주" 같은 상대 표현은 쓰이지 않았다. ✓

| 인용된 사건 | 실제 일자 | 발행일 대비 | 판정 |
|---|---|---|---|
| 최초 제소 | 2026-07-10 | 이전 ✓ | 유지 |
| 예비 영업비밀 목록 104건 | 2026-08-03 | 이전 ✓ | 유지 |
| 탄 선서진술서 | 2026-08-30 | 이전 ✓ | 유지 |
| 신속 증거개시 일부 인용 | 2026-10-13 | 이전 ✓ | (본문은 날짜 미기재) |
| 배심 재판일 지정 | 2026-10-28 → 2027-07-19 | 이전 ✓ | 유지 |
| 피고 답변서·반소 | 2026-11-27 | 이전 ✓ | 유지 |
| 수정 소장 제출(공동 신청) | 2026-11-30 | 이전 ✓ | 유지 |
| **법원의 수정 허가 명령** | **2026-11-30 서명 / 12-01 docket 기재** | **이전 ✗ (본문은 "아직 허가하지 않았다"고 서술)** | **수정 필수** |

> ⚠ `_style/ai-timeline.md`는 기준 시점이 2026-12-01로 되어 있고 이 사건 항목이 아직 없다. 발행 후 타임라인에 2026-11-30 Apple v. Liu 수정 소장 항목을 추가할 것.

---

## B. 사실 검증

| # | 본문 주장 | 상태 | 근거 | 조치 |
|---|---|---|---|---|
| 1 | 11월 30일, 캘리포니아 북부연방지방법원 산호세에 수정 소장 신청 | ✓ 확인 | apfelpatient(사건번호 5:26-cv-07078-EJD, Judge Edward J. Davila, San Jose), unite.ai, 9to5Mac | - |
| 2 | 올해 7월 오픈AI·io프로덕츠·전직 직원 2명 상대 제소 | ✓ 확인 | 2026-07-10 제소. Axios, TechCrunch, Fortune. 사건명 *Apple Inc. v. Chang Liu et al.* | - |
| 3 | 8월 3일 예비 목록 104건 | ✓ 확인 | unite.ai가 "preliminary trade secret list on August 3, 2026 … 104 trade secrets"로 명시 | 단일 매체 특정이나 수치 104는 다수 매체 교차 확인 |
| 4 | 최소 481건으로 증가 | ✓ 확인 | Engadget, Bloomberg 인용, 24/7 Wall St., TipRanks 등 다수 | 본문 excerpt는 "481건"으로만 적어 **"최소"가 빠짐** → 보완 권고 |
| 5 | 애플이 "빙산의 일각"이라고 적음 | ✓ 확인 | "the tip of the iceberg" — Engadget, 24/7 Wall St. | - |
| 6 | 탕 유 탄 = 아이폰·애플워치 제품디자인 담당 전직 부사장 | ✓ 확인 | Bloomberg 보도 기준 "vice president of iPhone and Watch product design". 현 오픈AI chief hardware officer | - |
| 7 | 2024년 1월 말 복사, 마지막 근무일 2월 2일 | ✓ 확인 | 9to5Mac "January 2024, less than two weeks before his last day"; apfelpatient "Last day at Apple: February 2, 2024" | "1월 말"은 보도의 "2주 미만"에서 역산한 표현으로 정합 |
| 8 | **마이그레이션 어시스턴트(Migration Assistant)를 썼다는 주장** | ✓ 확인 (강함) | 9to5Mac, apfelpatient, TUAW가 모두 "Migration Assistant"를 명시적으로 지목. 본문 중심축으로 쓰기에 출처 충분 | - |
| 9 | 기밀 파일 수만 건 + 업무 이메일 계정 전체 | ✓ 확인 | "tens of thousands of confidential files and his entire Apple work email account" — 9to5Mac, Engadget | - |
| 10 | 2025년 5월 외장 하드디스크로 옮긴 뒤 삭제 | ✓ 확인 | 9to5Mac, apfelpatient | 다만 **발각 경위**는 포렌식 흔적이 아니라 "애플이 소송 중 제출을 요구하자 비로소 인정" → C-3 참조 |
| 11 | 탄의 선서진술서 2026-08-30, "성실한 조치"(diligent steps) | ✓ 확인 | unite.ai가 날짜 8월 30일 명시. 인용문 "diligent steps to ensure that all Apple information was removed from my personal devices" — 9to5Mac | 날짜는 사실상 단일 매체. "지난 8월 말" 정도로 완화해도 무방 |
| 12 | 애플이 이를 거짓이라 주장 | ✓ 확인 | "plainly false" — 9to5Mac | - |
| 13 | 피고 측 11월 27일 답변서, 혐의 전면 부인 + 오픈AI 반소 | ✓ 확인 | unite.ai("answer and counterclaims, filed November 27, 2026"), apfelpatient(소각하 신청 철회 + 반소 12건), Engadget | - |
| 14 | 재판 2027년 7월 | ✓ 확인 | 2027-07-19 오전 9시 배심 재판, Judge Davila. AppleInsider·9to5Mac(2026-10-28 사건관리명령) | - |
| 15 | "법원이 허락한 신속 증거개시" | ✓ 확인 | 2026-10-13 일부 인용·일부 기각. Law360, 9to5Mac | - |
| 16 | **"법원은 아직 소장 수정을 허가하지도 않았고"** | ✗ **오류** | docket: `ORDER GRANTING AS MODIFIED 218 STIPULATION GRANTING APPLE LEAVE TO FILE FIRST AMENDED COMPLAINT. Signed by Judge Edward J. Davila on 11/30/2026. Amended Complaint due by 12/7/2026.` (CourtListener 73602437 / Neoteo / 9to5Mac 12-01 업데이트) | **수정 필수** → C-1 |
| 17 | "애플이 … 신청서를 제출했습니다"(애플 단독 신청인 것처럼) | ⚠ 부정확 | 양측 **공동 신청(joint stipulation)**. 피고는 11-27에 수정 제출에 동의(혐의 인정은 아님) — unite.ai, Neoteo | 완화·보완 권고 → C-4 |
| 18 | 마이그레이션 어시스턴트가 홈 폴더·설치 앱·시스템 설정·로컬 메일을 통째로 복제 | ✓ 확인 | Apple 지원 문서 102613: 전송 항목에 Documents/Apps/User accounts and their data/Settings, 그리고 "Mail: Migration Assistant transfers it" 명시 | 앱은 "호환되지 않거나 최신 버전이 이미 설치된 경우 전송되지 않을 수 있다"는 단서가 있으나 본문 수준에서는 과장 아님 |
| 19 | 전송 경로가 케이블·같은 와이파이·타임머신 백업 | ✓ 확인 | Apple Mac 사용 설명서: "connect the two computers with a cable (such as Ethernet or Thunderbolt) or … same wired or wireless network"; 마법사 선택지 "Mac, Time Machine, or startup disk" | - |
| 20 | 회사 프록시·메일 게이트웨이를 지나지 않는다 | ✓ 확인(추론으로서 타당) | 위 전송 경로가 모두 로컬 링크이므로 성립. Apple 문서는 전송 중 방화벽·VPN·백신 **끄기**를 권고할 정도 | - |
| 21 | 단말 입장에서는 애플 서명 시스템 앱의 로컬 복사 | ✓ 확인 | Migration Assistant는 macOS 기본 탑재 시스템 앱 | - |
| 22 | **"양쪽 기기에 마이그레이션 기록과 파일 메타데이터가 남습니다 … 2년 반이 지난 뒤에 재구성될 수 있었던 이유"** | ⚠ 과장 | 로그는 남지만 `system.log`/`install.log`/Unified Log(`/var/db/diagnostics/*.tracev3`)는 **수일~수주 단위로 롤오버**된다. 2년 반 뒤까지 "마이그레이션 로그"가 남아 재구성의 근거가 됐다는 보도는 없음. 실제 보도는 "애플 측 포렌식 전문가가 퇴사 **이후 탄이 열어 본** 기밀 파일 수백 건을 식별"(apfelpatient·TUAW) | **수정 권고** → C-3 |
| 23 | **"미국 영업비밀 소송에서 원고는 … 하나씩 특정해 적어 내야 하고 / 적어 내지 못한 항목은 다툴 수조차 없다"** | ⚠ 과장·부정확 | ① 연방 DTSA에는 그런 사전 특정 의무 조항이 없다. 캘리포니아 **주법** CCP §2019.210의 요건이고, 연방법원 적용 여부는 N.D.Cal. 내에서도 **판례가 갈린다**(적용 부정 계열 vs. 재판관리·연방 소명기준으로 흡수하는 계열). ② "다툴 수조차 없다"는 절대적 서술은 과함 — 보정·추가·수정이 가능하며, **애플이 104→481로 늘린 이 사건 자체가 반증**이다(다만 Quintara 사건처럼 특정 실패 시 주장이 striking되는 사례는 실재) | **수정 필수** → C-2 |
| 24 | "481은 피해가 커진 게 아니라 주장의 해상도가 올라간 것" | ⚠ 일부만 맞음 | 481에는 원래 104에 없던 **새 범주**(부품 원가·이익률·제품 전략·판매·인사 정보)가 추가됐다. 순수한 '세분화'가 아니라 범위 확장도 섞여 있음 | 완화 권고 → C-5 |
| 25 | "MDM에서 마이그레이션 어시스턴트 실행 자체를 막거나 경보" | ⚠ 근거 약함 | Apple MDM에 '마이그레이션 어시스턴트 차단' 전용 페이로드는 없다. 실무상 Jamf Restricted Software나 Santa 같은 실행 통제 도구로 처리. 본문이 "할 수 있는지 확인해 보라"는 **질문형**이라 사실 오류는 아님 | 유지 가능(선택적 보완) |
| 26 | 고유명사 철자 | ✓ 확인 | Tang Yew Tan / Migration Assistant / io Products / MacBook Air 모두 정확. 본문의 `오픈AI` 한글 표기는 레포 규약(10-13 교정) 준수 | - |

---

## C. 수정 권고 (우선순위 순)

### C-1. [치명적] 32줄 — "법원은 아직 소장 수정을 허가하지도 않았고"

사실과 다르다. 법원은 **11월 30일자로 수정 허가 명령에 서명**했고(docket 12월 1일 기재), **수정 소장 제출 기한을 12월 7일**로 정했다. 발행일(12-03) 기준으로 이 문장은 틀린다. 일부 매체(GuruFocus, Superpower Daily)가 "아직 허가되지 않았다"고 쓴 것은 11-30 당일 기사라 명령 이전 시점이다.

> docket: `ORDER GRANTING AS MODIFIED 218 STIPULATION GRANTING APPLE LEAVE TO FILE FIRST AMENDED COMPLAINT. Signed by Judge Edward J. Davila on 11/30/2026. Amended Complaint due by 12/7/2026.`
> https://www.courtlistener.com/docket/73602437/apple-inc-v-liu/?page=3

**대체 문안(예):**
> "법원은 11월 30일 양측 합의에 따라 소장 수정을 허가했습니다. 수정 소장 자체는 12월 7일까지 내게 되어 있고요. 허가는 '이렇게 적어 내도 된다'는 절차적 승인이지 주장이 맞다는 판단이 아닙니다. 피고 측은 11월 27일 답변서에서 혐의를 전면 부인하면서 오픈AI 쪽 기밀이 애플로 넘어갔다는 반소까지 냈습니다."

오히려 이 쪽이 본문의 논지("481은 입증이 아니라 특정의 해상도")를 **더 깨끗하게** 떠받친다 — 허가가 났는데도 그것이 입증과 무관하다는 점이 더 분명해지기 때문.

---

### C-2. [치명적에 준함] 32줄 — 영업비밀 특정 의무의 절대적 서술

현재 문장:
> "미국 영업비밀 소송에서 원고는 본격적인 증거개시에 들어가기 전에 자신이 주장하는 영업비밀을 합리적인 수준으로 하나씩 특정해 적어 내야 합니다. 적어 내지 못한 항목은 다툴 수조차 없고요."

두 군데가 과하다.

1. "미국 영업비밀 소송에서"는 **캘리포니아**로 좁혀야 한다. 연방 DTSA에는 사전 특정 조항이 없고, 이 요건은 캘리포니아 민사소송법 §2019.210이다. 연방법원이 이를 그대로 적용하는지는 **N.D.Cal. 내에서도 판례가 갈린다**(적용 부정 계열 / '합리적 특정성'을 재판관리·연방 소명기준으로 흡수하는 계열).
2. "다툴 수조차 없고요"는 단정이 지나치다. 특정 목록은 보정·확장이 가능하고, 애플이 104에서 481로 늘린 것 자체가 그 예다. (특정에 실패한 항목이 striking된 사례는 실재하므로 "제대로 적어 내지 못하면 그 항목은 다투지 못할 수 있다" 정도가 정확하다.)

**대체 문안(예):**
> "캘리포니아에서 영업비밀 소송을 하면, 원고는 본격적인 증거개시에 들어가기 전에 자신이 주장하는 영업비밀을 '합리적인 수준으로' 하나씩 특정해 적어 내라는 요구를 받습니다. 연방법원이 이 주법 요건을 그대로 적용하는지는 다툼이 있지만, 실무에서는 대체로 같은 수준의 특정을 요구하죠. 두루뭉술하게 적은 항목은 아예 다투지 못하고 잘려 나갈 수 있습니다."

전문용어 상한(2-B절, 한 편에 3개)을 고려하면 `§2019.210` 조문 번호까지 본문에 넣을 필요는 없다.

---

### C-3. [수정필요] 30줄 — 마이그레이션 로그가 2년 반 뒤 재구성의 근거였다는 서술

현재 문장:
> "양쪽 기기에 마이그레이션 기록과 파일 메타데이터가 남습니다. 2년 반이 지난 뒤에 이 일이 재구성될 수 있었던 이유고요. 2025년 5월에 외장 하드디스크로 옮긴 뒤 맥북에어에서 지웠다는 주장까지 나온 것도 같은 맥락입니다."

세 가지 문제가 겹쳐 있다.

1. **기간이 틀리다.** 2024년 1월 → 2026년 10~11월은 2년 반이 아니라 **2년 10개월**이다. 34줄의 "2년 반 뒤"도 같다. → "거의 3년" 또는 "3년 가까이"로.
2. **로그의 수명이 과장됐다.** macOS가 마이그레이션 활동을 기록하는 것은 맞지만(`system.log`, `install.log`, Unified Log, FSEvents), Unified Log의 `.tracev3`는 보통 수일~수주면 롤오버된다. 3년 가까이 남아 결정적 근거가 됐다는 보도는 없다. 보도가 말하는 것은 애플 측 포렌식 전문가가 **퇴사 이후 탄이 열어 본 기밀 파일 수백 건을 식별**했다는 것이다. → "마이그레이션 기록" 대신 **"파일과 그 파일을 언제 열었는지에 대한 흔적"** 쪽으로 무게를 옮길 것.
3. **외장 하드 건의 인과가 다르다.** 보도에 따르면 외장 디스크는 포렌식 흔적으로 드러난 것이 아니라 **애플이 소송 중 제출을 요구하자 탄이 비로소 그 존재를 인정**한 것이다. "같은 맥락"으로 묶으면 사실과 어긋난다.
4. **내부 논리 충돌.** "양쪽 기기에 남는다"고 해 놓고 바로 다음 문장에서 "그 흔적은 회사 서버가 아니라 개인 기기 안에 남는다"고 한다. 양쪽에 남는다면 애플이 회수한 회사 맥에도 단서가 있었다는 말이 되어, "법원 없이는 못 본다"는 본문의 결론을 스스로 깎는다. 한쪽으로 정리할 것.

**대체 문안(예):**
> "그럼 흔적이 하나도 안 남을까요? 그렇지는 않습니다. 옮겨 간 파일들, 그리고 그 파일을 나중에 언제 열었는지가 받는 기기에 남습니다. 3년 가까이 지난 뒤에 애플 측 전문가가 '퇴사 이후에 열어 본 기밀 파일 수백 건'을 집어낼 수 있었던 것도 그래서고요. 다만 그 흔적은 회사 서버가 아니라 **개인 기기 안에** 남습니다. 거기까지 들여다보려면 법원이 필요하죠."
>
> (외장 하드 건은 별도 문장으로: "2025년 5월에 외장 하드디스크로 옮긴 뒤 맥북에어에서 지웠다는 주장도 나왔는데, 그 디스크의 존재는 소송 중 애플이 제출을 요구하고서야 확인됐습니다.")

---

### C-4. [경미] 12줄 — 수정 신청이 애플 단독인 것처럼 읽힘

"애플이 … 소장을 고쳐 내겠다는 신청서를 제출했습니다"는 **양측 공동 신청(stipulation)**이었다는 점을 빠뜨린다. 피고는 11월 27일 애플의 수정 제출에 동의했고(혐의 인정이나 항변 포기는 아님), 그래서 법원이 11월 30일 바로 허가할 수 있었다. C-1 수정과 함께 한 호흡으로 처리하면 자연스럽다.

---

### C-5. [경미] 32줄 — "해상도가 올라간 것"이라는 설명의 사정거리

481에는 원래 104에 없던 **새 범주**(부품 원가, 이익률, 제품 전략, 판매, 급여·평가를 포함한 인사 정보)가 들어왔다. 순수한 세분화만은 아니다. "주장의 해상도가 올라간 것에 가깝습니다" 앞뒤에 "주장 범위가 넓어진 부분도 있지만" 같은 한 마디를 넣으면 사정거리가 맞는다.

---

### C-6. [경미] 사정거리 — 단정형 서술 2곳

본문 전반은 "소장에 따르면", "~는 주장이고요", "~는 주장까지 나온 것"으로 잘 절제돼 있다. 다만 두 곳이 단정으로 읽힌다.

- **16줄:** "쓴 도구는 마이그레이션 어시스턴트(Migration Assistant)였습니다." — 바로 앞 문장이 "주장이고요"로 끊겨 있어 귀속이 풀린다. → "쓴 도구가 마이그레이션 어시스턴트(Migration Assistant)였다는 겁니다." 정도로.
- **28줄:** "메일 수만 통을 하나씩 내려받은 게 아니라 디렉터리 하나가 통째로 따라간 것이니까요." — 입증되지 않은 사건을 확정 사실로 전제한다. → "~따라갔다는 얘기니까요." 또는 "~따라간 것이 됩니다."

---

### C-7. [경미] 메타데이터·이미지

- **프런트매터 `coverImage: ""`가 비어 있는데**, 본문 맨 끝에는 커버 크레딧(`*커버 이미지: 맥북에어 — Wikimedia Commons, Ryan Morse*`)이 붙어 있고 `_workspace/image-credits-2026.md:213`에도 `covers/migration-assistant-offboarding-blind-spot.jpg`가 등록돼 있다. 셋이 어긋난다. 커버 파일이 실제로 존재하면 `coverImage`를 채우고, 없으면 하단 크레딧 줄을 빼야 한다(hero 폴백에는 크레딧을 달지 않는 것이 규약).
- **본문 중간 이미지 출처 표기**가 `*출처: Wikimedia Commons*`인데, 크레딧 파일에는 저작자 `bangdoll`이 기록돼 있다. 커버는 저작자를 적고 본문은 안 적어 표기 수준이 들쑥날쑥하다. 둘 중 하나로 통일 권고(간단 표기 원칙상 `*출처: Wikimedia Commons, bangdoll*` 정도).
- **excerpt:** "104건에서 481건으로 늘렸습니다" → "최소 481건"이 정확하다.

---

## D. 종합 판정

- [ ] 발행 가능
- [x] **수정 후 발행** — C-1(법원이 이미 허가), C-2(영업비밀 특정 의무의 절대적 서술), C-3(마이그레이션 로그·기간·외장 하드 인과) 세 건은 **반드시** 고치고 내보낼 것. C-4~C-7은 권고.
- [ ] 발행 보류

**사정거리 총평:** 시점 규율 위반 없음. 소송상 주장과 입증을 가르는 서술 태도는 전반적으로 양호하다(특히 "481은 입증이 아니라 특정의 해상도"라는 재구성과 34줄의 명시적 "이건 가정입니다만"). 중심축인 '마이그레이션 어시스턴트' 주장은 9to5Mac·TUAW·apfelpatient가 모두 명시적으로 보도하고 있어 **출처가 약하지 않다** — 이 글의 전제는 안전하다. 문제가 되는 것은 사건 사실이 아니라 **법리 한 문장과 포렌식 한 문단의 과장**, 그리고 **12-01 이후 바뀐 소송 상태를 반영하지 못한 한 문장**이다.

> 본문 수정 후 `node scripts/lint-post.mjs _posts/2026-12-03-migration-assistant-offboarding-blind-spot.md` 재실행 필요.

---

## E. 주요 근거 URL

- CourtListener docket (Apple Inc. v. Liu, 5:26-cv-07078-EJD): https://www.courtlistener.com/docket/73602437/apple-inc-v-liu/?page=3
- 9to5Mac (2026-11-30, Migration Assistant·"diligent steps"·"plainly false"·외장 하드·11-27 반소): https://9to5mac.com/2026/11/30/apple-escalates-openai-lawsuit-alleges-ex-hardware-vp-cloned-his-work-mac-before-leaving/
- unite.ai (8/3 예비목록 104건·탄 진술서 8/30·11/27 답변서·허가 미서명 시점 기준): https://www.unite.ai/apple-seeks-to-amend-openai-lawsuit-with-481-asserted-trade-secrets/
- apfelpatient (사건번호·판사·산호세·마지막 근무일 2024-02-02·11/27 반소 12건·Doc 218): https://www.apfelpatient.com/news/apple-vs-openai-tang-tan-mac-cloned
- Engadget (481·"tip of the iceberg"·탄 직책): https://www.engadget.com/2331910/apple-claims-in-court-filing-that-openai-stole-481-trade-secrets/
- TUAW (2026-12-01, Migration Assistant·수백 건 파일): https://www.tuaw.com/2026/12/01/apple-presents-new-evidence-in-openai-trade-secrets-lawsuit
- Neoteo (11/30 허가 서명·12/7 제출기한): https://www.neoteo.com/en/apples-481-alleged-trade-secrets-and-the-courts-order
- AppleInsider (2027-07-19 배심 재판): https://appleinsider.com/articles/26/10/29/apple-and-openai-wont-face-off-over-trade-secrets-until-july-2027
- 9to5Mac (2026-10-27, 신속 증거개시 일부 인용): https://9to5mac.com/2026/10/27/apple-wins-expanded-access-to-evidence-in-openai-trade-secrets-lawsuit/
- Axios (2026-07-10 제소): https://www.axios.com/2026/07/10/apple-sues-openai-trade-secret-theft
- Apple 지원 102613 (Migration Assistant 전송 항목·경로): https://support.apple.com/en-us/102613
- Apple Mac 사용 설명서 mh27921 (케이블/이더넷/썬더볼트·동일 네트워크): https://support.apple.com/en-au/guide/mac-help/mh27921/26/mac
- CCP §2019.210 조문: https://codes.findlaw.com/ca/code-of-civil-procedure/ccp-sect-2019-210/
- §2019.210 연방법원 적용 분열 / striking 사례: https://trademarklawyermagazine.com/california-federal-court-strikes-nine-of-eleven-alleged-trade-secrets-under-ccp-2019-210/
