# Fact Check Report: deepseek-open-weight-release-tiers

- **대상 초고:** `/home/user/namojo.github.io/_posts/2026-12-05-deepseek-open-weight-release-tiers.md`
- **팩트 카드:** `/home/user/namojo.github.io/_workspace/daily/2026-12-05-brief.md`
- **검증 수행:** 2026-12-05 (KST) / 환경 시스템 시각은 2026-12-04 (UTC 기준으로 보임)
- **종합:** **수정 후 발행** — 치명적 오류 1건(철회 보도 출처 범위), 사실 정밀도 오류 1건(모호 비교 → L3 조항), 나머지는 경미.

---

## A. 시점 일관성 (최우선 검사)

- **발행일(프런트매터):** `2026-12-05 09:00:00 +0900`
- **환경 시각:** 시스템은 `2026-12-04`, `_style/ai-timeline.md` 마지막 행도 `2026-12-04 | 오늘`. 한국 시각 기준 12-05 새벽이면 UTC로는 12-04이므로 **모순 아님**. 다만 타임라인 파일의 "오늘" 행 갱신이 필요하다(아래 C-6).

| 인용된 사건 | 실제 일자 | 발행일 대비 | 판정 |
|---|---|---|---|
| 딥시크 「AI 시스템적 리스크 관리 정책 요약」 공개 | 2026-12-03 저녁(중국 시각). IT之家 보도 타임스탬프 **2026-12-03 21:47:50** | 이전 ✓ | 유지 |
| 해외 매체 보도 확산 | 2026-12-04 (신랑과기 09:00, China Daily, SCMP, Reuters 계열) | 이전 ✓ | 유지 |
| 문서 철회 확인 | 2026-12-04 (금) | 이전 ✓ | 유지(출처 서술은 수정 필요, B-11) |
| "오늘 투명성 센터를 직접 열어 보니" | 2026-12-05 직접 조회 | 당일 ✓ | 유지 |
| 캡션 "12월 5일 딥시크 투명성 센터 화면" | 세션 캡처 | 당일 ✓ | 유지(단, 캡처가 12-04 UTC 시간대였다면 날짜를 빼는 쪽이 안전) |

- **요일 교차 검증:** 2026-12-01은 화요일 → 12-03 목요일, 12-04 금요일. China Daily("Thursday")·Techstrong("published Thursday … removed on Friday")와 일치. ✓
- **사후 시점 표현 검사:** "훗날 드러나듯", "결국", "돌이켜보면" 류 **0건**. ✓
- **용어 시점성:** 오픈웨이트·L1~L3·레드라인·투명성 센터 모두 발행일 시점에 존재. ✓
- **발행일 이후 사건 언급:** 없음. ✓

---

## B. 사실 검증

