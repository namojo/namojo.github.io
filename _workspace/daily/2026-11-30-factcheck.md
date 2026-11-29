# Fact Check Report: 2026-11-30-boe-ai-financing-off-balance-sheet (최종본)

- **검증 대상:** `_posts/2026-11-30-boe-ai-financing-off-balance-sheet.md` — **저자 개고본(2026-11-29 수신) 기준 재검증**
- **1차 출처:** Bank of England, *Financial Stability Report — November 2026*
  - PDF 전문 추출본 `/tmp/claude-0/-home-user-namojo-github-io/dc2f885f-be72-5555-8c27-9f10e1d02695/scratchpad/boe/fsr.txt` — 모든 인용을 행 번호로 표기. 웹 재다운로드 없이 1:1 대조했습니다.
  - 추가로 본문에 삽입된 **발췌 이미지를 직접 열어 육안 대조**했습니다(각주 1·4 확인).
- **보조 확인:** BoE 공식 보고서 페이지(발행일), 기업 현금 보유 순위 보도, 2026년 한국 증시 보도, 레포 내 이미지 파일·크레딧 표·빌드 스크립트.
- **종합 판정:** **수정 후 발행** — **치명적 0건**. 1차 리포트의 치명적 2건은 개고본에서 모두 해소됐습니다. 남은 것은 경미 7건이며, 그중 **C-1(첫 문장 최상급) 1건만 '사실과 다른 서술'**이라 발행 전 수정을 권합니다.

---

## 0. 저자가 지목한 개고 8개 지점 — 재검증 결과

| # | 개고 지점 | 판정 |
|---|---|---|
| 1 | '버블' 1회 + 닷컴 25% / 현재 41% | **✓ 전부 일치** (해소) |
| 2 | "올가을 하락장" → "최근 하락 국면" | **✓ 원문 범위 내** (해소) |
| 3 | 헤지펀드 포지션 축소 + "시장에서 들은 이야기" 단서 | **✓ 적절** (해소) |
| 4 | 순환 예시에 "제가 그려 본 그림" 표지 | **✓ 적절** (해소). 같은 문단의 "부르기도 한다"도 원문 "sometimes described as"와 일치 (해소) |
| 5 | "총 잠재 익스포저" → "지게 될 수도 있는 총액" | **✓ 왜곡 없음** |
| 6 | 스프레드 문단 평이화 | **✓ 원문보다 세지 않음**. 단 주어 범위 경미 2건 (C-3) |
| 7 | 본문 이미지 캡션·커버 크레딧 | **✓ 각주 4 원문과 일치**(이미지 육안 확인). 파일·크레딧 표·빌드 경로까지 정상 |
| 8 | 2문단 "그 밖의 AI 인프라 기업이 빌린 돈을 합치면" | **✓ 원문 주어 3주체 보존** |

**1차 리포트의 치명적 2건 처리 상태:** C-1(버블) **해소**, C-2(올가을) **해소**.

---

## A. 시점 일관성 (최우선 검사)

- **발행일:** 2026-11-30 (KST)
- **원문 시점 기준:** 데이터 기준일 **2026-11-18**(63행), 본문·부록 확정 **11-19**(65행), FPC 회의 **11-19**(3188·3219행), 공개 **11-26**(BoE 공식 페이지 "Published on 26 November 2026"; 1231행 "Correction made on 26 November" 주석).

| 본문에 인용된 사건·시점 | 실제 | 발행일 대비 | 판정 |
|---|---|---|---|
| FSR "11월 26일" 공개 | 2026-11-26 | 이전 ✓ | 유지 |
| "올해(2026) 3,050억 달러" | 2026년 전망치 | 이전 ✓ | 유지 |
| "작년의 거의 두 배" | 원문 "its 2025 level" | ✓ | 유지 |
| "7월 이후"(스프레드) | 원문 "since the July FSR"(2026-07 발간본) | ✓ | 유지 (표현만 보완, C-3) |
| **"최근 하락 국면"(한국)** | 원문 "**Recent** episodes of volatility in the US and South Korean equity markets"(880~881행), 개요 "**Recent** volatility in South Korean equity markets"(218행) | ✓ | **해소 — 원문 범위 내** |
| "1999년 닷컴 정점" | 원문 "the peak of the dot-com bubble in 1999"(866~867행) | ✓ | 유지 |

