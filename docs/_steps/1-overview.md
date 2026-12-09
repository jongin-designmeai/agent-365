---
layout: guide
chapter: 1
step: 1
title: "Agent 365 개요 살펴보기"
description: "Microsoft 365 관리 센터에서 조직의 에이전트 현황을 보고, 게시 요청·인벤토리·위험 신호가 각각 어디에 있는지 확인합니다."
role: "에이전트 관리자"
minutes: 8
permalink: /labs/publish/overview/
---

## <span class="step-kicker">Step 1</span> Agent 365 개요에서 모든 에이전트 탐색하기
{: #step-1}

1. 에이전트 관리자 역할의 실습 계정으로 {% include admin-center-url.html %}에 로그인하세요. 오른쪽 위 계정 메뉴에서 안내받은 실습 테넌트가 맞는지 확인하세요.
2. 왼쪽 메뉴에서 **Agents(에이전트) → Overview(개요)**를 여세요. **Agents**가 안 보이면 **Show all(모두 표시)**을 펼치세요.
3. **Agent 365 개요**의 **에이전트 레지스트리(Agent registry)** 카드에서 **모든 에이전트 탐색(Explore All agents)**을 누르세요. **모든 에이전트 → 레지스트리**에서 등록된 에이전트 목록이 열리는지 확인하세요.

{% include figure.html file="workshop-agent-overview-explore-all-agents.png" caption="Agent 365 개요의 에이전트 레지스트리 카드에서 모든 에이전트 탐색 선택" credit="workshop" %}

관리 메뉴에 접근할 수 없으면 위 캡처의 빨간 테두리에서 버튼 위치를 확인하세요.

## <span class="step-kicker">Step 2</span> 조직의 에이전트 현황과 조치할 항목 읽기
{: #step-2}

왼쪽 메뉴의 **에이전트 → 개요**로 돌아가세요. 개요 상단에서 등록된 에이전트 수와 실제 사용 현황을 확인한 뒤, 아래 **추천 작업**에서 관리자가 확인할 항목을 살펴보세요. 화면에 표시되는 항목과 수치는 실습 환경에 따라 달라질 수 있습니다.

| 확인할 항목 | 화면에서 읽을 내용 |
| --- | --- |
| **에이전트 레지스트리** | 조직에 등록된 전체 에이전트 수를 확인하세요. **모든 에이전트 탐색**을 누르면 1단계에서 본 목록이 열립니다. |
| **활성 사용자** | 표시된 기간에 에이전트와 상호작용한 사용자 수를 확인하세요. 카드 오른쪽 위의 집계 기간도 함께 보세요. |

{% include figure.html file="workshop-agent-overview-recommended-actions.png" caption="Agent 365 개요의 추천 작업 화면에 표시되는 네 가지 확인 항목" credit="workshop" %}

| 추천 작업에서 확인할 항목 | 화면에서 읽을 내용 |
| --- | --- |
| **에이전트에 대한 보류 중인 요청** | 검토 대기 중인 요청 수를 확인하세요. **요청 관리**를 누르면 요청 목록이 열립니다. |
| **위험한 상태의 에이전트** | 보안 위험이 표시된 에이전트 수를 확인하세요. **에이전트 보기** 버튼이 활성화되어 있으면 상세 목록을 여세요. |
| **소유자가 없는 에이전트** | 담당자가 없는 에이전트 수를 확인하세요. **소유자 할당** 버튼의 위치를 찾아보세요. |
| **예외가 있는 에이전트** | 대화에서 오류가 발생한 에이전트 수를 확인하세요. **세부 정보 보기**에서 해당 항목의 상세를 확인할 수 있습니다. |

## <span class="step-kicker">Step 3</span> 에이전트 분석에서 등록 현황과 사용량 비교하기
{: #step-3}

**에이전트 → 개요**에서 아래로 내려 **에이전트 분석**을 찾으세요. 위쪽 두 차트에서는 에이전트가 어디에서 만들어졌는지, 아래쪽 두 차트에서는 실제 사용이 언제 어느 에이전트에서 발생했는지 살펴봅니다.

{% include figure.html file="workshop-agent-overview-analytics.png" caption="Agent 365 개요의 에이전트 분석 화면에 표시되는 네 가지 차트" credit="workshop" %}

| 확인할 차트 | 화면에서 읽을 내용 |
| --- | --- |
| **작성자별 에이전트** | 등록된 에이전트를 **내 조직**, **외부 파트너**, **Microsoft**로 나눠 보여줍니다. 어느 작성자 유형의 에이전트가 가장 많은지 확인하세요. |
| **에이전트를 빌드하는 데 사용되는 상위 5개 플랫폼** | 에이전트를 만드는 데 쓰인 플랫폼과 에이전트 수를 보여줍니다. 예시 화면에서 **Copilot Studio**, **Microsoft 365 Copilot의 에이전트 작성기**, **Microsoft Foundry**가 어디에 표시되는지 찾으세요. |
| **시간 경과에 따른 활성 사용자** | 표시 기간에 에이전트와 상호작용한 사용자의 추이를 보여줍니다. 그래프에서 사용이 있었던 날짜를 찾으세요. |
| **활성 사용자별 인기 에이전트** | 에이전트별 활성 사용자 수를 비교합니다. 실제 사용이 확인된 에이전트 하나를 골라 다음 단계에서 **레지스트리**의 상세 정보와 대조해 보세요. |

같은 화면에서 **등록된 에이전트 수**와 **실제로 사용한 사람 수**를 각각 찾아보세요. 실습 환경에 사용 기록이 비어 있으면 첨부 화면에서 확인합니다.

## <span class="step-kicker">Step 4</span> 기존 에이전트와 게시 요청을 찾는 곳 구분하기
{: #step-4}

1. **Agents → All agents → Registry**를 여세요. 강사가 안내한 기존 에이전트가 있으면 검색하세요. 지정된 예제가 없으면 목록에서 열 수 있는 항목 하나를 선택하세요.
2. 상세에서 **Owner(소유자)**와 **Entra Agent ID**가 표시되는 위치를 확인하세요. **Data & Tools(데이터 및 도구)** 탭에서는 연결된 지식 원본과 도구가 표시되는 위치를 찾으세요. 항목이 비어 있으면 화면 예시와 비교하세요.
3. **All agents → Requests(요청)**를 열어 요청 이름과 상태가 표시되는 열을 찾으세요. 목록이 비어 있으면 아래 캡처로 화면을 확인하세요. 이 단계에서는 요청 목록을 조회합니다.

{% include figure.html file="slide-27.png" caption="조직에 등록된 에이전트를 찾는 Registry 목록" %}
{% include figure.html file="slide-28.png" caption="에이전트 상세에서 소유자와 Entra Agent ID를 확인하는 위치" %}

{% include figure.html file="slide-19.png" caption="게시 요청 유형과 상태를 확인하는 Requests 목록" %}

## <span class="step-kicker">Step 5</span> 어떤 작업을 어느 관리 화면에서 하는지 연결하기
{: #step-5}

- **Agent Map**을 열 수 있다면 에이전트가 플랫폼별로 어떻게 배치되는지 확인하세요. 아래 캡처로도 살펴볼 수 있습니다.
- **신원과 접근 권한**은 Microsoft Entra에서, **문서와 민감정보 보호**는 Microsoft Purview에서, **위험 경고와 인시던트 조사**는 Microsoft Defender에서 이어서 다룹니다.
- [실습 2 · 재무 에이전트 만들기]({{ '/labs/publish/1-1/' | relative_url }})부터 사원 역할로 전환해 Copilot Studio에서 내 재무 에이전트를 만드세요.

{% include figure.html file="agent-map.png" caption="플랫폼별 에이전트와 연결 관계를 보는 Agent Map" %}

<details class="references" markdown="1">
<summary>Microsoft Learn</summary>

- [Microsoft Agent 365 개요](https://learn.microsoft.com/ko-kr/microsoft-agent-365/overview)
- [Microsoft 365 관리 센터의 에이전트 개요](https://learn.microsoft.com/ko-kr/microsoft-agent-365/admin/agent-365-overview)

</details>
