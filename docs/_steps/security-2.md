---
layout: guide
chapter: 3
step: 2
scenario_key: scenario
title: 위험 수준에 따른 에이전트 접근 제어
description: 에이전트가 접근하는 리소스를 지정하고, Entra가 평가한 에이전트 위험 수준을 바탕으로 조건부 액세스 정책을 만듭니다.
role: "조건부 액세스 관리자 → Teams 테스트 사용자"
minutes: 15
permalink: /labs/security/risk-based-access/
---

[Microsoft 원본 6장 · 위험 수준에 따른 에이전트 접근 제어](https://microsoft.github.io/agent-365-guide/#ch6)

이 실습은 **에이전트가 자체 Entra 신원으로 요청하는 클라우드 리소스**에 대한 조건부 액세스를 다룹니다. 정책에 테스트 Agent ID와 실제 대상 리소스를 함께 지정하고, 위험 조건과 차단 동작을 설정한 뒤 로그인 로그에서 평가 결과를 확인합니다.

| 순서 | 확인할 항목 |
| --- | --- |
| 준비 | 조건부 액세스 관리자 역할, 테스트 Agent ID, 실제 도구 호출의 대상 리소스 |
| 정책 설정 | 에이전트 ID와 리소스 선택 → 위험 조건과 차단 설정 → 보고서 전용 |
| 평가 확인 | Teams 도구 실행 → 에이전트 또는 서비스 주체 로그인 → 정책 결과 대조 |

## <span class="step-kicker">Step 1</span> 에이전트 ID, 대상 리소스, 위험 수준 확인
{: #step-1}

1. 정책을 만드는 계정에 **조건부 액세스 관리자** 역할이 있는지 확인하세요. Entra의 **역할 및 관리자** 또는 계정의 **할당된 역할**에서 볼 수 있습니다.
2. Teams에 게시된 실습 에이전트의 **Entra Agent ID**를 확인하세요. 에이전트의 **API 권한**이나 이전 호출의 로그인 로그에서 도구가 접근하는 OAuth 리소스의 이름과 ID를 찾아 기록하세요. SharePoint 파일 경로는 별도로 기록하세요.
3. **Entra ID Protection → 위험한 에이전트**에서 해당 신원의 위험 수준과 상태를 확인하세요. 조건부 액세스의 **에이전트 위험**은 Entra ID Protection의 위험 수준을 평가합니다. Purview IRM 또는 Defender 경고를 조사할 때는 해당 경고와 Entra 위험 보고서에 표시된 신호를 대조합니다. [Microsoft Learn · 위험한 에이전트와 위험 신호](https://learn.microsoft.com/ko-kr/entra/id-protection/concept-risky-agents)

## <span class="step-kicker">Step 2</span> 대상 리소스에 위험 기반 정책 만들기
{: #step-2}

### 1. 새 정책과 에이전트 할당 지정

**Entra ID → 조건부 액세스 → 정책 → 새 정책**을 열고 대상과 목적을 나타내는 이름을 입력하세요.

{% include figure.html file="slide-39.png" caption="조건부 액세스 정책 만들기를 여는 위치" %}

**할당 → 사용자 또는 에이전트 → 에이전트**에서 에이전트 신원 선택을 열고 테스트 **Agent ID** 한 개를 지정하세요. 사용자에게 적용되는 정책은 실습 2-4에서 확인할 수 있습니다.

{% include figure.html file="slide-40.png" caption="정책 할당에서 에이전트와 대상 Agent ID를 선택하는 화면" %}

### 2. 실제 호출되는 클라우드 리소스 선택

**대상 리소스 → 포함 → 리소스 선택**에서 Step 1에서 확인한 앱 또는 API 리소스를 고르세요. 해당 커넥터가 실제로 요청하는 리소스와 정책에 포함된 리소스가 일치해야 그 인증을 평가할 수 있습니다. [Microsoft Learn · 에이전트 대상 선택과 조건](https://learn.microsoft.com/ko-kr/entra/identity/conditional-access/howto-target-agent-identities)

{% include figure.html file="slide-41.png" caption="에이전트가 요청하는 대상 리소스를 선택하는 화면" %}

### 3. 위험 조건, 차단과 정책 사용 상태 지정

**조건 → 에이전트 위험 → 구성: 예 → 높음**을 선택합니다. 정책에 네트워크나 위치를 추가할 때는 실습 호출에 적용되는 조건인지 검토하세요. 에이전트가 사용하는 인증 방식에 따라 사용할 수 있는 조건이 다르므로, 사용자 계정에 적용하는 디바이스 조건을 그대로 적용하기 전에 지원 여부를 확인합니다. 에이전트가 자체 신원으로 인증한 요청과 사용자를 대신해 인증한 요청은 로그에서 다른 신원으로 표시될 수 있습니다. [Microsoft Learn · 에이전트 조건부 액세스의 적용 범위](https://learn.microsoft.com/ko-kr/entra/identity/conditional-access/agent-id)

{% include figure.html file="slide-42.png" caption="실제 접근 요청을 평가할 조건을 설정하는 화면" %}

**액세스 제어 → 허용 → 액세스 차단**을 선택하세요. 위험 조건이 충족된 자체 신원 요청을 막는 조치입니다.

{% include figure.html file="slide-43.png" caption="조건과 일치할 때 적용할 액세스 제어" %}

Agent ID, 대상 리소스, 위험 조건과 차단 동작을 확인한 뒤 **정책 사용 → 보고서 전용 → 만들기**를 선택하세요. 보고서 전용에서는 예상 결과가 로그인 로그에 기록됩니다. 실습 에이전트의 위험 수준이 낮거나 위험 조건을 선택할 수 없다면 아래 모의 인증 기록을 사용하세요.

{% include figure.html file="slide-44.png" caption="정책 적용 모드를 보고서 전용으로 지정하는 위치" %}

## <span class="step-kicker">Step 3</span> Teams 호출과 Entra 정책 평가 대조
{: #step-3}

1. Teams에서 실습 에이전트를 열고 Step 1에서 확인한 도구를 실행하세요. 에이전트 이름, Agent ID, 리소스와 호출 시각을 기록합니다.
2. **Entra ID → 모니터링 및 상태 → 로그인 로그**에서 **에이전트 로그인** 또는 **서비스 주체 로그인**을 확인하세요. 같은 Agent ID, 리소스, 시각의 이벤트를 찾습니다.
3. 이벤트 상세의 **보고서 전용** 또는 **조건부 액세스** 탭에서 정책 이름과 평가 결과를 대조하세요. 보고서 전용의 **실패**는 정책이 켜진 경우 차단할 요청이었다는 의미입니다. 정상 호출만으로 위험 수준이 높아지지 않을 수 있으므로 높은 위험 상태의 사전 기록이나 아래 모의 기록을 비교하세요.

{% include figure.html file="slide-45.png" caption="Teams에서 정책을 확인할 에이전트와 도구를 실행" %}

{% include figure.html file="slide-46.png" caption="Entra 로그인 로그에서 에이전트 또는 서비스 주체 이벤트를 선택" %}

{% include figure.html file="slide-47.png" caption="로그 상세에서 정책과 에이전트 신원, 리소스의 평가 결과를 대조" %}

| 모의 인증 기록 | 보고서 전용 결과 |
| --- | --- |
| 대상 에이전트 · 대상 리소스 · Entra 위험 높음 | 실패 · 켜면 차단되는 요청 |
| 대상 에이전트 · 대상 리소스 · Entra 위험 낮음 | 적용되지 않음 · 위험 조건 불충족 |
| 대상 에이전트 · 다른 리소스 · Entra 위험 높음 | 적용되지 않음 · 리소스 범위 밖 |

[Microsoft Learn · 고위험 에이전트 신원 차단](https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-autonomous-agents#block-high-risk-agent-identities) · [다음 실습 · 에이전트 런타임 보호]({{ '/labs/security/runtime-protection/' | relative_url }})
