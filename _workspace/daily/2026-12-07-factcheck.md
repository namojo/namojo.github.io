# Fact Check Report: 2026-12-07-mmlu-answer-key-shared-errors

- 검증 일시: 2026-12-07
- 대상: `/home/user/namojo.github.io/_posts/2026-12-07-mmlu-answer-key-shared-errors.md`
- 1차 출처: arXiv:2612.02380 전문(HTML)을 offset 0 / 20,000 / 30,000 / 40,000 / 50,000 / 100,000 / 150,000 / 160,000 구간으로 나눠 직접 확인. CryptoSlate·TokenPost 보도 2건 교차.
- **종합 판정: 수정 후 발행** (치명적 오류 없음. 중요 5건 / 경미 5건)

---

## A. 시점 일관성

- **발행일:** 2026-12-07 (KST)

| 인용된 사건 | 실제 일자 | 발행일 대비 | 판정 |
|---|---|---|---|
| arXiv:2612.02380 v1 제출 | 2026-12-01 18:31 UTC | 이전 ✓ | 유지 |
| CryptoSlate 보도 | 2026-12-03 19:00 GMT | 이전 ✓ | 유지 |
| TokenPost 보도 | 2026-12-03 | 이전 ✓ | 유지 |
| MMLU-Redux 전문가 감사 | 선행 연구(2024~) | 이전 ✓ | 유지 |

- **사후 시점 표현:** "훗날", "결국", "돌이켜보면" 등 없음 ✓
- **미래 사건을 과거처럼 쓴 곳:** 없음 ✓
- **용어 시점성:** 오차 상관, MMLU, 리워드 모델, LLM 심판 — 모두 발행일 이전부터 통용 ✓
- **프리프린트 표기:** 본문 이미지 캡션(25행)에 "아직 동료심사를 거치지 않았습니다" 명시 ✓

→ **시점 규율 위반 없음.**

---

## B. 사실 검증

