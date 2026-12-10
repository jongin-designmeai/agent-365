---
layout: guide
chapter: 3
step: 11
title: 에이전트 런타임 보호
description: Defender에서 Copilot Studio 보호를 확인하고, 실시간 보호 규칙과 경고·도구 호출 기록을 대조합니다.
role: "Defender 보안 관리자 → Power Platform 관리자 → 보안 분석가"
minutes: 25
permalink: /labs/security/runtime-protection/
---

[Microsoft 원본 7장 · 에이전트 런타임 보호](https://microsoft.github.io/agent-365-guide/#ch7)

## <span class="step-kicker">Step 1</span> Defender에 Microsoft 365 활동 연결
{: #step-1}

1. [Defender](https://security.microsoft.com/)의 **설정 → AI 보안 → 시작**에서 Agent 365와 **Microsoft 365 커넥터** 상태를 확인합니다.
2. 연결이 필요한 실습 테넌트라면 커넥터의 수집 구성 요소에 **Microsoft Entra ID 관리 이벤트**와 **Microsoft 365 활동**을 포함해 연결합니다. 완료 후 **연결됨** 상태를 확인하세요.

## <span class="step-kicker">Step 2</span> Copilot Studio 보호 연결 확인
{: #step-2}

1. 지원되는 에이전트의 자동 온보딩 상태를 확인하세요. Microsoft Learn은 Copilot Studio 자동 온보딩이 2026년 11월 22일부터 순차 적용되며, 이전 온보딩 방식은 2026년 12월 23일 종료된다고 안내합니다.
2. 원본의 **Defender → Power Platform 연결** 절차는 기존 방식입니다. 이 방식이 구성된 실습 환경에서는 강사가 Defender에 표시된 엔드포인트, 연결 앱의 클라이언트 ID와 페더레이션 자격 증명을 대조합니다. **Power Platform → 보안 → 위협 탐지 → 추가 위협 탐지**에서 전용 환경의 앱 ID, 엔드포인트, 오류 시 동작을 확인하세요. 기존 방식의 시연에는 사전에 연결된 환경을 사용합니다.

[Microsoft Learn · Defender 데이터 원본 연결](https://learn.microsoft.com/en-us/defender-xdr/security-for-ai/get-started-defender-security-for-ai) · [Microsoft Learn · 실시간 보호 및 이전 방식 전환](https://learn.microsoft.com/en-us/defender-xdr/security-for-ai/ai-agent-real-time-protection)

## <span class="step-kicker">Step 3</span> 실시간 보호 규칙 비교
{: #step-3}

1. Defender의 **설정 → AI 보안 → 정책 및 규칙 → 실시간 보호**에서 기본 **감사(Audit)** 규칙을 엽니다. 대상과 현재 조치를 기록합니다.
2. 실습 테넌트에서 **규칙 만들기**를 누르고 테스트 에이전트 한 개와 지원되는 탐지 유형을 선택합니다. 차단 규칙 시연은 강사가 준비한 테스트 에이전트에서 진행합니다. 사용 화면, Defender 경고, 규칙 조치가 각각 무엇을 보여주는지 확인하세요.
3. 경고의 프롬프트 증거에는 상호작용 내용이 포함될 수 있습니다. 교육용 입력만 사용하세요.

## <span class="step-kicker">Step 4</span> 경고와 헌팅 결과 연결
{: #step-4}

1. **사건 및 경고 → 경고**에서 교육용 경고를 엽니다. **Agent ID, 시각, 도구, 탐지 유형**을 기록합니다. 활동 정보가 보이면 대화·요청 ID까지 대조하세요.
2. **고급 헌팅**에서 `AgentsInfo`로 해당 ID의 이름·소유자·상태를 확인합니다. `AlertEvidence`는 경고와 연결된 증거, `BehaviorInfo`는 실시간 보호가 기록한 동작을 확인하는 데 사용합니다.
3. 도구가 Agent 365 게이트웨이를 사용했다면 아래 쿼리로 호출 기록을 찾아 시각과 도구를 맞추세요. 표가 비어 있으면 연결 상태와 테스트 경로를 확인하고, 강사가 제공한 경고 캡처 또는 아래 모의 기록으로 비교합니다.

```kusto
CloudAppEvents
| where Timestamp >= ago(1d) and ActionType == "ExecuteToolByGateway"
| extend Tool = tostring(todynamic(RawEventData).ToolName)
| project Timestamp, Application, AccountDisplayName, Tool
| order by Timestamp desc
```

| 모의 기록 | 확인 항목 |
| --- | --- |
| Defender 경고 · 10:15 | Agent ID A-17 · 도구 GetDocument · 탐지 유형 표시 |
| AgentsInfo | A-17 · 교육용 에이전트 · 소유자와 운영 상태 확인 |
| BehaviorInfo · 10:15 | 보호 규칙이 기록한 동작은 Audit |
| CloudAppEvents · 10:15 | 게이트웨이의 GetDocument 호출 기록 |

[Microsoft Learn · AI 에이전트 위협 탐지와 조사](https://learn.microsoft.com/ko-kr/defender-xdr/security-for-ai/ai-agent-detection-protection)
