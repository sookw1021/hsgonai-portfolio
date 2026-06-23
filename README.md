# HSGonAI — 방송기술 × AI 포트폴리오

> 방송이 송출되는 그 순간에, AI를 더합니다.

<div align="center">
  <img src="./public/dog.png" alt="HSGonAI 강아지 어시스턴트" width="100" />
</div>

---

## 스크린샷

<div align="center">

**Hero — 방송기술 × AI**
![Hero 섹션](./public/screenshots/hero.png)

**About — 프로필 & Signal Monitor**
![About 섹션](./public/screenshots/about.png)

**AI Chatbot — HSG AI 어시스턴트**
![챗봇](./public/screenshots/chatbot.png)

</div>

---

## 프로젝트 소개

방송 엔지니어의 시각으로 생성 AI와 자동화 기술의 현장 적용 가능성을 탐구하는 **개인 포트폴리오 사이트**입니다.

수많은 신호가 교차하는 부조정실에서 얻은 시스템 사고와 실시간 문제 해결 경험을 바탕으로, AI가 방송 제작의 새로운 신호 레이어가 될 수 있다는 믿음을 담았습니다.

---

## 주요 기능

| 섹션 | 설명 |
|------|------|
| **Hero** | 방송 모니터 스타일의 인트로 — 웨이브폼 배경, 탤리 사인 |
| **About** | 프로필 소개 및 Signal Monitor 형태의 스킬 시각화 |
| **Expertise** | 방송 기술 전문 역량 카드 |
| **Current Work** | 현재 진행 중인 AI 연구 및 프로젝트 |
| **Contact** | 연락처 및 소셜 링크 |
| **AI Chatbot** | 강아지 마스코트가 진행하는 OpenAI 기반 실시간 챗봇 |

---

## AI 챗봇

화면 우측 하단의 강아지 아이콘을 클릭하면 **HSG AI 어시스턴트**가 열립니다.  
방송기술 및 AI 관련 질문에 실시간으로 답변합니다.

<div align="center">
  <img src="./public/dog.png" alt="챗봇 마스코트 강아지" width="80" />
  <p><sub>클릭하면 채팅이 시작됩니다 🐾</sub></p>
</div>

---

## 기술 스택

- **Framework** — [Next.js 16](https://nextjs.org/) (App Router)
- **Language** — TypeScript
- **Styling** — Tailwind CSS v4
- **AI** — [Vercel AI SDK](https://sdk.vercel.ai/) + OpenAI GPT
- **Deployment** — [Vercel](https://vercel.com/)

---

## 로컬 실행

### 1. 저장소 클론

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
```

### 2. 패키지 설치

```bash
npm install
```

### 3. 환경 변수 설정

`.env.local.example`을 참고해 `.env.local` 파일을 생성하고 OpenAI API 키를 입력합니다.

```bash
cp .env.local.example .env.local
# .env.local 파일을 열어 OPENAI_API_KEY 값을 입력하세요
```

> ⚠️ `.env.local`은 `.gitignore`에 포함되어 있어 절대 커밋되지 않습니다.

### 4. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열면 사이트가 실행됩니다.

---

## 환경 변수

| 변수명 | 설명 | 필수 |
|--------|------|------|
| `OPENAI_API_KEY` | OpenAI API 키 ([발급 링크](https://platform.openai.com/api-keys)) | ✅ |

---

## 프로젝트 구조

```
├── app/
│   ├── api/          # AI 챗봇 API 라우트
│   ├── layout.tsx    # 루트 레이아웃
│   └── page.tsx      # 메인 페이지
├── components/
│   ├── Chatbot.tsx   # AI 챗봇 컴포넌트
│   ├── Hero.tsx      # 히어로 섹션
│   ├── About.tsx     # 소개 섹션
│   ├── Expertise.tsx # 전문성 섹션
│   └── ...           # 기타 컴포넌트
├── public/
│   └── dog.png       # 챗봇 마스코트 이미지
└── .env.local.example
```

---

## 라이선스

개인 포트폴리오 프로젝트입니다. 무단 복제 및 상업적 사용을 금합니다.

---

<div align="center">
  <sub>CH.00 · HSG_AI · UHD 25P · PCM 48kHz · <strong>ON AIR</strong></sub>
</div>