| # | 본문 주장 | 상태 | 근거 |
|---|---|---|---|
| 1 | "두 모델이 같은 문항에서 함께 틀리는 정도를 오차 상관"(14행) | ✓ 확인 | 논문 §2: "We measure how alike two models err by the correlation of their errors over items." 팩트카드의 ϕ_jl = corr(m_j, m_l), m_ij = 1[y_ij ≠ r_i]와 일치. 일상어 치환으로 적절. |
| 2 | 12월 1일 제출 / 콜로라도대 볼더 / 저자 2인(18행) | ✓ 확인 | arXiv abs: "Submitted 1 December, 2026, 18:31:19 UTC", v1. 저자 Liang Yue, Eric A. Vance, "University of Colorado Boulder, Boulder, Colorado, USA" (HTML 헤더). |
| 3 | "MMLU의 5,406문항"(18행) | ⚠ 오해 소지 | 논문 §3.1: "corrected 85 keys among the **5,406 questions we use**", Appendix A: "The questions are the 5,406 that MMLU-Redux marked as sound or re-keyed with a stated correction… questions it flagged for other faults are left out." 즉 **MMLU 전체가 아니라 부분집합**. MMLU 테스트셋은 14,042문항(cais/mmlu test split). → C-2 참조 |
| 3b | "대학 수준의 지식을 묻는 다지선다 시험"(18행) | ⚠ 근거 약함 | MMLU는 57개 과목을 초등~전문직 수준까지 포괄(Professional Medicine은 의사면허시험, High School Psychology는 AP 기출). "대학 수준"은 일부만 설명. 4지선다는 맞음. → C-6 |
| 4 | "앤트로픽, 구글, 오픈AI의 최신 모델을 네 개씩 모두 열두 개"(18행) | ✓ 확인(단서 있음) | 논문 §3.1: "twelve current models, four each from Anthropic, Google and OpenAI." 다만 같은 절에 "The twelve are **one model per tier** of each lab's current line"도 있음 — 플래그십 4종이 아니라 각 사 현행 라인업의 **등급별 1개씩**. "최신 모델을 네 개씩"은 'current line'의 번역으로 허용 범위이나 독자가 '최상위 모델 4종'으로 읽을 여지. → C-7 |
| 5 | 만장일치 불일치 문항 69개(18행) | ✓ 확인 | 논문: "On 69 MMLU questions all twelve models give one answer and the key another." CryptoSlate·TokenPost 동일. |
| 6 | 34개 기교정 / 29개 추가 확인 / 정답지 지지 0건 / 미결 6개(20행) | ✓ 확인 | 논문: "Agreement of all twelve alone flags **34** of the experts' 85 corrections." / "The sources show **29** of these keys wrong and **uphold none**; **six** stay open." 근거 구성은 인용문헌 27 + 수학적 유도 1 + 내부 모순 1 = 29. |
| 7 | 결판난 63개 전부 정답지 오류, 그중 61개 모델 정답(20행) | ✓ 확인 | 논문: "Of the 69 unanimous questions the key is wrong on at least 63 and at most all 69." / "so the models' answer is right on **61 of the 63**." TokenPost·CryptoSlate 동일. |
| 8 | 홈시어터/순수출/GDP 예시(22행) | ✓ 확인 | CryptoSlate: "MMLU's answer key indicated that **both would decline**." / "All 12 models instead selected the answer stating that **net exports would fall while GDP remained unchanged**." 설명도 기사와 일치 — 세인트루이스 연준 인용 "the corresponding increase in imports offsets that contribution to GDP". 경제학적으로도 정확(GDP = C+I+G+(X−M), 소비 +X와 수입 +X가 상쇄). ※ 이 예시는 arXiv 전문 본문에서는 확인되지 않았고(부록 표에 있을 가능성) **CryptoSlate 경유 사실**임. |
| 9 | 0.57 대 0.53 / 0.50 대 0.51 / "정확도 80% 넘는 이전 세대 27개"(32행) | ✓ 확인 | 논문 §3.3: "By MMLU's key, the frontier models' errors correlate more than those of **the 27 earlier models above 80% accuracy** (0.57 against 0.53)." / "By the experts' key they do not (0.50 against 0.51)." 순서(최신 대 이전)도 본문과 일치. |
| 10 | "틀린 정답지가 두 최신 모델 사이에 0.16을 얹고 있었다"(32행) | ⚠ 수치는 맞으나 배치가 왜곡 | 논문 §3.3: 틀린 정답지가 두 프런티어 모델의 오차 상관에 더하는 값 0.16 [0.11, 0.21](Table 3 "Correlation added by wrong keys (Lemma 1) 0.16 [0.11, 0.21]") — **수치 자체는 정확**. 그러나 바로 다음 문장이 "**Correcting the keys lowers the frontier's correlation only from 0.57 to 0.50, less than the keys add**"(정답지를 고치면 분모인 오차 분산도 함께 줄기 때문)이다. 초고는 0.57→0.50을 말한 직후 "0.16을 얹고 있었던 겁니다"로 이어서 **0.16을 그 하락폭의 설명처럼** 제시한다. 실제 하락폭은 0.07이고, 두 집단 격차에서 제거된 몫은 0.06 [0.04, 0.08]이다. → **C-1(중요)** |
| 11 | 85개 중 34개만 포착 → "60% 가까이 놓칩니다"(34행) | ✓ 확인 | 85 − 34 = 51, 51/85 = 60.0%. TokenPost도 "unanimous model disagreement would have missed 51 of them (about 60%)". 논문도 재현율 한계를 명시. |
| 12 | 35개 판정은 저자 한 사람이 모델 답·선행 감사 결과를 알고 내렸고, 논문이 이를 밝히며 블라인드 점검을 덧붙였다(34행) | ✓ 확인 | 논문 Appendix A: "The source verdicts are ours, made by **one of us who knew the models' answers and the experts' verdicts**." / "the blind crowd check as an independent estimate." |
| 13a | "논문의 실험에서 심판들은 자기 회사 모델을 편들었다"(38행) | ✗ 귀속 오류 | 초록은 "judges favour their own makers' models **on a public leaderboard**"이고, 본문 근거는 Arena-Hard **공개 판정 데이터**("a judge places the chatbots of its own maker 2.5 [1.7, 3.1] places higher"). 반면 저자들이 직접 돌린 Arena 배틀에서는 **"our judges do not favour their makers' chatbots"** — 정반대 결과를 논문이 함께 보고한다. "논문의 실험에서"는 틀린 귀속. → **C-3(중요)** |
| 13b | "각 모델을 그 모델과 무관한 심판으로만 채점했더니 사람이 매긴 순위와의 일치도가 0.19 → 0.69"(38행) | ✓ 확인 | 초록: "Recusal grades each model only with the judges unrelated to it" / "raises the rank correlation with the human order from 0.19 to 0.69." 본문: "recusal by group raises the rank correlation from 0.19 to 0.69"(SmolLM2-1.7B·OLMo-2-1B·Llama-3.1-8B 세 베이스 평균, 단일 심판 기준선 0.19). |
| 13c | 실무 권고 "같은 제조사의 심판은 빼야 합니다"(38행) | ⚠ 과잉 일반화 | 논문의 recusal은 **제조사 기준이 아니라 사제(師弟) 관계 기준**이다 — "a group taught by an API judge is graded by the open-weight judges only and the other way round", 무관함은 "심판들끼리의 일치도"로 식별(인간 라벨 불필요). 또 0.19→0.69는 **챗봇 줄 세우기가 아니라 리워드 모델 13개 그룹 줄 세우기** 실험의 수치. → **C-4(중요)** |
| 14 | "채점용 모델 144개에 교사를 배정해 봤더니 모든 심판이 자기 오류를 학생에게 물려줬다"(40행) | ✓ 확인 | 초록: "In an experiment assigning teachers to **144 reward models**, every LLM judge passed its errors to its students." 본문: 주 분석이 "every reward model of the experiment, **144 in all**"을 사용. 142는 **다른 풀**("the 142 public reward models that are neither trained on flipped labels nor safety cost models", RewardBench 2 공개 데이터)이며 **초고는 두 수를 섞지 않았다** ✓. "모든 심판"의 사정거리는 12개 심판("closer to its teacher than the placebo's student is, **for twelve judges of twelve**")이며 초고도 실험 내 진술로 한정하고 있어 문제 없음. |
| 15 | "Check the key, recuse the teacher, name the grader" → "정답지를 확인하고, 교사를 회피시키고, 채점자의 이름을 밝히라"(42행) | ✓ 확인 | 초록 마지막 문장과 일치. 의미 왜곡·과장 없음. 다만 "회피시키고"는 법률 용어(기피/회피)를 직역한 것이라 한국어 가독성이 떨어짐. → C-8(경미) |
| 16 | 커버 크레딧 "Wikimedia Commons, Lexilovescaffeine"(46행) | ✓ 확인 | `_workspace/image-credits-2026.md` 221행에 동일 기재(Scantron form 815-E Half Testing Sheet.png, CC0). 인라인 이미지(222행)도 arXiv 화면 캡처로 등록됨. `coverImage: ""`는 파일명 매칭 관례대로라 문제 없음. |