| # | 주장(본문 줄) | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 1 | "12월 3일 저녁 자사 투명성 센터에 「AI 시스템적 리스크 관리 정책 요약」을 올렸다" (L14) | ✓ **확인** | IT之家 기사 타임스탬프 2026-12-03 21:47:50 + "官网透明度中心" 명시 / 163.com "12月3日晚…官方网站透明度中心" / China Daily "published on Thursday" | 유지 |
| 2 | 네 위험 영역 = 공격적 사이버 작전 / 화학·생물 / 유해한 조작 / 통제 상실 (L14) | ✓ **확인** | 신랑과기(网络攻击·化学与生物风险·有害操纵·失控), 163.com, China Daily, SCMP 계열, i10x 모두 동일 4개 | 유지 |
| 2-b | 방사능·핵이 **별도 5번째 영역이 아님** (본문 미언급) | ✓ **확인** | i10x "radiological and nuclear risk is monitored but not assessed separately" / 신랑과기는 화학·생물 항목 괄호 안 참고 평가로 기재 / explainx "tracked but not separately tiered yet". ※ 소속(화학·생물 하위냐, 등급 체계 바깥이냐)은 출처마다 갈리나 **본문이 언급하지 않아 노출 없음** | 조치 불요 (본문이 4개만 쓴 것이 정답) |
| 3 | **"기준점이 둘이고, 둘 다 자기 모델이 아니다. ① 가장 강한 오픈웨이트 모델 ② 가장 앞서 있는 비공개 모델"** (L20) | ✓ **확인** | 신랑과기 축자: "DeepSeek 设定了两个动态参照系 ——「当前最强开源模型」与「全球领先闭源模型」" / i10x(중문 등급표 번역): 하한 "the strongest open-weight model", 상한 **"the leading closed models"**. **독립 2개 출처가 상한을 '비공개(closed)'로 명시** | 유지. ⚠ 단, 영어권 다수(블룸버그 계열 aiweekly·IT之家·163.com·SCMP·China Daily)는 상한을 "frontier reference set / 前沿顶尖模型 / 全球前沿水平"로만 쓴다. "둘 다 자기 모델이 아니다"라는 **핵심 논지는 어느 판본에서도 성립**하므로 안전. 위험을 0으로 두고 싶으면 "가장 앞서 있는 비공개 모델(보도에 따라 '세계 최전선 모델')" 정도로 한 번 받아 줄 수 있음 |
| 4 | L1 = 최강 오픈 모델보다 약하면 그대로 공개 (L20) | ⚠ **근거 약함(정밀도)** | 163.com: "低于现有最强开源权重模型 … 常规评估后 서비스·가중치 공개 가능" / IT之家: 동일 / i10x: "no release gate" | 경미 수정 권고 — "그대로 공개하고" → **"문턱 없이 표준 절차대로 공개하고"**. 원문은 '게이트 없음'이지 '평가 없음'이 아님 |
| 4-b | L2 = 그보다 세지면 별도 심사와 승인 (L20) | ✓ **확인** | IT之家 "레드라인 분석 + 엄격한 완화 + 명시적 승인, 가중치 공개는 ungated 평가·단계적 공개 검토" / 신랑과기 "L2 이상 가중치 공개는 윤리위 승인 필수" | 유지. **본문이 L2의 상한 경계 문구를 쓰지 않아 ai-tldr.dev와 다수 출처 간 불일치를 성공적으로 비껴갔다** ✓ |
| 4-c | L3 = 비공개 모델 수준이면 "안전 여유분을 문서로 남기지 못하는 한 가중치를 풀 수 없다" (L20) | ✓ **확인** | aiweekly(블룸버그) 축자: "Open-weight release may not proceed unless the red-line analysis concludes with an internally documented margin of safety" / IT之家·163.com·Metacurity(로이터 계열) 동일 | 유지 |
| 5 | "이미 공개한 가중치를 거둬들이지도 않고, 오픈웨이트 노선 자체는 유지한다고 **적어 뒀어요**" (L16) | ⚠ **근거 약함(귀속)** | '노선 유지'는 ✓ 확인(China Daily "reaffirmed its commitment to releasing open-weight models", SCMP "committed to the open-weight approach", 신랑과기 "重申了开源权重路线"). 반면 **'기존 공개분 회수 안 함'은 문서에 적힌 문장이 아니라 보도의 해석·부재 확인**(SCMP 계열 "The policy does not withdraw any existing release", explainx "Reuters-relayed: not a revocation of weights already under MIT"). 중국어 보도 3건에는 해당 서술 없음 | 경미 수정 권고 — **"이미 공개한 가중치를 회수한다는 내용은 없고, 오픈웨이트 노선 자체는 유지한다고 적어 뒀어요."** ("적어 뒀다"가 두 절을 모두 지배하지 않도록 분리) |
| 6 | "가중치를 공개할 후보 모델은 자사 서비스단 콘텐츠 탐지·필터링을 모두 끈 상태에서 네 영역을 다시 시험" (L30) | ✓ **확인** | 163.com: 공개 예정 모델 전부를 "不具备服务层安全护栏的条件下" 시험 / 신랑과기: 동일 + "제3자가 받아 돌리는 상태 근사" / Metacurity(로이터): "test public-download models without the safety filters used in its online services" / i10x: "Each open-weight candidate is retested without them, and the download decision rests on those unguarded results" | 유지. ※ explainx만 "L2·L3에 한해"로 좁게 적었으나 소수설. 본문의 "공개할 후보 모델" 표현이 다수설과 정확히 일치 |
| 7 | 두 채널(오픈웨이트 / 웹·API)을 나눠 각각 심사 (L32) | ✓ **확인** | 신랑과기 축자: "同一模型如果同时通过两个渠道提供，必须分别进行风险评估。" / explainx·i10x: Channel A(가중치) / Channel B(API·웹) / i10x 추가: "a favorable API decision does not count toward weight release" | 유지 |
| 8 | 직접 인용 "개방하느냐가 아니라 어느 채널로 어떤 조건으로 개방하느냐" (L32) | ✓ **확인(번역 적정)** | 신랑과기 축자: "问题不在于「是否开放」，而在于「通过哪个渠道、以何种条件开放」" — 축자 대응이 1:1이며 과장·의미 변경 없음 | 유지. ⚠ 다만 원문 PDF 미확보이므로 "문서에 적힌 표현을 그대로 옮기면"은 **2차 출처가 옮긴 문서 문구**를 다시 옮긴 것. 그대로 둬도 허용 범위이나, 엄격히 가려면 "중국 매체가 옮긴 문서 문구는" 정도로 한 단계 낮출 수 있음 |
| 9 | "딥시크는 자사 모델이 어느 등급인지는 공개하지 않았다" (L34) | ✓ **확인** | 블룸버그 계열 요약 "the policy doesn't say where any current or planned model sits, or name one it has held back" / 신랑과기·IT之家·163.com 모두 모델 배정 없음 / i10x "the reference models … are not public" | 유지 |
| 10 | **"비교가 불분명하면 가장 엄격한 L3로 처리한다는 조항"** (L36) | ✗ **오류(과압축)** | 신랑과기 축자: **"对标结论不明确的模型也要做红线分析，一旦发现模型可能触及红线，发布决策就按 L3 处理。"** = ①비교 결론이 불분명한 모델도 **레드라인 분석을 거쳐야 하고** ②**레드라인에 닿을 수 있다고 드러나면** 발표 결정을 L3으로 처리. 즉 "불분명 → 곧바로 L3"가 아니라 두 단계. 163.com·IT之家·i10x·explainx에는 이 조항 자체가 없음(**단일 출처**) | **수정 필요** (C-2) |
| 11 | **"12월 4일 중국의 한 매체가 문서가 내려갔다고 전했고"** (L38) | ✗ **오류(출처 범위 축소)** | 철회를 전한 곳이 복수다 — ①관찰자망(观察者网, 중국 본토, 12-04), ②**SCMP**("sources told SCMP on Friday … removed from DeepSeek's official website … no longer accessible in mainland China"), ③Techstrong.ai("published Thursday … removed without explanation on Friday"), ④Metacurity("has now been pulled from public view"). 즉 **중국 매체 1곳 단독이 아니다** | **수정 필요** (C-1) |
| 12 | "왜 내렸는지에 대한 설명은 아직 없다" (L38) | ✓ **확인** | SCMP·Techstrong 모두 "DeepSeek did not immediately respond to requests for comment" / 공식 입장 미발표 | 유지 |
| 13 | "지금 딥시크 사이트에서 보이지 않습니다" + 투명성 센터에 모델 카드 2건·학습 방법론 문서만 (L38) | ✓ **확인(1차)** | 저자 직접 조회 + 레포 내 캡처(`public/images/inline/deepseek-open-weight-release-tiers-transparency.jpg`) 실물 확인: "Model Principles and Training Methodology" 1건 + DeepSeek-V4(2026-04-24) + DeepSeek-V3.2(2025-12-01) | 유지 |
| 14 | "해외 매체의 제목은 대체로 '딥시크가 오픈소스를 중단한다'에 가까웠다" (L16) | ⚠ **근거 약함(일반화)** | 그런 제목 다수 존재 ✓ — Quartz "might stop releasing some AI models as open source", PYMNTS "May Halt Open-Weight Release", Techstrong "Signals Shift from Open-Source AI", SCMP "may keep its most powerful AI models closed-source". **그러나** 정확한 제목도 적지 않음 — aiweekly "sets three-tier gate on frontier open-weight releases", unite.ai "requires safety margin for frontier open-weight releases", China Daily "unveils AI risk management policy". 또 대부분 "may/might"를 달고 있어 단정형은 아님 | 경미 수정 권고 — "해외 매체의 제목은" → **"해외 매체 상당수의 제목은"** |
| 15 | 특정 모델(V4.1 Pro 등)을 특정 등급에 배정했는가 | ✓ **배정 없음** | 본문에 V4.1 Pro·V4·V3.2 등 모델명 **0회**. 신랑과기 기사 말미가 V4.1 Pro 출시 임박 추측을 달았으나 **본문이 따라가지 않았다** | 조치 불요 (잘 피했음) |
| 16 | "오픈소스 중단" 오독을 바로잡는 방향으로 썼는가 | ✓ **충족** | L16에서 "문서는 중단을 말하지 않습니다 … 달라지는 것은 앞으로의 공개에 조건이 붙는다는 것뿐"으로 명시적으로 교정 | 유지 |
| 17 | 커버 크레딧 "DeepSeek 로고 — Wikimedia Commons, RoadMaster19" (L48) | ✓ **확인** | Commons `Special:ListFiles/RoadMaster19`에 **File:DeepSeek purple.png (2026-01-23 업로드, own work)** 존재. 커버 파일(`public/images/covers/deepseek-open-weight-release-tiers.jpg`)은 보라색 고래+워드마크로 해당 파일과 부합 | 유지. (참고: 흔히 쓰이는 `File:DeepSeek logo.svg`는 업로더 Lordoftheoats·MIT, `File:Deepseek-logo-icon.svg`는 Usertoop·CC0 — 서로 다른 파일이므로 혼동 금지) |
| 18 | `coverImage: ""` 비어 있음 | ✓ **정상** | 레포 관례(2026-07-18 이후). 11월 발행분 전부 동일하며 빌드가 슬러그 파일명으로 매칭. 커버 실물 존재 확인 | 조치 불요 |
| 19 | 본문 "경쟁사가 풀면 L2 → L1로 내려간다" (L26) | ✓ **논리 타당** | 상대 기준선이 "当前最强开源模型"(신랑과기 표현으로 **动态** 참조계)이므로 성립. 문서 주장이 아니라 저자 추론임이 문맥상 드러남 | 유지 |
| 20 | "출처 바깥의 사고" 단락이 가정임을 명시했는가 (L36) | ✓ **충족** | "예측은 아니고 가정입니다." 명시 + 근거 2개 제시(스타일 가이드 요건 충족). 단 근거 (b)가 B-10 오류에 걸려 있으므로 함께 수정 | C-2와 연동 |

