# Fact Check Report: aws-ai-factories-zero-operator-access

- **대상 초고:** `_posts/2026-12-04-aws-ai-factories-zero-operator-access.md`
- **팩트 카드:** `_workspace/daily/2026-12-04-brief.md`
- **검증일:** 2026-12-03 (세션 기준) / 발행 예정 2026-12-04 09:00 KST
- **1차 출처 직접 열람:** aboutamazon 발표문, 나이트로 보안 설계 백서 2개 페이지(no-aws-operator-access, the-components-of-the-nitro-system), EC2 사용자 가이드(isolate-data-operators), aboutamazon 나이트로 프라이버시 해설

---

## A. 시점 일관성 (최우선 검사)

- **발행일:** 2026-12-04 (date: `2026-12-04 09:00:00 +0900`)

| 인용된 사건 | 실제 일자 | 발행일 대비 | 판정 |
|-----------|---------|-----------|------|
| AWS·앤트로픽 AI 팩토리 발표 ("12월 2일") | 2026-12-02 (aboutamazon, "Published December 2, 2026") | 2일 전 ✓ | 유지 |
| Claude Managed Agents 프리뷰 ("같은 날 함께 발표된") | 2026-12-02, 동일 발표문 내 | 동일 ✓ | 유지 |
| 나이트로 v7 | re:Invent 발표 세대. 발표문이 직접 명시 | 이전 ✓ | 유지 |
| 나이트로 보안 설계 백서 인용 | 상시 공개 문서 | 이전 ✓ | 유지 |

- **미래 참조:** 없음. 발행일 이후 사건·모델·수치 언급 0건.
- **사후 시점 표현:** "훗날", "결국", "돌이켜보면" 등 0건. "이제 조금씩 줄어들 것 같습니다"는 전망 서술이며 사후 시점 표현 아님. ✓
- **용어 시점성:** AWS AI Factories, Zero Operator Access, Nitro v7, Claude Managed Agents for Amazon Bedrock — 모두 12-02 발표문에 실재하는 명칭. Claude Fable은 2026-08 타임라인에 기재된 기존 모델. ✓
- **"12월 2일" 표기:** 발표문 게시일과 일치. 연도 생략은 당일 뉴스 평론 관례로 문제없음. ✓

### ⚠ 시점 관련 프로세스 지적 (사실 오류 아님)

1. **`_style/ai-timeline.md`에 2026-12-02 AWS AI 팩토리 항목이 없다.** 레포 규칙("새 포스트를 쓸 때마다 새로운 이벤트를 이 표에 먼저 추가한 뒤 본문을 쓴다")에 따라 발행 전 등재 필요.
2. **타임라인 357행의 "오늘" 마커가 `2026-12-03`**인데 초고 date는 `2026-12-04`다. 12-04 KST에 실제 발행된다면 정합하나, 마커 갱신이 함께 필요하다.

---

## B. 사실 검증

