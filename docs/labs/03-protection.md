---
layout: guide
title: 도구와 데이터 보호
permalink: /labs/protection/
chapter: 3
time: 2시간
description: 재무 사이트의 공유 범위를 수정하고 MCP 권한을 심사한 뒤 실습 문서 사본으로 레이블과 DLP를 확인합니다.
---

## 재무 사이트와 MCP 도구 통제 · 50분

**사용할 계정**　재무팀·비재무팀 일반 계정, 사이트 권한 관리자, 도구 레지스트리 조회 계정. 1차시의 팀 재무 사이트와 에이전트를 사용합니다.

**강의·데모 · 15분**　강사는 Registry의 **Data & Tools**에서 지식 원본과 조회 작업을 짚습니다. 관리 센터 **Agents → Tools**에서 공용 MCP 서버의 등록 요청, 요청 권한, 차단 범위를 확인하고 한 번 차단·해제합니다. 참가자는 상태가 **Blocked → Available**로 바뀌는 것을 관찰합니다.

{% include figure.html file="admin-tab-datatools.png" caption="에이전트에 연결된 데이터와 도구 확인" %}

### 1. 과다 공유 원인을 찾아 수정하기 · 15분

1. 팀 사이트에서 재무팀 계정과 비재무팀 계정으로 각각 `재무-과다공유.docx`를 엽니다. 어떤 계정이 업무상 이 파일을 읽어야 하는지 먼저 정합니다.
2. 사이트 권한 관리자 계정으로 이 **파일**의 **Manage access → Advanced → Check Permissions**를 엽니다. 비재무팀 계정의 읽기 권한이 어떤 그룹 또는 공유를 통해 들어왔는지 확인합니다.
3. 준비된 실습 파일 범위에서 불필요한 권한을 제거합니다. 권한이 상위 사이트에서 상속되어 파일 범위를 벗어나면 해당 항목을 강사에게 확인합니다.
4. 두 일반 계정으로 파일을 다시 엽니다. 재무팀의 정상 접근과 비재무팀의 제한을 각각 확인합니다.

### 2. 조회 도구의 권한 심사하기 · 15분

관리 센터의 **Agents → Tools → Registry**에서 강사가 지정한 공용 MCP 서버를 엽니다. 게시자, 제공 도구, 연결된 플러그인과 요청 권한을 봅니다. “가격 조회” 용도의 도구가 쓰기 권한까지 요청했다면 **승인 또는 보류**를 고르고, 제작자에게 확인할 항목 한 가지를 제시합니다. 요청 목록이 비어 있으면 아래 Microsoft의 등록 요청 사례를 사용합니다. 공용 서버 상태 변경은 강사가 담당합니다.

**관리자 판단 · 5분**　비재무팀이 파일을 볼 수 있었던 경로와 MCP 요청에 대한 판단 근거를 하나씩 설명합니다.

