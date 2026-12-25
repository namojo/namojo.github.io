# Fact Check Report: 2026-12-26-adoptium-temurin-signing-key-layers

- 검증 일시: 2026-12-26 (KST)
- 대상: `_posts/2026-12-26-adoptium-temurin-signing-key-layers.md`
- 팩트 카드: `_workspace/daily/2026-12-26-brief.md`
- 교차 확인에 쓴 1차·2차 출처
  - StepSecurity 분석 — https://www.stepsecurity.io/blog/adoptium-ci-compromise-bot-accounts-release-secrets-azure-temurin
  - SafeDep 분석 — https://safedep.io/blog/adoptium-ci-secrets
  - The Hacker News (2026-12-25) — https://thehackernews.com/2026/12/leaked-adoptium-key-used-to-sign.html
  - Rescana 종합 — https://www.rescana.com/post/eclipse-adoptium-temurin-ci-compromise-release-secrets-signing-key-verify-downloads-now
  - ForeThreat 종합(Adoptium 성명 2건 인용) — https://forethreat.com/news/eclipse-adoptium-temurin-ci-compromise-dec-2026/
  - actions/setup-java README — https://github.com/actions/setup-java

---

## A. 시점 일관성 (최우선 검사)

- **발행일:** 2026-12-26 09:00 KST (= 2026-12-26 00:00 UTC)
- **본문에서 언급된 날짜·이벤트**

| 인용된 사건 | 실제 일자 | 발행일 대비 | 판정 |
|---|---|---|---|
| Adoptium 침해 대응 성명("12월 24일") | 2026-12-24 19:10 UTC (X) | 이전 ✓ | 유지 |
| 봇 활동 구간 12:49~16:03 UTC | 2026-12-24 | 이전 ✓ | 유지 |
| 마켓플레이스 목록 변경 15:26:50 → 15:31:00 | 2026-12-24 | 이전 ✓ | 유지 |
| "다음 날 아침 API는 복구됐고" | 2026-12-25 09:10 UTC 후속 공지 | 이전 ✓ | 유지(표현만 ⚠, B-14) |
| "Temurin 릴리스 바이너리 변조 증거 없음" | 2026-12-25 09:10 UTC 공지 | 이전 ✓ | 유지 |
| `actions/setup-java` v6 동작 | v6 현행 README | 이전 ✓ | 유지 |

- **사후 시점 표현 검사:** "훗날", "결국", "돌이켜보면" 류 없음 ✓.
- **완료형/진행형:** 본문은 조사 종료를 선언하지 않는다("지금까지의 점검에서 … 없다", "확인되지 않았습니다", "Adoptium이 저장소 점검을 마쳤다고 할 때까지"). 진행 중 사건을 진행 중으로 쓰고 있음 ✓. 다만 B-15(마켓플레이스 API가 실제로 서빙했는지 미확인) 한 줄이 빠져 있어 보완 권고.
- **용어 시점성:** `verify-signature`(v5 도입, v6에서 strict 강제 추가)·`force-download`(v6 신설) 모두 발행일에 존재 ✓. `dnslog.cn`은 수년 전부터 존재하는 공개 OOB 서비스 ✓.
- **ai-timeline.md 기준 시점(2026-12-25)과 충돌 없음.** 타임라인에 본 사건 항목이 아직 없으므로 발행 후 12-24/12-25 두 줄 추가 권고(팩트체크 범위 밖, 참고).

---

## B. 사실 검증

