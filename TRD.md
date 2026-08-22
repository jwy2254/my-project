# 첫걸음 기술 요구사항 문서

## 1. 기술 목표

정적 프로토타입의 빠르고 단순한 사용자 경험을 유지하면서 Copilot SDK, Agent Framework, Azure를 이용해 개인화된 입문 계획을 안전하고 신뢰성 있게 생성한다.

## 2. 현재 아키텍처

현재 구현은 별도 빌드가 필요 없는 웹 앱과 Python AI 중계 서버로 구성된다.

```text
index.html
  + style.css
  + app.js
      + 분야 및 자격증 데이터
      + 화면 상태와 렌더링
      + 분야별 기본 로드맵
    + 4단계 x 7일 발전형 체크리스트
    + GPT 결과 검증과 날짜별 캐시
      + localStorage 저장
  + server.py
    + 정적 파일 제공
    + POST /api/checklist
    + 요청 및 모델 JSON 검증
    + Azure OpenAI/OpenAI 호출
```

현재 외부 프런트엔드 의존성은 Lucide 아이콘과 웹 폰트 CDN이다. `server.py`는 Python 표준 라이브러리만 사용하며 환경 변수에 따라 Azure OpenAI를 우선 호출하고 OpenAI를 폴백 제공자로 사용한다. 앱은 일본 동부의 Azure App Service F1에 배포됐다. Copilot SDK, Agent Framework, Azure Functions 전환, Azure OpenAI 리소스, 서버 데이터베이스는 아직 연결되지 않았다.

## 3. 목표 아키텍처

```mermaid
flowchart LR
    U[사용자] --> W[웹 클라이언트]
    W -->|HTTPS| F[Azure Functions API]
    F --> O[Planning Orchestrator]
    O --> D[Discovery Agent]
    O --> P[Planning Agent]
    O --> S[Safety Reviewer]
    P --> C[Copilot SDK]
    O --> A[Azure OpenAI]
    F --> K[Azure Key Vault]
    F --> I[Application Insights]
    F --> T[Azure Storage 선택 사항]
    F -->|검증된 계획| W
    W --> L[localStorage 폴백]
```

## 4. 기술 구성

### 프런트엔드

- 현재 HTML, CSS, JavaScript 화면을 유지한다.
- AI 호출을 담당하는 `planService` 모듈을 추가한다.
- 로딩, 오류, 재시도, 폴백 상태를 명시적으로 관리한다.
- 서버 응답은 텍스트 삽입 전에 스키마와 허용 필드를 검증한다.

### Azure Functions API

- 클라이언트와 모델 사이의 신뢰 경계 역할을 한다.
- 입력 검증, 요청 제한, 인증, 에이전트 실행, 응답 스키마 검증을 담당한다.
- 모델 자격 증명은 관리 ID와 Key Vault를 사용한다.

### Copilot SDK와 Agent Framework

- Copilot SDK는 계획 생성 세션과 도구 호출을 구성하는 데 사용한다.
- Agent Framework는 발견, 계획, 안전 검토 역할과 실행 순서를 관리한다.
- 실제 SDK 버전과 지원 API는 구현 시 공식 문서에 맞춰 고정한다.
- SDK에 종속된 코드는 어댑터 뒤에 배치해 모델 또는 버전 변경 영향을 제한한다.

### Azure OpenAI

- 구조화된 분야 설명과 네 단계 계획 생성에 사용한다.
- JSON 출력과 낮은 변동성을 우선한다.
- 모델 배포 이름은 환경 변수로 관리한다.
- 콘텐츠 필터 결과를 서버에서 처리하고 사용자에게 안전한 폴백을 반환한다.

### 관측성과 저장

- Application Insights에 요청 ID, 지연 시간, 성공 여부, 폴백 여부를 기록한다.
- 프롬프트 원문과 개인 정보는 기본 로그에서 제외한다.
- 초기 버전은 계획을 `localStorage`에 저장한다.
- 계정 동기화가 필요할 때만 Azure Storage 또는 Cosmos DB를 추가한다.

## 5. 현재 API 계약

### `POST /api/checklist`

요청:

```json
{
  "date": "2026-08-22",
  "dayOffset": 0,
  "paths": [
    {
      "pathKey": "web-development",
      "name": "웹 개발",
      "focus": "작은 결과물 만들기",
      "area": "digital",
      "roadmap": [["결과 상상하기", "만들 결과를 정합니다."]],
      "completedCount": 0
    }
  ]
}
```

응답:

```json
{
  "source": "gpt",
  "items": [
    {
      "pathKey": "web-development",
      "stepTitle": "결과 상상하기 · 첫 시도",
      "title": "첫 화면 구조 적기",
      "description": "제목, 본문, 버튼의 순서를 적고 HTML로 옮기세요."
    }
  ]
}
```

`GET /api/health`는 서버 상태와 비밀 정보를 제외한 AI 설정 여부를 반환한다. AI 미설정은 503, 제공자 실패 또는 잘못된 모델 응답은 502이며 클라이언트는 모든 실패에서 로컬 발전 계획을 유지한다.

## 6. 에이전트 실행 흐름