---

## C. 수정 권고 (우선순위 순)

### 1. [치명적] L38 — 철회 보도 출처를 "중국의 한 매체"로 축소한 것

관찰자망 외에 **SCMP(복수 소식통 인용, 12-04 금)**, Techstrong.ai, Metacurity가 독립적으로 철회를 전했고, SCMP는 "중국 본토에서 접근 불가"라는 추가 사실까지 보도했다. "중국의 한 매체"는 사실과 다르고, 동시에 **이 글에서 가장 민감한 대목(문서가 사라졌다)의 근거를 실제보다 약하게 보이게 한다**.

- 현재: `12월 4일 중국의 한 매체가 문서가 내려갔다고 전했고, 오늘 투명성 센터를 직접 열어 보니…`
- 권고: `12월 4일 중국과 홍콩 매체가 문서가 내려갔다고 전했고, 오늘 투명성 센터를 직접 열어 보니…`
- 대안(더 담백하게): `12월 4일 여러 매체가 문서가 내려갔다고 전했고, 오늘 투명성 센터를 직접 열어 보니…`

### 2. [중요] L36 — "비교가 불분명하면 가장 엄격한 L3로 처리한다는 조항"

원문(신랑과기 축자)은 두 단계다. **불분명 → 레드라인 분석 의무 → 레드라인에 닿을 수 있으면 L3 처리.** 현재 서술은 중간 단계를 생략해 조항을 실제보다 기계적으로 만든다. 게다가 이 조항은 **단일 출처**(163.com·IT之家·i10x·explainx 모두 미언급)이므로 단정형이 더 위험하다.