- **"최근 하락 국면" 판정 근거(1차 리포트에서 치명적으로 분류했던 지점):** 원문은 한국 에피소드의 시점을 **특정하지 않습니다.** 해당 문단(880~889행)의 유일한 시점 앵커는 "Over the summer"(미국 레버리지 투자자 사례)이고, 삼성·SK하이닉스 문장은 "Market intelligence suggests…"로 시점 없이 이어집니다. 실제 한국 증시에는 **2026년 6~7월**(7/13 하락률 상위 ETF 10개 중 7개가 SK하이닉스 단일종목 레버리지, 7/14 삼성·SK하이닉스 단일종목 레버리지 14종 장중 역대 최저)과 **10월 중순**(하이닉스 -10%대, 삼성전자 -7%대) 두 국면이 모두 있었으므로, 계절을 특정하면 틀릴 수 있었습니다. **"최근"은 원문의 "Recent"를 그대로 받아 어느 국면이든 포괄하므로 안전합니다.** 더 이상 손대지 않아도 됩니다.
- **사후 시점 표현 검사:** "훗날", "결국", "돌이켜보면" 등 **없음** ✓
- **용어 시점성:** 하이퍼스케일러·부외(off-balance-sheet)·순환적 자금조달·사모신용·백스톱 — 모두 2026-11-30 시점에 유효 ✓
- **원문에 있으나 본문이 쓰지 않은 시점 사실(참고):** "The pace of AI-related debt issuance has slowed relative to the first half of 2026, though it remains high."(911~912행). 오류는 아니며 선택적 보완(C-7).

---

## B. 사실 검증

### 1문단 — 리드 (본문 12행)

| # | 주장 | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 1 | "알파벳, 아마존, 마이크로소프트, 메타. **세상에서 현금을 가장 많이 쌓아 둔 회사들**입니다." | ✗ **오류(최상급 불성립)** | 버크셔해서웨이 현금·단기투자 약 3,800억~3,970억 달러로 압도적 1위. 알파벳 약 1,270억·아마존 약 1,260억(2026-02 기준 집계), MS·메타 각 800억대. **BoE 11월 FSR에는 하이퍼스케일러 현금 보유 언급 자체가 없음**(`free cash flow`·`cash reserves` grep 결과 해당 문단 부재) | **C-1 (발행 전 권고)** |
| 2 | "하이퍼스케일러, 그러니까 데이터센터를 지어서 컴퓨팅을 파는 회사들" | ✓ 확인 | 각주 1(3506~3508행) "cloud service providers or technology companies that **build**, lease, and operate **data-centre networks** to deliver **computing power**, storage, and AI infrastructure" (임차·운영·스토리지가 축약됐으나 정의 왜곡 아님) | - |
| 3 | "올해 채권시장에서 빌릴 돈이 3,050억 달러를 **넘길 전망**" | ✓ 확인 | 914~915행 "Hyperscaler bond issuance is **set to exceed** $305 billion in 2026" / 237행 동일 | - |
| 4 | "전 세계 투자등급 회사채 … 발행액의 **8% 정도**" | ✓ 확인 | 915행 "accounting for **around 8% of global investment-grade issuance**" (원문에 '회사채' 단어는 없으나 IG issuance는 통상 회사채 발행을 가리켜 허용 범위) | - |
| 5 | "반도체 회사와 데이터센터 운영사까지 묶으면 … **영국을 비롯한 여러 나라의 국채 발행액**을 넘어섭니다" | ✓ 확인 | 916~918행 "the broader AI-related issuer ecosystem of hyperscalers, semiconductor companies and data-centre operators. **Total issuance in 2026 from this broader ecosystem exceeds that of many individual sovereigns, including the UK.**" — 주어를 broader ecosystem으로 정확히 한정했고 "여러 나라"="many individual sovereigns", "영국을 비롯한"="including the UK" | - |

