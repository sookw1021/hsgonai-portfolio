# Cursor 치트 시트

> VS Code 기반 + AI 기능. 단축키는 **Windows** 기준 (Mac은 `Ctrl` → `Cmd`로 대체).

---

## 핵심 단축키

| 기능 | Windows | Mac |
|------|---------|-----|
| **인라인 편집** (선택 코드 수정) | `Ctrl + K` | `Cmd + K` |
| **채팅 열기** | `Ctrl + L` | `Cmd + L` |
| **에이전트/Composer** | `Ctrl + I` | `Cmd + I` |
| **전체화면 에이전트** | `Ctrl + Shift + I` | `Cmd + Shift + I` |
| **선택 코드 → 채팅에 추가** | `Ctrl + Shift + L` | `Cmd + Shift + L` |
| **모드 전환** | `Ctrl + .` | `Cmd + .` |
| **AI 모델 변경** | `Ctrl + /` | `Cmd + /` |
| **Tab 자동완성 수락** | `Tab` | `Tab` |
| **자동완성 거부** | `Esc` | `Esc` |
| **단어 단위 수락** | `Ctrl + →` | `Cmd + →` |
| **변경 전체 수락** | `Ctrl + Enter` | `Cmd + Enter` |
| **변경 전체 거부** | `Ctrl + Backspace` | `Cmd + Backspace` |
| **새 채팅** | `Ctrl + N` | `Cmd + N` |
| **모드 순환** (입력창) | `Shift + Tab` | `Shift + Tab` |

### VS Code 공통 (자주 쓰는 것)

| 기능 | Windows |
|------|---------|
| 명령 팔레트 | `Ctrl + Shift + P` |
| 파일 빠른 열기 | `Ctrl + P` |
| 터미널 토글 | `` Ctrl + ` `` |
| 정의로 이동 | `F12` |
| 전체 검색 | `Ctrl + Shift + F` |
| 멀티 커서 | `Ctrl + D` |
| 단축키 설정 | `Ctrl + K`, `Ctrl + S` |

---

## AI 모드

| 모드 | 용도 |
|------|------|
| **Agent** | 여러 파일 수정, 터미널 실행, 작업 자동 수행 |
| **Ask** | 읽기 전용 Q&A, 코드 설명 |
| **Plan** | 구현 전 계획 수립·승인 |
| **Debug** | 런타임 증거 기반 디버깅 |

- 입력창에서 `Shift + Tab` 또는 `Ctrl + .`로 전환
- Agent: "이 기능 만들어줘" / Ask: "이 코드 설명해줘"

---

## @ 컨텍스트 (채팅 입력창)

| 멘션 | 설명 |
|------|------|
| `@Files` | 특정 파일·폴더 첨부 |
| `@Code` | 함수·클래스 등 심볼 참조 |
| `@Codebase` | 프로젝트 전체 시맨틱 검색 |
| `@Docs` | 인덱싱된 문서 검색 |
| `@Web` | 웹 검색 |
| `@Git` | diff·커밋 컨텍스트 |
| `@Past Chats` | 이전 대화 참조 |
| `@Cursor Rules` | 프로젝트 규칙 참조 |

**팁:** `@` 입력 후 화살표키로 선택, 폴더 뒤에 `/`로 하위 탐색

---

## 슬래시 명령 (채팅)

| 명령 | 설명 |
|------|------|
| `/summarize` | 대화 요약 |
| `/commit` | 커밋 메시지 생성 |
| `/pr` | PR 설명 생성 |
| `/create-rule` | 규칙 생성 |
| `/loop 5m <프롬프트>` | 주기적 반복 실행 |
| `/debug` | 디버그 모드 |
| `/config` | 설정 |
| `/statusline` | 상태줄 설정 |

커스텀 명령: `.cursor/commands/*.md`에 정의

---

## Tab 자동완성

- **Tab** — 제안 수락
- **Esc** — 거부
- **Ctrl + →** — 단어 단위 수락
- 최근 편집 패턴을 학습해 다음 코드 블록 예측

---

## 인라인 편집 (`Ctrl + K`)

```
1. 코드 선택
2. Ctrl + K
3. "에러 핸들링 추가해줘" 등 자연어 입력
4. Ctrl + Enter (수락) / Ctrl + Backspace (거부)
```

터미널 포커스 상태에서 `Ctrl + K` → 셸 명령 생성

---

## 프로젝트 설정 파일

| 경로 | 용도 |
|------|------|
| `.cursor/rules/*.mdc` | AI 규칙 (코딩 스타일, 컨벤션) |
| `.cursor/skills/*/SKILL.md` | 프로젝트 스킬 (워크플로우) |
| `~/.cursor/skills/` | 개인 스킬 (모든 프로젝트) |
| `.cursor/hooks.json` | 에이전트 이벤트 훅 |
| `.cursor/commands/*.md` | 커스텀 슬래시 명령 |
| `AGENTS.md` | 에이전트 가이드 |

### Rule 예시 (`.cursor/rules/example.mdc`)

```markdown
---
description: TypeScript 코딩 표준
globs: **/*.ts
alwaysApply: false
---

- any 타입 사용 금지
- 함수명은 camelCase
```

---

## 자주 쓰는 워크플로우

### 코드 수정
```
코드 선택 → Ctrl + K → 지시 → Ctrl + Enter
```

### 질문하기
```
Ctrl + L → @Codebase 이 프로젝트 인증 흐름 설명해줘
```

### 멀티 파일 작업
```
Ctrl + I → "로그인 페이지와 API 라우트 추가해줘"
```

### 버그 수정
```
코드 선택 → Ctrl + Shift + L → "이 에러 원인 찾아줘"
```

---

## MCP & 통합

- **Settings → MCP** 에서 서버 추가 (GitHub, Vercel, Slack 등)
- 채팅에서 MCP 도구가 자동으로 사용 가능
- `@` 멘션과 함께 외부 서비스 데이터 참조

---

## 유용한 팁

1. **구체적으로 요청** — "버그 고쳐줘"보다 "로그인 시 401 에러, auth.ts 확인"
2. **컨텍스트 제공** — `@Files`, `@Codebase`로 관련 파일 명시
3. **작은 단위로** — 큰 작업은 Plan 모드로 계획 후 Agent 실행
4. **체크포인트** — Agent 변경 전후 diff 확인 후 수락
5. **Rules 활용** — 반복 지시는 `.cursor/rules/`에 저장
6. **음성 입력** — `Ctrl + Shift + Space` (Voice Mode)

---

## 설정 바로가기

| 항목 | 방법 |
|------|------|
| Cursor 설정 | `Ctrl + Shift + J` |
| 키보드 단축키 | `Ctrl + K`, `Ctrl + S` |
| 모델 선택 | `Ctrl + /` |
| Rules 관리 | Settings → Rules |

---

*Cursor는 VS Code 확장·설정 대부분 호환. 공식 문서: [cursor.com/docs](https://cursor.com/docs)*
