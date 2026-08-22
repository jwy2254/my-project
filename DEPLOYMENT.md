# Azure 배포

## 현재 운영 환경

- 서비스: Azure App Service Linux F1
- 리전: Japan East
- 런타임: Python 3.12
- URL: https://firststep-m7qhg4ryxocee.azurewebsites.net
- 상태 API: https://firststep-m7qhg4ryxocee.azurewebsites.net/api/health

## 재배포

Azure Developer CLI 설치와 로그인이 필요하다.

```powershell
azd auth login
azd env select firststep-prod
azd provision
azd deploy web
```

학생 구독의 허용 리전 정책에 따라 현재 환경은 `japaneast`를 사용한다. Bicep 템플릿은 무료 F1 플랜, HTTPS, TLS 1.2 이상, FTPS 비활성화와 `python server.py` 시작 명령을 구성한다.

## AI 연결

현재 Azure OpenAI 리소스는 연결되지 않아 `/api/health`의 `aiConfigured`가 `false`다. 이 상태에서도 앱은 28일 로컬 발전 계획을 유지한다.

Azure OpenAI를 연결할 때 다음 App Service 환경 변수를 설정한다. 실제 키는 문서나 저장소에 기록하지 않는다.

```text
AZURE_OPENAI_ENDPOINT=
AZURE_OPENAI_DEPLOYMENT=
AZURE_OPENAI_API_KEY=
AZURE_OPENAI_API_VERSION=2024-10-21
```