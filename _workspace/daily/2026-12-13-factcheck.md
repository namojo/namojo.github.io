# Fact Check Report: amd-moat-cuda-port-warp-width

- **대상 초고:** `_posts/2026-12-13-amd-moat-cuda-port-warp-width.md`
- **발행 예정일:** 2026-12-13 (KST)
- **검증 일시:** 2026-12-12
- **1차 출처:** AMD ROCm 블로그 "MOAT: Porting 100+ CUDA Projects to ROCm with AI Agents" (2026-12-11, Jeff Daily)
  https://rocm.blogs.amd.com/software-tools-optimization/moat-agent-ports/README.html
- **2차 출처:** Hardware Busters (2026-12-12)
  https://hwbusters.com/news/amds-ai-agents-have-ported-127-cuda-projects-to-rocm-and-most-of-the-bugs-hide-behind-a-32-lane-assumption/
- ※ Phoronix(2026-12-12, `AMD-MOAT-AI-Porting-CUDA-Code`)는 지시대로 직접 열람하지 않음.

---

## A. 시점 일관성 (최우선 검사)

| 인용된 사건 | 실제 일자 | 발행일 대비 | 판정 |
|---|---|---|---|
| AMD ROCm 블로그 MOAT 공개 | 2026-12-11 | 이전 ✓ | 유지 |
| 수치 기준 시점 "11월 30일 기준" | 2026-11-30 | 이전 ✓ | 유지 (1차 출처 "as of November 30, 2026"과 일치) |
| MI450(CDNA 5) "다음 세대" 표현 | CDNA 5 세대는 2026년 말 시점에서 공개·출하 진행 단계 | — | 유지 (1차 출처도 MI450을 CDNA 5로 묶어 서술) |

- **사후 시점 표현:** "훗날", "결국", "돌이켜보면" 등 **없음**. ✓
- **용어 시점성:** MOAT, HIP, ROCm, wave32/wave64, `__shfl`, `__ballot_sync` 모두 발행일 이전 존재. ✓
- **미래 사건 선취:** 없음. ✓

**A 판정: [확인] — 시점 규율 위반 없음.**

---

## B. 사실 검증

### B-1. 수치 (전량 1차 출처 대조)

| # | 본문 주장 | 상태 | 근거 |
|---|---|---|---|
| 1 | 후보 레포 587개 스크리닝 | ✓ 확인 | 1차: "587 candidate repositories screened" |
| 2 | 179개 포크 | ✓ 확인 | 1차: "179 adopted and forked into the AMD-Ecosystem organization" |
| 3 | 127개 포팅 완료(자체 테스트 통과) | ✓ 확인 | 1차: "127 ports pass their own test suites on AMD GPUs" |
| 4 | 105개가 두 폭 + 윈도우까지 통과 | ✓ 확인 | 1차: "105 of these cover both wavefront widths and Windows" |
| 5 | PR 119건 열림 / 38건 머지 | ⚠ 근거 약함(표현) | 1차: "119 opened, **38 merged or landed**, 77 open, 4 closed". 본문 "38건이 머지됐습니다"는 "머지 또는 반영"을 머지로 좁힘 → C-4 참조 |
| 6 | 잠재 버그 최소 70건 / 40개 프로젝트 | ✓ 확인 | 1차: "At least 70 latent bugs ... spanning 40 projects" |
| 7 | 토큰 약 1억 1,100만 | ✓ 확인 | 1차: "about 111 million agent tokens"(137개 프로젝트 합계) |
| 8 | 포팅 1건 중앙값 71만 토큰 | ✓ 확인 | 1차: "The median complete port used about 710,000 tokens" |
| 9 | 빌드 6,257회 중 1,992회 실패 | ✓ 확인 | 1차: "6,257 build commands (1,992 failed)" |
| 10 | 테스트 6,411회 중 1,760회 오류 | ✓ 확인 | 1차: "6,411 test commands (1,760 errored)" |
| 11 | diff 중앙값 약 500줄 | ✓ 확인 | 1차: "The median port diff is about 500 lines" |
| 12 | 최소 사례 — 파일 2개, +26 / -2 | ✓ 확인 | 1차(FastGeodis): "touched 2 files with 26 lines added and 2 removed; PyTorch's hipify step translated the rest" |

