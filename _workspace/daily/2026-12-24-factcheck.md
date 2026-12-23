# Fact Check Report: 2026-12-24-nvidia-material-weakness-control-environment

검증일: 2026-12-23 (발행 예정 2026-12-24 09:00 KST)
검증 대상: `/home/user/namojo.github.io/_posts/2026-12-24-nvidia-material-weakness-control-environment.md`
팩트 카드: `/home/user/namojo.github.io/_workspace/daily/2026-12-24-brief.md`

**종합: 치명적 오류 0건. 본문의 모든 날짜·수치·고유명사·인용·개념 설명이 교차 확인을 통과했다.**
개념 설명 3개(중요한 취약점 정의 / 통제 층위 / S&P 등급 조립)는 모두 권위 있는 기준(PCAOB AS 2201·COSO·S&P Corporate Methodology)과 어긋나지 않는다.
아래 C절의 경미한 지적 7건(완화·정밀화 권고)만 반영하면 발행 가능.

---

## A. 시점 일관성 (최우선 검사)

- **발행일:** 2026-12-24 (KST). 본문 기준 시점은 12월 23~24일.

| 본문 표현 | 인용된 사건 | 실제 일자 | 발행일 대비 | 판정 |
|---|---|---|---|---|
| "12월 22일 ... AA에서 AA-로" | S&P 강등 | 2026-12-22(현지) | 이전 ✓ | 유지 |
| "11월 25일 하향 검토 대상에 올린" | CreditWatch negative 등재 | 2026-11-25 | 이전 ✓ | 유지 |
| "올린 지 한 달이 채 안 돼" | 11-25 → 12-22 = 27일 | — | 정확 ✓ | 유지 |
| "사정은 2주 전으로 거슬러 올라갑니다" | 10-Q 제출 12-09 → 발행일 12-24 = 15일 | — | ✓ (보름) | 유지 |
| "12월 9일에 낸 분기보고서" | 10-Q 제출 | 2026-12-09 (EDGAR 파일 타임스탬프 2026-12-09 16:41 ET) | 이전 ✓ | 유지 |
| "2026년 10월 25일로 끝나는 분기" (인용 블록) | 회계분기말 | 2026-10-25 | 이전 ✓ | 유지 |
| "올해 1월 기준으로 '내부통제가 유효하다'고 했던" | FY2026 회계연도말 ICFR 유효 결론 | 2026-01-25 | 이전 ✓ (2026년 1월 = "올해" 맞음) | 유지 |
| "2006년 이후 처음" | 직전 분기보고서 지연 | 2006-09 (스톡옵션 부여 감사위 조사) | 이전 ✓ | 유지 |

- **사후 시점 표현 검사:** "훗날", "결국", "돌이켜보면" 등 **0건**. 본문의 시간 표현은 전부 발행 시점 기준의 현재·과거형.
- **용어 시점성:** material weakness, tone at the top, Speak Up Hotline, CreditWatch, 아웃룩 — 모두 발행일 이전에 통용. 문제 없음.
- **상대 표현 재검:** "2주 전"(12-09, 실제 15일), "한 달이 채 안 돼"(27일), "올해 1월"(2026-01-25) — **3건 모두 정확**.
- **⚠ 참고(오류 아님):** `_style/ai-timeline.md`에 **12-09 10-Q 중요한 취약점 공시**와 **12-22 S&P 강등**이 아직 등재돼 있지 않다(현재 마지막 엔비디아 항목은 12-10 베라 루빈 소유권 유지). 발행 후 타임라인 2줄 추가 권고. 다만 12-21 S.6088 칩 수출통제 법안 통과 항목이 있어, 본문이 말하는 "이미 하락 중이던 주가" 맥락과 충돌하지 않음을 확인했다.

---

## B. 사실 검증

### B-1. S&P 조치 (중점 검증 1)