---

## C. 수정 권고 (우선순위 순)

### [중요] C-1 — 32행, 0.16의 위치가 논문의 명시적 단서와 충돌
현재: "…전문가가 고친 정답지로 같은 계산을 다시 하면 0.50 대 0.51이 됩니다. 격차가 사라집니다. **틀린 정답지가 두 최신 모델 사이에 0.16을 얹고 있었던 겁니다.**"

문제: 논문은 "Correcting the keys lowers the frontier's correlation **only** from 0.57 to 0.50, **less than the keys add**"라고 적으며, 0.16(Lemma 1 분해값)과 실제 하락폭 0.07이 다른 이유(정답지를 고치면 각 모델의 오답률, 즉 분모인 분산도 함께 줄어든다)를 따로 설명한다. 초고의 배치는 0.57→0.50의 하락을 0.16으로 설명하는 것처럼 읽힌다.

권고(택1):
- (a) 안전: 마지막 문장을 **삭제**하고 "격차가 사라집니다."로 끝낸다. 논지에 손실 없음. 그 대신 격차 쪽 수치를 쓰려면 "정답지를 고치자 최신 모델 쪽에서 깎인 몫이 이전 세대보다 0.06 더 컸습니다"가 정확하다.
- (b) 유지하려면 분해값임을 밝힌다: "계산을 분해해 보면 틀린 정답지가 두 최신 모델의 오차 상관에 0.16을 얹고 있습니다. 실제로 정답지를 고쳤을 때 내려간 폭(0.07)은 이보다 작은데, 정답지를 고치면 틀린 문항 자체가 줄어 비교 기준도 함께 줄기 때문입니다."

### [중요] C-2 — 18행, "MMLU의 5,406문항"
MMLU 테스트셋은 14,042문항이고, 논문이 쓴 5,406은 MMLU-Redux가 '건전하다'고 보거나 교정해 둔 문항만 추린 부분집합이다(다른 결함이 지적된 문항은 제외). 현재 문장은 MMLU 전체가 5,406문항인 것처럼 읽힌다.
권고: "**MMLU 문항 가운데 전문가 재검수를 거친 5,406개에**" 또는 "MMLU에서 추려낸 5,406문항에". (이 수정은 34행 "이 데이터셋에서 고친 정답지는 85개"와도 자연스럽게 맞물린다.)