- 현재: `그리고 비교가 불분명하면 가장 엄격한 L3로 처리한다는 조항까지 함께 넣어 둔 것을 보면,`
- 권고: `그리고 비교 결론이 분명하지 않은 모델도 레드라인 분석을 거치게 하고, 거기서 선에 닿을 수 있다고 보이면 L3로 처리하도록 해 둔 것을 보면,`

> 논지에는 손해가 없다 — 오히려 "**对标结论不明确**(비교 결론 불분명)"이라는 상황을 정책이 미리 예상하고 조항을 둔 셈이므로, 저자의 근거 (b)("자로 삼은 그 모델에 누구나 합의한 눈금이 매겨져 있는 것은 아니다")를 **더 강하게** 떠받친다. 보강 근거가 필요하면 i10x 지적도 쓸 수 있다: *수치 문턱·참조 모델·여유분 중 어느 것도 공개되지 않아 외부에서는 비교를 검증할 수 없다.*

### 3. [경미] L16 — "이미 공개한 가중치를 거둬들이지도 않고 … 적어 뒀어요"

'노선 유지'는 문서에 적힌 문장이 맞지만, '기존 공개분 회수 안 함'은 **보도가 확인한 부재**이지 문서의 명시 문장으로 확인되지 않았다(중국어 보도 3건에 해당 서술 없음).

