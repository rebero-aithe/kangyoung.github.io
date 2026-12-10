// ─────────────────────────────────────────────────────────────
// 포트폴리오 내용은 이 파일 하나만 수정하면 됩니다.
// 웹페이지와 PDF가 모두 이 데이터로 만들어집니다.
// 아래 내용은 전부 "예시"입니다. 본인 내용으로 바꿔주세요.
// ─────────────────────────────────────────────────────────────
window.PORTFOLIO = {
  profile: {
    name: "홍길동",
    role: "AI 개발자 · LLM / NLP",
    summary:
      "언어모델을 '데모'가 아니라 '운영되는 서비스'로 만드는 데 관심이 많은 개발자입니다. " +
      "RAG 구조 설계부터 평가 지표 설계, 운영 중 품질 모니터링까지 직접 해왔고, " +
      "모든 기술적 결정의 배경과 결과를 문서로 남겨 팀과 공유합니다.",
    // 첫 화면에 크게 보여줄 핵심 성과 (3~4개 권장, 필요 없으면 [])
    highlights: [
      { value: "84%", label: "RAG 챗봇 정답률 (62% → 84%)" },
      { value: "0.86", label: "공고 분류 모델 F1" },
      { value: "1.4s", label: "평균 응답 시간 (3.1s → 1.4s)" }
    ],
    contacts: [
      { label: "Email", value: "you@example.com", url: "mailto:you@example.com" },
      { label: "GitHub", value: "github.com/your-id", url: "https://github.com/your-id" },
      { label: "Blog", value: "your-id.github.io/blog", url: "https://your-id.github.io/blog" }
    ]
  },

  // 공고의 필수·우대 키워드와 같은 단어를 쓰면 서류 검토 때 잘 보입니다.
  skills: [
    { group: "Language", items: ["Python", "SQL", "TypeScript"] },
    { group: "LLM / NLP", items: ["Transformer (BERT, GPT, LLaMA)", "RAG", "Prompt Engineering", "Fine-tuning (LoRA)"] },
    { group: "Framework", items: ["LangChain", "LlamaIndex", "Hugging Face Transformers", "FastAPI"] },
    { group: "LLM API", items: ["OpenAI API", "Ollama", "Hugging Face Inference"] },
    { group: "Infra / Ops", items: ["Docker", "GitHub Actions", "Vector DB (FAISS, Qdrant)", "모니터링 대시보드"] }
  ],

  // 프로젝트는 "문제 → 접근 → 결과 → 의사결정 기록" 순서로 쓰는 것을 권장합니다.
  projects: [
    {
      title: "채용공고 Q&A RAG 챗봇",
      period: "2025.03 – 2025.08",
      role: "개인 프로젝트 · 설계/개발/운영 100%",
      summary: "구직자가 채용공고에 대해 자연어로 질문하면 공고 원문을 근거로 답하는 챗봇",
      problem: "공고마다 근무조건 표기 방식이 달라, 구직자가 원하는 정보를 찾는 데 시간이 오래 걸림",
      approach: [
        "공고를 섹션 단위로 청킹하고 메타데이터(지역, 시급, 근무시간)를 함께 색인",
        "하이브리드 검색(BM25 + 임베딩)과 리랭커를 조합해 검색 품질 개선",
        "답변에 근거 문장을 함께 보여줘 환각 여부를 사용자가 확인할 수 있게 설계"
      ],
      results: [
        "자체 평가셋 200문항 기준 정답률 62% → 84%",
        "평균 응답 시간 3.1초 → 1.4초 (캐싱, 프롬프트 축소)"
      ],
      decisions: "고정 길이 청킹 대신 섹션 청킹을 택한 이유와 실험 결과를 블로그에 정리",
      stack: ["Python", "LangChain", "FAISS", "OpenAI API", "FastAPI"],
      links: [
        { label: "GitHub", url: "https://github.com/your-id/job-rag" },
        { label: "실험 기록", url: "https://your-id.github.io/blog/rag-chunking" }
      ]
    },
    {
      title: "부적절 공고 자동 분류 모델",
      period: "2024.09 – 2024.12",
      role: "팀 프로젝트(3인) · 모델링 담당",
      summary: "허위·과장 표현이 포함된 채용공고를 분류하는 텍스트 분류 모델",
      problem: "수작업 검수에 의존해 검수 인력의 부담이 크고 판단 기준이 사람마다 다름",
      approach: [
        "KoBERT 기반 분류 모델을 파인튜닝하고, 클래스 불균형은 가중치 손실로 보정",
        "오분류 사례를 유형별로 분석해 라벨 가이드라인을 팀과 함께 재정의"
      ],
      results: [
        "F1 0.71 → 0.86",
        "검수 대상 공고 수를 약 40% 줄일 수 있는 임계값 제안"
      ],
      decisions: "정밀도와 재현율 중 재현율을 우선한 이유를 리포트로 작성해 공유",
      stack: ["Python", "Hugging Face Transformers", "PyTorch", "Weights & Biases"],
      links: [{ label: "GitHub", url: "https://github.com/your-id/ad-classifier" }]
    },
    {
      title: "LLM 요약 품질 평가 파이프라인",
      period: "2024.05 – 2024.07",
      role: "개인 프로젝트",
      summary: "로컬 LLM과 API 모델의 요약 품질과 비용을 같은 기준으로 비교하는 평가 도구",
      problem: "모델을 바꿀 때마다 품질 비교가 감에 의존함",
      approach: [
        "LLM-as-a-judge 채점과 사람 평가를 함께 수집해 상관관계 확인",
        "Ollama로 로컬 모델을 띄워 비용·속도·품질을 한 표로 비교"
      ],
      results: ["사람 평가와 자동 평가의 상관계수 0.78 확인 후 회귀 테스트에 활용"],
      decisions: "평가 기준표와 실험 결과를 README에 정리",
      stack: ["Python", "Ollama", "OpenAI API", "pandas"],
      links: [{ label: "GitHub", url: "https://github.com/your-id/summary-eval" }]
    }
  ],

  experience: [
    {
      company: "회사명 (예시)",
      position: "AI 엔지니어 인턴",
      period: "2025.01 – 2025.06",
      bullets: [
        "사내 문서 검색 RAG 시스템 프로토타입 개발 및 사용자 테스트",
        "주간 실험 리포트 작성 및 코드 리뷰 참여"
      ]
    }
  ],

  education: [
    { school: "○○대학교", major: "컴퓨터공학과 학사", period: "2019.03 – 2025.02", note: "" }
  ],

  // 자격증, 수상, 발표, 오픈소스 기여 등. 필요 없으면 빈 배열 [] 로 두세요.
  extras: [
    { title: "정보처리기사", detail: "2024.06" },
    { title: "교내 AI 해커톤 우수상", detail: "2024.11 · LLM 기반 공고 요약 서비스" }
  ]
};