### [중요] C-3 — 38행, "논문의 실험에서 심판들은 자기 회사 모델을 편들었고"
논문의 자기편애 결과는 **공개 리더보드(Arena-Hard) 판정 데이터**에서 나온 것이고, 저자들이 직접 돌린 Arena 배틀에서는 "our judges do not favour their makers' chatbots"라고 **반대 결과**를 명시한다. "논문의 실험에서"는 귀속이 틀렸다.
권고: "**공개 리더보드의 판정 기록을 보면 심판들은 자기 회사 모델을 평균 2.5계단 높게 놓았고**" 또는 최소한 "논문의 실험에서" → "**공개 리더보드 데이터에서**".

### [중요] C-4 — 38행, recusal을 '제조사 기준'으로 옮긴 실무 권고
논문의 recusal은 제조사가 아니라 **가르침의 혈연**(API 심판이 가르친 그룹은 오픈웨이트 심판만으로 채점, 그 역도)으로 나누며, 무관함은 심판들 사이 일치도로 자동 식별한다. 또 0.19→0.69는 **리워드 모델 13개 그룹을 줄 세운** 실험의 값이지 챗봇 순위 매기기의 값이 아니다.
권고: "같은 제조사의 심판은 빼야 합니다" → "**그 모델을 가르쳤거나 같은 계열에서 나온 심판은 빼야 합니다**" 정도로 바꾸고, 뒤 문장도 "각 모델을 혈연이 없는 심판으로만 채점했더니, 사람이 매긴 순위와의 순위상관이 0.19에서 0.69로 올라갔거든요"로. (제조사 분리를 실무 조언으로 권하고 싶다면 "논문의 혈연 기준을 현실에서 가장 거칠게 근사한 것이 제조사 분리입니다" 같은 한 마디로 **논문 결과가 아닌 저자의 확장임을 표시**할 것.)

### [중요] C-5 — 16행·7행(excerpt), 논문이 뒷받침하는 범위를 넘는 단정
- 16행: "그런데 그 숫자를 뜯어 보니 **닮은 쪽은 모델이 아니었습니다.**"
- 7행 excerpt: "모델들이 서로 닮아간다는 측정값의 **상당 부분**이 여기서 나왔습니다."

논문이 보이는 것은 ①교정 후에도 프런티어 쌍의 오차 상관은 **0.50으로 여전히 높고**, ②사라지는 것은 **이전 세대와의 격차**(0.57−0.53 → 0.50−0.51)이며, ③§3.3 말미에 "정답지는 두 모델이 **어느 오답을 고르는지**는 설명하지 못하고, 그 몫은 모델 자신의 것"이라고 직접 선을 긋는다는 점이다. 현재 문장은 '모델 간 유사성 자체가 허상'으로 읽힌다.
권고:
- 16행 → "그런데 그 숫자를 뜯어 보니, **최신 모델이 유독 더 닮아 보이던 부분은 모델 쪽이 아니었습니다.**"
- excerpt → "모델들이 **전보다 더 닮아 간다는 측정값의 격차**가 여기서 나왔습니다."
- (선택) 32행 끝이나 30행 뒤에 한 줄: "물론 정답지를 고쳐도 최신 모델끼리의 오차 상관은 0.50으로 낮지 않습니다. 논문도 어느 오답을 고르는지는 모델 자신의 몫이라고 적어 뒀고요." — 이 한 줄이 들어가면 C-5의 나머지 위험이 거의 사라진다.

### [경미] C-6 — 18행, MMLU 설명
"대학 수준의 지식을 묻는 다지선다 시험"은 57개 과목·초등~전문직 수준을 포괄하는 MMLU를 부분적으로만 설명한다.
권고: "**초등 수준부터 전문 자격시험까지 57개 과목의 지식을 묻는 4지선다 시험**" 또는 간단히 "여러 분야의 지식을 묻는 다지선다 시험".

### [경미] C-7 — 18행, "최신 모델을 네 개씩"
논문 본문의 "four each from Anthropic, Google and OpenAI"와는 맞지만, 같은 절의 "one model per tier of each lab's current line"을 보면 최상위 4종이 아니라 **등급별 1종씩**이다. 왜곡까지는 아니나 "최신 라인업에서 등급별로 하나씩, 회사마다 네 개씩"으로 쓰면 오해가 없다.