### 2문단 — 보고서·명단 (본문 14행)

| # | 주장 | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 6 | "영국 중앙은행인 영란은행이 **11월 26일** 금융안정보고서(Financial Stability Report)에 정리한" | ✓ 확인 | BoE 공식 페이지 "Published on 26 November 2026"; fsr.txt 5·9·15·20·24~25행 표제 | - |
| 7 | "**하이퍼스케일러와 데이터센터 운영사, 그 밖의 AI 인프라 기업이 빌린 돈**을 합치면 작년의 거의 두 배" | ✓ 확인 (개고로 더 정확해짐) | 913~914행 "**Borrowing by hyperscalers, data-centre operators and other AI-infrastructure firms** is almost double its 2025 level." — 3주체·"other"까지 보존 | - |
| 8 | 하이퍼스케일러 6개사 = 알파벳·아마존·마이크로소프트·메타·오라클·스페이스X | ✓ 확인 (**이중 확인**) | 각주 1(3506~3508행) 텍스트 + 본문 삽입 이미지에 찍힌 각주 1 육안 확인 — "Alphabet, Amazon, Microsoft, Meta, Oracle and SpaceX". 순서까지 일치, 애플·엔비디아 불포함 맞음 | - |

### 구조 설명 (본문 20·22·24행)

| # | 주장 | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 9 | "짓는 주체가 하이퍼스케일러 본사가 아닌 경우가 많습니다" | ⚠ 근거 약함 | 947~949행은 **자금조달** 구조를 말함: "the **financing** of hyperscalers increasingly combines bond issuance with joint ventures and special purpose vehicles". 원문은 '건설 주체'가 아니라 '자금조달 방식' | C-2 |
| 10 | "돈을 빌려주는 쪽에서 담보로 보는 건 건물이 아닙니다 … 대신 그쪽이 보는 것은 … 장기 계약" | ⚠ 앞부분은 원문 밖(저자 설명) | 원문이 뒷받침하는 것은 뒷부분: 950~951행 "Hyperscalers' long-term contractual commitments help these vehicles raise debt by **providing expected revenues to service it**". 담보를 잡지 않는다는 서술은 원문에 없고 실무(프로젝트 파이낸스는 통상 자산 담보도 취득)와도 어긋남 | C-2 |
| 11 | "보고서가 적은 문장이 이겁니다. 하이퍼스케일러의 장기 계약상 약정이 이런 법인들의 차입을 도와준다고요." | ✓ 확인 | 950~951행과 거의 축자 일치 | - |
| 12 | "빚은 별도 회사 장부에 쌓이고, 하이퍼스케일러 쪽에는 **부외(off-balance-sheet) 약정**으로 남습니다. 부채란에 들어가지 않고 주석에 적히는 약속" | ✓ 확인(범위 한정됨) | 944~945행 "Off-balance-sheet arrangements…"; 953~954행이 'debt'와 'off-balance-sheet contractual commitments'를 구분 — 개고본은 이 문장을 SPV 맥락의 **약정**에만 걸어 두었으므로 1차 리포트에서 지적한 리스 회계 문제(IFRS 16 아래 개시된 리스는 재무상태표에 계상)는 **사실상 해소**. 참고용 경미 메모만 C-6 | 선택 |

### 4조 달러 문단 (본문 26행) — 개고 지점 5

