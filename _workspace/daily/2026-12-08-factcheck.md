# Fact Check Report: arc-agi-2-grand-prize-verifier

- **대상:** `_posts/2026-12-08-arc-agi-2-grand-prize-verifier.md`
- **팩트 카드:** `_workspace/daily/2026-12-08-brief.md`
- **검증일:** 2026-12-08 (KST)
- **검증자:** fact-checker (웹 1차 출처 직접 확인 + 1위 기술보고서 PDF 원문 대조)

---

## A. 시점 일관성 (최우선 검사)

- **발행일:** 2026-12-08 (KST), 프런트매터 `date: 2026-12-08 09:00:00 +0900`

| 본문의 시점 표현 | 실제 | 발행일 대비 | 판정 |
|---|---|---|---|
| "12월 4일 2026년 대회 결과 공개" | 블로그 게시일 **04 Dec 2026** (Mike Knoop) | 4일 전 ✓ | 유지 |
| "작년 우승 점수가 24.03%" | ARC Prize **2025** 1위 NVARC 24.03% | 이전 ✓ | 유지 |
| "상용 모델은 이미 몇 달 전에 90%대"(excerpt) | Claude Opus 5 90.4% (2026-07-24), GPT-6 Astra 95.0% (2026-09-02) | 이전 ✓ | 유지 |
| "재단은 내년 1분기에 ARC-AGI-4를 내놓겠다" | 원문 "aim to launch it in **Q1 2027**" | 2026-12 기준 '내년 1분기' ✓ | 유지 |
| **"2024년부터 걸려 있던 ARC-AGI-2 그랑프리"** | ARC Prize 그랑프리 공약은 **2024-06-11** 출범 때. 단 그때 대상은 **ARC-AGI-1**. **ARC-AGI-2는 2025-03 출시**, ARC-AGI-2 그랑프리는 2025년부터 | **불일치 ✗** | **수정 필요 (아래 C-1)** |
| **excerpt "2년 넘게 주인이 없던 ARC-AGI-2 그랑프리"** | ARC-AGI-2 기준으로는 2025-03 ~ 2026-12 = **약 1년 9개월** | **불일치 ✗** | **수정 필요 (아래 C-1)** |

- **사후 시점 표현:** "훗날", "결국", "돌이켜보면" 등 없음 ✓
- **용어 시점성:** ARC-AGI-2/3/4, 캐글 2026 트랙, 필즈 모델, 투파 랩스 — 전부 발행일 시점에 존재 ✓
- **비고:** 본문은 템플릿 H(사실 리드형)로 시작하며 연도로 열지 않음 ✓

---

## B. 사실 검증

