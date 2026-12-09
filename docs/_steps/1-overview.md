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

왼쪽 메뉴의 **에이전트 → 개요**로 돌아가 아래 카드의 숫자와 연결된 메뉴를 확인하세요. 표시되는 카드와 수치는 실습 테넌트에 따라 달라질 수 있습니다.

| 확인할 항목 | 화면에서 읽을 내용 |
| --- | --- |
| **에이전트 레지스트리(Agent registry)** | 조직에 등록된 전체 에이전트 수를 확인하고, Step 1에서 연 목록이 어디에 연결되는지 확인하세요. |
| **Active users** | 표시된 기간에 에이전트와 상호작용한 사용자 수를 보여줍니다. 개요에서 집계 기간을 함께 확인하세요. |
| **Agents at risk** | 위험 신호가 표시된 에이전트를 찾는 출발점입니다. 항목이 있으면 **Manage agent risks**를 선택해 위험 필터가 적용된 목록을 확인하세요. |
| **Agents without owners** | 담당자가 지정되지 않은 에이전트를 찾는 항목입니다. 상세 목록으로 들어가는 위치를 확인하세요. |

## <span class="step-kicker">Step 3</span> 기존 에이전트와 게시 요청을 찾는 곳 구분하기
{: #step-3}

1. **Agents → All agents → Registry**를 여세요. 강사가 안내한 기존 에이전트가 있으면 검색하세요. 지정된 예제가 없으면 목록에서 열 수 있는 항목 하나를 선택하세요.
2. 상세에서 **Owner(소유자)**와 **Entra Agent ID**가 표시되는 위치를 확인하세요. **Data & Tools(데이터 및 도구)** 탭에서는 연결된 지식 원본과 도구가 표시되는 위치를 찾으세요. 항목이 비어 있으면 화면 예시와 비교하세요.
3. **All agents → Requests(요청)**를 열어 요청 이름과 상태가 표시되는 열을 찾으세요. 목록이 비어 있으면 아래 캡처로 화면을 확인하세요. 이 단계에서는 요청 목록을 조회합니다.

{% include figure.html file="slide-27.png" caption="조직에 등록된 에이전트를 찾는 Registry 목록" %}
{% include figure.html file="slide-28.png" caption="에이전트 상세에서 소유자와 Entra Agent ID를 확인하는 위치" %}

{% include figure.html file="slide-19.png" caption="게시 요청 유형과 상태를 확인하는 Requests 목록" %}

## <span class="step-kicker">Step 4</span> 어떤 작업을 어느 관리 화면에서 하는지 연결하기
{: #step-4}

- **Agent Map**을 열 수 있다면 에이전트가 플랫폼별로 어떻게 배치되는지 확인하세요. 아래 캡처로도 살펴볼 수 있습니다.
- **신원과 접근 권한**은 Microsoft Entra에서, **문서와 민감정보 보호**는 Microsoft Purview에서, **위험 경고와 인시던트 조사**는 Microsoft Defender에서 이어서 다룹니다.
- [실습 2 · 재무 에이전트 만들기]({{ '/labs/publish/1-1/' | relative_url }})부터 사원 역할로 전환해 Copilot Studio에서 내 재무 에이전트를 만드세요.

{% include figure.html file="agent-map.png" caption="플랫폼별 에이전트와 연결 관계를 보는 Agent Map" %}

<details class="references" markdown="1">
<summary>Microsoft Learn</summary>

- [Microsoft Agent 365 개요](https://learn.microsoft.com/ko-kr/microsoft-agent-365/overview)
- [Microsoft 365 관리 센터의 에이전트 개요](https://learn.microsoft.com/ko-kr/microsoft-agent-365/admin/agent-365-overview)

</details>