| # | 본문 주장 | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 1 | "S&P 글로벌 레이팅스가 12월 22일" | ✓ 확인 | stockanalysis(12-22 화) · analyticsindiamag(S&P 보고서 12-22자) · 파이낸셜뉴스·경향신문(12-22 현지시간) | - |
| 2 | "장기 신용등급을 AA에서 AA-로 한 단계" | ✓ 확인 | 위 4곳 전부 일치. 단기 A-1+는 유지(본문 미언급, 문제 없음) | - |
| 3 | "아웃룩은 네거티브" | ✓ 확인 | stockanalysis "Outlook: Negative" · 국내 2곳 "전망 부정적" | - |
| 4 | "11월 25일 하향 검토 대상에 올린" | ✓ 확인 | stockanalysis "flagged a possible downgrade on November 25 ... gave itself 90 days, acted after 27" | - |
| 5 | "경영·지배구조 평가가 '중립'에서 '다소 부정적'으로" | ✓ 확인 | stockanalysis "lowered its assessment from neutral to moderately negative" + 파이낸셜뉴스·경향 "'중립'에서 '다소 부정적'". **용어 검증:** S&P Corporate Methodology(2024-01-07) M&G 수정항목 척도는 positive / neutral / **moderately negative** / negative 4단계 — 번역 정확 | - |
| 6 | "사업 경쟁력과 재무상태가 여전히 강하다고 적었다" | ✓ 확인 | stockanalysis "describes Nvidia's competitive position and finances as strong" · analyticsindiamag "strong market position and financial profile" (2곳 교차) | - |
| 7 | "수출통제 준수와 경영진 행위를 둘러싼 당국 조사" | ✓ 확인 | stockanalysis "Federal and state authorities are investigating its export compliance and management's conduct" | - |
| 8 | "아직 위반이 확정된 것이 없다고 S&P도 함께 적어" | ✓ 확인 | stockanalysis "S&P noted the investigations have not established any violations" | - |
| 9 | "회사가 스스로 공시한 내부통제의 취약점"이 강등 사유 | ✓ 확인 | stockanalysis: S&P가 중요한 취약점 공시 + 보고서 지연을 주된 계기로 들었고, "material control weaknesses call into question the effectiveness of its control environment"를 인용 | - |
| 10 | "무게가 실린 쪽은 앞입니다"(= 조사보다 내부통제) | ⚠ 해석 | 출처별로 무게중심이 갈린다. stockanalysis는 중요한 취약점을 주 계기로, 반면 **국내 보도(파이낸셜뉴스·경향)와 analyticsindiamag는 수출통제 조사·국가안보 위험관리 역량을 전면에** 세운다 | C-1 참조 (완화 권고) |

### B-2. 엔비디아 10-Q 공시 (중점 검증 2)

| # | 본문 주장 | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 11 | "12월 9일에 낸 분기보고서" | ✓ 확인 | EDGAR 0001045810-26-000101 파일 전체 타임스탬프 2026-12-09 · cellcog "filed at 21:41 UTC on the last day of the extension" | - |
| 12 | 분기말 2026-10-25 | ✓ 확인 | 파일명 nvda-20261025 · cestrian "as of October 25, 2026" | - |
| 13 | "경영진이 적절한 '윗선의 기조(tone at the top)'를 세우지 못해 통제 환경을 유효하게 설계·유지하지 못했다" | ✓ 확인 | 10-Q/12b-25 축자 "We did not design and maintain an effective control environment as senior management failed to set an appropriate tone at the top." (cestrian·cellcog·compound·vlsi.kr 4곳이 동일 문장 인용) | C-4(주어 정밀화) |
| 14 | "임원들이 행동강령과 이해상충 정책이 요구하는 관계 자진신고를 하지 않았다" | ✓ 확인 | 축자 "Senior management failed to report their relationships as required by NVIDIA's Code of Conduct"(cellcog, 12b-25 인용) · compound·cestrian 동일 | - |
| 15 | "Speak Up Hotline에 올라온 제보를 평가하고 윗선으로 올리는 통제가 작동하지 않았다" | ✓ 확인 | compound "Controls for evaluating and escalating hotline reports were ineffective" · cellcog 축자 "the outcomes of prior reports involving the former executive officer were not escalated to the appropriate personnel" + 정책에 에스컬레이션 시점 규정 부재 | - |
| 16 | "CEO와 CFO는 공시통제가 '유효하지 않다'고 결론" | ✓ 확인 | cestrian 축자 "Huang and Kress conclude that Nvidia's disclosure controls and procedures were not effective as of October 25, 2026" · compound·cellcog 일치 | C-5(주어 분리) |
| 17 | "올해 1월 기준 '내부통제 유효' 결론과 거기 붙은 회계법인 의견도 더는 신뢰할 수 없다" | ✓ 확인 | cestrian 축자 "Management's conclusion that internal control was effective at January 25, 2026 should no longer be relied on. Nor should the part of PricewaterhouseCoopers' audit report that covers internal control at that date." 결정일 2026-12-03(감사위 협의 후) | C-5·C-6 참조 |
| 18 | "분기보고서가 늦은 것은 2006년 이후 처음" | ✓ 확인 | stockanalysis "first late quarterly report since September 2006, when an audit committee review of its stock option grants held up the filing" + 2006년 사건 자체는 SEC 8-K·Nasdaq 통지(2006-09, 7/30 종료 분기 10-Q 지연)로 1차 확인 | - |
| 19 | 중요한 취약점의 **개수**를 본문이 말하는가 | ✓ 미언급(지시 준수) | 숫자 표현 0건. 다만 열거 형식이 완결성을 암시 | C-2 참조 |