| # | 주장 | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 13 | "기존 채무에 **리스와 구매 약정, 그리고 보증처럼 상황에 따라 떠안게 되는 의무**까지 전부 더해서" | ✓ 확인 (**이중 확인**) | 각주 4(3515~3516행) "The estimate includes **existing debt, leases, purchase commitments and contingent obligations such as guarantees and backstops**." + 삽입 이미지의 각주 4 육안 확인. '우발 채무'를 "상황에 따라 떠안게 되는 의무"로 푼 것은 contingent obligations의 정확한 평이화 | - |
| 14 | "**하이퍼스케일러가 지게 될 수도 있는 총액**" (원문 total potential exposure) | ✓ 확인 — 왜곡 없음 | 952~954행 "Internal Bank estimates put hyperscalers' **total potential exposure**, including debt and off-balance-sheet contractual commitments, at just over $4 trillion." 문장이 "기존 채무에 …까지 전부 더해서"로 합산 범위를 먼저 밝힌 뒤 "지게 될 수도 있는 총액"으로 받으므로 의미 왜곡 아님. (엄밀히는 기존 채무는 이미 진 빚이지만, 합산 구조가 앞에 명시돼 오독 위험 낮음) | - |
| 15 | "영란은행 **스스로 내부 추정치**라고 밝혔습니다" | ✓ 확인 | 952~953행 "**Internal Bank** estimates" | - |
| 16 | "보고서가 내놓은 4조 달러는 **빚이 아닙니다**" | ⚠ 표현상 부정확 | 원문 추정치는 "**including debt**" — 기존 채무를 **포함**한 합계. 다음 문장이 바로 풀어 주지만, 단독 문장은 '빚은 빠져 있다'로 읽힘 | C-4 (선택) |
| 17 | "4조 달러" | ⚠ 경미 | 원문 "**just over** $4 trillion" = 4조 달러를 조금 넘는 | C-4 (선택) |
| 18 | "보고서는 부외 약정 때문에 **앞으로 생길 채무를 감당할 수 있는지** 판단하기가 더 어려워진다" | ✓ 확인 | 944~945행 "make assessing the **serviceability of potential future liabilities** (and the associated risks) more challenging" | - |

### 본문 이미지 (본문 28~31행) — 개고 지점 7

| # | 항목 | 상태 | 증거 |
|---|---|---|---|
| 19 | 캡션 "4조 달러가 기존 채무에 리스, 구매 약정, 보증 같은 우발 채무까지 더한 숫자라는 설명이 **각주 4**에 적혀 있습니다" | ✓ 확인 | 이미지를 직접 열어 확인 — 하단 각주 블록의 **4번** 항목이 정확히 그 문장이고, 번호도 4가 맞음. 캡션과 각주 원문이 1:1 대응 |
| 20 | 이미지 내용 ↔ 캡션 "보고서 본문과 각주" | ✓ 확인 | 이미지는 §1.4 '복잡·순환 자금조달' 헤드라인 + 본문 2문단(940~957행에 해당) + 각주 1~4. 캡션 기술과 일치. 본문 14행의 6개사 명단, 26행의 4조 달러 서술이 이 한 장으로 동시에 뒷받침됨 |
| 21 | 인라인 출처 `*출처: 영란은행 금융안정보고서 2026년 11월호*` | ✓ 확인 | 2026-11-29 발행분(swiss-ncsc)과 동일한 캡션+출처 1줄 포맷. 크레딧 표 208행에 기록됨 |
| 22 | 이미지 파일 경로 | ✓ 확인 | `public/images/inline/boe-ai-financing-off-balance-sheet-fsr.jpg` 실재 → `/images/inline/…` 로 서빙. 본문 참조 경로와 일치 |

### 순환적 자금조달 문단 (본문 33행) — 개고 지점 4

