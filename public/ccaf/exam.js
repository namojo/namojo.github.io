/* 시험 안내. 규정이 바뀌면 이 파일과 CHECKED 날짜만 고친다. */
window.CCAF_EXAM={CHECKED:'2026년 12월 28일',
facts:[
 ['정식 명칭','Claude Certified Architect – Foundations','흔히 CCA-F 또는 CCAF로 줄여 부릅니다. 시험 코드는 CCAR-F입니다.'],
 ['문항과 시간','60문항, 120분','정답이 하나인 문항과 여러 개인 문항이 섞여 있고, 몇 개를 고를지 지문에 나옵니다.'],
 ['합격 기준','1,000점 중 720점','100~1,000점 환산 점수입니다. 정답률 72%와 같은 뜻이 아닙니다.'],
 ['출제 방식','시나리오 6개 중 4개','실무 상황을 먼저 제시하고 그 안에서 묻습니다.'],
 ['시험 언어','영어','2026년 7월 응시 후기 기준입니다. 번역기와 참고 자료는 쓸 수 없습니다.'],
 ['응시료','125달러','2026년 6월 30일에 99달러에서 올랐습니다. 소속 회사의 파트너 등급에 따라 할인될 수 있습니다.'],
 ['응시 장소','시험장 또는 온라인 감독','Pearson VUE에서 진행합니다.'],
 ['유효 기간','취득일부터 12개월','합격하면 Credly 디지털 배지를 받습니다.']],
scen:[['고객 지원 해결 에이전트','Customer Support Resolution Agent'],['Claude Code로 코드 생성','Code Generation with Claude Code'],['멀티에이전트 리서치 시스템','Multi-Agent Research System'],['Claude로 개발자 생산성 높이기','Developer Productivity with Claude'],['CI를 위한 Claude Code','Claude Code for Continuous Integration'],['구조화 데이터 추출','Structured Data Extraction']],
steps:[
 ['응시 자격 확인','Claude Partner Network에 가입한 조직의 구성원만 응시할 수 있습니다. 회사가 가입되어 있는지 사내 담당자에게 먼저 확인하세요. 별도의 선수 자격은 확인된 것이 없습니다.'],
 ['Partner Academy 로그인','Anthropic Partner Academy에 **회사 계정**으로 로그인합니다. 준비 과정과 공식 Exam Guide도 여기에 있습니다.'],
 ['시험 등록과 결제','시험을 열고 **Register**를 누릅니다. 프로필의 영문 이름을 신분증과 **똑같이** 맞추세요. 이름은 1년에 한 번만 바꿀 수 있고, 당일 이름이 다르면 응시료를 잃습니다.'],
 ['일정 예약','**Continue to Pearson**을 눌러 시험장이나 온라인을 고르고 날짜를 정합니다. 최신 안내에 따르면 Pearson 계정을 따로 만들 필요는 없습니다.'],
 ['응시','신분증을 준비하고 여유 있게 입장합니다. 온라인이라면 아래 점검 목록을 하루 전에 확인하세요.'],
 ['결과 확인','합격 여부와 환산 점수, 분야별 정답률을 받습니다. 합격하면 Credly 배지가 발급됩니다.']],
online:['Windows 10 이상 또는 macOS 14 이상','모니터는 한 대만 연결','다운로드 6Mbps, 업로드 2Mbps 이상','**VPN, 회사망, 공용 와이파이는 사용할 수 없음.** 집 인터넷을 권합니다','책상 위의 책, 메모지, 필기구 치우기','실물 신분증 준비. 여권, 플라스틱 운전면허증, 국가 신분증은 되고 모바일 신분증은 안 됩니다'],
rules:[['시험장 일정 변경·취소','시작 48시간 전까지'],['온라인 일정 변경·취소','시작 1시간 전까지'],['늦은 취소, 불참','응시료를 돌려받지 못함'],['첫 불합격 뒤 재응시','14일 뒤'],['두 번째 불합격 뒤','30일 뒤'],['세 번째 불합격 뒤','90일 뒤'],['응시 횟수','12개월 동안 최대 4회']],
src:[['Pearson VUE: Anthropic 시험 안내','https://www.pearsonvue.com/us/en/anthropic.html','공식. 응시 절차, 재응시, 변경 규정'],['Pearson VUE: 온라인 시험 요건','https://www.pearsonvue.com/us/en/anthropic/onvue.html','공식. 컴퓨터, 네트워크, 신분증'],['Anthropic: 역할별 자격증 소개','https://claude.com/blog/four-role-based-claude-certifications','공식. 응시 대상, 배지'],['Anthropic Partner Academy 자격증 FAQ','https://anthropic-partners.skilljar.com/page/faq-certifications','공식. 로그인이 필요할 수 있음'],['Szymon Paluch: 자격증 가이드','https://szymonpaluch.com/blog/posts/claude-certified-architect-certification-guide','비공식. 문항 수, 합격 점수, 분야 비중'],['Classmethod: Pearson VUE 응시 신청 후기','https://dev.classmethod.jp/articles/claude-certified-architect-foundations-pearson-vue/','비공식, 일본어. 2026년 7월 기준 응시료와 언어']],
path:[['시험부터 파악','형식, 분야별 비중, 응시 자격을 확인합니다. 자격 확인과 회사 승인에 시간이 걸릴 수 있어 먼저 합니다.','#/exam','시험 안내 보기'],['분야별로 개념 익히기','출제 항목 30개를 읽습니다. 비중이 큰 1분야부터 시작하는 것을 권합니다.','#/study','학습 가이드 열기'],['분야별 문제 풀기','읽은 항목의 문제를 바로 풀고, 틀린 문항만 다시 봅니다.','#/practice','문제 풀기'],['시간 재고 실전 연습','60문항을 120분 안에 영어로 풀어 봅니다. 약한 분야가 나오면 2단계로 돌아갑니다.','#/mock','실전 연습 시작']],
faq:[['실제 시험에 나온 문제인가요?','공개된 비공식 연습문제와 직접 쓴 문제를 모았습니다. 공개 문항이 실제 시험에 나왔는지는 확인할 수 없고, 같은 문제가 나온다고 기대해서도 안 됩니다. 답을 외우기보다 해설에서 왜 다른 보기가 틀렸는지를 익히세요.'],['시험은 영어인데 한글로 공부해도 되나요?','개념은 한글로 익히고, 마지막에는 영어로 푸는 것이 좋습니다. 문제 화면에서 한글과 영어를 함께 보거나 영어만 볼 수 있습니다.'],['긴 보기가 정답인 경우가 많은데요?','비공식 연습문제에 흔한 버릇입니다. 이 사이트의 문항에도 그런 경향이 있으니, 길이로 고르는 습관은 들이지 마세요.'],['학습 기록은 어디에 저장되나요?','지금 쓰는 브라우저에만 저장됩니다. 서버로 보내지 않으므로 다른 기기와는 공유되지 않습니다.']]
};