### B-3. 인용 블록의 원문 충실도 (중점 검증 3)

본문 20줄:
> 이 중요한 취약점들은 과거에 공시된 연결재무제표나 2026년 10월 25일로 끝나는 분기의 재무제표에 왜곡을 초래하지 않았습니다. 다만 이 취약점들은 연간 또는 중간 재무제표에, 적시에 예방되거나 적발되지 못하는 중요한 왜곡을 초래할 수 있습니다.

원문(10-Q Item 4):
> These material weaknesses did not result in a misstatement of our previously issued historical consolidated financial statements or the Condensed Consolidated Financial Statements for the fiscal quarter ended October 25, 2026. However, these material weaknesses could result in a material misstatement to our annual or interim consolidated financial statements that would not be prevented or detected on a timely basis.

**판정: ✓ 확인 — 두 갈래 구조가 원문 취지와 어긋나지 않는다.**

- 전반부: 원문이 "a misstatement"(material 없음)이고 번역도 "왜곡"(중요한 없음) — **수식어 처리 정확**. 전반부에만 "중요한"을 붙였다면 원문보다 약한 진술이 됐을 텐데 그러지 않았다.
- 후반부: "a **material** misstatement ... **that would not be prevented or detected on a timely basis**" → "**적시에 예방되거나 적발되지 못하는 중요한** 왜곡" — 수식 관계·부정 범위 모두 일치.
- 역접("However" → "다만")과 시제(과거 사실 / 미래 가능성) 대비도 보존.
- 검증 경로: SEC 원문 Item 4는 본 환경의 WebFetch가 1.67MB 문서를 85,118자에서 절단해 **직접 열람 실패**(offset 60000·76000 모두 재무제표 주석 구간). 대신 ① **WebSearch가 SEC 문서 본문을 대상으로 해당 문장의 존재와 "October 25, 2026" 구간 포함을 확인**, ② cellcog가 10-Q 인용으로 전반부 축자 제시, ③ compound·cestrian·analyticsindiamag가 후반부를 동일 취지로 서술 — 3경로 교차.
- ⚠ 사소: "Condensed Consolidated Financial Statements"를 "분기의 재무제표"로 옮겨 '요약(condensed)'이 빠졌다. 독자 가독성상 허용 범위이며 의미 왜곡은 없음.

### B-4. 시정계획 (중점 검증 4)