| # | 주장 | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 23 | "같은 대형 회사가 투자자이면서 고객이면서 공급자로 동시에 등장하는 **경우가 있다**" | ✓ 확인 | 942~943행 "**In some cases**, these large firms are simultaneously investors, customers and suppliers" — 일반화하지 않았음 | - |
| 24 | 칩→지분→클라우드→칩 예시 + "**제가 이해하려고 그려 본 그림이고 보고서에 이런 예시가 적혀 있는 건 아닙니다**" | ✓ 해소 | 원문에 이 3단계 연쇄는 없음(940~943행은 일반 서술). 개고본이 저자 예시임을 명시해 귀속 혼동이 사라짐 | - |
| 25 | "보고서는 이런 관계를 순환적 자금조달이라 **부르기도 한다**면서" | ✓ 해소 | 943~944행 "creating relationships **sometimes described as** 'circular financing'" — "부르기도 한다"가 "sometimes described as"를 정확히 받음. (참고로 BoE는 자기 목소리로도 "increasingly complex, **circular** and opaque"를 세 번 씀: 153~154·431~432·937~938행) | - |
| 26 | "이런 구조에서는 위험이 어디에 쌓였는지 찾기가 더 어렵다" | ✓ 확인 | 243~244행 "can make it more difficult to **identify concentrations of risk and where exposures ultimately sit**" (+ 937~939행 opacity) | - |

### 저자 가정 + 근거 문단 (본문 37행) — 개고 지점 6

| # | 주장 | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 27 | "한 가지는 제 가정입니다. 예측은 아니고요. … 근거는 보고서 안에 있습니다." | ✓ 적정 | 가정 명시 + 근거 제시 — 스타일 가이드 '출처 바깥의 사고' 요건 충족 | - |
| 28 | "신용도가 낮은 AI 관련 차입자가 **빌릴 때 얹어 내야 하는 금리**가 7월 이후 특히 크게 벌어졌고" | ⚠ 경미 2건 | 967~968행 "Credit spreads have widened particularly sharply for **some** lower-quality AI-related borrowers **since the July FSR**." ① 원문 "some"(일부) 누락 ② "7월 이후"는 '7월 **보고서** 이후'. **스프레드를 '얹어 내야 하는 금리'로 푼 것 자체는 정확하며 원문보다 세지 않음** | C-3 |
| 29 | "그 여파가 일부 데이터센터 프로젝트의 자금조달에 **이미 닿았다**" | ✓ 확인 | 969~971행 "recent repricing and concerns over credit quality **have particularly affected** the financing of **some** data-centre projects" — '일부' 보존, 현재완료를 "이미 닿았다"로 받은 것 적정 | - |
| 30 | "**돈을 대던 쪽에서도** AI·데이터센터 쪽 위험 부담을 덜어 내려는 **움직임이 보인다**" | ⚠ 경미 2건 | 971~974행 "Recent **market intelligence suggests** that **some private credit funds** are becoming more selective…, **with some** looking to distribute or offload exposures…" ① 주어가 '일부 사모신용 펀드'에서 '돈을 대던 쪽' 전반으로 넓어짐 ② 시장 정보 단서 누락. **다만 "움직임이 보인다"는 "looking to distribute or offload"보다 세지 않음 — 세기는 적정** | C-3 |

### 한국 대목 (본문 39행) — 개고 지점 2·3