| # | 주장 (본문 위치) | 상태 | 증거 | 조치 |
|---|------|------|------|------|
| 1 | 12월 2일 AWS·앤트로픽 공동 발표 (12행) | ✓ 확인 | aboutamazon "Published December 2, 2026 ... AWS and Anthropic jointly announced an expanded collaboration" | - |
| 2 | "AWS가 고객의 데이터센터 안에 AI 팩토리를 설치하고 운영한다" (12행) | ✓ 확인 | 축자 "AWS deploys and operates AWS AI Factories inside a customer's data center" — 번역 정확 | - |
| 3 | 모델 목록 Claude Opus·Sonnet·Haiku·Fable, Amazon Bedrock 경유 (12행) | ✓ 확인 | 축자 "Claude Opus, Claude Sonnet, Claude Haiku, and Claude Fable ... through Amazon Bedrock in AWS AI Factories" | - |
| 4 | 하드웨어 = AWS 트레이니움 + 엔비디아 GPU (12행) | ✓ 확인 | 축자 "AI accelerators like AWS Trainium and NVIDIA GPUs" | - |
| 5 | 고객이 대는 것은 공간과 전력뿐 (14행·excerpt) | ✓ 확인 | 축자 "Customers provide the physical space and power" | - |
| 6 | AWS 리전과 동일한 보안·운영 기준 + SLA (22행) | ✓ 확인 | 축자 "to the same security and operational standards used in AWS Regions, backed by Service Level Agreements" | - |
| 7 | "나이트로 v7이 트레이니움과 엔비디아 GPU에 Zero Operator Access를 제공" (30행) | ✓ 확인 | 축자 "reinforced by AWS Nitro v7, which provides Zero Operator Access for AWS Trainium and NVIDIA GPUs" | - |
| 8 | "추론이 도는 동안에도 Bedrock이 이를 지원" (30행) | ✓ 확인 | 축자 "Amazon Bedrock also supports Zero Operator Access during inference" | - |
| 9 | EC2 나이트로 호스트 로그인·인스턴스 메모리 읽기·암호화 저장소 고객 데이터 접근 "메커니즘 자체가 어떤 시스템에도 어떤 사람에게도 없다" (36행) | ✓ 확인 | 백서 축자 "There is no mechanism for any system or person to log in to EC2 Nitro hosts, access the memory of EC2 instances, or access any customer data stored on local encrypted instance storage or remote encrypted EBS volumes." EC2 가이드도 동일 문장 | - |
| 10 | 제한된 관리 API만 사용 가능, 그중 고객 데이터에 닿는 것 없음 (36행) | ✓ 확인 | 백서 축자 "they can only use a limited set of authenticated, authorized, logged, and audited administrative APIs. None of these APIs provide an operator the ability to access customer data" | - |
| 11 | "SSH도 없고 범용 접근 수단도 없으며" (36행) | ✓ 확인 (출처 페이지 주의) | 실질 정확. 단 **36행이 근거로 든 no-aws-operator-access 페이지에는 SSH 언급이 없다.** 근거는 백서 컴포넌트 페이지("includes neither a shell nor any type of interactive access mode") + AWS SAP 가이드(나이트로 하이퍼바이저 제외 항목에 "ssh server, shell" 명시) + re:Invent CMP301("no root user access, no SSH") | 유지 가능. 단, 아래 C-3 참조 |
| 12 | "고객 데이터를 노출하는 API도 없습니다" (36행) | ✓ 확인 | #10의 "None of these APIs provide an operator the ability to access customer data"와 동치 | - |
| 13 | 통상의 하이퍼바이저가 고객 워크로드와 같은 CPU에 상주, 통제하는 쪽이 원리적으로 게스트 메모리 접근 가능 (38행 앞부분) | ✓ 확인 | 일반적 가상화 사실. AWS도 "reducing the set of responsibilities of the hypervisor running on the host CPU"로 호스트 CPU 상주를 전제 | - |
| 14 | "나이트로는 네트워크와 스토리지, 관리 기능을 메인 CPU에서 떼어 전용 카드로 옮겼다" (38행 중반) | ✓ 확인 | 백서 축자 "The Nitro Cards implement all the outward-facing control interfaces ... They also provide all I/O interfaces, such as those needed to provide software-defined networking, Amazon EBS storage, and instance storage" + "Offloading data processing and I/O virtualization to discrete hardware ... is central to the Nitro System design" | - |
| 15 | **"공급자의 소프트웨어가 고객의 연산 위에 올라앉아 있지 않은 구조인 거죠" (38행 마지막)** | **✗ 오류** | **1차 출처와 충돌.** 백서: 나이트로 하이퍼바이저는 여전히 존재하며 나이트로 컨트롤러가 **시스템 메인보드에 직접 적재**하고, 메모리·CPU 자원을 분할하며 SR-IOV 가상 기능을 VM에 할당한다. 특히 **가속기 인스턴스가 이 글의 대상인데**, 백서는 "Some instance types built on the Nitro System include hardware accelerators ... The Nitro Hypervisor is also responsible for assigning these hardware devices to VM"이라고 적는다. AWS 자신의 표현도 제거가 아니라 **축소**("reducing the set of responsibilities of the hypervisor running on the host CPU", "the hypervisor is now an **optional** discrete component" — optional은 베어메탈 모드 한정) | **수정 필수.** C-1 참조 |
| 16 | 운영자가 프로덕션 하드웨어에서 디버깅 불가, 미묘한 문제 진단이 어려움 (40행) | ✓ 확인 | 백서 축자 "In rare cases subtle issues can arise that, because there are no general access capabilities on our production hardware, AWS operators are unable to debug in-place" | 한정어 누락 → C-2 |
| 17 | 고객 요청 시 별도의 비프로덕션 나이트로 디버깅 장비에서 재현 (40행) | ✓ 확인 | 백서 축자 "we must work with customers, at their request, to reproduce those subtle issues on dedicated non-production Nitro debugging hardware" | - |
| 18 | Claude Managed Agents = 프리뷰 (44행) | ✓ 확인 | 축자 "available today in preview" / "available now in preview" | - |
| 19 | Bedrock이 에이전트를 실행하고 메모리·세션 기록 저장 (44행) | ✓ 확인 | 축자 "Amazon Bedrock runs the agent and stores its memory and session history" | - |
| 20 | "AWS 운영자는 세션 데이터에 접근할 수 없다" (44행) | ✓ 확인 | 축자 "AWS operators can't access session data" | - |
| 21 | 도구와 실행 코드는 고객 AWS 계정에 남음 (44행) | ✓ 확인 | 축자 "the agent's tools and the code it runs stay in the customer's AWS account" | - |
| 22 | 악방크(튀르키예)·포렉스·페트로브라스(브라질) 세 곳은 도입 완료가 아니라 검토 중 (46행) | ✓ 확인 | 축자 "looking to bring Claude on-premises with AWS AI Factories". 페트로브라스는 "exploring ... to evaluate technical and economic feasibility", 악방크는 "significant potential", 포렉스는 "a natural next step". **도입 완료 서술 없음** — 초고의 사정거리 설정 정확 | - |
| 23 | 국적 귀속 (악방크=튀르키예, 포렉스·페트로브라스=브라질) (46행) | ✓ 확인 | 발표문 + 외부 확인(Forlex는 브라질 고이아니아 소재 리걸테크) | 표기만 C-4 |
| 24 | 가격·국가별 가용성 미공개 (46행) | ✓ 확인 | 발표문에 가격·국가 가용성 언급 전무 | - |
| 25 | "아직은 발표 단계라는 점" (46행 첫 문장) | ⚠ 근거 약함 | 발표문은 오히려 현재형 가용을 주장한다 — 축자 "For the first time, Claude models **are available** on-premises in AWS AI Factories" / "AWS AI Factories **now delivers** Claude models on-premises". 프리뷰로 명시된 것은 Managed Agents뿐이고 AI 팩토리의 GA 여부·일정은 발표문이 침묵 | C-5: 문구 조정 권고 |
| 26 | 커버/본문 이미지 크레딧 2건 | ✓ 확인 | `_workspace/image-credits-2026.md` 215·216행과 본문 표기 일치(Derrick Coetzee / Carl Lender, Wikimedia Commons). `coverImage: ""`는 파일명 슬러그 매칭 관례대로이며 최근 발행분 전체와 동일 | - |