| # | 주장(본문 위치) | 상태 | 증거 | 조치 |
|---|---|---|---|---|
| 1 | "12월 24일 … 빌드·릴리스 인프라에서 보안 사고에 대응 중이라고 밝혔습니다"(L12) | ✓ | Adoptium X 성명 2026-12-24 19:10 UTC(ForeThreat·THN 인용) | - |
| 2 | "봇 계정 두 개가 저장소 11곳에 커밋 61개"(L12) | ✓ | StepSecurity·THN·ForeThreat 모두 "11 repositories / 61 commits(되돌리기 포함), 12:49~16:03 UTC". 봇은 `eclipse-temurin-bot`·`adoptium-bot` | - (SafeDep은 자체 집계로 9개 저장소. 11/61은 StepSecurity 집계이며 2차 출처 다수가 이를 채택) |
| 3 | "시크릿을 10진수 숫자 목록으로 바꿔 출력"(L12) | ✓ | StepSecurity: decimal byte lists(젠킨스 쪽은 hex). SafeDep: "converted each secret into a list of numbers" | - |
| 4 | "깃허브의 로그 마스킹은 원래 값이나 base64처럼 아는 인코딩만 가리므로"(L12) | ✓ | StepSecurity 동일 서술. 러너는 원값 + base64(정렬 3종)·JSON/URL/커맨드 이스케이프 등 예측 가능한 변형만 등록하고, 파생 값은 `::add-mask::` 없이는 마스킹되지 않음. GitHub 보안 지침도 자동 리댁션을 보장하지 않는다고 명시 | - |
| 5 | "유출 목록에는 패키지 저장소 업로드 자격증명, 도커 허브 로그인, 젠킨스 토큰, 마켓플레이스 목록 서명 개인키"(L12) | ✓ | SafeDep의 '공개 로그에 출력된 시크릿' 표에 Artifactory(packages.adoptium.net 업로드)·Docker Hub·Jenkins API 토큰·`TEMURIN_RSA_PRIVATE` 모두 포함(Rescana 재확인). 네 항목 모두 '표적만 되고 노출 미확인'(NVD·Dependency-Track) 쪽이 아님 | - |
| 6 | "영향받은 시크릿을 전부 교체하고 다운로드 API를 예방 차원에서 내렸습니다"(L12) | ✓ | 12-24 19:10 UTC 성명 원문 취지("rotated affected secrets", "taken the API offline as a precaution") | - |
| 7 | **"전체 활동은 네 시간 남짓"(L14)** | **✗ 오류** | 12:49~16:03 UTC = **3시간 14분**. SafeDep 집계(12:51~16:02)로는 3시간 11분. 어느 출처로도 4시간을 넘지 않음 | **"세 시간 남짓"으로 수정**(아래 C-1) |
| 8 | "15시 26분 50초(UTC) … 자기 손으로 병합", "15시 31분 정각에 되돌려졌습니다", 4분 10초 | ✓ | StepSecurity·THN·Rescana·ForeThreat 전부 15:26:50 자가 병합(PR #336, 리뷰 없음) → 15:31:00 되돌림 = 4분 10초 | - |
| 9 | "Temurin 17.0.21.1+2 리눅스 x64" | ✓ | 전 출처 일치. 대상 파일 `17/jdk_17_0_21_1_2.json`, 아카이브명 `OpenJDK17U-jdk_x64_linux_hotspot_17.0.21.1_2.tar.gz` | - |
| 10 | "바뀐 것은 주소뿐 … 파일 이름도, SHA-256 체크섬도 원본 그대로"(L16) | ✓ | SafeDep·StepSecurity·THN 일치. Rescana는 **서명 파일 링크도 원본 그대로**였다고 추가 확인(THN의 "both signature files were replaced"는 목록 JSON 자체의 재서명을 가리키는 표현으로 보이며, 본문 서술은 어느 쪽이든 안전) | - |
| 11 | "유출된 키로 다시 서명했고, 그 서명은 … 공개키로 검증을 통과합니다"(L18) | ✓ | StepSecurity가 Adoptium validator 워크플로에 들어 있는 공개키로 OpenSSL 검증 → `Verified OK` | - |
| 12 | 마켓플레이스 서명키(목록 JSON)와 GPG 릴리스 키(바이너리·패키지 저장소)는 다른 키 / GPG 키는 유출된 깃허브 시크릿 목록에 없었음 / 젠킨스 쪽에서 겨냥된 정황이 있어 확보 여부 미확인(L24) | ✓ | StepSecurity: `TEMURIN_RSA_PRIVATE`는 목록 서명용, GPG 키(3B04 D753 … F04B)는 릴리스 파일·패키지 저장소 서명용이며 표적 깃허브 시크릿에 없었음. 다만 봇 코드가 젠킨스 `sign_temurin_gpg` 잡의 파일을 읽으려 했고 **젠킨스 로그가 남아 있지 않아** 실행·도달 여부 불명, "안전하다고 말하지는 않는다" | - (본문 서술이 출처의 불확실성을 그대로 보존하고 있음) |
| 13 | "지금까지의 점검에서 Temurin 릴리스 바이너리가 변조된 증거는 없다"(L12) | ✓ | Adoptium 2026-12-25 09:10 UTC 후속 공지. SafeDep의 12-24 18:20 UTC 점검, Rescana의 17.0.21.1+2 아카이브 GPG 검증도 변조 미발견 | - |
| 14 | "다음 날 아침 API는 복구됐고"(L12) | ⚠ | 복구는 사실(12-25 09:10 UTC 공지, 12-26 `api.adoptium.net` HTTP 200 직접 확인). 다만 09:10 UTC = **KST 18시 10분**이라 한국 독자에게 "다음 날 아침"은 오독 소지 | "다음 날 API는 복구됐고" 또는 "하루 만에 API는 복구됐고"로 완화(C-2) |
| 15 | 마켓플레이스 API가 실제로 변조된 목록을 서빙했는지 — 본문에 언급 없음 | ⚠ **보완 필요** | StepSecurity·Rescana 모두 **"알 수 없다"**고 명시(마켓플레이스 API는 `marketplace-data`를 주기적으로 읽어 가므로 그 4분이 반영됐는지, 얼마나 오래 노출됐는지 미확인). 본문은 이 침묵 지점을 밝히지 않은 채 "다운로드 주소가 … 바뀌었고"로만 서술 | **한 문장 추가 권고**(C-3). 09-13 이후 규칙(논지의 사정거리를 스스로 긋는다)에 해당하는 유일한 공백 |
| 16 | "apt는 패키지 파일 하나하나에 서명하지 않는다 / 저장소 인덱스에 서명하고 인덱스가 각 패키지 해시를 들고 있다"(L26) | ✓ | 데비안 일반론과 일치(`InRelease`/`Release.gpg` 서명 → `Packages` 인덱스가 각 .deb의 SHA-256 보유, .deb 개별 서명은 기본 경로 아님). StepSecurity도 "Debian packages are not individually signed"로 동일 서술 | - |
| 17 | "이번 분석에서 apt 경로가 가장 위험하다고 꼽힌 이유"(L26) | ✓ | StepSecurity 위험도 표에서 apt = **최고 위험**(업로드 권한 유출 확인 + 개별 서명 없음). 16:15 UTC 기준 영향 패키지 미발견 | - |
| 18 | "rpm은 패키지 파일 안에 서명이 박혀 있고, gpgcheck가 켜져 있으면 … 거부"(L26) | ✓ | RPM 일반론 일치. StepSecurity: dnf/yum 위험 낮음, `gpgcheck=1`이 문서상 기본 | - |
| 19 | "zypper는 pkg_gpgcheck"(L37) | ✓ | StepSecurity: zypper는 `pkg_gpgcheck=1`일 때만 낮음(기본은 저장소 메타데이터에만 의존할 수 있음) | - |
| 20 | setup-java v6: `verify-signature` 생략 시 검증은 하되 GPG 불가·검증 실패여도 **경고만** 남기고 통과 / `true` 명시해야 치명적(L35) | ✓ | README 원문: "Explicitly setting this to `true` makes verification failures fatal", 생략 시 GPG 미가용·검증 실패는 경고. 서명 검증 지원은 `temurin`·`microsoft`만. v5 도입, v6에서 strict 강제 | - |
| 21 | `force-download` 기본값 false라 툴 캐시의 JDK는 재검증하지 않음(L35) | ✓ | README: `force-download` 기본 `false`, v6 신설, true면 툴 캐시에 이미 있는 JDK도 새로 받아 검증 | - |
| 22 | "12월 24일 12시 49분(UTC) 이후 … 받아 캐시·미러에 들어간 항목 격리"(L37) | ✓ | StepSecurity 타임라인의 최초 행위(12:49 Azure 로그인 프로브). SafeDep은 12:51 — 12:49가 더 보수적이라 권고 기준으로 적절 | - |
| 23 | "API가 돌아왔으니 force-download로 캐시를 한 번 비워 다시 받아 봅니다"(L37) | ⚠ | 동작은 '캐시를 비우는 것'이 아니라 **캐시를 우회해 새로 받아 같은 버전을 덮어쓰는 것** | "캐시를 우회해 한 번 다시 받아 봅니다"로 교정(C-4) |
| 24 | "예전 adoptopenjdk 컨테이너 이미지 … 12월 24일 이전 digest로 고정"(L37) | ✓ | StepSecurity: `adoptopenjdk/*`에 프로브 태그 푸시 확인(기존 이미지와 동일 digest), 공식 `eclipse-temurin`은 직접 경로 미발견. SafeDep: Docker Hub 계정 `adoptopenjdkuser`가 태그 추가 | - |
| 25 | **"커밋 메시지 네 건에는 'authorized pentest'라고 적혀 있었습니다"(L41)** | **✗ 부정확** | StepSecurity·Rescana: `api.adoptium.net`의 `production` 브랜치 커밋 메시지 **네 건이 펜테스트(또는 그 정리)를 언급**했고, 그중 하나가 "authorized pentest"(THN이 인용한 전문: `ci: add oidc az probe workflow (authorized pentest 862)`). 네 건 모두가 그 문구를 담은 것은 아님 | **수정**(C-5) |
| 26 | "Adoptium이 그렇다고 확인해 준 적은 없고요"(L41) | ✓ | StepSecurity·THN·Rescana 모두 "공개 확인 없음", 12-25 공지에도 언급 없음 | - |
| 27 | "바꾼 주소도 접속 기록을 남겨 주는 조회 서비스였고"(L41) | ✓ | `93ymtz.dnslog[.]cn` — dnslog.cn은 가입 없이 서브도메인을 발급해 해당 도메인에 대한 DNS 조회·요청을 기록해 주는 공개 OOB 테스트 서비스. 블라인드 취약점 확인용으로 널리 쓰임 | - |
| 28 | "SBOM과 의존성 스캐너는 pom.xml·build.gradle 안쪽의 라이브러리를 세고, JDK 자체는 목록 바깥"(L39) | ✓ (일반론) | 자바 SBOM·SCA 도구의 기본 입력이 빌드 매니페스트라는 점은 일반적으로 맞음. 본문이 "예측이 아니라 가정"이라고 스스로 표시하고 근거 둘을 제시하므로 서술 수위 적절 | - |
| 29 | 제목·excerpt의 사실 주장("서명키 유출", "공식 공개키로 검증 통과", "바뀐 것은 파일이 아니라 주소") | ✓ | B-10·B-11과 동일 근거. 제목이 '바이너리 서명키 유출'로 읽히지 않도록 본문 L24가 즉시 구분하고 있음 | - |
| 30 | "깃허브 액션에서 자바를 설치할 때 거의 모두가 쓰는 actions/setup-java"(L35) | ⚠ 경미 | 공식 액션이고 사실상 표준이나 '거의 모두'는 측정치 없는 수사. (참고로 THN은 Datadog 2026-06 표본에서 프로덕션 자바 서비스의 35%가 Temurin이라는 수치를 인용 — 액션 점유율과는 다른 수치라 대체 근거로 못 씀) | 유지 가능. 더 엄밀히 가려면 "깃허브 액션에서 자바를 설치하는 공식 액션 actions/setup-java" |

---

## C. 수정 권고 (우선순위 순)

1. **[중대] 본문 14줄** — "전체 활동은 네 시간 남짓이었습니다."
   → **"전체 활동은 세 시간 남짓이었습니다."**
   (12:49~16:03 UTC = 3시간 14분. 본문 37줄이 12:49를 기준점으로 제시하고 16:03을 암시하므로, 주의 깊은 독자에게 바로 드러나는 산술 오류다. 수정 후 `lint-post.mjs` 재실행 권고.)

2. **[중대] 본문 41줄** — "커밋 메시지 네 건에는 "authorized pentest"라고 적혀 있었습니다."
   → **"커밋 메시지 네 건이 펜테스트를 언급했고, 그중 하나에는 "authorized pentest"라고 적혀 있었습니다."**
   (출처는 '네 건이 펜테스트 또는 그 뒤처리를 언급', '그중 한 건이 authorized pentest'로 구분한다. 직접 인용이 네 건 전부에 걸린 것처럼 읽히면 인용 정확도 문제가 된다.)

3. **[중대·보완] 본문 16~18줄 사이** — 출처가 침묵한 지점을 한 줄 긋기.
   16줄 끝("파일 이름도, SHA-256 체크섬도 원본 그대로였죠.") 뒤, 또는 18줄 끝에 추가 권고:
   → **"다만 그 4분 사이에 마켓플레이스 API가 실제로 바뀐 목록을 내보냈는지는, 분석한 쪽도 확인하지 못했습니다. API는 이 저장소를 주기적으로 읽어 가거든요."**
   (StepSecurity·Rescana가 공통으로 "Unknown"이라고 적은 지점이다. 지금 본문은 변경 사실만 단정하고 노출 여부를 비워 둔 채 "그 4분이 보여 준 게 하나 더 있습니다"로 넘어가, 독자가 '4분간 사용자에게 서빙됐다'로 읽을 여지가 있다. 논지는 '서명이 검증을 통과한다'이므로 이 한 줄을 넣어도 주장이 약해지지 않는다.)

4. **[경미] 본문 37줄** — "force-download로 캐시를 한 번 비워 다시 받아 봅니다"
   → **"force-download로 툴 캐시를 우회해 한 번 다시 받아 봅니다"**
   (옵션 동작은 캐시 삭제가 아니라 '무조건 내려받아 검증하고 같은 버전을 교체'다.)

5. **[경미] 본문 12줄** — "다음 날 아침 API는 복구됐고"
   → **"다음 날 API는 복구됐고"** (또는 "하루 만에 API는 복구됐고")
   (복구 공지는 2026-12-25 09:10 UTC = KST 18:10. '아침'은 UTC 기준이라 한국 독자에게 어긋난다. 이 글은 다른 시각을 모두 UTC로 명시했는데 이 대목만 시간대 표시가 없다.)

6. **[경미·선택] 본문 12줄** — "유출 목록에는 … 들어 있었습니다"
   네 항목(Artifactory 업로드 자격증명·도커 허브·젠킨스 토큰·마켓플레이스 서명키)은 모두 SafeDep이 공개 로그에서 실제 출력을 확인한 것이라 **현재 서술대로 두어도 사실 오류는 아니다.** 다만 StepSecurity는 자체 확인 범위를 도커 허브·Orka·Azure 토큰으로 더 좁게 잡았으므로, 더 보수적으로 가려면 "표적이 된 시크릿에는 …"으로 바꾸는 선택지가 있다. (권고는 '유지'.)

7. **[참고·문체, 팩트 아님] 본문 24줄** — "두 키는 다른 금고에 있었고 열린 것은 위층 금고였다는 뜻이죠."
   팩트 카드에서 온 표현이라 사실 오류는 없으나, 08-12·09-13 교정에서 **저자가 명명하지 않은 비유적 조어와 관통 비유**를 삭제해 온 이력이 있다. '금고'는 이 한 문단에만 쓰이고 본문을 관통하지는 않으므로 치명적이지 않지만, 저자 교열 시 1순위 삭제 후보로 표시해 둔다(예: "유출된 것은 위층 키였다는 뜻이죠.").

---

## D. 종합 판정

- [ ] 발행 가능 (모든 항목 ✓)
- [x] **수정 후 발행** — C-1·C-2·C-3을 반영하고, C-4·C-5는 함께 고치면 좋다. 반영 후 `node scripts/lint-post.mjs` 재실행 필요.
- [ ] 발행 보류

**근거 요약:** 시점 규율 위반 없음(모든 사건이 12-24~12-25, 발행일 이전). 기술 서술 — 두 키의 분리, 체크섬·파일명 불변, 공개키 검증 통과, apt 인덱스 서명 대 rpm 패키지 서명, setup-java v6의 `verify-signature`/`force-download` 동작 — 은 1차 출처(StepSecurity·SafeDep·actions/setup-java README)와 전부 일치한다. 논지 과장도 없다: "서명이 뚫렸다"를 바이너리 서명으로 확대하지 않고 층을 명시적으로 갈라 놓았고, 펜테스트 주장·GPG 키 확보 여부·바이너리 변조 여부를 모두 미확인으로 표시했다. 남은 것은 **숫자 하나(활동 시간), 인용 범위 하나(펜테스트 커밋 네 건), 침묵 지점 하나(마켓플레이스 API 서빙 여부)** 다.

**치명적 오류 0건** (발행을 막는 사실 오류 없음). 수정 필요 오류 2건(C-1 활동 시간 "네 시간"→"세 시간", C-2 "authorized pentest" 인용 범위), 보완 권고 1건(C-3 API 서빙 여부 미확인 명시), 경미 3건(C-4·C-5·C-7).