| # | 주장 | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 31 | "삼성전자와 SK하이닉스 두 곳이 코스피 시가총액의 **절반 정도**" | ✓ 확인 | 867~869행 "Samsung and SK Hynix together account for **around half of the market capitalisation** of South Korea's KOSPI index." | - |
| 32 | "**최근 하락 국면**에서" | ✓ 해소 | 880~881행 "**Recent** episodes", 218행 "**Recent** volatility in South Korean equity markets" — 원문 범위 내 | - |
| 33 | "두 종목에 연동된 레버리지 ETF가 **정해진 배율을 맞추느라** 값이 내릴 때 같이 팔아야 했고" | ✓ 확인 | 886~889행 "the **mechanically procyclical rebalancing** of leveraged **single-stock** ETFs linked to Samsung and SK Hynix … **generated additional sales as prices fell**" — 기계적 순응 리밸런싱의 정확한 평이화. "두 종목에 연동된"이 single-stock을 사실상 전달 | - |
| 34 | "**헤지펀드의 포지션 축소와 겹쳐** 그 매도가 하락을 더 키우고 길게 끌었다" | ✓ 해소 | 888~889행 "**alongside hedge-fund deleveraging** … **amplifying and prolonging** moves in the underlying stocks and the wider index" — 1차 리포트에서 지적한 단독 귀속 문제 해소 | - |
| 35 | "**보고서가 시장에서 들은 이야기라고 단서를 달아 둔 대목**이긴 합니다" | ✓ 해소 | 886행 "**Market intelligence suggests**" — 원문의 단서를 독자에게 그대로 전달. 적절 | - |
| 36 | (미반영) 원문 "at times rebalancing from **broader** leveraged ETFs" | ⚠ 매우 경미 | 개별종목 ETF 외에 광의 레버리지 ETF 리밸런싱도 때때로 작용했다는 부분이 빠짐. 과장이 아니라 **누락**이므로 수정 불필요 | 선택 |

### 마무리 문단 (본문 41행) — 개고 지점 1

| # | 주장 | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 37 | "보고서는 지금을 **버블이라고 부르지 않습니다**" | ✓ 확인 | 전문에서 현재 AI 국면을 bubble로 규정한 대목 없음. 경고는 "equity valuations remain stretched"(817~818행), "could come under strain…"(954~957행) 수준 | - |
| 38 | "버블이라는 단어는 1999년 닷컴 정점을 비교 대상으로 끌어올 때 **딱 한 번** 나오고요" | ✓ 확인 | `bubble\|Bubble\|BUBBLE` 및 `bub`(하이픈 줄바꿈 대비) grep 결과 전문에서 **정확히 1건** — 866~867행 "well above the approximate 25% recorded at the peak of the **dot-com bubble in 1999**". `dot-com` 역시 이 1건뿐 | - |
| 39 | "그때 **S&P 500 상위 10개사의 시총 비중이 25% 안팎**이었는데 **지금은 41%**" | ✓ 확인 | 864~867행 "the **10 largest companies** account for **41%** of the index's market capitalisation … but well above the **approximate 25%** recorded at the peak of the dot-com bubble in 1999." 862~863행 문맥상 index = **S&P 500** ✓. 두 숫자 모두 상위 10개사 비중 기준으로 정확히 대응 | - |
| 40 | "영란은행이 한 일은 규모와 구조를 적어 둔 것까지입니다" | ✓ 적정 | 보고서 성격과 충돌 없음 | - |

> **단, 38번에 붙는 유일한 단서:** grep은 pdftotext 텍스트 레이어 기준입니다. 차트 **이미지 안**의 글자는 추출되지 않으므로 이론상 사각지대가 있으나, AI 관련 차트(1.10~1.12) 제목·주석이 모두 텍스트로 추출돼 있고 그 안에 bubble이 없어 **"딱 한 번"은 안전한 서술**로 판정합니다.

### 하단 커버 크레딧 (본문 43~45행)

| # | 항목 | 상태 | 증거 |
|---|---|---|---|
| 41 | `*커버 이미지: 런던 스레드니들가의 영란은행 — Wikimedia Commons, Steve Daniels*` | ✓ 확인 | 2026-09-04 신설 포맷 `*커버 이미지: {피사체} — {출처}{, 저작자}*`과 일치. 크레딧 표 207행과 일치(Commons "The Bank of England on Threadneedle Street - geograph.org.uk - 3898549.jpg" — Steve Daniels, CC BY-SA 2.0) |
| 42 | `coverImage: ""`인데 크레딧 줄이 있어도 되는가 | ✓ 문제 없음 | `public/images/covers/boe-ai-financing-off-balance-sheet.jpg` 실재(열어서 확인 — 스레드니들가 영란은행 본관 맞음)하고, `_workspace/build_posts_json.py` 83~89행이 **coverImage가 비면 `/images/covers/{slug}.jpg` 파일 매칭**으로 채움. 따라서 hero 폴백이 아니라 실사 커버가 렌더되며 크레딧 줄이 유효함 |