**주요 자료**　[AB-650 Lab 2 실습 2 작업 2](https://microsoftlearning.github.io/AB-650T00_administer_microsoft_365_and_ai_services/Instructions/Labs/LP1/02-enable-collaboration-govern-content.html#task-2-create-a-review-site-prove-the-exposure-and-correct-it) · [Microsoft Learn 도구 요청·차단 실습](https://learn.microsoft.com/en-us/training/modules/curate-control-agents-registry-tools/3-exercise-review-approve-block-tool)

**보조 자료**　[MCP 등록 요청 사례](https://learn.microsoft.com/en-us/training/modules/curate-control-agents-registry-tools/5-exercise-review-bring-your-own-model-context-protocol-server-registration) · [AB-650 Lab 7 실습 2 작업 2](https://microsoftlearning.github.io/AB-650T00_administer_microsoft_365_and_ai_services/Instructions/Labs/LP3/07-govern-agents-operate-ai.html#task-2-review-the-tool-registry) · [웹 가이드 0장 4·5단계](https://microsoft.github.io/agent-365-guide/#ch0) · 제공 플레이북 14~16쪽

**휴식 10분**

## 레이블 적용과 DLP 시뮬레이션 · 50분

**사용할 계정**　Purview 관리자 → 레이블 게시 대상 사용자 → 재무팀·비재무팀 일반 계정 → Purview 관리자. 외부 공유에는 지정된 외부 테스트 수신자를 사용합니다.

**강의·데모 · 10분**　강사는 사전 적용한 Copilot DLP 정책을 보여줍니다. 같은 사용자가 SharePoint에서 문서를 직접 연 뒤 재무 에이전트에 요약을 요청합니다. 보호된 문서와 비교용 문서의 요약 결과를 살펴봅니다. 이어 참가자는 SharePoint 외부 공유 규칙을 **시뮬레이션**합니다.

### 3. 암호화 레이블 만들고 적용하기 · 18분

1. [Microsoft Purview](https://purview.microsoft.com/)에서 **Information Protection → Sensitivity labels**를 열고 팀 이름이 있는 파일용 레이블을 만듭니다. **Access control / Encryption**에서 지금 권한을 할당하고 재무팀 테스트 그룹에 강사가 지정한 열람 권한을 줍니다.
2. 레이블 게시 정책을 만들거나 실습용 게시 정책을 사용해 지정된 테스트 사용자에게 게시합니다. 레이블을 적용하는 게시 대상과 보호된 파일을 열 수 있는 그룹을 따로 확인합니다.
3. 두 일반 계정 모두 SharePoint 읽기 권한이 있는 `재무-레이블사본.docx`를 게시 대상 계정으로 엽니다. Word 웹의 **Sensitivity**에서 레이블을 선택해 저장합니다. 새 레이블이 아직 보이지 않으면 미리 게시한 같은 설정의 레이블로 진행합니다.
4. 재무팀·비재무팀 계정에서 파일을 다시 열어 암호화 적용 후의 차이를 확인합니다.

### 4. 외부 공유 규칙 시뮬레이션 · 17분

1. **Data Loss Prevention → Policies → Create policy**에서 사용자 지정 정책을 선택합니다. 팀 번호를 이름에 넣고 위치는 **SharePoint**의 지정된 팀 테스트 사이트로 제한합니다.
2. 규칙에 강사가 준 거래번호 유형과 **조직 외부에 공유됨** 조건을 함께 지정합니다. 규칙이 일치할 때의 제한 동작을 검토한 뒤 정책 모드는 **Run the policy in simulation mode**로 저장합니다.
3. `재무-DLP외부공유.docx`에 실습 거래번호가 있는지 확인하고 지정된 외부 테스트 계정으로 공유합니다.
4. 정책의 **Items for review** 또는 **Activity explorer**에서 해당 파일·조건·매칭 시각을 찾습니다. 당일 매칭이 보이지 않으면 리허설 기록에서 같은 필드를 찾고 팀 결과는 확인 대기로 둡니다.

**관리자 판단 · 5분**　파일을 열 수 있는 사용자, Copilot이 요약할 수 있는 문서, 외부 공유 규칙이 매칭된 항목을 각각 설명하세요. 시뮬레이션 매칭 기록이 실제 차단을 입증하는지도 판단합니다.

**주요 자료**　[AB-650 Lab 5 실습 1 작업 3·4](https://microsoftlearning.github.io/AB-650T00_administer_microsoft_365_and_ai_services/Instructions/Labs/LP2/05-protect-govern-information.html#task-3-create-an-item-scoped-sensitivity-label-with-encryption) · [실습 2 작업 1·2](https://microsoftlearning.github.io/AB-650T00_administer_microsoft_365_and_ai_services/Instructions/Labs/LP2/05-protect-govern-information.html) · [AB-6007 실습 3 작업 2·3](https://microsoftlearning.github.io/Administer-and-Secure-agents-with-Microsoft-Agent-365/Instructions/Labs/03-data-protection-compliance.html#task-2-apply-a-dlp-policy)

**보조 자료**　[AB-6007 실습 3 작업 1](https://microsoftlearning.github.io/Administer-and-Secure-agents-with-Microsoft-Agent-365/Instructions/Labs/03-data-protection-compliance.html#task-1-publish-and-apply-a-sensitivity-label) · [시뮬레이션 결과 확인](https://learn.microsoft.com/en-us/purview/dlp-simulation-mode-get-started#viewing-dlp-policies-in-simulation-mode) · [Copilot Studio의 Purview 지원 범위](https://learn.microsoft.com/en-us/purview/ai-copilot-studio#data-loss-prevention-and-ai-interactions)

**휴식 10분**