| # | 본문 항목 | 상태 | 증거 |
|---|---|---|---|
| 20 | "임원 대상 이해상충 교육 의무화" | ✓ 확인 | cellcog(10-Q) "Training on the Code of Conduct and Conflict of Interest Policy for executive officers and senior management, reported to the board's governance committee" · compound "Executive training" · cestrian 동일 |
| 21 | "이사회와 CEO에 직접 보고하는 최고준법책임자 신설" | ✓ 확인 | cellcog 축자 "Appoint a Chief Compliance Officer" / "reports to both the board and the CEO" · compound "with adequate resources, reporting to the board and the CEO" · cestrian "reporting to the board, its committees and the chief executive" |
| 22 | "핫라인 에스컬레이션 규정 재작성" | ⚠ 어감 | 10-Q 원문 취지는 "**review** of the Speak Up Hotline and Conflict of Interest Policy, including how relationships are reported and escalated"(cellcog) / cestrian "a review of the hotline and conflict policies". compound만 "rebuilt". **'재작성'은 '재검토'보다 강함** |
| 23 | "엔비디아가 내놓은 것은 (3가지)입니다" | ⚠ 완결성 | 10-Q 시정계획은 **4항목**이며 네 번째 "Additional training and communication for all employees"(cellcog·cestrian)가 빠졌다. 본문 3항목은 전부 실재하나 '전부'로 읽힌다 |
| 24 | "새 규정을 쓰는 것으로 끝나지 않고 ... 기록이 쌓여야" | ✓ 확인 | compound "the weaknesses will not count as fixed until the new controls have operated long enough to be tested, and that timing is uncertain" · cellcog 축자 "The timing of the completion of the remediation is uncertain". 본문이 "예측은 아닙니다. 다만 ~ 합리적인 가정"으로 명시 한정 — 적절 |

### B-5. 개념 설명의 정확성 (중점 검증 5 — 이 글의 본체)

**(a) "중요한 취약점"의 정의 — ✓ 정확**

본문 24줄: "중요한 왜곡이 적시에 예방되거나 적발되지 못할 '합리적 가능성'이 있는 상태".

기준: PCAOB AS 2201 Appendix A ¶A7 (= SEC Regulation S-X Rule 1-02(a)(4)) — "a deficiency, or a combination of deficiencies, in internal control over financial reporting, such that there is a **reasonable possibility** that a **material misstatement** of the company's **annual or interim** financial statements **will not be prevented or detected on a timely basis**." 본문의 세 요소(중요한 왜곡 / 적시 예방·적발 실패 / 합리적 가능성)가 전부 대응한다. 엔비디아 12b-25 자체가 이 정의를 "a deficiency, or a combination of deficiencies"로 인용하고 있음도 확인(vlsi.kr).

- ⚠ **단 한 군데:** 같은 줄 끝의 "**결함이 아니라** 적발 능력의 구멍이죠"는 정의와 충돌한다. 공식 정의상 중요한 취약점은 **그 자체가 '결함(deficiency) 또는 결함들의 조합'**이다. 앞 문장("틀린 숫자를 가리키지 않아요") 맥락상 '숫자의 결함'을 뜻하려는 것이 분명하지만, 바로 두 문장 전에 저자가 정의를 정확히 제시했기 때문에 회계 쪽 독자에게는 모순으로 읽힌다 → C-3.

**(b) 거래 수준 통제 / 통제 환경의 층 구분 — ✓ 통상 프레임워크와 어긋나지 않음**