---

## C. 수정 권고 (우선순위 순) — 치명적 0건, 경미 7건

### [경미·발행 전 권고] C-1 — 본문 12행 첫 문장의 최상급 ★ 남은 것 중 유일하게 '사실과 다른' 서술
- **현재:** "알파벳, 아마존, 마이크로소프트, 메타. **세상에서 현금을 가장 많이 쌓아 둔 회사들입니다.**"
- **사실:** 버크셔해서웨이가 현금·단기투자 약 3,800억~3,970억 달러로 압도적 1위이고, 알파벳 약 1,270억·아마존 약 1,260억·MS·메타 각 800억대입니다. 최상급은 성립하지 않으며 보고서에도 근거가 없습니다.
- **고칠 방향(한 어절):**
  > "세상에서 **현금이 가장 두둑한 축에 드는** 회사들입니다."
  > 또는 "손에 쥔 현금만 **1,000억 달러를 넘나드는** 회사들입니다."
- 16행 "돈이 없어서 빌리는 건 아닐 텐데요"는 최상급만 완화해도 그대로 성립합니다.

### [경미] C-2 — 본문 20행 SPV 설명 두 곳
1. "짓는 주체가 하이퍼스케일러 본사가 아닌 경우가 많습니다" → 원문은 **자금조달**이 JV·SPV와 결합한다는 것(947~949행).
   > "짓고 **돈을 빌리는** 주체가 본사가 아닌 경우가 늘고 있습니다."
2. "돈을 빌려주는 쪽에서 **담보로 보는 건 건물이 아닙니다**" → 원문에 없고 실무와도 어긋납니다(통상 자산 담보도 함께 취득).
   > "돈을 빌려주는 쪽이 **들여다보는 건 건물값이 아닙니다.**" 정도로 낮추기를 권합니다.

### [경미] C-3 — 본문 37행 근거 문장 세 지점
- "신용도가 낮은 AI 관련 차입자" → "**일부** 신용도가 낮은 AI 관련 차입자" (원문 "some")
- "7월 이후" → "**7월 보고서 이후**" (원문 "since the July FSR")
- "**돈을 대던 쪽에서도** … 움직임이 보인다" → 원문 주어는 "some private credit funds"입니다.
  > "**돈을 대던 일부 사모신용 펀드에서도** AI·데이터센터 쪽 위험 부담을 덜어 내려는 움직임이 보인다고 했고요."
  - ※ "움직임이 보인다"는 "looking to distribute or offload"를 넘지 않습니다. **세기는 적정하니 그대로 두시면 됩니다.**

### [경미·선택] C-4 — 본문 26행 4조 달러 문장
1. "4조 달러는 **빚이 아닙니다**" → 원문은 기존 채무를 **포함**한 합계라 단독 문장이 오독될 수 있습니다. "**빚만 센 숫자가 아닙니다**" 또는 "**빚의 크기가 아닙니다**".
2. "4조 달러" → 원문 "just over". 본문 중 한 번은 "**4조 달러 남짓**"으로. (제목·excerpt는 그대로 두어도 무방)

### [경미·선택] C-5 — 본문 39행 "그래서"
- 코스피 시총 절반(861~872행)과 ETF 증폭 메커니즘(880~889행)은 원문에서 **다른 문단의 별개 논점**이며 인과로 묶여 있지 않습니다. "그래서" → "**그리고**" 또는 "**같은 보고서에**" 정도로 느슨하게.

