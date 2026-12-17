// Korean translations. English lives in index.html; each key matches a
// data-i18n (innerHTML), data-i18n-alt (alt text) or data-i18n-aria
// (aria-label) attribute there.
window.I18N_KO = {
  'meta.title': '백민영 (Kevin) | 포트폴리오',
  'meta.description':
    '백민영: 신뢰할 수 있는 AI를 만들고 실제 사회에 적용하는 일에 관심을 둔 고려대학교 경영학·컴퓨터학 전공 AI/ML 연구자입니다.',

  skip: '본문으로 건너뛰기',
  photoAlt: '백민영 사진',
  brand: '백민영',
  name: '백민영',
  'hero.line': 'AI/ML 연구자이자 엔지니어입니다.',
  'hero.text':
    '고려대학교에서 경영학과 컴퓨터학을 전공하며 AI/ML 모델을 연구하고 개발합니다. 특히 AI를 신뢰할 수 있는 방식으로 만들고 실제 사회에 적용하는 문제에 관심이 있습니다.',
  'hero.cta': '프로젝트 보기',
  resume: '이력서',

  'nav.label': '섹션',
  'nav.about': '소개',
  'nav.research': '연구',
  'nav.projects': '프로젝트',
  'nav.skills': '기술',
  'nav.education': '학력',
  'nav.contact': '연락처',

  theme: '화면 테마 전환',
  menu: '메뉴 열기',
  'social.email': '이메일',

  'about.title': '소개',
  'about.p1':
    '고려대학교에서 경영학과 컴퓨터학을 복수전공하고 있습니다(GPA 4.25/4.5). 현재 워싱턴대학교 Social Futures Lab에서 학부연구생으로 활동하고 있습니다.',
  'about.p2':
    'AI와 온라인 플랫폼이 공론장에 미치는 영향, 그리고 이러한 시스템이 사회·정치적 분열을 넘어 근거 있는 판단과 협력을 더 잘 뒷받침할 수 있는 방법을 연구합니다.',
  'about.p3':
    '앞으로는 LLM으로 반복되는 프레임을 찾아내고 네트워크 모델로 그 확산 경로를 추적하며, LLM 에이전트 시뮬레이션으로 AI 생성 콘텐츠가 분열적 서사의 확산 방식을 바꾸는지 탐구하고자 합니다. 장기적으로는 이러한 근거를 허위정보, 양극화, 책임 있는 AI 도입에 관한 정책 연구로 연결하는 것이 목표입니다.',
  'about.interests': '연구 관심 분야',
  'about.i1': '계산사회과학',
  'about.i2': 'AI와 공론장',
  'about.i3': '프레이밍과 양극화',
  'about.i4': '커뮤니티 거버넌스',
  'about.i5': '신뢰할 수 있는 LLM',

  'research.title': '연구 경험',
  'r1.tab': '워싱턴대 Social Futures Lab',
  'r1.when': '2026.05 – 현재',
  'r1.place': '미국 시애틀',
  'r1.title': '커뮤니티 거버넌스 설계 지원',
  'r1.where': '학부연구생 · 워싱턴대학교 Social Futures Lab',
  'r1.desc':
    '온라인 커뮤니티가 거버넌스 방식을 탐색·비교하고, 제안된 정책이 의도를 제대로 반영하는지 확인할 수 있도록 돕는 시스템을 만들고 있습니다.',
  'r1.b1':
    '비전문가가 커뮤니티 거버넌스 정책을 직접 작성하도록 안내하는 생성형 UI 기반 정책 작성 에이전트를 설계했습니다. 이는 다단계 피드백 프레임워크의 첫 단계입니다.',
  'r1.b2':
    '커뮤니티가 작성한 정책을 PolicyKit에서 플랫폼 독립적인 커뮤니티 봇으로 실행하는 통합 계층을 구축하고, 정책 실행의 상태 유지·동시성 결함을 해결하는 이벤트 기반 런타임을 설계했습니다.',
  'r2.tab': '고려대 TAIL',
  'r2.when': '2025.01 – 2026.02',
  'r2.place': '서울',
  'r2.result': '정확도 +4%p',
  'r2.title': '검색 정보에 대한 LLM 의존도 보정',
  'r2.where': '학부연구생 · 고려대학교 Trustworthy AI Lab(TAIL)',
  'r2.desc':
    '대규모 언어 모델이 내부 지식 대신 검색된 정보에 의존해야 하는 때가 언제인지 연구했습니다.',
  'r2.b1':
    '신뢰도 점수(confidence score)에 따라 모델이 검색된 맥락과 내부 지식 중 적합한 쪽을 따르도록 유도하는 Steering Vector 기반 메커니즘을 제안해 정확도를 4%p 향상했습니다.',
  'r2.b2':
    '도메인 특화 환경의 RAG 아키텍처를 조사하고, 최신 문헌의 파이프라인 설계와 파인튜닝 전략을 비교 분석했습니다.',
  'r2.b3':
    '벤치마킹과 방법론 개발을 위해 RAG를 위한 도메인 특화 파인튜닝 선행 연구의 실험을 재현했습니다.',

  'projects.title': '프로젝트',
  'p.aiku.when': '2025.11',
  'p.aiku.award': '1위',
  'p.aiku.title': 'AIKUThon: 롱폼 영상 요약 중요도 예측',
  'p.aiku.desc':
    "장편 영상 요약을 위해 프레임 단위 중요도 점수를 예측했습니다. Positional Encoding을 적용한 Global-Local Attention, Hard Negative Rank Loss·Pairwise Rank Loss, K-Fold 앙상블, Diffusion 기반 요약 모델링으로 Spearman's ρ를 0.200에서 0.214로 끌어올렸습니다.",
  'p.samsung.when': '2025.09',
  'p.samsung.award': '전국 상위 5위',
  'p.samsung.title': '2025 Samsung AI Challenge: SMoE 전문가 가지치기·병합',
  'p.samsung.desc':
    'SMoE 모델의 Expert Pruning 및 Merging 전략을 제안했습니다. 추론 시 Expert 로깅 분석으로 전체 Expert 수를 128개에서 112개로, 토큰당 활성 Expert 수를 8개에서 6개로 줄여 후속 태스크 성능을 유지하면서 메모리와 추론 비용을 절감했습니다.',
  'p.wear.when': '2025',
  'p.wear.award': '배포 완료',
  'p.wear.title': 'WearForecast: 날씨 기반 AI 옷 추천 서비스',
  'p.wear.desc':
    '날씨에 맞는 옷차림을 추천하고 비슷한 코디 사진을 함께 보여 주는 GDG on Campus KU 팀 프로젝트입니다. AI 서버 전체를 맡아 Gemini로 약 4,000개의 이미지-캡션 쌍을 구축하고, CLIP(ViT-B/32)을 한국 패션 도메인에 맞게 파인튜닝했으며, Supabase 유사도 검색으로 코디를 매칭하는 API를 FastAPI와 Docker로 배포했습니다.',
  'p.real.when': '2024.12',
  'p.real.award': '대상',
  'p.real.title': 'RE:ALThon: 발음 교정 피드백 모델',
  'p.real.desc':
    '음성을 분석해 교정된 텍스트와 올바른 발음을 보여 주는 립싱크 영상을 생성하는 발음 피드백 모델을 만들었습니다. GDGoC KU×SKKU×SU 해커톤에서 대상을 받았습니다.',

  'skills.title': '기술',
  'skills.prog': '프로그래밍 언어',
  'skills.fw': '프레임워크·라이브러리',
  'skills.tools': '도구',
  'skills.lang': '언어',
  'skills.langList': '한국어 (모국어), 영어 (Bilingual), 중국어 (능숙)',

  'education.title': '학력',
  'e1.when': '2020.03 – 2027.02',
  'e1.place': '졸업 예정 · 서울',
  'e1.title': '경영학과 · 컴퓨터학과 복수전공',
  'e1.where': '고려대학교',
  'e1.desc': "GPA 4.25/4.5. 2021년 2학기 4.5/4.5 학점으로 Dean's Award 수상.",
  'e2.when': '2026.03 – 2026.06',
  'e2.place': '미국 시애틀',
  'e2.title': '교환학생 (봄 쿼터)',
  'e2.where': '워싱턴대학교',
  'e2.desc':
    '한국 정부의 한미 첨단산업 교환학생 장학금($9,000)을 지원받았습니다. 정치학 수업에서 허위정보와 양극화를 다뤘고, 최저임금 논쟁의 방법론적 불확실성이 동기화된 추론(motivated reasoning)의 여지를 남긴다는 논문을 썼습니다.',

  'contact.title': '연락하기',
  'contact.email': '이메일',
  'contact.pdf': 'PDF',
  'contact.intro':
    '함께 일하고 싶으시거나 인사를 나누고 싶으시면 편하게 연락 주세요.',

  footer:
    '© <span class="year"></span> 백민영. HTML, CSS, JS로 만들고 GitHub Pages에서 호스팅합니다.',
};