### [경미] C-8 — 42행, "교사를 회피시키고"
원문 recuse의 법률적 용례를 직역한 표현이라 한국어로 읽히지 않는다.
권고: "정답지를 확인하고, **가르친 쪽은 채점에서 빼고**, 채점자가 누구인지 밝히라는 것."

### [경미] C-9 — 32행, 비교 설정의 비대칭 (선택)
0.57 대 0.53 비교에서 이전 세대 79개 모델의 답은 HELM에 저장된 **5샷** 결과이고, 최신 12개는 **제로샷**이다. 논문도 두 설정을 나란히 놓은 것이라고 적고, 그래서 각 집단 **내부**에서 정답지 교정 전후 변화를 보는 방식으로 대응한다. 초고의 핵심 논지(같은 모델·다른 정답지)는 영향받지 않지만, "최신 모델이 더 닮았다는 뜻으로 읽히죠"에 기대는 만큼 한 구절 정도는 값이 있다.
권고(선택): "(이전 세대 쪽은 다른 방식으로 답하게 한 기록이라 두 집단을 곧바로 견주기는 어렵습니다. 논문도 그래서 각 집단 안에서 정답지 교정 전후를 비교해요.)"

### [경미] C-10 — 22행, 예시의 출처
홈시어터 문항은 arXiv 전문 본문에서는 확인되지 않았고(부록 수록 가능성) 실제로 확인된 서술 경로는 CryptoSlate 보도다. 사실관계 자체는 보도가 상세하고 정답지·모델 답·연준 근거가 모두 일치하므로 수정 불요. 다만 "논문이 든 예"로 단정하지 말고 현재처럼 주어 없이 서술하는 편이 안전하다(현재 본문은 문제 없음 — 참고용 기록).

---

## D. 기계 점검 (lint)

이 세션에는 Bash가 없어 `node scripts/lint-post.mjs`를 실행하지 못했습니다. **발행 전 반드시 직접 실행**해 주세요. 수동으로 본 범위에서는:

- 제목 ` : ` 없음 ✓ / 평서문 종결 아님("~할 것") ✓ / **길이 19자 — 기준(20~30자) 하한에 1자 못 미쳐 WARN 가능**
- 본문 `OpenAI` 표기 없음(오픈AI 사용) ✓ / `현지시각` 없음 ✓ / 굽은따옴표 없음 ✓
- `### ▸` 소제목 0개 — 본문 약 2,000자이므로 규칙(2,500자 미만은 0개) 부합 ✓
- 금기 관용구("더 정확한 표현은", "증명하는 것과 증명하지 않는 것", "그럼에도, 우린 ~ 사이에서") 0회 ✓
- 연도로 시작하는 도입 아님 ✓
- 분량: 본문 공백 포함 약 2,050자 — 기준(1,600~2,800) 안쪽 ✓
- 커버/인라인 이미지 크레딧이 `_workspace/image-credits-2026.md`와 일치 ✓

※ C-1~C-5를 반영해 본문을 고친 뒤 lint를 **재실행**해야 합니다.

---

## E. 종합 판정

- [ ] 발행 가능
- [x] **수정 후 발행** — 치명적 오류 없음. 핵심 수치(69/34/29/6/63/61/85/5,406/0.57·0.53·0.50·0.51/0.16/0.19→0.69/144)는 전량 1차 출처에서 확인됨. 다만 **C-1(0.16의 배치), C-3(자기편애의 귀속), C-4(recusal의 기준), C-5(과장), C-2(5,406의 모집단)** 다섯 건은 반영 후 발행 권고.
- [ ] 발행 보류

### 참고 — 출처가 침묵한 지점을 초고가 다룬 정도
- 프리프린트·동료심사 전: 이미지 캡션에 명시 ✓
- 판정의 비블라인드성: 34행에 명시 ✓
- 재현율 한계(60% 놓침): 34행에 명시 ✓
- 설정 비대칭(5샷 대 제로샷): **미언급** → C-9(선택)
- 교정 후에도 남는 0.50: **미언급** → C-5 권고에 포함

### 참고 — 팩트 카드 쪽 메모
- 팩트 카드 61행 "국내 기사: 한국어 보도 없음"과, 같은 카드 10행이 출처로 올린 TokenPost는 한국 매체입니다. 다만 해당 기사 본문은 영문이고 한국어 기사는 검색되지 않았으므로 '국내 한국어 보도 없음'이라는 판단 자체는 유지됩니다(쿼터 판정에 영향 없음).