- 권고: `이미 공개한 가중치를 회수한다는 내용은 없고, 오픈웨이트 노선 자체는 유지한다고 적어 뒀어요.`

### 4. [경미] L16 — "해외 매체의 제목은 대체로"

정확한 제목(aiweekly·unite.ai·China Daily)도 적지 않다. → **"해외 매체 상당수의 제목은"**.

### 5. [경미] L20 — L1의 "그대로 공개하고"

원문은 '별도 문턱 없이 **상례 평가(常规评估)를 거쳐** 공개'다. → **"문턱 없이 표준 절차대로 공개하고"**.

### 6. [경미] 용어 통일 — L20 "오픈웨이트 모델" vs L36 "오픈소스 모델"

같은 기준점을 두 이름으로 부른다. 중국어 원문은 `开源权重模型`(오픈소스 가중치 모델)이라 둘 다 틀리진 않지만, 한 편 안에서는 **"오픈웨이트"로 통일**을 권고(제목·태그·excerpt가 모두 오픈웨이트).

### 7. [경미] L40 alt 텍스트 — 캡처 화면과 불일치

alt는 `공개 문서 목록에 모델 카드 두 건만 올라와 있다`인데, 실제 캡처에는 상단에 **Model Principles and Training Methodology** 항목이 하나 더 보인다(본문 L38은 "모델 카드 두 건과 학습 방법론 문서만"으로 정확히 썼다).

- 권고 alt: `딥시크 투명성 센터 화면. 학습 방법론 문서 한 건과 모델 카드 두 건만 올라와 있다`

### 8. [참고] 하네스 유지보수 — `_style/ai-timeline.md`

마지막 행이 `2026-12-04 | 오늘`이다. 발행과 함께 **2026-12-03 딥시크 리스크 정책 공개 / 2026-12-04 철회 확인** 두 행을 추가하고 "오늘" 행을 12-05로 옮길 것. (이번 사안은 상대 기준선·채널 이원화라는 재인용 가치가 높은 메커니즘을 담고 있어 타임라인에 남길 값어치가 있다.)

---

## D. 추가 확인 사항 (반박 근거 탐색 결과)

- **저자가 직접 확인한 투명성 센터 조회 결과에 대한 반박 근거: 없음.** 레포 내 캡처 실물을 확인했고 외부 보도(SCMP·Techstrong)와 일치한다. 오히려 SCMP는 "중국 본토에서 접근 불가"라는 더 강한 서술까지 내놓았다.
- **원문 PDF:** 본 검증에서도 확보 실패. Metacurity가 PDF 링크를 걸어 두었다고 하나 본문 추출은 되지 않았다. **따라서 B-3·B-6·B-7·B-8·B-10은 모두 2차 출처 기반**이며, 그중 B-10(모호 비교 조항)만 단일 출처다.
- **L2 경계 불일치:** 팩트 카드의 우려대로 2차 출처가 갈리지만(ai-tldr.dev vs 다수), **본문이 L2의 상한을 문장으로 쓰지 않아 노출되지 않았다.** 현재 서술을 그대로 유지할 것 — 경계를 명시하려 들면 바로 위험해진다.
- **방사능·핵:** 소속에 대해 출처가 갈린다(신랑과기=화학·생물 참고 항목 / i10x·explainx=등급 체계 바깥에서 모니터링만). 본문이 언급하지 않은 것이 최선의 선택이었다. **추가하지 말 것.**
- **윤리위원회 7인:** 본문에 없음. 신랑과기·163.com·중국어 보도가 지지하지만 영어권에서는 단일 출처 취급을 받았다. 넣지 않은 편이 안전하다.

---

## E. 문체·게이트 사전 점검 (fact-checker 범위 내 육안 확인)