- COSO: 통제 환경은 "the set of standards, processes, and structures that provide the basis for carrying out internal control across the organization"이며 "has a pervasive impact on the overall system of internal control"(Deloitte COSO 해설). 17개 원칙 중 5개가 통제 환경에 속한다. **'바닥'이라는 본문의 배치가 COSO의 foundation 서술과 일치.**
- 전사 수준(entity-level) 대 프로세스·거래 수준(process/transaction-level) 구분은 SOX 404 실무의 표준 용어이며, 본문의 "위층/아래층"은 이 구분을 그대로 따른다.
- 본문 32줄의 핵심 주장 — "여기 구멍이 나면 위층 점검 결과의 증거 능력이 함께 떨어진다" — 는 PCAOB의 top-down 접근과 실무 서술에 부합한다: "Strong entity-level controls can reduce the testing needed at the process level; weak ones expand it."
- ⚠ 단순화 1건(오류 아님): **통제 환경은 COSO 5개 구성요소 중 하나**이고 전사 수준 통제의 한 부분이다. 본문의 2층 모델은 이를 '통제 환경 = 아래층 전부'로 압축했다. 2-B절(설명의 깊이) 기준상 독자의 결론에 필요한 만큼만 설명한 것으로 보아 **허용 가능한 단순화**로 판정한다. COSO·전사통제 용어를 끌어들이면 오히려 2-B절 위반(전문용어 3개 한도)이 되므로 현 상태 유지 권고.
- 본문 32줄 "엔비디아가 과거의 유효 결론과 회계법인 의견까지 거둬들인 이유가 이거예요"는 출처가 명시한 인과가 아니라 **저자의 해석**이다. 다만 ① 취약점이 통제 환경 층에 있고 ② 그것이 2026-01-25 시점에도 존재했기 때문에 과거 유효 결론이 무너진다는 추론은 타당하고, 서술이 단정이 아니라 설명조라 허용 범위. (10-13 교정이 요구한 '출처 바깥의 사고'에 해당)

**(c) S&P 등급 조립 서술 — ✓ 정확**

본문 34줄: "사업위험과 재무위험으로 기준점을 잡은 다음 수정항목을 얹어 만듭니다."

- S&P Corporate Methodology: business risk profile + financial risk profile → **anchor**(기준점) → 여기에 수정항목(modifiers) 적용 = diversification/portfolio effect, capital structure, financial policy, liquidity, **management and governance**, comparable ratings analysis.
- M&G가 수정항목이라는 점이 핵심인데 이것이 정확하다("Application of the criteria results in a management and governance modifier, which is a component of its corporate methodology framework", S&P 2024-01-07).
- 따라서 "앞의 둘이 멀쩡했고 움직인 쪽은 수정항목"이라는 본문의 구조 설명은 **실제 S&P 조치의 형태(M&G만 1단계 하향)와 정확히 맞물린다.**
- 참고(본문 반영 불필요): S&P는 2024년 적용 결과 전체 발행자의 약 57%가 neutral, 1/3 이상이 moderately negative라고 밝혔다 — 엔비디아가 간 자리가 이례적으로 낮은 등급대는 아니다. 본문이 이 점을 주장하지 않으므로 문제 없음.

### B-6. 고유명사·숫자·URL 스캔

- 고유명사: S&P 글로벌 레이팅스 ✓ / 엔비디아 ✓ / Speak Up Hotline ✓(엔비디아 공식 제보 창구 명칭) / material weakness ✓ / tone at the top ✓. 인물명·직함은 본문에 등장하지 않음(젠슨 황·콜레트 크레스 미언급 — 팩트 카드의 "이사회 조사 구체 내용은 다루지 않는다" 방침과 일치).
- 숫자 전수: 12월 22일 / AA / AA- / 11월 25일 / 12월 9일 / 2026년 10월 25일 / 2006년 / "세 분기"(비유 속 가상 수치) / "두 사람"(비유). **금액·퍼센트·인원 수치는 본문에 0건** — 검증 리스크가 낮게 설계돼 있다.
- URL·외부 서비스명: 본문에 외부 URL 0건. 하단 커버 이미지 크레딧 줄도 없음(`coverImage: ""` 비어 있음 — 2026-09-04 규칙상 커버가 없거나 출처 없는 폴백이면 크레딧 줄을 넣지 않는 것이 맞음. **커버를 실사로 채우면 하단 크레딧 한 줄 추가 필요**).
- 직접 인용 스캔: 인용 블록 1개(B-3에서 검증) + 따옴표 안 용어 7개("중요한 취약점" / "윗선의 기조" / "유효하지 않다" / "내부통제가 유효하다" / "합리적 가능성" / "확인된 문제는 없습니다" / "확인된 문제 없음"). 뒤의 둘은 저자가 만든 일반적 예시 문구이지 특정 기업 인용이 아니므로 검증 대상 아님.