| # | 주장 | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 1 | ARC Prize 재단이 12월 4일 2026년 대회 결과 공개 | ✓ 확인 | [arcprize.org/blog/arc-prize-2026-results-analysis](https://arcprize.org/blog/arc-prize-2026-results-analysis) — "04 Dec 2026", Mike Knoop | - |
| 2 | 1위 이치아 첸(Yi-Chia Chen)/필즈 모델, 비공개 평가 **91.25%** | ✓ 확인 | 같은 블로그 입상표 "Yi-Chia Chen @ Fields Model 91.25%" + 본문 삽입 이미지 원본과 일치 | - |
| 3a | 85% 넘긴 팀 **넷** | ✓ 확인 | 블로그 "The four teams that cleared 85% shared the $150k bonus pool" (91.25 / 90.00 / 87.22 / 85.56) | - |
| 3b | 작년(2025) 우승 점수 **24.03%** | ✓ 확인 | 블로그 + [ARC Prize 2025 기술보고서](https://arxiv.org/abs/2601.10904) (NVARC 24.03%) | - |
| 3c | 수상작 전부 오픈소스 | ✓ 확인 | 블로그 "All winning solutions are open-sourced, and they can be run offline" | - |
| 4 | "프런티어 모델 세 종이 ARC-AGI-1, 2, 3에서 거의 만점" | ✓ 확인 | 블로그 원문 **"Three frontier models have near-perfect scores on ARC-AGI-1, 2, and 3."** (거의 축자 일치) | - |
| 5 | 검증 리더보드 상용 모델 ARC-AGI-2가 "90%대 초중반" | ✓ 확인 | [arcprize.org/leaderboard](https://arcprize.org/leaderboard): 95.8 / 95.0 / 94.2 / 94.2 / 93.8 / 93.8 / 93.3 / 92.5 / 91.3 / 90.4 / 90.0 — **과장 아님**(오히려 최상단 95.8%는 '중후반'이라 보수적 서술) | - |
| 6 | 그랑프리 조건 = 85% + 누구나 돌려 볼 수 있는 해법 공개, **2024년 출범 때** 명시 | ✓ 확인 (조건) / ✗ 부분오류 (대상 벤치마크·기간) | 블로그 원문 "When we launched ARC Prize in **2024**, we committed to keeping the Grand Prize going until someone crossed **85%** and **released a solution anyone could run**." / [2024 기술보고서](https://arxiv.org/abs/2412.04604): 2024-06-11 출범, 85% 그랑프리 $600k, MindsAI는 55.5%로 최고점이었으나 **코드 미공개로 수상 자격 상실** → 공개 조건 실재 확인 | **조건 서술(본문 21줄)은 유지. 단 1문단의 "2024년부터 걸려 있던 **ARC-AGI-2** 그랑프리"는 수정 (C-1)** |
| 7 | 캐글 제약: 노트북 12시간 / L4 GPU 4대 / 인터넷 차단 / 외부 API 불가 | ✓ 확인 | 1위 기술보고서 초록 "87.22 on ARC-AGI-2 using **four L4 GPUs within twelve hours**"; [arcprize.org/competitions/2026/arc-agi-2](https://arcprize.org/competitions/2026/arc-agi-2) "No internet access during evaluation"; 블로그 "under Kaggle's compute limits, with no internet access" | **단, ARC-AGI-3 트랙은 조건이 다름(RTX PRO 6000 1대·9시간) → C-3 참고** |
| 8 | ARC 문항 = 입력·출력 격자 예시 몇 쌍 + 시험용 입력 **1개** | ⚠ 근거 약함(일부 단순화) | 1위 보고서 서론 "infer transformation rules from a few input–output examples and apply them to **new inputs**"(복수); 2026 대회 규정 "For **each test input**, participants predict exactly 2 outputs. … average across **all task test outputs**" → 문항당 시험 입력이 2개 이상인 경우가 존재 | **"하나"를 단정하지 않도록 완화 (C-4)** |
| 9 | "ARC-AGI-2에서는 검증 가능한 보상을 쓴 RL이 코드 작성·점검 능력을 크게 끌어올렸다"고 재단이 적음 | ✓ 확인 | 블로그 원문 **"On ARC-AGI-2, reinforcement learning with verifiable rewards made models much better at writing and checking code."** (축자 일치) | - |
| 10 | ARC-AGI-2가 무차별 탐색으로 풀리는 문제를 설계 단계에서 제외, 2020년 캐글에서 풀린 문제 전량 제외 | ✓ 확인 | [arcprize.org/arc-agi/2/](https://arcprize.org/arc-agi/2/) 체인지로그 "Removed tasks from **eval sets** that were susceptible to brute force search" / "all solved tasks from original 2020 Kaggle contest" | **'평가셋에서' 범위 명시 권고 (C-5, 선택)** |
| 11 | 보고서 제목 "No Silver Bullets for Top-Ranked ARC-AGI-2 & 3 Agents" | ✓ 확인 | PDF 표지 원문 동일. 저자 Yi-Chia Chen(기술 리드), Simon Frieder(교신). 한국어 의역 「상위 ARC-AGI-2·3 에이전트에 은탄환은 없다」 **적절** | - |
| 12 | **1,760억 파라미터** + 전문가 가지치기 + 3비트 양자화 + L4 4대 + 추론 서버 수정 + 궤적 기반 RL | ✓ 확인 (자릿수 포함) | 초록: "To deploy the **176B-parameter LLM** … we combine **expert pruning, three-bit expert quantization** and quantization-aware distillation. We **adapt SGLang** … **reducing memory pressure** and repeated prefill … **offline reinforcement learning (RL) on trajectories** from the deployed runtime." 베이스 모델은 오픈소스 **Qwen3.8-Flash-Next** | **자릿수 정확 (176B = 1,760억) ✓** |
| 13 | ARC-AGI-2 구성: 여러 에이전트가 떨어진 작업 공간에서 각자 변환 프로그램 생성·시험, 리파이너가 해법을 보고 후보 답을 고침 | ✓ 확인 | 초록 원문 "**independent agents construct and test transformation programs in separate workspaces, and a refiner inspects their solutions and revises candidate outputs**" — 본문이 거의 축자 번역. 재단 블로그의 요약("two agents wrote and tested solutions independently, then a third compared their answers")과도 정합 | - |
| 14 | ARC-AGI-3 1위 투파 랩스, 에이전트가 자기 에뮬레이터를 작성해 한 수 쓰기 전 계획 시험 | ✓ 확인 (수식어 1개 제외) | 블로그: Tufa Labs 1위 **72.56%**, "could **write its own emulator and try out a plan before spending a move** in the game" / "nearly the same Python harness for both static puzzles and interactive games" | **"되돌릴 수 없는 한 수"의 '되돌릴 수 없는'은 출처에 없음 → 삭제 권고 (C-6)** |
| 15 | ARC-AGI-3 **2위가 필즈 모델**, 그 방식이 "학습을 가중치가 아니라 파일에" | ✓ 확인 (**팀 혼동 없음**) | 블로그 ARC-AGI-3 2위 "Yi-Chia Chen @ Fields Model **71.16%**". 1위 기술보고서 초록: "For **ARC-AGI-3**, test-time learning happens only through the context and the agent's own files: each agent tests hypotheses … and **records confirmed rules, ruled-out hypotheses and reusable scripts in files that persist across context windows**. **No weights are trained on the test games.**" → 본문 서술이 **그 팀의 ARC-AGI-3 방식이 맞음** | **단서 1개 필요: 같은 보고서에 "One selected submission per track uses RL-trained weights … swapped in after six hours on ARC-AGI-3"가 있어 '가중치 학습을 아예 안 했다'로 읽히면 안 됨 → C-7** |
| 16 | ARC-AGI-3 그랑프리 70만 달러 미수령, ARC-AGI-4는 2027 Q1 목표 | ✓ 확인 | 블로그 "The **$700k** ARC-AGI-3 Grand Prize **remains unclaimed**." / "aim to launch it in **Q1 2027**" | - |

### 부수 확인

| 항목 | 상태 | 비고 |
|---|---|---|
| 본문 삽입 이미지 `/images/inline/arc-agi-2-grand-prize-verifier-scores.jpg` | ✓ 존재·내용 일치 | 실제 파일을 열어 대조: 1st 91.25% ~ 8th 83.19%, 캡션의 수치·순위 전부 일치. 하단에 "$275k Grand Prize", "$150k bonus pool" 문구까지 포함 |
| 삽입 이미지 출처 표기 `*출처: ARC Prize*` | ✓ 적정 | 재단 공식 페이지 캡처 |
| 커버 이미지 | ✓ 존재 | `public/images/covers/arc-agi-2-grand-prize-verifier.jpg` 실존(데이터센터 GPU 랙 사진). 프런트매터 `coverImage: ""`는 빌드 스크립트의 슬러그 파일명 폴백 규약에 부합(`_workspace/build_posts_json.py` 87~89줄) |
| 하단 커버 크레딧 `Wikimedia Commons, CSIRO` | ✓ 일치 | `_workspace/image-credits-2026.md` 223줄 — "CSIRO ScienceImage 11313 The CSIRO GPU cluster at the data centre.jpg", CC BY 3.0 |
| 인명 표기 | ✓ | Yi-Chia Chen → 이치아 첸, Tufa Labs → 투파 랩스, Fields Model → 필즈 모델. 낯선 고유명사 한글(영어) 병기 규칙 준수 |
| 제목 규칙 | ✓ | ` : ` 없음, 평서문 종결 아님(질문형), 24자 |
| `### ▸` 소제목 | ✓ 0개 | 본문 약 2,400자 → 0개 기준 충족 |
| 굽은 따옴표 / `현지시각` / 본문 `OpenAI` | ✓ 없음 | |
| ⚠ `scripts/lint-post.mjs` | **미실행** | 이 세션에 Bash 권한이 없어 린터를 돌리지 못함. **본문 수정 후 ghostwriter/오케스트레이터가 반드시 실행할 것** |

---

## C. 수정 권고 (우선순위 순)

### C-1. [치명적] 12줄 + 7줄(excerpt) — 그랑프리의 연도·기간을 ARC-AGI-2에 잘못 붙였다

**문제:** "2024년부터 걸려 있던 **ARC-AGI-2** 그랑프리", excerpt "**2년 넘게** 주인이 없던 **ARC-AGI-2** 그랑프리".
2024-06-11 출범 당시 그랑프리의 대상은 **ARC-AGI-1**이었다. ARC-AGI-2는 2025년 3월에 나왔고, ARC-AGI-2 그랑프리는 2025년부터다(2026-12 기준 약 1년 9개월). 재단이 "2024년에 내건 공약을 계속 유지했다"고 쓴 것은 맞지만, 그 공약을 "ARC-AGI-2 그랑프리"라고 부르면 틀린다. 숫자에 밝은 독자가 바로 잡아낼 지점이고, 바로 그 85%/2년이 글의 리드 문장이라 치명으로 분류한다.

**대체 문장 (본문 12줄 첫 두 문장):**
> ARC Prize 재단이 12월 4일 2026년 대회 결과를 공개했습니다. 2024년 ARC Prize 출범 때 "누군가 85%를 넘길 때까지 유지하겠다"며 내건 그랑프리가 드디어 주인을 찾았는데요. 올해 대상 벤치마크였던 ARC-AGI-2에서, 필즈 모델(Fields Model) 팀의 이치아 첸(Yi-Chia Chen)이 비공개 평가셋 91.25%를 받았습니다.

**대체 문장 (excerpt):**
> 2024년 ARC Prize 출범 때 내건 그랑프리가 두 해 반 만에 주인을 찾았습니다. 그런데 상용 모델은 이미 몇 달 전에 90%대였어요. 12월 4일에 넘은 선은 점수가 아니라 조건이었습니다.

*(이 경우 21줄의 "재단은 그랑프리를 걸면서 85%를 넘기는 것에 더해…"와 중복되므로, 21줄을 "그 조건이 처음부터 두 개였거든요. 85%를 넘길 것, 그리고 누구나 돌려 볼 수 있는 해법을 공개할 것." 정도로 줄이면 자연스럽다.)*

---

### C-2. [경미, 선택] 21줄 — 그랑프리 공개 조건의 근거를 한 줄로 보강할 수 있다

본문의 "누구나 돌려 볼 수 있는 해법을 공개하는 쪽에 상금을 주겠다"는 재단 블로그 표현 그대로라 사실 문제는 없다. 다만 이 조건이 **실제로 집행된 선례**가 있어(2024년 MindsAI가 55.5%로 최고점이었으나 코드를 공개하지 않아 수상 자격을 잃음) 한 줄 보태면 "조건이 글의 축"이라는 논지가 훨씬 단단해진다. 분량 부담이 있으면 생략해도 무방.

> 참고: 2026년 대회 규정 문서상으로는 그랑프리가 '최고 점수 Solution Writeup' 심사 방식으로 적혀 있고 85%는 보너스 프라이즈 트리거로 분리돼 있다. 본문은 재단이 결과 발표에서 직접 쓴 프레이밍("크로스 85% + 공개")을 따르고 있으므로 **수정 불필요**. 다만 독자 반론이 들어올 수 있는 지점이라 기록해 둔다.

---

### C-3. [경미] 21줄 — "캐글 대회의 제약"을 ARC-AGI-2 트랙으로 한정하라

12시간·L4 4대는 **ARC-AGI-2 트랙**의 조건이다. 같은 대회의 ARC-AGI-3 트랙은 조건이 달라서(1위 보고서 초록: "75.56 on ARC-AGI-3 using **one RTX PRO 6000** within **nine hours**"), 본문 37줄에서 ARC-AGI-3 이야기가 나오는 순간 독자가 같은 상자로 오해한다.

**대체:**
> ~~캐글 대회의 제약은 이렇습니다.~~ → **ARC-AGI-2 트랙의 캐글 제약은 이렇습니다.**

---

### C-4. [경미] 25줄 — "시험용 입력 하나"를 단정하지 말 것

ARC 문항에는 시험 입력이 둘 이상인 경우가 있다(2026 규정: "For each test input, participants predict exactly 2 outputs … average across all task test outputs"). 논지에 영향은 없지만 단정하면 틀린다.

**대체:**
> 한 문항은 입력 격자와 출력 격자가 짝지어진 예시 몇 쌍, 그리고 답을 맞혀야 할 **시험용 입력으로** 되어 있습니다.

---

### C-5. [경미, 선택] 29줄 — 제외 범위를 '평가셋'으로 명시

체인지로그는 "Removed tasks from **eval sets**"다. 학습셋까지 뺀 것은 아니다.

**대체:**
> ARC-AGI-2는 설계 단계에서 무차별 탐색으로 풀리는 문제를 **평가셋에서** 일부러 빼 버렸어요.

---

### C-6. [경미] 37줄 — "되돌릴 수 없는 한 수"에서 '되돌릴 수 없는'을 뺄 것

출처는 "before **spending** a move"다. 한 수가 비용이라는 뜻이지, 되돌릴 수 없다고는 쓰지 않았다.

**대체:**
> …자기가 쓸 에뮬레이터를 직접 작성해 두고, **한 수를 실제로 쓰기 전에** 거기서 계획을 먼저 시험해 봤습니다.

---

### C-7. [경미] 37줄 — "학습을 가중치에 넣지 않고"에 '시험 대상 게임으로는'을 보강

초록은 "**No weights are trained on the test games**"이고, 같은 문단에 "One selected submission per track uses **RL-trained weights**, … swapped in after six hours on ARC-AGI-3"가 있다. 즉 가중치 학습 자체를 안 한 게 아니라, **풀어야 할 게임으로는** 학습하지 않고 시험 중 학습을 전부 파일에 쌓았다는 뜻이다. 현재 문장은 본문 31줄의 "궤적으로 강화학습까지 돌렸습니다"와 정면으로 부딪쳐 보인다.

**대체:**
> 같은 대회에서 2위를 한 필즈 모델 쪽은, **푸는 게임으로는 가중치를 학습시키지 않고 시험 중 배운 것을 전부 파일에 적었습니다.** 확인된 규칙, 배제된 가설, 다시 쓸 스크립트를 파일로 적어 두고 컨텍스트 창이 바뀌어도 이어서 읽는 방식입니다.

---

### C-8. [제안, 사실 아님] 수치 보강 기회

- 37줄에 ARC-AGI-3 점수를 넣으면 "1위/2위"가 구체화된다 — 투파 랩스 **72.56%**, 필즈 모델 **71.16%**.
- 31줄의 "1,760억 파라미터짜리 오픈소스 모델"에 모델명(**Qwen3.8-Flash-Next**)을 붙일 수 있다. 다만 스타일 가이드 2-B절(전문 용어 한 편에 3개까지)과 저자의 "수치는 논지를 떠받칠 때만" 습관을 고려하면 **넣지 않는 편이 낫다**고 본다. 판단은 ghostwriter에게 넘긴다.

---

## D. 종합 판정

- [ ] 발행 가능 (모든 항목 ✓)
- [x] **수정 후 발행** — 치명 1건(C-1), 경미 5건(C-3·C-4·C-6·C-7, 선택 C-2·C-5)
- [ ] 발행 보류

**요약:** 검증 대상 16개 주장 중 **14개 ✓ 확인**, 1개 ⚠ 단순화(#8), 1개 ✗ 부분오류(#6의 연도·대상 벤치마크). 특히 혼동 위험이 컸던 **#12 파라미터 자릿수(176B = 1,760억)**, **#13 ARC-AGI-2 구성 서술**, **#15 ARC-AGI-3 2위 팀 귀속**은 1위 기술보고서 초록 원문과 **축자 수준으로 일치**하며 팀 혼동 없음. 재단 인용문 2건(#4, #9)도 영문 원문과 거의 축자 일치. 수치(91.25 / 24.03 / 85 / 70만 달러 / Q1 2027)는 전부 1차 출처에서 확인.

**필수 후속:** C-1을 반영한 뒤 `node scripts/lint-post.mjs _posts/2026-12-08-arc-agi-2-grand-prize-verifier.md`를 실행할 것(이 세션에서는 Bash 미사용으로 미실행).

---

## E. 참조한 1차 출처

- https://arcprize.org/blog/arc-prize-2026-results-analysis (Mike Knoop, 04 Dec 2026)
- https://arcprize.org/arc-agi/2/ (체인지로그: 브루트포스 취약 문항·2020 캐글 기출 제외)
- https://arcprize.org/leaderboard (검증 리더보드 ARC-AGI-2 상용 모델 점수)
- https://arcprize.org/competitions/2026/arc-agi-2 (인터넷 차단, pass@2, 오픈소스 요건)
- https://preprints.friederrrr.org/ARC_Prize_2026_Chen_Frieder.pdf (1위 기술보고서, 초록·서론 직접 대조)
- https://arxiv.org/abs/2412.04604 (ARC Prize 2024 기술보고서 — 2024-06-11 출범, 85% 그랑프리, 코드 미공개 시 자격 상실)
- https://arxiv.org/abs/2601.10904 (ARC Prize 2025 기술보고서 — NVARC 24.03%)
- https://arxiv.org/abs/2505.11831 (ARC-AGI-2 벤치마크 논문 — 2025-03 출시)
