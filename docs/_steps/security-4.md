---
layout: guide
chapter: 3
step: 12
title: 에이전트 트래픽 모니터링
description: 테스트 환경에서 Global Secure Access를 연결하고 Gen AI 인사이트의 MCP 요청과 응답을 대조합니다.
role: "Power Platform 관리자 → Global Secure Access 관리자 또는 로그 읽기 권한자"
minutes: 15
permalink: /labs/security/traffic-monitoring/
---

[Microsoft 원본 8장 · 에이전트 트래픽 모니터링](https://microsoft.github.io/agent-365-guide/#ch8)

## <span class="step-kicker">Step 1</span> 테스트 환경에서 트래픽 전달 설정
{: #step-1}

1. Entra에서 테넌트가 **전역 보안 액세스(Global Secure Access)**에 온보딩됐는지 확인합니다. Dataverse가 있는 전용 Power Platform 환경과 교육용 원격 MCP 도구를 사용하세요.
2. **Power Platform 관리 센터 → 보안 → ID 및 액세스 → 에이전트에 대한 전역 보안 액세스**로 이동합니다. 전용 환경을 선택하고 **설정 → 사용 켜기 → 저장**을 선택하세요. 해당 환경의 다른 에이전트에도 적용되는 설정입니다.
3. 기존 사용자 지정 커넥터를 실습에 사용한다면 해당 환경에서 편집 후 저장해 변경된 전달 설정을 적용합니다.

[Microsoft Learn · Copilot Studio의 전역 보안 액세스](https://learn.microsoft.com/en-us/power-platform/admin/security/secure-web-ai-gateway-agents)

## <span class="step-kicker">Step 2</span> Gen AI 인사이트에서 MCP 호출 찾기
{: #step-2}

1. Teams에서 테스트 에이전트의 원격 MCP 도구를 호출하는 교육용 질문을 보내고 **시각, 서버 URL, 도구 이름**을 적으세요.
2. **Entra → 전역 보안 액세스 → 모니터링 → Gen AI 인사이트**를 열고 **활동: MCP**, **하위 활동: tools/call**, **대상 URL**을 기준으로 필터링합니다.
3. **Event ID**가 같은 요청과 응답을 열고 **이벤트 유형**과 **Content**를 비교하세요. **Transaction ID**로 관련 네트워크 트래픽 기록을 찾습니다. 요청·응답 짝은 Event ID로, 네트워크 기록 연결은 Transaction ID로 확인합니다.

## <span class="step-kicker">Step 3</span> 흘러간 데이터와 로그 범위 설명
{: #step-3}

실제 로그가 늦거나 라이선스·연결이 준비되지 않았다면 아래 기록을 사용하세요. 어느 요청과 응답이 한 쌍이고 어느 네트워크 기록으로 이어지는지 찾습니다.

| 모의 기록 | 이벤트 유형 | Event ID | Transaction ID | 내용 |
| --- | --- | --- | --- | --- |
| 10:21 · tools/call | Request | EVT-17 | TX-31 | 교육용 FAQ 조회 인수 |
| 10:21 · tools/call | Response | EVT-17 | TX-31 | 교육용 FAQ 응답 |
| 10:22 · tools/list | Response | EVT-18 | TX-32 | 서버의 도구 목록 |

Copilot Studio 환경 통합으로 수집한 원격 MCP 로그에는 별도 TLS 검사 설정이 필요하지 않습니다. 트래픽이 비어 있으면 환경 연결 상태, 원격 서버 사용 여부, 시간 필터를 먼저 확인하세요.

[Microsoft Learn · Gen AI 인사이트 로그](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-view-generative-ai-insights-logs) · [Microsoft Learn · MCP 트래픽 로그](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-view-model-context-protocol-logging)