---

## C. 수정 권고 (우선순위 순)

**치명적: 없음.**

1. **[경미·판단] 7줄 excerpt + 14줄** — "실적이 꺾여서가 아니라 **내부통제 때문**인데요" / "그러니까 무게가 실린 쪽은 앞입니다."
   S&P는 **내부통제 취약점과 당국 조사 둘 다**를 들었고, 어느 쪽이 주된 동인인지는 출처마다 갈린다(stockanalysis는 취약점 쪽, 국내 보도·analyticsindiamag는 수출통제·국가안보 위험관리 쪽). 본문 12줄이 두 사유를 모두 적고 "조사 쪽은 위반 미확정"이라는 근거까지 대 놓았으므로 논지 자체는 방어되지만, excerpt는 조사를 지운 채 단정한다.
   → excerpt 두 번째 문장을 "실적이 꺾여서가 아니라 내부통제와 당국 조사 때문인데요." 또는 "실적이 꺾여서가 아닙니다."로.
   → 14줄은 "그러니까 지금 확정된 사실만 놓고 보면 무게가 실린 쪽은 앞입니다." 정도로 한 단어만 보강하면 해석임이 드러난다.

2. **[경미] 16줄** — 세 항목 열거가 **전체 목록으로 읽힌다**. 출처는 2개(cestrian)와 4개(compound)로 갈리고, compound가 네 번째로 드는 '관계 정보가 재무보고·공시 담당자에게 제때 전달되지 않은 통제 실패'가 본문에 없다. 개수를 쓰지 말라는 지시는 지켰으나 형식이 개수를 암시한다.
   → "...스스로 공시했습니다. **공시된 내용은 이런 것들입니다.** 경영진이 ... 못했다는 것, ... 작동하지 않았다는 것." 처럼 한 문장을 끼우거나, 끝에 "**같은 것들이 적혀 있습니다.**"로 닫으면 완결성 암시가 사라진다. (38줄에서 "개수를 세는 건 별 의미가 없습니다"라고 직접 말하므로 앞뒤도 맞아떨어진다.)

3. **[경미] 24줄** — "**결함이 아니라** 적발 능력의 구멍이죠"가 바로 앞에 제시한 정의와 형식논리상 충돌(공식 정의상 중요한 취약점은 '결함 또는 결함들의 조합'이다).
   → "**틀린 숫자가 아니라** 적발 능력의 구멍이죠" 또는 "**숫자의 결함이 아니라** 적발 능력의 구멍이죠".

4. **[경미] 16줄 첫 항목 주어** — 10-Q 원문은 "**We**(회사) did not design and maintain an effective control environment **as** senior management failed to set an appropriate tone at the top"로, 설계·유지의 주어는 회사이고 경영진은 사유다. 본문은 "경영진이 ... 세우지 못해 ... 못했다는 것"으로 한 주어에 묶었다.
   → "적절한 '윗선의 기조(tone at the top)'를 세우지 못한 탓에 유효한 통제 환경을 설계·유지하지 못했다는 것" 정도면 원문 구조와 맞는다. (의미 왜곡은 없으므로 선택 사항)

5. **[경미] 16줄 뒷부분 주어 승계** — "CEO와 CFO는 ... 결론 내렸고, ... 과거 결론과 ... 의견도 더는 신뢰할 수 없다고 **밝혔습니다**"에서 뒤 절의 주어가 CEO·CFO로 읽힌다. 공시통제 결론은 CEO·CFO의 것이 맞지만, **신뢰 철회 결정은 2026-12-03 회사가 감사위원회와 협의해 내린 것**이다.
   → "...결론 내렸습니다. **회사는** 올해 1월 기준으로 ... 더는 신뢰할 수 없다고 밝혔고요." 로 문장을 끊으면 정확해진다.

