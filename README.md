# Messagio examples

메시지오에서 상담 폼과 이메일을 편집하고 웹훅을 검증하는 작은 예제입니다. 기본 예제와 테스트에는 실제 계정, 인증 정보, 외부 패키지가 필요 없습니다. 메시지를 발송하지 않습니다.

[개발자 가이드](https://messag.io/developers) · [Node.js SDK](https://github.com/autopus-ai/messagio-node) · [Python SDK](https://github.com/autopus-ai/messagio-python) · [MCP](https://github.com/autopus-ai/messagio-mcp)

## 1. 초안 만들기

Node.js 22.13 이상과 Python 3.9 이상을 준비하세요. 저장소 최상위에서 실행합니다.

```sh
node node/consultation.mjs
python3 python/draft.py
```

- **상담 폼** — 첫 명령의 JSON을 [웹 폼](https://messag.io/console#crm-forms)에서 **새 폼 만들기 → MCP 초안 → 초안 검토 → 편집기에 적용** 순으로 붙여 넣으세요. 미리보기에서 ‘전화’를 선택하면 두 번째 단계에 연락처가 표시됩니다. 이전 단계에서 ‘방문’으로 바꾸면 전화번호 항목이 사라집니다. 예시의 `maps_to`는 `none`입니다. 제출 기록에는 답변이 남으며 CRM 연락처로 매핑하지 않습니다. 공개 전에 개인정보 수집 목적과 동의 항목을 직접 검토하세요.
- **접수 확인 메일** — 둘째 명령의 JSON을 [이메일 작성](https://messag.io/console/email/compose)의 **디자인 → MCP 초안**에 넣으세요. 제목과 블록을 확인한 뒤 편집기에 적용합니다. 수신자, 발신자, 예약 정보는 포함하지 않습니다.

두 예제는 각각 독립적으로 실행됩니다. 자동화 연동은 콘솔에서 별도로 설정하세요.

## 2. 오프라인 테스트

```sh
node --test test/*.test.mjs
python3 -B -m unittest discover -s python
```

폼의 표시 조건, 이메일 문서 구조, Next.js 응답, 웹훅 처리 순서를 검사합니다. 다음 단계의 SDK 검증은 선택 사항입니다.

## 3. Next.js 라우트

App Router 프로젝트에서 [route.js](app/api/consultation/route.js)와 [consultation.mjs](node/consultation.mjs)를 현재 디렉터리 구조 그대로 복사하세요. 기존 앱을 실행한 뒤 `GET /api/consultation`을 호출하면 복사할 수 있는 상담 폼 초안이 반환됩니다. 이 공개 예제에는 고정된 질문 정의만 넣습니다. 실제 고객 응답이나 비밀 설정을 반환하지 마세요.

## 4. 실제 SDK로 웹훅 검증하기

레지스트리 등록 여부와 관계없이 인접한 SDK 소스에서 실행하는 방법입니다. 두 SDK 저장소를 각각 이 예제 저장소와 같은 상위 디렉터리에 내려받은 상태에서 시작합니다. Node.js SDK는 먼저 빌드합니다.

```sh
(cd ../messagio-node && npm install --ignore-scripts && npm run build)
npm install --no-save --ignore-scripts ../messagio-node express@5
node node/sdk-check.mjs
PYTHONPATH=../messagio-python/src python3 -B python/verify_webhook.py
```

두 검사 모두 실행할 때만 쓰는 임의 키를 만들고 원본 요청과 바뀐 요청을 비교합니다. Python 패키지의 가져오기 이름은 `msgmcp`입니다.

[Express 서버](express/server.mjs)를 별도로 실행하려면 서버 환경 변수 `MESSAGIO_WEBHOOK_SECRET`을 설정한 뒤 `node express/server.mjs`를 실행하세요. 수신 주소는 `http://127.0.0.1:3001/webhooks/messagio`입니다. 이 서버는 진단용이며 이벤트를 저장하지 않습니다.

- JSON 변환 전에 받은 바이트 그대로 서명을 확인합니다. JSON 미들웨어보다 먼저 웹훅 경로를 등록하세요.
- 유효한 서명과 JSON이면 204, 서명이 맞지 않으면 401, 서명은 맞지만 JSON이 잘못되면 400을 반환합니다.
- 운영 서비스에는 HTTPS 수신 주소, 중복 처리 방지, 승인 응답 전 영속 저장을 추가하세요. 키나 고객 데이터를 로깅하지 마세요.

## English

Run `node node/consultation.mjs` and `python3 python/draft.py` to create an editable conditional form and confirmation email. Copy the JSON into the corresponding Messagio console editor. Neither command sends a message or publishes a form.

Run the two offline tests in section 2 with Node.js 22.13+ and Python 3.9+. Section 3 shows a Next.js App Router endpoint. Section 4 uses sibling SDK source checkouts to validate signed webhook bytes and demonstrate a local Express receiver.
