---
layout: guide
chapter: 3
step: 10
title: 에이전트 리스크 기반 접근제어
description: Agent ID와 실제 커넥터 리소스를 지정하고, Entra의 에이전트 위험 신호를 보고서 전용으로 평가합니다.
role: "조건부 액세스 관리자 → Teams 테스트 사용자"
minutes: 15
permalink: /labs/security/risk-based-access/
---

[Microsoft 원본 6장 · 에이전트 리스크 기반 접근제어](https://microsoft.github.io/agent-365-guide/#ch6)

## <span class="step-kicker">Step 1</span> Agent ID·커넥터·위험 상태 확인
{: #step-1}

1. Teams에 게시된 테스트 에이전트의 Entra Agent ID를 확인하세요. Entra에서 해당 신원을 열고 **API 권한**이나 사전에 수집한 에이전트 로그인 로그를 보고, 도구가 호출하는 커넥터의 이름과 리소스 ID를 적습니다. SharePoint 파일 경로는 별도로 기록합니다.
2. **Entra ID Protection → 위험한 에이전트**에서 해당 신원의 위험 수준과 상태를 확인합니다. 여기의 위험 수준이 조건부 액세스의 **에이전트 위험** 조건에 쓰입니다. Purview나 Defender의 경고는 실습 1과 3에서 각각 조사합니다.

## <span class="step-kicker">Step 2</span> 위험이 높은 에이전트의 리소스 접근 정책 만들기
{: #step-2}

1. **Entra ID → 조건부 액세스 → 정책 → 새 정책**을 열고, 이름을 팀별로 지정합니다.
2. **할당 → 사용자 또는 에이전트 → 에이전트 → 에이전트 ID 선택**에서 테스트 에이전트 한 개를 지정하고, **대상 리소스 → 리소스 선택**에서 Step 1의 커넥터를 선택합니다.
3. **조건 → 에이전트 위험 → 구성: 예 → 높음**을 선택합니다. **액세스 제어 → 액세스 차단**, **정책 사용 → 보고서 전용**으로 저장합니다. 위험 조건을 사용할 수 없는 환경에서는 아래 예시로 범위와 결과를 판독하세요.

## <span class="step-kicker">Step 3</span> Teams 호출과 Entra 평가를 대조
{: #step-3}

1. Teams에서 테스트 에이전트의 해당 도구를 실행합니다. **Entra → 모니터링 및 상태 → 로그인 로그**의 에이전트 로그인 또는 서비스 주체 로그에서 Agent ID, 리소스 ID, 요청 시각을 맞춥니다. 해당 로그인 상세의 **보고서 전용** 탭에서 방금 만든 정책 결과를 읽으세요.
2. 강사가 높은 위험 상태의 사전 기록을 준비했다면 정상 상태와 비교하세요. 일반 호출만으로 높은 위험이 생성될 필요는 없습니다. 보고서 전용 상태에서는 조회가 성공하면서 정책 결과가 **실패**일 수 있습니다.

| 모의 인증 기록 | 보고서 전용 결과 |
| --- | --- |
| 대상 에이전트 · 대상 커넥터 · Entra 위험 높음 | 실패 · 켜면 차단되는 요청 |
| 대상 에이전트 · 대상 커넥터 · Entra 위험 낮음 | 적용되지 않음 · 위험 조건 불충족 |
| 대상 에이전트 · 다른 리소스 · Entra 위험 높음 | 적용되지 않음 · 리소스 범위 밖 |

[Microsoft Learn · 에이전트 위험 탐지](https://learn.microsoft.com/en-us/entra/id-protection/concept-risky-agents) · [Microsoft Learn · 에이전트 대상 조건부 액세스](https://learn.microsoft.com/ko-kr/entra/identity/conditional-access/howto-target-agent-identities)