1. API가 입력 형식, 길이, 허용 값을 검증한다.
2. Discovery Agent가 목적과 제약을 구조화한다.
3. Planning Agent가 분야별 기본 로드맵을 참고해 계획을 생성한다.
4. Safety Reviewer가 위험 조언, 과도한 확신, 개인정보 노출을 검사한다.
5. 서버가 최종 JSON 스키마를 검증한다.
6. 성공하면 계획을 반환하고, 실패하면 정적 기본 계획을 반환한다.
7. 클라이언트는 사용자가 확인한 계획만 날짜별 체크리스트에 반영한다.

## 7. 도구 설계

에이전트에 제공할 도구는 최소 권한으로 제한한다.

- `getFieldTemplate(field)`: 저장된 분야별 기본 절차 조회
- `validatePlan(plan)`: 단계 수, 기간, 금지 표현 검사
- `buildDailyTasks(steps, startDate)`: 확정된 단계에서 날짜별 수행 항목 생성

에이전트는 파일 시스템, 임의 웹 요청, 사용자 저장 데이터 전체에 접근하지 않는다.

## 8. 보안

- 모든 API 통신에 HTTPS를 사용한다.
- 허용된 프런트엔드 출처만 CORS에 등록한다.
- 요청 본문 크기와 호출 빈도를 제한한다.
- 사용자 입력을 시스템 지침과 분리해 프롬프트 인젝션 영향을 줄인다.
- 모델 출력의 HTML을 직접 렌더링하지 않고 텍스트 또는 허용된 구조만 사용한다.
- 비밀 정보는 저장소에 커밋하지 않고 관리 ID와 Key Vault로 접근한다.
- 의존성 버전을 고정하고 배포 전 취약점 검사를 수행한다.

## 9. 책임 있는 AI

- 사용자 화면에 AI 생성 결과와 수정 가능성을 표시한다.
- 건강, 금융, 법률 분야는 일반 교육 정보로 범위를 제한한다.
- 고위험 요청은 거절 또는 전문 기관 안내로 전환한다.
- 안전 필터와 애플리케이션 규칙을 함께 사용한다.
- 대표 분야와 경계 사례로 회귀 평가 세트를 운영한다.
- 사용자의 분야 선택을 성격, 능력, 직업 적합성 판단에 사용하지 않는다.

## 10. 신뢰성과 폴백

- 모델 호출 제한 시간: 15초
- 일시적 오류 자동 재시도: 최대 1회
- 회로 차단 기준: 연속 오류율이 임계치를 넘으면 AI 호출 일시 중단
- 폴백: 현재 `app.js`의 분야별 기본 로드맵 사용
- 중복 방지: 요청 ID와 제출 중 상태 사용
- 배포 상태 확인: `/api/health`에서 비밀 정보를 제외한 의존성 상태 반환

## 11. 테스트 전략

### 단위 테스트

- 입력 검증
- 계획 JSON 스키마 검증
- 분야별 기본 계획 선택
- 날짜 계산과 날짜별 완료 키 처리
- 안전 규칙과 폴백 선택

### 통합 테스트

- API에서 Agent Framework와 모델 어댑터까지의 정상 흐름
- 모델 시간 초과, 잘못된 JSON, 콘텐츠 필터 차단
- Key Vault 또는 모델 서비스 장애 시 폴백

### 사용자 흐름 테스트

- 분야 검색과 선택
- 서로 다른 분야의 계획 차이
- AI 계획 확인과 수정
- 날짜별 체크, 진행률, 분야별 색상
- 390px 모바일 화면의 가로 넘침 여부

## 12. 환경 변수

```text
AZURE_OPENAI_ENDPOINT=
AZURE_OPENAI_DEPLOYMENT=
AZURE_OPENAI_API_KEY=
AZURE_OPENAI_API_VERSION=2024-10-21
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4o-mini
PORT=4174
```

로컬 개발용 값은 커밋하지 않는 설정 파일 또는 개발자 비밀 저장소를 사용한다.

## 13. 배포 계획

현재 운영 배포:

- Azure App Service F1, Python 3.12, 일본 동부
- 운영 URL: `https://firststep-m7qhg4ryxocee.azurewebsites.net`
- Bicep 인프라와 `azd` 서비스 배포 구성 사용
- HTTPS, TLS 1.2 이상, FTPS 비활성화

다음 배포 단계:

1. Azure OpenAI 모델 배포와 콘텐츠 필터를 설정한다.
2. 모델 자격 증명을 App Service 설정 또는 Key Vault 참조로 연결한다.
3. Application Insights 대시보드와 오류 경보를 구성한다.
4. 필요 시 API를 Azure Functions와 Agent Framework 구조로 전환한다.

## 14. 구현 상태와 우선순위

| 우선순위 | 항목 | 상태 |
| --- | --- | --- |
| P0 | 탐색, 선택, 분야별 가이드, 28일 발전형 체크리스트 | 구현됨 |
| P0 | Python AI 중계 API, 입력·출력 검증, GPT 캐시 | 구현됨 |
| P0 | Azure App Service F1 운영 배포 | 구현됨 |
| P0 | Azure OpenAI 호환 모델 호출 | 코드 구현됨, 리소스 연결 필요 |
| P0 | Azure Functions API 기본 구조 | 구현 예정 |
| P0 | Copilot SDK 및 Agent Framework 어댑터 | 구현 예정 |
| P0 | 오류 처리와 정적 로드맵 폴백 | 구현됨 |
| P1 | 사용자 계획 편집 | 구현 예정 |
| P1 | Application Insights 관측성 | 구현 예정 |
| P1 | 자동화된 안전 평가와 접근성 테스트 | 구현 예정 |