**교차 확인된 보조 근거(본문 미사용, 인용 시 유효):** 맷 가먼(AWS CEO)의 ZOA 설명 "not AI labs, not the AWS employees operating our services, can access your data" / NCC그룹 2023년 독립 검토 / 나이트로 격리 엔진(Isolation Engine)의 Isabelle/HOL 형식 증명. 특히 **격리 엔진** — aboutamazon 해설은 "인스턴스 상태에 닿는 동작은 별도의 나이트로 격리 엔진을 통과해야 한다"고 적으므로, C-1 수정 시 활용 가능.

---

## C. 수정 권고 (우선순위 순)

### 1. [치명적] 38행 마지막 문장 — 1차 출처와 충돌

> 현재: "나이트로는 네트워크와 스토리지, 관리 기능을 메인 CPU에서 떼어 전용 카드로 옮겼습니다. **공급자의 소프트웨어가 고객의 연산 위에 올라앉아 있지 않은 구조인 거죠.**"

앞 문장은 정확하지만 뒤 문장은 사실과 다르다. 나이트로 하이퍼바이저는 제거된 것이 아니라 **최소화**됐고, 나이트로 컨트롤러가 그 코드를 시스템 메인보드에 적재해 **호스트 CPU 위에서 돌린다**. 더구나 이 글의 대상인 GPU·가속기 인스턴스는 백서가 명시적으로 "나이트로 하이퍼바이저가 하드웨어 장치를 VM에 할당한다"고 적은 구성이다. 베어메탈 모드에서만 하이퍼바이저가 없다.