- 제목 `딥시크가 내건 오픈웨이트 공개 조건` — ` : ` 없음 ✓ / 평서문 종결 아님(명사구) ✓ / 17자(가이드 20~30자보다 짧으나 위반은 아님)
- `### ▸` 소제목 **0개** ✓ (본문 약 2,300자 → 2,500자 미만은 0개가 맞음)
- 금칙 관용구(`더 정확한 표현은, ~입니다` / `증명하는 것과 증명하지 않는 것` / `그럼에도, 우린 ~ 사이에서 갈등하게 됩니다`) **0회** ✓
- `현지시각` 0회 ✓ / 본문 `OpenAI` 표기 0회 ✓ / 굽은 따옴표 0건 ✓
- 도입부가 연도로 시작하지 않음 ✓
- 본문 중간 이미지 1장 + 인라인 출처 1줄 ✓ / 하단 커버 크레딧 1줄 ✓
- **본문 수정 후 `node scripts/lint-post.mjs`를 재실행할 것** (C-1~C-7 반영 시 의무)

---

## F. 종합 판정

- [ ] 발행 가능 (모든 항목 ✓)
- [x] **수정 후 발행** — C-1(치명적 1건), C-2(중요 1건)을 반영하면 발행 가능. C-3~C-7은 경미 권고.
- [ ] 발행 보류

**시점 규율 위반 없음. 존재하지 않는 발언·수치 자릿수 오류 없음. 모델 등급 배정 없음. "오픈소스 중단" 오독을 본문이 명시적으로 교정함.**

---

## 출처

1. 新浪科技(신랑과기), 2026-12-04 — https://finance.sina.com.cn/tech/roll/2026-12-04/doc-inkaxnvn8677811.shtml (두 참조계 축자, 채널 이원화 축자, 「是否开放」 축자, 对标结论不明确 축자)
2. IT之家, 2026-12-03 21:47:50 — https://www.ithome.com/1/036/622.htm (투명성 센터 게시, L1~L3 정의)
3. 网易/163, 2026-12 — https://www.163.com/dy/article/LDAQR3OE051481US.html (L1~L3 중문 정의, 가드레일 끈 시험, 윤리위 7인, 관찰자망 철회 확인)
4. China Daily, 2026-12-04 — https://www.chinadaily.com.cn/a/202612/04/WS6b128127e4b03ebf851a05ae.html (오픈웨이트 노선 재확인, 연 1회 검토)
5. SCMP, 2026-12-04 — https://www.scmp.com/tech/tech-trends/article/3376814/deepseek-may-keep-its-most-powerful-ai-models-closed-source-safety (**철회 독립 보도**, 기존 공개분 회수 없음)
6. Techstrong.ai — https://techstrong.ai/articles/deepseek-signals-shift-from-open-source-ai-over-safety-cyberattack-fears/ (목 공개·금 철회, 가드레일 끈 시험)
7. Metacurity, 2026-12-04 — https://www.metacurity.com/deepseek-may-keep-its-most-powerful-models-under-wraps/ (로이터 계열, "pulled from public view", margin of safety)
8. i10X — https://i10x.ai/news/deepseek-open-weights-risk-policy-withhold-models-three-tiers (**상한 참조점 "the leading closed models"** 2차 확인, 채널 A/B, 외부 검증 불가)
9. aiweekly(블룸버그 인용) — https://aiweekly.co/alerts/deepseek-sets-three-tier-gate-on-frontier-open-weight-releases (L1~L3, margin of safety 축자, 윤리위 7인)
10. Quartz — https://qz.com/deepseek-open-source-limits-safety-policy-120326 (제목 과장 사례)
11. explainX — https://explainx.ai/blog/deepseek-frontier-ai-systemic-risk-policy-december-2026 (채널 A/B, 방사능·핵 비등급, 기존 가중치 회수 없음)
12. Türkiye Today, 2026-12-04 — https://www.turkiyetoday.com/business/chinas-deepseek-moves-to-restrict-access-to-its-most-powerful-ai-models-3233817 (SCMP 철회 보도 중계)
13. Wikimedia Commons — https://commons.wikimedia.org/wiki/Special:ListFiles/RoadMaster19 (File:DeepSeek purple.png, 2026-01-23)
14. 1차 — https://www.deepseek.com/en/transparency/ (저자 직접 조회 + 레포 캡처 실물 확인)
