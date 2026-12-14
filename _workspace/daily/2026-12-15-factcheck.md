# Fact Check Report: trace-act-model-lineage-registration

- **대상 초고:** `_posts/2026-12-15-trace-act-model-lineage-registration.md`
- **팩트 카드:** `_workspace/daily/2026-12-15-brief.md`
- **검증 수행일:** 2026-12-14
- **검증자 메모:** 법안 전문(govinfo HTML)은 3회 독립 조회, 허깅페이스 블로그·Hub 문서는 각 1회 직접 조회. congress.gov / govtrack.us 는 이 세션에서 **HTTP 403**으로 직접 조회 불가 → 입법 현황은 법안 전문 헤더 + 복수 2차 보도로 대체 확인(아래 A-3 참조).

---

## A. 시점 일관성 (최우선 검사)

- **발행일:** 2026-12-15 (프런트매터 `date: 2026-12-15 09:00:00 +0900`)
- **타임라인 기준 시점:** `_style/ai-timeline.md` 최종 행 = 2026-12-14

| # | 본문에서 인용된 사건 | 실제 일자 | 발행일 대비 | 판정 |
|---|-------------------|---------|-----------|------|
| A-1 | TRACE Act(H.R. 11301) 하원 발의 | 2026-12-09 | 이전 ✓ | 유지 |
| A-2 | 하원 에너지·상무위원회 회부 | 2026-12-09 (발의 당일) | 이전 ✓ | 유지 |
| A-3 | "아직 법이 아닙니다. 위원회에 회부만 됐고 청문회도 표결도 없었습니다" | 2026-12-14 현재 회부 상태 유지 | 유효 ✓ | 유지(단서 아래) |
| A-4 | 허깅페이스 "State of Open Source on Hugging Face: Fall 2026" 수치 | 2026-11-30 게시(12-03 Amazon Ergo 추가 업데이트) | 이전 ✓ | 유지 |
| A-5 | `base_model` 필드 / librarian-bots base_model sprint | 2023~ 진행 | 이전 ✓ | 유지 |

- **사후 시점 표현 검사:** "훗날", "결국", "돌이켜보면" 등 **0건**. 본문의 미래 서술은 모두 가정형으로 표시돼 있음("예측이 아니라, 인센티브가 그쪽을 가리킨다는 뜻입니다") — 시점 규율 위반 없음.
- **용어·약어 시점성:** TRACE Act, `base_model`, GGUF, LoRA/어댑터, 모델 카드 — 전부 2026-12 시점에 존재하는 용어. 위반 없음.
- **A-3 단서:** congress.gov·govtrack 직접 조회가 403으로 막혀 **공식 액션 로그를 1차 출처로 확인하지 못했다.** 다만 (a) 법안 전문 헤더가 12-09 회부로 끝나고, (b) 복수 2차 보도가 "referred to the House Energy and Commerce Committee, 추가 일정 없음"으로 일치하며, (c) 12-09 이후 청문회·마크업·표결을 보도한 매체가 하나도 없다. **발행 시점에 반증이 없으므로 서술 유지 가능.** 단, 발행 직전 congress.gov 액션 탭을 한 번 더 눈으로 확인할 것을 권고(5일 전 발의 법안이라 상태 변화 비용이 낮음).

**시점 판정: 통과.**

---

## B. 사실 검증

