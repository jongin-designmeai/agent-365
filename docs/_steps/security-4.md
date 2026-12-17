---
layout: guide
chapter: 3
step: 6
title: 에이전트 트래픽 모니터링
description: 테스트 환경에서 Global Secure Access를 연결하고 Gen AI 인사이트의 MCP 요청과 응답을 대조합니다.
role: "Power Platform 관리자 → Global Secure Access 관리자 또는 로그 읽기 권한자"
minutes: 15
permalink: /labs/security/traffic-monitoring/
---

[Microsoft 원본 8장 · 에이전트 트래픽 모니터링](https://microsoft.github.io/agent-365-guide/#ch8)

전용 Power Platform 환경에서 **에이전트에 대한 전역 보안 액세스(Global Secure Access)**를 켜고, Entra에서 지원되는 아웃바운드 요청과 응답을 조회합니다. Gen AI 인사이트의 **Event ID**로 한 실행의 요청·응답을 비교하고, **Transaction ID**로 관련 네트워크 기록을 찾습니다.

## <span class="step-kicker">Step 1</span> Power Platform 환경에 트래픽 전달 설정
{: #step-1}

테넌트에서 **전역 보안 액세스** 라이선스와 온보딩 상태를 확인하세요. 실습에서는 Dataverse가 있는 전용 Power Platform 환경과 교육용 원격 MCP 도구를 사용합니다. 환경 연결을 변경할 계정에 필요한 **Power Platform 관리자**, **전역 보안 액세스 관리자(Global Secure Access Administrator)** 등의 권한을 확인하세요. [Microsoft Learn · Copilot Studio의 전역 보안 액세스](https://learn.microsoft.com/ko-kr/power-platform/admin/security/secure-web-ai-gateway-agents)

<a href="https://admin.powerplatform.microsoft.com/" target="_blank" rel="noopener noreferrer">Power Platform 관리 센터 열기 ↗</a>를 누르고, **보안 → ID 및 액세스 → 에이전트에 대한 전역 보안 액세스**로 이동하세요.

{% include figure.html file="slide-82.png" caption="Power Platform 보안에서 에이전트에 대한 전역 보안 액세스 열기" %}

실습 환경을 선택하고 **설정**을 여세요. 설정은 환경 단위로 동작하므로 같은 환경의 다른 에이전트도 적용 범위에 포함됩니다.

{% include figure.html file="slide-83.png" caption="전역 보안 액세스를 적용할 실습 환경 선택" %}

**사용(Enable) → 켜기(On) → 저장**을 선택하세요. 이 변경은 지원되는 아웃바운드 경로에 적용됩니다. 기존 사용자 지정 커넥터를 실습에 사용한다면 해당 환경에서 편집 후 저장해 변경된 전달 설정을 적용합니다.

{% include figure.html file="slide-84.png" caption="선택한 환경에서 전역 보안 액세스를 사용하도록 설정" %}

## <span class="step-kicker">Step 2</span> Gen AI 인사이트에서 MCP 실행 찾기
{: #step-2}

**Entra → 전역 보안 액세스 → 모니터링**에서 서비스 활성 상태를 확인하세요. 로그 조회에는 **전역 보안 액세스 로그 읽기 권한자(Global Secure Access Log Reader)** 등 조회 가능한 역할을 사용합니다.

{% include figure.html file="slide-85.png" caption="Entra에서 전역 보안 액세스와 모니터링 메뉴를 여는 위치" %}

Teams에서 에이전트의 교육용 원격 MCP 도구를 실행하고 **시각, 서버 URL, 도구 이름**을 기록합니다. **모니터링 → Gen AI 인사이트 로그**에서 시각 범위, **활동: MCP**, **하위 활동: tools/call**, **대상 URL**로 좁히세요.

{% include figure.html file="slide-86.png" caption="Gen AI 인사이트 로그에서 MCP 요청과 응답을 찾는 위치" %}

같은 MCP 세션의 **Event ID**를 기준으로 **Request**와 **Response** 항목을 열어 **Content**의 요청 인수와 응답을 대조합니다. **Transaction ID**로 연결되는 트래픽 로그가 있는지도 확인하세요. 기록이 바로 나오지 않으면 잠시 기다린 뒤 시각, 환경 연결 상태와 원격 MCP 경로를 확인하세요. [Microsoft Learn · Gen AI 인사이트](https://learn.microsoft.com/ko-kr/entra/global-secure-access/how-to-view-generative-ai-insights-logs) · [Microsoft Learn · MCP 트래픽 로그](https://learn.microsoft.com/ko-kr/entra/global-secure-access/how-to-view-model-context-protocol-logging)

## <span class="step-kicker">Step 3</span> 요청·응답과 네트워크 기록 연결하기
{: #step-3}

환경 연결이 준비되지 않았거나 로그 수집이 늦으면 아래 기록에서 실행 한 건의 요청·응답과 연결된 네트워크 트래픽을 찾으세요.

| 모의 기록 | 이벤트 유형 | Event ID | Transaction ID | 내용 |
| --- | --- | --- | --- | --- |
| 10:21 · tools/call | Request | EVT-17 | TX-31 | 교육용 FAQ 조회 인수 |
| 10:21 · tools/call | Response | EVT-17 | TX-31 | 교육용 FAQ 응답 |
| 10:22 · tools/list | Response | EVT-18 | TX-32 | 서버의 도구 목록 |

Copilot Studio 환경에서 지원되는 **원격 MCP 로그**를 조회할 때는 별도의 TLS 검사 설정이 필요하지 않습니다. 요청과 응답을 비교할 때는 해당 로그의 **Content**에 어떤 실습 데이터가 들어갔는지도 확인하세요.