6. **[경미·선택] 16줄** — 신뢰 철회의 사정거리. 철회 대상은 **내부통제에 대한** 경영진 결론과 PwC 의견이며, **재무제표 자체에 대한 감사의견은 철회되지 않았다**(cestrian 명시). 본문의 "거기 붙은 회계법인 의견"이 이미 내부통제 쪽을 가리키므로 오류는 아니지만, 바로 다음 문단이 "분식회계 이야기처럼 들립니다"로 받기 때문에 한 겹 더 명확히 해 두면 오독을 막는다.
   → "...과거 결론과 **거기에 붙은 회계법인의 내부통제 의견**도 더는 신뢰할 수 없다고..." (단어 두 개 추가)

7. **[경미] 36줄 시정계획** — ① "핫라인 에스컬레이션 규정 **재작성**"은 10-Q의 "review ... including how relationships are reported and escalated"보다 강하다. ② "엔비디아가 내놓은 것은 (3가지)**입니다**"는 4번째 항목(전 직원 대상 추가 교육·커뮤니케이션)을 지운 채 완결로 읽힌다.
   → "엔비디아가 내놓은 것**은** ..." → "엔비디아가 내놓은 것**중에는** 임원 대상 행동강령·이해상충 교육, 이사회와 CEO에 직접 보고하는 최고준법책임자 선임, 핫라인·이해상충 정책 재검토**가 있습니다**." 로 바꾸면 ①②가 동시에 해소되고, 바로 뒤의 "전부 사람과 윗선 쪽이에요"라는 논지도 그대로 성립한다(빠졌던 4번째 항목도 '전 직원 교육'이라 같은 층이다).

### 발행 전 기계 점검(미실행 — 본 에이전트에 Bash 없음)

`node scripts/lint-post.mjs _posts/2026-12-24-nvidia-material-weakness-control-environment.md`를 **C절 반영 후 반드시 재실행**. 수기로 본 결과는 모두 통과 예상:
- 제목 "엔비디아 등급 강등, 숫자는 안 틀렸는데?" — ` : ` 없음 ✓ / 평서문 종결 아님(물음표) ✓ / 23자(20~30 범위) ✓ / 기사 헤드라인+구어 질문형 ✓
- `### ▸` 소제목 0개 ✓ (본문 약 2,400자로 2,500자 미만 → 0개가 규칙)
- 금칙 관용구("더 정확한 표현은,", "증명하는 것과 증명하지 않는 것", "그럼에도, 우린 ~ 사이에서 갈등하게 됩니다") 0건 ✓
- "현지시각" 0건 ✓ / 본문 "OpenAI" 표기 0건(해당 없음) ✓ / 굽은 따옴표 0건 ✓
- 연도로 시작하는 도입부 아님 ✓ (템플릿 H 사실 리드형)

### 발행 후 후속

- `_style/ai-timeline.md`에 2건 추가 권고: **2026-12-09 엔비디아 10-Q 중요한 취약점 공시**(통제 환경·이해상충 자진신고·핫라인 에스컬레이션, 공시통제 not effective, 2026-01-25 ICFR 결론·PwC 의견 신뢰 철회(12-03 결정), 2006-09 이후 첫 분기보고서 지연, **⚠ 취약점 개수 출처 불일치 2 vs 4 — 세지 말 것**) / **2026-12-22 S&P AA→AA- 강등**(아웃룩 네거티브, 11-25 CreditWatch 등재 후 27일, M&G 중립→다소 부정적, 단기 A-1+ 유지, 위반 미확정 명시, 추가 강등 트리거: 수출통제 위반 확정·중국 익스포저 공시 오도·점유율 상실·부채 1.5x EBITDA 초과).
- 커버 이미지가 비어 있음(`coverImage: ""`). 실사 이미지를 넣으면 **본문 맨 끝에 구분선 + `*커버 이미지: {피사체} — {출처}*` 한 줄**을 함께 추가해야 한다(2026-09-04 규칙).

---

## D. 종합 판정

- [ ] 발행 가능 (모든 항목 ✓)
- [x] **수정 후 발행** (치명적 오류 0건, 경미한 완화·정밀화 권고 7건)
- [ ] 발행 보류