이 문장은 독자에게 "AWS 코드가 서버 본체에 아예 없다"는 잘못된 심상을 주고, 기술을 아는 독자에게는 즉시 반박거리가 된다(저자의 권위 손상 지점). 또한 글의 논지("문을 없앴다")는 하이퍼바이저 부재가 아니라 **인터페이스 부재**로 성립하므로, 정확하게 고쳐도 논지가 약해지지 않는다 — 오히려 강해진다.

**권고 대체안(저자 어투 유지):**

> "나이트로는 네트워크와 스토리지, 관리 기능을 메인 CPU에서 떼어 전용 카드로 옮겼습니다. 하이퍼바이저가 사라진 건 아닙니다. 다만 남은 하이퍼바이저에는 네트워크 스택도, 파일시스템도, 셸도 없습니다. 바깥과 주고받는 일은 전부 나이트로 카드가 맡고요. 올라탈 자리를 애초에 만들어 두지 않은 겁니다."

(근거: 백서 "Within the Nitro Hypervisor, there is, by design, no networking stack, no general-purpose file system implementations, and no peripheral device driver support ... neither a shell nor any type of interactive access mode" + "the Nitro Controller and other Nitro Cards mediate all access of any kind to the outside network")

### 2. [경미] 40행 — AWS의 한정어 "rare cases" 누락

> 현재: "AWS는 그래서 미묘한 문제일수록 진단이 어렵고"

백서는 "**In rare cases** subtle issues can arise"로 빈도를 한정한다. 현 문장은 일반 명제로 읽혀 대가를 과장한다. → "AWS는 그래서 드물게 생기는 미묘한 문제일수록 진단이 어렵고" 정도로 한정어 복원 권고. (대가 서술 자체는 실재하며 축자 확인 완료.)

### 3. [경미] 36행 — SSH 근거 페이지가 다름

36행은 "AWS가 공개한 나이트로 보안 설계 문서"를 주어로 네 가지를 열거하는데, SSH 부재는 그 문서의 **다른 장(하이퍼바이저 구성요소 절)** 근거다. "나이트로 보안 설계 문서"가 백서 전체를 가리키는 표현이라면 그대로 두어도 무방하나, 특정 페이지를 겨냥한 표현이라면 "셸도 대화형 접근 수단도 없으며" 쪽이 같은 페이지 범위 안에서 더 안전하다. **발행 차단 사유 아님.**

### 4. [경미] 46행 — "포렉스" 표기

Forlex의 음차 "포렉스"는 외환(Forex)으로 읽히기 쉽다. 또 레포 병기 규칙(그날 처음 생긴 낯선 고유명사는 `한글(영어)` 후 한글 단독)상 세 고객사 모두 첫 등장 병기가 없다. → "악방크(Akbank)", "포를렉스(Forlex)", "페트로브라스(Petrobras)" 권고. 특히 Forlex는 **로펌이 아니라 브라질 고이아니아 소재 리걸테크(법률 자동화 플랫폼) 기업**이므로, 추후 가필 시 "로펌"으로 쓰지 말 것(팩트 카드의 "브라질 로펌"은 부정확 — 창업자가 브라질 변호사 비밀유지 의무를 언급한 것이 혼동의 원인으로 보인다).