### [경미·선택] C-6 — 본문 24행 부외 설명 참고 메모
- 개고로 이 문장이 SPV 맥락의 **약정**에만 걸려 1차 지적은 사실상 해소됐습니다. 다만 26행의 4조 달러 구성요소 중 **이미 개시된 리스는 IFRS 16/ASC 842 아래 재무상태표에 계상**되고, 주석에 남는 것은 아직 개시되지 않은 리스·구매 약정·보증입니다. BoE도 "debt **and** off-balance-sheet contractual commitments"로 둘을 구분합니다. 현재 문장 배치로는 오독 위험이 낮아 **수정 없이 두어도 무방**합니다.

### [보완·선택] C-7 — 빠진 맥락 한 구절
- 911~912행 "The pace of AI-related debt issuance has **slowed relative to the first half of 2026**, though it remains high." 2문단이 "작년의 거의 두 배"만 전하면 지금도 가속 중인 것으로 읽힙니다. "**상반기보다는 속도가 줄었지만**" 한 구절을 넣으면 보고서의 균형에 더 가까워집니다. 오류는 아니므로 저자 판단에 맡깁니다.

---

## D. 종합 판정

- [ ] 발행 가능 (모든 항목 ✓)
- [x] **수정 후 발행** — 치명적 0건. ✗ 1건(C-1 첫 문장 최상급)만 발행 전 수정 권고, 나머지는 선택.
- [ ] 발행 보류

**발행 전 권고(1건):** C-1 — 첫 문장 최상급 완화(한 어절).
**권고(선택):** C-2(SPV 담보 표현), C-3(일부/7월 보고서/사모신용 펀드 주어).
**해소 확인(1차 리포트의 치명적 2건):** 버블 문장 ✓ 해소, 시점 표현 ✓ 해소.

### 부수 점검(발행 규율)
- 제목 `영란은행이 센 4조 달러, 누구 장부에 있나?` — ` : ` 없음 ✓ / 평서문 종결 아님(헤드라인+구어 질문형) ✓ / 25자 ✓
- `### ▸` 소제목 0개 ✓ (10-13 이후 기준)
- 본문에 `OpenAI`·`현지시각` 없음 ✓, 굽은 따옴표 없음 ✓, 연도로 시작하는 도입부 아님 ✓(템플릿 H 사실 리드형)
- 병기: `부외(off-balance-sheet)`, `금융안정보고서(Financial Stability Report)` — 그날 처음 만나는 낯선 용어에 한글+병기 ✓ (2026-08-12 규칙)
- '출처 바깥의 사고' 문단이 가정임을 명시 ✓
- 본문 중간 이미지 1장(허용 범위 1~2장) + 캡션 + 인라인 출처 1줄 ✓ / 하단 커버 크레딧 1줄 ✓ / 중복 표기 없음 ✓
- 이미지 안 한글 없음 ✓ (발췌 캡처라 해당 없음)
- `_workspace/image-credits-2026.md` 207·208행에 커버·인라인 모두 기록됨 ✓
- 본문 수정 후 `node scripts/lint-post.mjs _posts/2026-11-30-boe-ai-financing-off-balance-sheet.md` 재실행 권장

### 출처
- Bank of England, *Financial Stability Report — November 2026* — PDF 전문 추출본(행 번호 인용) / 보고서 페이지: https://www.bankofengland.co.uk/financial-stability-report/2026/november-2026 (Published on 26 November 2026)
- PDF: https://www.bankofengland.co.uk/-/media/boe/files/financial-stability-report/2026/financial-stability-report-november-2026.pdf
- 기업 현금 보유 순위: https://www.fool.com/investing/2026/03/07/which-companies-are-sitting-on-the-most-cash/ , https://www.axios.com/2025/11/04/warren-buffett-berkshire-hathaway
- 한국 레버리지 ETF 국면(시점 판정 근거): https://www.fnnews.com/news/202607131051203292 , https://www.insight.co.kr/news/562885 , https://kbmaeil.com/article/20261020500210