### B-2. 날짜

| # | 주장 | 상태 | 근거 |
|---|---|---|---|
| 13 | "AMD가 12월 11일 ROCm 블로그에 ... 공개" | ✓ 확인 | 1차 게시일 2026-12-11, 저자 Jeff Daily |
| 14 | "11월 30일 기준으로" | ✓ 확인 | 1차: "Status as of November 30, 2026" |

### B-3. 머지된 프로젝트 목록

| # | 주장 | 상태 | 근거 |
|---|---|---|---|
| 15 | FAISS가 메타 것 | ✓ 확인 | facebookresearch/faiss, 개발 Meta AI (https://en.wikipedia.org/wiki/FAISS). 2차 출처도 "Meta's FAISS and PyTorch3D" |
| 16 | PyTorch3D가 메타 것 | ✓ 확인 | facebookresearch/pytorch3d. 2차 출처 동일 표기. 1차는 "PyTorch3D (ROCm CI job added)"로 머지 목록에 포함 |
| 17 | COLMAP = "사진으로 3차원 모델을 만드는" | ✓ 확인 | 공식: "general-purpose Structure-from-Motion (SfM) and Multi-View Stereo (MVS) pipeline" (https://colmap.github.io) — 평이한 설명으로 정확 |
| 18 | Leela Chess Zero가 체스 엔진 | ✓ 확인 | "UCI-compliant chess engine designed to play chess via neural network" (https://github.com/LeelaChessZero/lc0) |
| 19 | "NVIDIA가 내놓은 라이브러리 두 개"가 머지 목록에 포함 | ✓ 확인 | 1차·2차 모두 머지/반영 목록에 "NVIDIA's barney and cuBQL" 명기. 실제 레포도 NVIDIA 조직 소속(NVIDIA/cuBQL, NVIDIA/barney — 각각 CUDA BVH 빌드·쿼리 라이브러리, ANARI 멀티GPU 패스 트레이서). ※ 두 프로젝트의 원 개발자는 Ingo Wald(NVIDIA)이고 `ingowald/barney` 프로토타입 레포가 따로 있으나, 유지되는 공식 배포본이 NVIDIA 조직 레포이므로 "NVIDIA가 내놓은"은 성립 |

### B-4. 기술적 정확성 (최중점)

| # | 주장 | 상태 | 근거·판정 |
|---|---|---|---|
| 20 | "CUDA가 나온 이래 워프 크기가 32에서 바뀐 적이 한 번도 없다" | ✓ 확인 | CUDA 프로그래밍 가이드는 현재까지 워프를 "groups of 32 parallel threads"로 정의하고, NVIDIA 개발자 포럼 답변은 "warp size has been a hardware constant for all NVIDIA GPUs from CC 1.0 to the present"로 확인 (https://docs.nvidia.com/cuda/cuda-programming-guide/03-advanced/advanced-kernel-programming.html , https://forums.developer.nvidia.com/t/assuming-warpsize-to-be-32/36444). 다만 CUDA는 `warpSize`를 런타임 값으로 노출하며 "앞으로도 32"를 보장하지는 않는다 — 본문은 과거형 단정이므로 **문제 없음** |
| 21 | Instinct MI200·MI300·MI350 = 64레인 | ✓ 확인 | 1차: wave64 게이트 = "GCN and CDNA 1–4, including pre-MI450 Instinct GPUs". 2차: "Instinct accelerators up to the MI350 series: 64 lanes" |
| 22 | RDNA 및 MI450(CDNA 5) = 32레인 | ✓ 확인 | 1차: wave32 = "RDNA and CDNA 5, including MI450". 독립 교차확인: CDNA 5의 최대 변화가 wave64 → wave32 전환(SIMD32)이라는 보도 다수 (https://chipsandcheese.com/p/amds-instinct-mi455x-aiming-for-the , https://www.servethehome.com/amd-instinct-mi455x-deep-dive-cdna-5-marks-the-next-era-of-instinct/3/). ※ 참고 2건: (a) 실제 CDNA 5 SKU 표기는 MI455X 등 **MI450 시리즈**다. 1차 출처가 "MI450"으로 적었으므로 본문 표기는 유지 가능. (b) RDNA는 하드웨어적으로 wave32/wave64를 모두 지원하고 HIP의 기본 warpSize가 32다(https://rocm.docs.amd.com/projects/HIP/en/docs-7.1.0/understand/hardware_implementation.html). 본문의 "RDNA는 32레인"은 허용 가능한 단순화 |
| 23 | **`__shfl` width가 "물리 폭과 맞지 않으면" 조용히 잘려 나간다** | ✗ **오류(단정 범위 초과)** | 1차 원문: "An over-wide `__shfl` width silently **clamps** to the physical wavefront instead of failing. The symptom is a shifted metric, not a crash." 출처가 말하는 것은 **물리 폭보다 큰 width**를 줬을 때의 클램프다. 물리 폭보다 **작은** width(예: wave64에서 width=32)는 정의된 분할(segmented) 셔플이라 잘려 나가지 않는다. 본문의 "맞지 않으면"은 출처보다 넓게 단정 → C-1 참조 |
| 24 | 32칸 공유 배열이 64레인에서 끝을 넘겨 쓴다 | ✓ 확인 | 1차 예제: `__shared__ float lane_vals[32];` + "Before: assumes 32 lanes. On wave64, lanes 32-63 write past the end." 본문 서술과 일치 |
| 25 | `__ballot_sync` 호환 구현 결과를 32비트로 담으면 64레인에서 "절반이 사라진다" | ✓ 확인 | 1차: "A compatibility `__ballot_sync` that casts the result to `uint32_t` returns the wrong half of the lanes on wave64." 상위 32레인 비트가 잘려 나가는 것이므로 "절반이 사라진다"는 정확 |
| 26 | 검증 게이트 3종 = wave64 Instinct / wave32 Radeon / 윈도우 | ✓ 확인 | 1차·2차 모두 동일. 2차: "a wave64 Instinct GPU, a wave32 Radeon card, and a Windows machine" |
| 27 | "AMD는 64레인 게이트가 버그를 가장 많이 잡는다고 적었다" | ✓ 확인 | 1차 wave64 설명: "This gate catches the most bugs." 인용 적정 |
| 28 | 에이전트 5역할 = 심사·계획·구현·리뷰·검증 | ✓ 확인 | 1차: intake(라이선스·실현성 심사) / planner(빌드 시스템·CUDA 표면 읽고 plan.md) / porter(moat-port 브랜치 구현) / reviewer(diff 검토, 되돌려보냄) / validator(AMD GPU에서 빌드·테스트). 한국어 대응 정확 |
| 29 | **"포팅이 '완료'로 찍히려면 세 군데에서 전부 테스트가 통과해야 합니다"** | ✗ **오류(출처 내부와 충돌 + 본문 자체 모순)** | 1차는 "완료(127)"를 **그 프로젝트 자체 테스트를 AMD GPU에서 통과**한 것으로 정의하고, 그중 **105개**만이 두 폭 + 윈도우를 커버한다고 적는다. 즉 세 게이트 전부 통과가 "완료"의 요건이 아니다(validator도 "on one AMD GPU"). 2차 출처의 "passing on three targets" 축약을 팩트 카드가 그대로 가져온 것이 원인. 게다가 본문 자신이 40줄에서 "127개 중 두 폭과 윈도우까지 전부 통과한 건 105개"라고 적어 **같은 글 안에서 모순**된다 → C-2 참조 |

### B-5. 출처에 없는 단정

| # | 주장 | 상태 | 근거·판정 |
|---|---|---|---|
| 30 | "(잠재 버그 70건의) 상당수가 원래 CUDA 경로에도 있던 것들입니다" | ⚠ 근거 약함 | 1차 원문: "They **either** also affect the CUDA path **or** involve undefined behavior that nvcc happened to tolerate." 출처는 두 범주의 택일 서술이고 "상당수"라는 비중을 제시하지 않는다. 본문은 이를 "상당수가 CUDA 경로에도 있던 것 = nvcc가 눈감아 준 UB"로 한 갈래로 묶었다 → C-3 참조. 단, "옮기다가 새로 생긴 게 아니라 전제가 다른 땅에서 비로소 보였다"는 결론 자체는 출처가 뒷받침(qrack의 뒤집힌 device-to-device 복사는 NVIDIA에서도 동일하게 실패, Lc0의 가중치 업로드 경쟁 상태) |
| 31 | "MOAT가 587개를 훑고 179개만 손댄 이유도 거기 있습니다. 검증할 수 없는 레포는 애초에 대상이 못 되거든요." | ✗ 오류(인과 단정) | 1차의 스크리닝 분해: "174 turned out not to be porting targets at all, 84 already supported AMD, someone else had already ported 32, and we did not pursue 31 in this effort(의존성에 AMD 지원이 먼저 필요한 것 포함)." **탈락 사유 1위는 '애초에 포팅 대상이 아님'과 '이미 AMD를 지원함'**이지 '검증 불가'가 아니다. 출처는 587→179 격차를 테스트 가능성으로 설명하지 않는다 → C-2 참조 |
| 32 | "나머지는 아직 한쪽에서만 도는 상태고요" (127−105=22개) | ⚠ 근거 약함 | 출처는 22개가 어느 게이트에서 막혔는지 분해하지 않는다. "한쪽에서만"은 추정 → 완화 권고(C-5) |
| 33 | "실패율 3분의 1 언저리인 작업" | ⚠ 근거 약함 | 빌드 1,992/6,257 = 31.8%(3분의 1 ○), 테스트 1,760/6,411 = 27.5%(4분의 1에 가까움). 두 수치를 묶어 "3분의 1"로 말하면 테스트 쪽이 과장 → 완화 권고(C-5) |
| 34 | "그 프로젝트들의 기존 테스트 스위트는 그동안 이걸 못 잡고 있었고요" | ✓ 확인(추론 타당) | "latent bugs"가 기존 테스트로 드러나지 않았다는 뜻이므로 출처 범위 안 |
| 35 | 커버·본문 이미지 캡션 | ✓ 확인 | 파일 실재 확인. 커버 = Sapphire Radeon RX 7900 XTX 실사(RDNA 3 = wave32 ✓), 본문 = 프런티어 랙에 "ChilledDoor" 문짝이 달린 사진으로 캡션과 일치. 프런티어는 Instinct MI250X(CDNA 2 = wave64 ✓). 크레딧 표(`_workspace/image-credits-2026.md` 229~230행)와 하단 크레딧 줄 일치. 프런트매터 `coverImage`가 빈 문자열인 것은 레포 관례(슬러그 파일명 매칭 폴백, `_workspace/build_posts_json.py` 83~89행)이므로 정상 |

---

## C. 수정 권고 (우선순위 순)

1. **[치명적] 30행** — "폭이 물리 폭과 맞지 않으면 그냥 조용히 잘려 나가거든요"
   → 출처는 **물리 폭보다 큰 width**일 때의 클램프만 말한다. 물리 폭보다 작은 width는 정의된 동작이다. 권고 문구: **"물리 폭보다 큰 폭을 적어 두면 에러가 아니라 그냥 물리 폭으로 조용히 깎여 들어가거든요."**
   (근거: 1차 원문 "An over-wide `__shfl` width silently clamps to the physical wavefront instead of failing.")

2. **[치명적] 34행** — "포팅이 '완료'로 찍히려면 세 군데에서 전부 테스트가 통과해야 합니다"
   → 1차 출처에서 "완료 127개"는 **AMD GPU에서 그 프로젝트 자체 테스트를 통과한 것**이고, 세 게이트를 모두 커버한 것은 105개다. 지금 문장은 40행("127개 중 ... 전부 통과한 건 105개")과 **같은 글 안에서 충돌**한다. 권고: **"에이전트는 심사·계획·구현·리뷰·검증 다섯 역할로 나뉘어 있고, 검증은 세 군데를 겨눕니다. 64레인 Instinct, 32레인 Radeon, 그리고 AMD GPU가 꽂힌 윈도우 머신."** — "완료 요건"이라는 단정을 빼고 게이트의 존재만 서술.

3. **[치명적] 42행** — "MOAT가 587개를 훑고 179개만 손댄 이유도 거기 있습니다. 검증할 수 없는 레포는 애초에 대상이 못 되거든요."
   → 출처의 탈락 사유 분해(포팅 대상 아님 174 / 이미 AMD 지원 84 / 이미 누군가 포팅 32 / 이번엔 보류 31)와 맞지 않는 인과 단정. 둘 중 하나로:
   - (a) 사실로 교체: **"587개 중 174개는 애초에 포팅할 물건이 아니었고, 84개는 이미 AMD를 지원하고 있었습니다. 추려 내는 단계가 절반 이상을 걸러낸 셈이죠."**
   - (b) 인과를 걷어내고 원칙만: **"테스트가 없는 레포는 애초에 이 파이프라인의 대상이 되기 어렵고요."**(단정 대신 일반 서술)

4. **[경미] 12행** — "PR은 119건이고 38건이 머지됐습니다"
   → 1차는 "38 merged or landed". **"38건이 머지되거나 반영됐습니다"**로 권고(IBM aihwkit처럼 머지 대신 README에서 AMD 포크를 가리킨 사례가 있어 "landed"가 머지와 구분됨).

5. **[경미] 40행** — "실패율 3분의 1 언저리인 작업" / "나머지는 아직 한쪽에서만 도는 상태고요"
   → 전자는 **"실패율이 3분의 1에서 4분의 1을 오가는 작업"**으로, 후자는 **"나머지는 아직 세 군데를 다 통과하지 못한 상태고요"**로 완화 권고(어느 게이트에서 막혔는지는 출처에 없음).

6. **[경미] 44행** — "상당수가 원래 CUDA 경로에도 있던 것들입니다. nvcc가 눈감아 준 미정의 동작에 기대고 있던 코드들이죠."
   → 출처는 "CUDA 경로에도 영향을 주거나, nvcc가 관용한 미정의 동작에 기댄 것"이라는 **택일 서술**이고 비중은 말하지 않는다. 권고: **"AMD는 이것들이 원래 CUDA 경로에도 영향을 주거나, nvcc가 눈감아 준 미정의 동작에 기대고 있던 것들이라고 적었습니다."**

7. **[참고] 46행** — `줄바꿈은 \n 하나`
   → 마크다운 렌더러에 따라 백슬래시가 탈락해 "n 하나"로 보일 수 있다. 백틱 인라인 코드(`` `\n` ``)로 감싸는 편이 안전(사실 오류는 아님).

---

## D. 종합 판정

- [ ] 발행 가능 (모든 항목 ✓)
- [x] **수정 후 발행** — 치명적 3건(C-1 `__shfl` 클램프 조건, C-2 "완료" 게이트 요건의 본문 내 모순, C-3 587→179 인과 단정)을 고치면 나머지 수치·날짜·고유명사·인용은 1차 출처와 전량 일치한다.
- [ ] 발행 보류

**한 줄 판단: 수치·날짜·프로젝트·인용은 전량 1차 출처와 일치하나, `__shfl` 클램프 조건·"완료" 게이트 요건·587→179 인과 세 군데가 출처보다 넓게 단정돼 있어 이 세 문장만 고치면 발행 가능하다.**