| # | 본문 줄 | 주장 | 상태 | 증거 | 조치 |
|---|---|------|------|------|------|
| 1 | 12 | "미 하원에 12월 9일 TRACE Act라는 법안이 발의됐습니다" | ✓ 확인 | 법안 전문 헤더: "December 9, 2026 ... introduced the following bill" / 발의자 보도자료 "Wednesday, December 9, 2026" | - |
| 2 | 12 | "민주당 조시 고트하이머 의원과 공화당 존 **물레나** 의원" | ⚠ 표기 오류 | Josh Gottheimer(D, NJ-5) / John Moolenaar(R, MI-2). 정당·초당적 구성 ✓. **한글 표기는 국내 언론 관례가 "존 물레나르"**(서울경제 2026-09-30 "존 물레나르") | **"존 물레나르"로 수정** |
| 3 | 12 | "같은 날 에너지·상무위원회로 회부됐습니다" | ✓ 확인 | 법안 전문 헤더 — 발의와 동시에 Committee on Energy and Commerce 회부 | - |
| 4 | 12 | 다운로더 수집 정보 = "이름과 국가, 소속, 검증된 이메일과 전화번호" | ✓ 확인 | Sec. 2(a): name, country, affiliation, verified email and phone number, payment information if applicable | - (결제정보 생략은 무해) |
| 5 | 12 | 업로더 = "개인이면 정부 발행 신분증을, 조직이면 법인 등록 서류에 실소유자 신원 확인까지" | ✓ 확인 | Sec. 2(a): individuals = government ID / organizations = formation documents, EIN if applicable, name and verified identity of **each beneficial owner** | - |
| 6 | 12 | "어기면 플랫폼에 위반 건당 최대 5만 달러" | ✓ 확인 | Sec. 2(d)(1): "up to $50,000 per violation". (사용자 고의 허위는 별도 $10,000 — 본문 미언급, 문제 없음) | - |
| 7 | 14 | "적용 대상은 중국, 이란, 북한 같은 우려 대상 국가의 주체가 만든 모델" | ⚠ 불완전 열거 | 법안 용어는 **foreign entity of concern**, Sec. 2(f)(11)이 42 U.S.C. 18741(a)를 인용 → covered nation = **북한·중국·러시아·이란 4개국**. 2차 보도들은 "China, Iran and North Korea"로 3개국만 적는다 | **러시아 누락.** "같은"이 예시 조사라 거짓은 아니나, 4개국 중 3개만 적어 열거가 어그러짐. "중국, 러시아, 이란, 북한 같은" 또는 "중국을 비롯한 우려 대상 국가"로 조정 권고 |
| 8 | 14 | derived from 인용: "파인튜닝, 증류, 병합, 양자화, 또는 그 밖의 방법으로 기반 모델의 가중치를 변형해 만든 모든 것" | ✓ 확인 | Sec. 2(f)(8) 원문: "anything created by fine-tuning, distilling, merging, quantizing, or otherwise modifying the weights of a foundation model" — 어순·항목 전부 일치 | - |
| 9 | 14 | "여러분이 노트북에서 돌리려고 받아 두는 GGUF 파일도 **전부** 이 정의 안쪽" | ⚠ 과장 소지 | `derived from` 정의 자체는 모든 양자화본을 포함하므로 문자적으로는 참. 다만 **covered model 이 되려면 FEOC 유래 + 임계/지정/용도선언 중 하나**를 추가로 충족해야 한다(Sec. 2(f)(5)) | "전부"가 규제 대상 전부로 읽힌다. **"중국계 모델을 양자화한 GGUF 파일도"** 처럼 한정어 추가 권고 |
| 10 | 20 | "모델 카드 맨 위 YAML 헤더에 `base_model:` 한 줄" / 병합이면 원본 여러 개 | ✓ 확인 | HF Hub 공식 문서: "If your model is a fine-tune, an adapter, or a quantized version of a base model, you can specify the base model in the model card metadata section ... either a single model ID, or a list" + "filter models by base model or find models that are **derived from** a specific base model" | - |
| 11 | 22 | "선택 항목이고, 업로더가 직접 타이핑하고, **플랫폼이 검증하지 않습니다**" | ⚠ 근거 부분적 | "선택 항목" ✓(문서 전체가 "you can specify" 어법). "플랫폼이 검증하지 않는다"는 **문서에 명시된 진술이 아니라 검증 절차가 문서에 없다는 사실로부터의 추론**. 참고로 Hub 는 base_model 값 자체가 아니라 **관계 유형**(adapter/merge/quantized/finetune)만 추론한다 | 거짓 아님. 다만 "플랫폼이 따로 검증하는 절차는 없습니다" 정도로 서술을 낮추면 더 안전. **선택 사항** |
| 12 | 22 | "허깅페이스는 **봇과 자원자를 동원해** 기존 모델 카드에 이 필드를 소급해 채워 넣는 **캠페인까지** 돌렸어요" | ✓ 확인(주체 표현만 ⚠) | `librarian-bots/base_model_sprint` 데이터셋 — 처리 대상 CSV, 참여자 가이드("정확성이 분량보다 중요, 틀리게 적느니 Not Required"), PR_CREATED/PR_LINK 추적. 봇 PR 제목 "Librarian Bot: Add base_model information to model" 다수 확인 | 사실 ✓. 다만 librarian-bots 는 HF 직원이 운영하는 **커뮤니티 이니셔티브**지 회사 공식 캠페인으로 발표된 적은 없다. "허깅페이스 쪽에서"/"허브 커뮤니티에서" 로 낮추면 더 정확. **경미** |
| 13 | 24 | "10영업일" | ✓ 확인 | Sec. 2(d)(3)(C): "Not later than 10 business days after the platform receives a report from a user, or after the platform obtains actual knowledge..." | - |
| 14 | 24 | "**모델에 딸린 정보** — 제가 읽기로는 모델 카드입니다. (법안이 이 표현을 따로 정의해 두지는 않았습니다. 상무부가 규칙으로 정할 몫이죠.)" | ✗ **원문과 충돌(중요)** | **법안 본문이 "model card"를 직접 쓴다.** Sec. 2(d)(3)(C): "...when a user reports or **the model card, repository description, or other information accompanying the model**, AI agent, or tool clearly indicates the model is a covered model." 3회 독립 조회로 확인, 문서 내 1회 등장, 위치 동일 | **수정 필요.** 아래 C-1 참조 |
| 15 | 24 | "10영업일 안에 등록 절차를 세우거나 모델을 내리면 **책임을 면합니다**" | ✗ 요건 누락(중요) | 면책은 **(A)~(D) 네 요건을 모두** 갖춰야 한다 — (A) 장관이 정한 기준에 맞는 **서면 컴플라이언스 프로그램** 유지, (B) **모든 covered model 에 등록 요구**, (C) 10영업일 조치, (D) 사용자가 제공한 정보에 **선의로 의존**. 또 면책 범위도 '사용자의 허위 정보'와 '합리적으로 식별하지 못한 covered model' 에 한정 | **"면책 요건 넷 중 하나가"** 식으로 수정. C-2 참조 |
| 16 | 36 | 임계를 "어댑터나 병합까지 합산한 총 파라미터"로 센다 | ✓ 확인 | Sec. 2(f)(5)(B)(i): "a total number of parameters, **including as combined with any adapter, merger, or other modification**" | - |
| 17 | 38 | "파라미터 임계는 상무부가 **시행 1년 안에** 고시하고 해마다 갱신" | ⚠ 용어 부정확 | Sec. 2(c)(1): "Not later than 1 year after the date of **enactment**" + "update ... not less frequently than annually". 주체는 상무장관(상무부 **OICTS**를 통해) | `enactment` = 제정/성립이지 '시행'이 아니다. **"법 제정 1년 안에"** 로 수정 권고. "해마다 갱신"은 "최소 연 1회 갱신"의 완화 — 허용 범위 |
| 18 | 33, 38 | "법안에 적용 범위를 정하는 숫자가 없습니다" / "어느 모델이 걸리는지는 지금 아무도 계산할 수 없습니다" | ✓ 확인(미세 단서) | 법안 전문에 파라미터 수치 없음 ✓. 단 covered model 은 임계 **외에** ②장관 지정 ③업로더의 covered use 선언 두 경로가 더 있고, AI 에이전트·tool 은 애초에 임계 조건이 붙지 않는다 | 서술 유지 가능. "적어도 파라미터 기준으로는" 정도의 한정은 선택 사항. **경미** |
| 19 | 38 | "Qwen에서 파생된 모델만 **18만 개**가 넘고" | ✓ 확인 | HF 공식 블로그 원문: "Qwen remains the most popular model for builders to create derivatives on top of, with now **over 180k derivatives**." (일부 2차 보도의 170k 는 오기 — 원전 기준 18만이 맞음) | - |
| 20 | 38 | "허브 전체 공개 모델이 **300만 개**를 넘는다" | ✓ 확인 | 같은 글: "The Hub now hosts **over three million public models**, one million datasets, and one and half million spaces." | - |
| 21 | 38 | "허깅페이스 **자체 집계로**" 라는 출처 명시 | ✓ 적절 | HF 가 자사 허브를 집계한 수치임을 본문이 밝히고 있어 과대 일반화 없음 | - |
| 22 | 18 | "npm이나 PyPI에서 패키지를 받으면 lock 파일에 버전과 해시가 같이 박힙니다" | ✓ 확인 | package-lock.json 의 `integrity`(SRI 해시), PyPI 측 `requirements.txt --hash` / poetry.lock·uv.lock 의 해시 기록 — 일반 상식 수준의 정확한 대조 | - |
| 23 | 32-34 | 인라인 이미지 `/images/inline/trace-act-model-lineage-registration-commerce.jpg`, 출처 "Wikimedia Commons, APK" | ⚠ 파일 미존재 | `_workspace/image-credits-2026.md` 232~233행에 커버·인라인 두 항목이 **이미 기록돼 있으나**, `public/images/` 아래에 `trace-act*` 파일이 **하나도 없다**(바이너리 검색 0건) | **발행 전 이미지 파일 2장 배치 필요.** 없으면 인라인 이미지가 깨지고 하단 커버 크레딧이 근거 없는 줄이 된다. C-5 참조 |
| 24 | 44 | 하단 커버 크레딧 "미국 연방의회 의사당 — Wikimedia Commons, Architect of the Capitol / O.J." | ✓ 크레딧 일치 | image-credits-2026.md 232행과 문구 일치 (원본 "United States Capitol west front edit2.jpg", Public domain) | 파일 배치를 전제로 유지 (#23과 묶임) |

### 상태 요약
- ✓ 확인 **14건**
- ⚠ 근거 약함 / 부정확 **8건**
- ✗ 오류 **2건** (#14, #15 — 둘 다 같은 문단, 둘 다 치명적 아님)
- ? 검증 불가 **0건**

---

## C. 수정 권고 (우선순위 순)

### C-1. [중요] 24줄 — 법안이 직접 "model card"라고 쓴 것을 저자 해석으로 낮춰 놓음

원문:
> 가중치를 뜯어보라는 말이 아닙니다. 모델에 딸린 정보 — 제가 읽기로는 모델 카드입니다. (법안이 이 표현을 따로 정의해 두지는 않았습니다. 상무부가 규칙으로 정할 몫이죠.)

문제: 법안 Sec. 2(d)(3)(C)는 "the **model card**, repository description, or other information accompanying the model, AI agent, or tool clearly indicates the model is a covered model" 라고 **모델 카드를 명시적으로 열거**한다. 정의 조항 (f)에 별도 정의 항목이 없는 것은 사실이지만, 괄호 문장이 "법안에 모델 카드라는 말이 없다"로 읽힌다. 독자가 법안 내용을 오인하게 되고, 동시에 이 글의 중심 논지(게이트가 자기 신고 한 줄 위에 선다)를 저자가 스스로 약화시킨다.

권고 방향(문장은 저자가 정할 몫):
- "제가 읽기로는 모델 카드입니다" → 법안이 **모델 카드와 저장소 설명을 직접 지목하고 있다**는 사실 진술로 교체.
- 괄호는 삭제하지 말고 사정거리만 정확히: 법안이 이 표현을 **정의 조항에서 따로 정의하지는 않았고**, 판단 기준의 구체화는 상무부 규칙에 달려 있다 — 는 취지는 그대로 살릴 수 있다.
- ※ 이 수정은 뒤따르는 26줄("업로더가 스스로 적어 넣은 한 줄 위에 섭니다")과 30줄 가정의 근거 (b)를 **더 단단하게** 만든다. 30줄의 "면책 조항이 플랫폼에게 가장 싸게 쓸 수 있는 판정 근거로 바로 그 태그를 지목하고 있다"는 서술은 이 수정 후 과장이 아니라 **문언 그대로**가 된다.

### C-2. [중요] 24줄 — 면책 요건 4개 중 1개만 적고 "책임을 면합니다"로 단정

원문:
> 면책 조항을 보면, 플랫폼은 "모델에 딸린 정보"가 그 모델이 적용 대상임을 가리킨다는 사실을 알게 된 시점부터 10영업일 안에 등록 절차를 세우거나 모델을 내리면 책임을 면합니다.

문제: Sec. 2(d)(3)은 (A) 서면 컴플라이언스 프로그램 유지, (B) 모든 covered model 에 등록 요구, (C) 10영업일 조치, (D) 사용자 정보에 대한 선의 의존 — **네 요건을 모두** 충족해야 면책을 준다. 본문은 (C) 하나만으로 면책이 성립하는 것처럼 읽힌다. 또 면책 대상도 전면 면책이 아니라 '사용자의 허위 정보'와 '합리적으로 식별하지 못한 covered model' 에 한정된다.

권고: "면책 요건은 넷인데, 그중 하나가 …" 또는 "면책 요건 가운데 플랫폼이 실제로 움직이게 만드는 조항은 …" 식으로 (C)가 **일부**임을 한 어절로 표시. 글의 논지는 (C)만 필요하므로 분량 증가는 최소.

### C-3. [경미] 12줄 — 인명 표기

원문:
> 민주당 조시 고트하이머 의원과 공화당 존 **물레나** 의원이 함께 냈고

→ **"존 물레나르"**(Moolenaar). 국내 언론 표기 관례 확인(서울경제 2026-09-30 "존 물레나르"). "고트하이머"는 관례대로 정확.

### C-4. [경미] 14줄 — 우려 대상 국가 열거에서 러시아 누락

원문:
> 적용 대상은 중국, 이란, 북한 같은 우려 대상 국가의 주체가 만든 모델입니다.

법안의 foreign entity of concern 은 42 U.S.C. 18741(a) 경유로 covered nation **4개국(북한·중국·러시아·이란)**을 가리킨다. 2차 보도들이 3개국만 적은 것을 그대로 받은 것으로 보인다. "같은"이 예시 조사라 거짓은 아니지만, 네 개 중 셋만 적으면 독자가 닫힌 목록으로 읽는다. → "중국, 러시아, 이란, 북한" 으로 채우거나 "중국을 비롯한 우려 대상 국가" 로 여는 쪽 중 택1.

### C-5. [경미·운영] 32줄 / 44줄 — 이미지 파일이 아직 레포에 없음

`_workspace/image-credits-2026.md` 232~233행에는 커버(`covers/trace-act-model-lineage-registration.jpg`)와 인라인(`inline/trace-act-model-lineage-registration-commerce.jpg`) 두 항목이 기록돼 있으나 **`public/images/` 에 해당 파일이 존재하지 않는다.** 발행 전에 두 장을 배치하거나, 배치하지 못하면 32~34줄 인라인 블록과 44줄 커버 크레딧 줄을 함께 제거해야 한다(크레딧 줄만 남으면 출처 없는 이미지를 표기한 꼴이 된다).

### C-6. [경미·선택] 14줄 — "전부"의 사정거리

원문:
> 여러분이 노트북에서 돌리려고 받아 두는 GGUF 파일도 **전부** 이 정의 안쪽이라는 뜻이에요.

`derived from` 정의만 놓으면 참이지만, 규제 대상이 되려면 FEOC 유래라는 전제가 하나 더 붙는다. 한정어 한 개("중국계 모델을 양자화한 GGUF 파일도") 추가 권고.

### C-7. [경미·선택] 38줄 — `enactment` 번역

원문:
> 파라미터 임계는 상무부가 **시행 1년 안에** 고시하고 해마다 갱신하게 돼 있습니다.

→ **"법 제정 1년 안에"**. (Sec. 2(c)(1) "not later than 1 year after the date of enactment")

### C-8. [경미·선택] 22줄 — 검증 부재 서술과 캠페인 주체

- "플랫폼이 검증하지 않습니다" → 공식 문서에 검증 절차가 없다는 사실로부터의 추론. "따로 검증하는 절차는 없습니다" 로 낮추면 안전.
- "허깅페이스는 봇과 자원자를 동원해" → librarian-bots 는 HF 인력이 운영하는 커뮤니티 이니셔티브. "허브 커뮤니티가" / "허깅페이스 쪽에서" 가 더 정확.

---

## D. 팩트 카드 쪽 정정 (본문 아님)

1. **팩트 카드 31행·47행 수정 필요.** "⚠ 법안은 이 표현을 정의하지 않음. 모델 카드로 읽는 것은 내 해석임을 본문에 명시" / "'information accompanying a model' = 모델 카드 라는 해석은 내 읽기다" → **법안 Sec. 2(d)(3)(C) 가 "model card" 를 직접 열거한다.** 해석이 아니라 문언이다. 이 오판정이 C-1 의 원인으로 보인다.
2. **팩트 카드 45행 수정 필요.** "허깅페이스·깃허브 공식 입장 없음" → HF 공동창업자 겸 CEO Clément Delangue 가 공개적으로 오픈소스 AI 지지 발언을 하고 고트하이머 의원에게 면담을 요청했다는 보도가 있다(2차 보도 단일 계통이라 확실도는 낮음). **본문은 이 사실을 쓰지 않았으므로 초고 오류는 아니다.** 본문에 넣는다면 추가 교차 확인 필요.
3. **팩트 카드 15행 보강.** safe harbor (C) 인용이 "...removes the model" 에서 끊겨 있어 그 뒤의 "when a user reports or the model card, repository description, or other information accompanying the model, AI agent, or tool clearly indicates..." 가 빠졌다. 1번 오판정의 직접 원인.
4. **`_style/ai-timeline.md` 미등재.** TRACE Act(2026-12-09)·SAFE AI Act(2026-12-02 발의 보도) 모두 타임라인에 없다. 발행 후 타임라인에 2026-12-09 행 추가 권고.

---

## E. 종합 판정

- [ ] 발행 가능 (모든 항목 ✓)
- [x] **수정 후 발행** — 치명적 오류 없음. ✗ 2건(C-1·C-2)은 둘 다 같은 문단(24줄)이며, 날짜·수치 자릿수·존재하지 않는 조항/발언·시점 붕괴 어디에도 해당하지 않는다.
- [ ] 발행 보류

**판단 근거:** 숫자(5만 달러, 10영업일, 18만, 300만), 날짜(12-09), 조문 인용(derived from 정의, 어댑터 합산), 고유명사는 모두 1차 출처에서 확인됐다. 수정이 필요한 2건은 **법안 문언보다 글을 약하게 쓴 쪽**의 오류여서, 고치면 글의 논지가 더 단단해진다. 나머지는 표기·한정어 수준.

**발행 전 필수 처리:** C-1, C-2, C-3, C-5 (C-5는 이미지 파일 배치 또는 해당 블록 제거).
**선택 처리:** C-4, C-6, C-7, C-8.
**본문 수정 후 `node scripts/lint-post.mjs` 재실행 필요.**

---

## F. 확인 출처 URL

| 용도 | URL | 조회 결과 |
|------|-----|---------|
| 법안 전문(원전) | https://www.govinfo.gov/content/pkg/BILLS-119hr11301ih/html/BILLS-119hr11301ih.htm | 정상. 3회 독립 조회 |
| 법안 XML | https://www.govinfo.gov/content/pkg/BILLS-119hr11301ih/xml/BILLS-119hr11301ih.xml | 정상(요약만 회수) |
| 발의자 보도자료 | https://gottheimer.house.gov/posts/release-gottheimer-moolenaar-introduce-bipartisan-legislation-to-stop-cybercriminals-from-using-open-source-ai-hacking-tools | 정상. 국가 표기는 "foreign adversaries including China" 한 곳뿐 |
| HF Fall 2026 리포트(원전) | https://huggingface.co/blog/huggingface/state-of-os-hf-fall-2026 | 정상. 180k / 3M 원문 확인 |
| HF Hub 모델 카드 문서 | https://huggingface.co/docs/hub/en/model-cards | 정상. base_model 사양 확인 |
| librarian-bots sprint | https://huggingface.co/datasets/librarian-bots/base_model_sprint | 검색 경유 확인 |
| Moolenaar 한글 표기 | https://m.sedaily.com/article/20096855 | "존 물레나르"(2026-09-30) |
| 입법 현황 2차 | https://thenewstack.io/trace-act-chinese-open-weight/ (403) / https://cryptobriefing.com/trace-act-open-source-ai-identity-verification/ / https://idtechwire.com/trace-act-would-require-ai-model-platforms-to-collect-ids-from-uploaders-and-register-downloaders/ | 복수 보도 교차 — 회부 상태 유지, 일정 없음 |
| congress.gov / govtrack | https://www.congress.gov/bill/119th-congress/house-bill/11301 · https://www.govtrack.us/congress/bills/119/hr11301 | **HTTP 403 — 이 세션에서 조회 불가** |
