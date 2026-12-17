---
layout: guide
chapter: 3
step: 3
title: 에이전트 실시간 보호
description: Defender에서 Copilot Studio 에이전트의 실시간 보호 규칙을 확인하고, 경고와 도구 호출 기록을 대조합니다.
role: "애플리케이션·보안 관리자 → Power Platform 관리자 → 보안 분석가"
minutes: 25
permalink: /labs/security/runtime-protection/
---

[Microsoft 원본 7장 · 에이전트 실시간 보호](https://microsoft.github.io/agent-365-guide/#ch7)

Defender에 Agent 365 활동을 연결하고, Copilot Studio 에이전트의 실시간 보호 규칙과 탐지 증거를 확인합니다. Copilot Studio의 실시간 보호는 **표준 에이전트 하네스**에서 지원되며 에이전트가 **도구를 호출할 때** 검사합니다. 자동으로 연결된 환경에서는 연결 상태와 규칙을 먼저 확인하세요. 이전 방식으로 연결된 환경은 아래 **기존 연결 방식**에서 인증용 앱과 Power Platform 설정을 확인하세요. [Microsoft Learn · 실시간 보호의 적용 범위](https://learn.microsoft.com/ko-kr/defender-xdr/security-for-ai/ai-agent-real-time-protection#how-real-time-protection-works)

| 단계 | 작업 | 확인 결과 |
| --- | --- | --- |
| 준비 | Entra 애플리케이션 관리자, Defender 보안 관리자, Power Platform 관리자 역할 확인 | 설정을 바꿀 계정과 경고를 조사할 계정 확인 |
| 1 | Defender Microsoft 365 커넥터 | Agent 365 및 Microsoft 365 활동 수집 상태 |
| 2 | Copilot Studio 연결 | 자동 온보딩 상태 또는 기존 인증 앱 및 환경 연결 |
| 3 | 실시간 보호 | 감사(Audit), 사용자 지정 차단(Block), 프롬프트 증거 수집 |
| 4 | 경고와 고급 헌팅 | 에이전트, 상호작용, 도구 호출과 보호 결과의 연결 |

## <span class="step-kicker">Step 1</span> Defender에 Microsoft 365 활동 연결
{: #step-1}

<a href="https://security.microsoft.com/" target="_blank" rel="noopener noreferrer">Microsoft Defender 포털 열기 ↗</a>를 누르고, **설정 → AI 보안 → 시작**에서 **Microsoft 365 커넥터**를 여세요. 연결을 설정하려면 애플리케이션 관리자와 보안 관리자 역할이 필요합니다. [Microsoft Learn · Defender AI 보안 연결](https://learn.microsoft.com/en-us/defender-xdr/security-for-ai/get-started-defender-security-for-ai)

{% include figure.html file="slide-66a.png" caption="Defender AI 보안의 시작 메뉴" %}

{% include figure.html file="slide-66b.png" caption="Microsoft 365 커넥터 구성 화면을 여는 위치" %}

**Agent 365**와 **Microsoft 365**의 연결 여부를 확인하세요. 새로 연결하는 실습 테넌트라면 **Microsoft Entra ID 관리 이벤트** 및 **Microsoft 365 활동** 등 교육 환경에 필요한 수집 항목을 지정한 뒤 완료 상태를 확인합니다.

{% include figure.html file="slide-67.png" caption="수집할 Microsoft 365 구성 요소 선택" %}

{% include figure.html file="slide-68.png" caption="Microsoft 365 커넥터 연결 완료 상태" %}

## <span class="step-kicker">Step 2</span> Copilot Studio 보호 연결 확인
{: #step-2}

**설정 → AI 보안**에서 지원되는 Copilot Studio 에이전트의 온보딩과 실시간 보호 상태를 확인하세요. Microsoft는 2026년 11월 22일부터 테넌트 수준 자동 온보딩을 순차 적용하며, 기존 온보딩은 **2026년 12월 23일** 종료한다고 안내합니다. 이전 방식에 설정한 차단은 자동 이전되지 않으므로, 이전 방식을 사용 중인 테넌트는 Microsoft의 전환 절차에 따라 사용자 지정 차단 규칙을 다시 적용해야 합니다. [Microsoft Learn · Copilot Studio 기존 온보딩에서 전환](https://learn.microsoft.com/en-us/defender-xdr/security-for-ai/ai-agent-real-time-protection)

<details markdown="1">
<summary>기존 연결 방식 · Defender 엔드포인트, 인증 앱, Power Platform 설정</summary>

### 1. Copilot Studio 통합 엔드포인트 확인

Defender의 **설정 → AI 보안 → 시작 → Copilot Studio**에서 기존 실시간 보호 통합을 엽니다. Power Platform과 연결할 때 사용할 **엔드포인트 URL**을 기록하세요.

{% include figure.html file="slide-69a.png" caption="Defender에서 기존 Copilot Studio 보호 통합을 여는 위치" %}

{% include figure.html file="slide-69b.png" caption="Power Platform에 입력할 Defender 엔드포인트 URL 확인" %}

### 2. 인증용 앱과 페더레이션 자격 증명 확인

기존 연결 방식에서는 Windows PowerShell에서 **Create-CopilotWebhookApp.ps1**을 실행해 Entra 앱과 **페더레이션된 자격 증명(FIC)**을 등록합니다. 아래 명령의 테넌트 ID와 엔드포인트는 예시입니다. 연결된 실습 환경에서는 등록된 앱과 자격 증명을 Entra에서 확인하세요. 스크립트와 수동으로 설정하는 절차는 Microsoft Learn에서 확인할 수 있습니다. [Microsoft Learn · 기존 외부 위협 탐지 연결](https://learn.microsoft.com/ko-kr/microsoft-copilot-studio/external-security-provider#step-1-configure-a-microsoft-entra-application)

```powershell
.\Create-CopilotWebhookApp.ps1 -TenantId "11111111-2222-3333-4444-555555555555" -Endpoint "https://provider.example.com/threat_detection/copilot" -DisplayName "Copilot Security Integration - Lab" -FICName "LabFIC"
```

**TenantId**에는 Entra 개요의 테넌트 ID, **Endpoint**에는 Defender 통합 화면에 나온 URL을 사용합니다. **DisplayName**과 **FICName**은 식별 가능한 이름으로 지정합니다. **앱 등록 → 해당 앱 → 개요**에서 **애플리케이션(클라이언트) ID**를 확인하고, **인증서 및 비밀 → 페더레이션 자격 증명**에서 신뢰 설정을 대조하세요.

{% include figure.html file="slide-70a.png" caption="기존 연결용 PowerShell 스크립트 실행 예" %}

{% include figure.html file="slide-70b.png" caption="앱과 페더레이션 자격 증명을 구성한 결과" %}

{% include figure.html file="slide-71.png" caption="Power Platform에 입력할 Entra 앱의 클라이언트 ID 확인" %}

### 3. Power Platform 위협 탐지 설정 확인

Power Platform 관리자 계정으로 **Power Platform 관리 센터 → 보안 → 위협 탐지 → 추가 위협 탐지**를 여세요. 전용 실습 환경을 골라 **설정**을 엽니다. 이 연결의 범위는 선택한 환경입니다.

{% include figure.html file="slide-72.png" caption="Power Platform 보안에서 추가 위협 탐지 열기" %}

{% include figure.html file="slide-73.png" caption="보호 연결을 확인할 Power Platform 환경 선택" %}

**데이터 공유 허용**, **Azure Entra 앱 ID**, **엔드포인트**와 **오류 시 동작**을 확인합니다. 앱 ID는 앞서 확인한 클라이언트 ID이고, 엔드포인트는 Defender 통합 화면에서 확인한 URL입니다. 오류 시 **Allow**는 검사 응답을 받지 못해도 처리를 계속하는 방식이고, **Block**은 그런 요청도 제한합니다. 저장 후 Defender 연결, 앱과 Power Platform 환경 설정이 일치하는지 확인하세요.

{% include figure.html file="slide-74.png" caption="데이터 공유, 앱 ID, 엔드포인트와 오류 시 동작 검토" %}

{% include figure.html file="slide-75.png" caption="기존 위협 탐지 환경 연결 완료 상태" %}

</details>

## <span class="step-kicker">Step 3</span> 감사와 차단 규칙 비교
{: #step-3}

**Defender → 설정 → AI 보안 → 정책 및 규칙 → 실시간 보호**에서 기본 규칙을 확인하세요. 기본 **감사(Audit)**는 조건에 일치한 활동을 기록합니다. 차단 동작을 확인할 때는 **규칙 만들기**에서 사용자 지정 규칙을 만들고 실습 에이전트로 범위를 지정하세요. [Microsoft Learn · 실시간 보호 규칙 설정](https://learn.microsoft.com/ko-kr/defender-xdr/security-for-ai/ai-agent-real-time-protection#configure-real-time-protection-rules)

{% include figure.html file="slide-76.png" caption="Defender의 실시간 보호 사용자 지정 규칙을 만드는 위치" %}

상단에서 **수강생 번호**를 적용한 뒤, 아래 이름을 복사해 Defender의 **규칙 이름**에 입력하세요.

{% include network-value.html field="defender-runtime-rule" label="규칙 이름" %}

설명, 활성 상태와 대상 범위를 확인합니다. 선택할 수 있는 탐지 유형을 확인하고, 적용 조치가 **감사** 또는 **차단** 중 무엇인지 검토한 뒤 저장하세요. 차단 동작은 정책과 실제 도구 호출이 지원 범위에서 일치할 때 평가됩니다.

{% include figure.html file="slide-77.png" caption="실시간 보호 규칙의 이름과 범위 설정" %}

{% include figure.html file="slide-78.png" caption="실시간 보호 규칙의 탐지 유형과 보호 조치 확인" %}

{% include figure.html file="slide-79.png" caption="실시간 보호 규칙을 만들기 전 최종 검토" %}

**프롬프트 증거 수집**이 활성 상태이면 조사에 필요한 상호작용 일부를 경고 상세에서 볼 수 있습니다. 교육용 상호작용을 사용하고, 경고에 어떤 증거가 기록됐는지 확인하세요. [Microsoft Learn · 경고의 프롬프트 증거 수집](https://learn.microsoft.com/en-us/defender-xdr/security-for-ai/ai-agent-real-time-protection#control-prompt-evidence-in-alerts)

{% include figure.html file="slide-80.png" caption="Defender 경고에 프롬프트 증거를 수집하는 설정" %}

## <span class="step-kicker">Step 4</span> Defender 경고와 고급 헌팅 기록 연결
{: #step-4}

### 1. 경고와 활동 세부 정보 대조

**조사 및 응답 → 인시던트 & 알림 → 경고**에서 교육용 경고를 여세요. 조회 기간과 경고 건수, 에이전트 악용이나 간접 프롬프트 인젝션처럼 표시된 탐지 범주를 확인합니다. 관련 활동에서 **시각, 에이전트 이름·ID, 플랫폼, 블루프린트 ID, 채널**을 읽으세요. 대화·요청·응답 ID, 요청 메시지, 도구 이름·유형·ID와 도구 출력이 보이면 같은 이벤트에서 확인합니다. MITRE ATLAS 전술·기술, OWASP 범주와 가능 원인 항목은 해당 경고의 탐지 분류를 읽는 데 사용합니다. 우측 패널의 심각도, 상태, 경고 ID와 위협 분류도 기록하세요. [Microsoft Learn · AI 에이전트 위협 탐지와 조사](https://learn.microsoft.com/ko-kr/defender-xdr/security-for-ai/ai-agent-detection-protection)

{% include figure.html file="rt-alerts.png" caption="Defender 경고 목록에서 에이전트 관련 탐지를 찾는 위치" %}

{% include figure.html file="rt-detail.png" caption="경고 상세에서 에이전트, 대화와 도구 호출을 대조" %}

### 2. 고급 헌팅에서 경고와 에이전트 정보 대조

**고급 헌팅 → AlertEvidence**에서 에이전트 증거 행을 찾아 **AdditionalFields**의 Agent ID를 확인하세요. 해당 값과 **AgentsInfo.EntraAgentId**를 맞춰 이름, 소유자, 운영 상태, 선언된 도구와 MCP 서버, 권한 및 게시 상태를 대조합니다. **AgentsInfo**가 기존 AIAgentsInfo를 대체합니다. [Microsoft Learn · AgentsInfo 스키마](https://learn.microsoft.com/ko-kr/defender-xdr/advanced-hunting-agentsinfo-table)

{% include figure.html file="rt-agentsinfo.png" caption="경고 증거와 AgentsInfo를 연결해 에이전트의 소유자·상태·도구를 확인" %}

### 3. 게이트웨이 호출과 실제 보호 결과 대조

**CloudAppEvents**에서 **ExecuteToolByGateway**를 조회하고 **AlertInfo**·**AlertEvidence**의 경고 시각, 에이전트, 도구와 대조하세요. 호출 기록의 앱, 계정, IP와 국가 정보 및 **RawEventData**에 표시된 서버명·주소, 에이전트, 도구, 작업, 오류를 확인할 수 있습니다.

{% include figure.html file="rt-cloudapp.png" caption="CloudAppEvents에서 게이트웨이 도구 호출을 조사하는 예" %}

```kusto
CloudAppEvents
| where Timestamp >= ago(1d) and ActionType == "ExecuteToolByGateway"
| extend Tool = tostring(todynamic(RawEventData).ToolName)
| project Timestamp, Application, AccountDisplayName, Tool
| order by Timestamp desc
```

**BehaviorInfo**에서 수집된 보호 동작을 확인하세요. 지원되는 보호 동작과 Prompt Shields 이벤트가 이 표에 기록됩니다. 기존 Copilot Studio 연결 방식에서 차단 기록이 보이지 않으면 Teams의 결과, 적용한 규칙, 경고 및 게이트웨이 호출 기록을 각각 확인하세요. [Microsoft Learn · 보호 이벤트 기록 범위](https://learn.microsoft.com/en-us/defender-xdr/security-for-ai/ai-agent-real-time-protection#how-real-time-protection-works)

| 모의 기록 | 확인할 항목 |
| --- | --- |
| Defender 경고 · 10:15 | Agent ID A-17 · 도구 GetDocument · 탐지 유형 |
| AgentsInfo | A-17의 이름, 소유자와 운영 상태 |
| BehaviorInfo · 10:15 | 보호 규칙이 기록한 동작은 Audit |
| CloudAppEvents · 10:15 | 게이트웨이에서 GetDocument 호출이 관찰됨 |

[다음 실습 · 에이전트 트래픽 모니터링]({{ '/labs/security/traffic-monitoring/' | relative_url }})