**근거:** 시점 규율 위반 0건. 검증 항목 24건 중 ✓ 확인 20건, ⚠ 완화·정밀화 권고 4건, ✗ 오류 0건, ? 검증 불가 0건. 중점 검증 5개 영역(S&P 조치 / 10-Q 공시 / 인용 블록 번역 / 시정계획 / 개념 설명) 모두 통과했고, 특히 **글의 본체인 개념 설명 세 가지는 PCAOB AS 2201·COSO·S&P Corporate Methodology 기준으로 정확**하다. C-1(excerpt의 단정)과 C-2(열거의 완결성 암시)만 반영하면 저자 권위에 대한 리스크가 사라진다.

### 검증의 한계 (명시)

1. **SEC 10-Q Item 4 직접 열람 실패.** 본 환경의 WebFetch가 1.67MB HTML을 85,118자에서 절단해 Item 4 구간에 도달하지 못했다(offset 60000·76000 모두 재무제표 주석). 인용 블록은 **WebSearch의 SEC 문서 본문 조회 + 2차 출처 3곳(cellcog 축자·compound·cestrian) 교차**로 확인했다. 전문 확인이 필요하면 로컬 환경에서 `curl`로 내려받아 Item 4를 직접 읽는 것을 권한다.
2. **S&P 보도자료 원문 미확인.** 전부 언론 보도 기반(stockanalysis·analyticsindiamag·파이낸셜뉴스·경향신문). 다만 핵심 4개 사실(날짜·AA→AA-·아웃룩·M&G 중립→다소 부정적)은 **영문 2곳 + 국내 2곳이 일치**해 신뢰도가 충분하다. seekingalpha·qz는 403으로 열리지 않았다.
3. **중요한 취약점 개수는 끝내 확정하지 못했다.** cestrian 2개 / compound 4개 / cellcog·vlsi.kr 무언급. 본문이 개수를 쓰지 않은 것은 **올바른 판단**이며, C-2만 반영하면 남은 암시도 제거된다.

### 출처

- https://stockanalysis.com/news/nvidia-credit-rating-cut-sp-aa-minus/ (S&P 강등 상세, M&G 중립→다소 부정적, 위반 미확정, 사업·재무 강건)
- https://stockanalysis.com/news/nvidia-delays-10-q-material-weaknesses/ (12-04 NT 10-Q, 12-03 신뢰 철회, 2006-09 이후 첫 지연)
- https://www.cestriancapitalresearch.com/nvidia-nvda-late-10-q-no-restatement-controls-not-effective/ (취약점 2개설, Huang·Kress 공시통제 not effective, PwC 내부통제 의견 한정 철회, 시정계획 4항목)
- https://compound.ie/wealth/nvidia-late-10-q-material-weaknesses-controls/ (취약점 4개설, 시정계획 3항목, 2026-01-25)
- https://cellcog.ai/blog/nvidia-delays-10q-material-weaknesses/ (10-Q 축자 인용, 시정계획 4항목, 타임라인)
- https://www.vlsi.kr/en/nvidia-10q-control-delay-en/ (12b-25 분석, material weakness 정의 인용)
- https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000101/ (EDGAR 파일 목록 — 제출일 2026-12-09 확인)
- https://analyticsindiamag.com/ai-news/nvidia-credit-rating-cut-to-aa-as-sp-flags-governance-concerns (12-22, 강등 사유 비중, 무디스 Aa1 전망 하향)
- https://www.fnnews.com/news/202612230248006927 (국내 1 — AA→AA-, 단기 A-1+ 유지)
- https://www.khan.co.kr/article/202612230810001/ (국내 2 — M&G 중립→다소 부정적, 추가 하향 경고)
- https://pcaobus.org/oversight/standards/auditing-standards/details/AS2201 (중요한 취약점 정의)
- https://www.deloitte.com/ng/en/services/audit/perspectives/coso-control-environment.html (COSO 통제 환경 = 기반)
- https://spglobal.com/ratings/en/research/articles/240626-how-management-and-governance-modifiers-influence-corporate-ratings-13155785 (M&G 수정항목 척도 positive/neutral/moderately negative/negative)