### 5. [경미] 46행 — "아직은 발표 단계"의 사정거리

발표문은 "For the first time, Claude models **are available** on-premises"라고 현재형으로 적는다. "아직은 발표 단계"는 제품이 아직 나오지 않았다는 뜻으로 읽힐 수 있어 출처보다 한 걸음 더 나간다. 뒤따르는 두 문장(고객 3곳은 검토 중 / 가격·국가 미공개)은 정확하므로, 첫 문장만 "물론 **확인된 도입 사례는 아직 없다**는 점도 짚어 둘 필요가 있습니다" 또는 "물론 **발표문이 말하지 않은 것**도 짚어 둘 필요가 있습니다" 정도로 바꾸면 사정거리가 정확해진다.

### 6. [참고] 강점으로 유지할 것

- 36행이 백서 인용 범위를 **"EC2 나이트로 호스트"로 정확히 한정**한 점은 잘한 판단이다. 발표문의 ZOA 주장은 **나이트로 v7 + 트레이니움/엔비디아 GPU**에 대한 것이고, 가속기 메모리까지 축자 보증을 확장하는 공개 문서는 **확인되지 않았다**. 현재 초고는 두 출처를 섞지 않았으므로 이 분리를 흐트러뜨리는 가필을 하지 말 것.
- 22·46행의 사정거리(운영 주체는 AWS / 고객 3곳은 검토 단계 / 가격·국가 미공개)는 팩트 카드 요구를 모두 충족한다.

### 7. [참고] 발행 전 프로세스

- `_style/ai-timeline.md`에 **2026-12-02 AWS AI 팩토리 항목 추가** 및 "오늘" 마커(357행) 갱신.
- 본문 수정 후 `scripts/lint-post.mjs` 재실행 필요(절대 규칙 7). 참고로 현재 초고는 제목 ` : ` 없음(21자, 헤드라인+구어 질문형), 소제목 0개, `현지시각` 0회, 본문 `OpenAI` 0회, 굽은 따옴표 0건, 연도 시작 도입 아님 — 린트 차단 요인은 보이지 않는다(기계 판정은 별도).

---

## D. 종합 판정

- [ ] 발행 가능 (모든 항목 ✓)
- [x] **수정 후 발행** — 치명적 1건(C-1, 38행 가상화 오프로드 서술), 경미 4건
- [ ] 발행 보류

**사유:** 시점 규율 위반 없음(발행일 이후 참조 0건, 발표일 정확). 날짜·수치·고유명사·직접 인용·서비스명 전량이 1차 출처와 일치하며, 발표문이 침묵한 지점(가격·국가·도입 완료 여부)도 초고가 스스로 한정했다. 다만 **38행 마지막 문장은 AWS 백서와 정면으로 충돌하는 기술적 주장**이라 그대로 발행하면 글의 핵심 메커니즘 설명 자체의 신뢰가 무너진다. C-1 대체안 반영 후 발행 권고. C-2~C-5는 반영 권장이나 차단 사유는 아니다.

---

## 출처

1. https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents (1차, 직접 열람)
2. https://docs.aws.amazon.com/whitepapers/latest/security-design-of-aws-nitro-system/no-aws-operator-access.html (1차, 축자 전문 확인)
3. https://docs.aws.amazon.com/whitepapers/latest/security-design-of-aws-nitro-system/the-components-of-the-nitro-system.html (1차, 하이퍼바이저·나이트로 카드 서술 — C-1 근거)
4. https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/isolate-data-operators.html (1차)
5. https://www.aboutamazon.com/news/aws/aws-nitro-system-customer-data-privacy (격리 엔진·NCC그룹·형식 검증)
6. https://docs.aws.amazon.com/sap/latest/general/aws-nitro.html (하이퍼바이저 제외 항목에 ssh server·shell 명시)
7. https://www.datacenterdynamics.com/en/news/aws-launches-seventh-generation-nitro-card/ (나이트로 v7 세대)
8. https://techindex.law.stanford.edu/companies/forlex (Forlex 소재지·업종)
