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

## <span class="step-kicker">Step 4</span> 모든 에이전트의 레지스트리에서 상세 확인하기
{: #step-4}

왼쪽 메뉴에서 **에이전트 → 모든 에이전트**를 열고 **레지스트리** 탭을 선택하세요. 이 화면에서 조직에 등록된 에이전트의 상태와 사용 현황을 한 행씩 확인할 수 있습니다.

{% include figure.html file="workshop-agent-registry.png" caption="왼쪽의 모든 에이전트 메뉴에서 레지스트리 탭을 여는 위치" credit="workshop" %}

| 화면에서 볼 곳 | 확인할 내용 |
| --- | --- |
| **요약 카드** | **합계**는 등록된 에이전트 수입니다. **위험한 상태**와 **소유자 없음**에서 관리가 필요한 항목을 찾으세요. |
| **검색 및 필터** | 검색창에 에이전트 이름을 입력하세요. **상태**, **게시자 유형**, **플랫폼**, **채널**로 범위를 좁힐 수 있습니다. **플랫폼 → Copilot Studio**를 선택하고 어떤 항목이 남는지 확인하세요. |
| **상태·플랫폼·위험** | **초안 작성**, **사용 가능**처럼 에이전트의 현재 상태를 확인하세요. **플랫폼**은 제작 위치를, **위험**은 목록에 표시된 위험 신호를 보여줍니다. |
| **활성 사용자·총 세션 수** | **활성 사용자**는 해당 에이전트를 사용한 사람 수이고, **총 세션 수**는 집계된 사용 세션 수입니다. 캡처에서 **활성 사용자 1명, 총 세션 수 4회**인 행을 찾아 두 열을 비교해 보세요. |

1. 3단계에서 고른 이름으로 검색하세요. 실습 환경에 해당 에이전트가 없으면 목록의 기존 에이전트 하나를 선택하세요. 필터가 검색을 제한하면 해당 필터를 해제하세요.
2. 에이전트 이름을 눌러 상세 화면을 여세요. **소유자**, **Entra Agent ID**, **데이터 및 도구**에서 운영 담당자, 신원 식별값, 연결된 지식 원본과 도구가 표시되는 위치를 확인하세요.

{% include figure.html file="slide-28.png" caption="에이전트 상세에서 소유자와 Entra Agent ID를 확인하는 위치" %}

## <span class="step-kicker">Step 5</span> 요청과 로컬 에이전트 살펴보기
{: #step-5}

**에이전트 → 모든 에이전트** 화면에서 **요청**과 **로컬 에이전트** 탭을 차례로 여세요. 아래 캡처의 빨간 테두리에 두 탭이 표시되어 있습니다.

{% include figure.html file="workshop-agent-registry-requests-local.png" caption="모든 에이전트 화면의 요청 탭과 로컬 에이전트 탭" credit="workshop" %}

### 요청

조직에 게시해 달라고 제출한 에이전트를 관리자가 검토하는 곳입니다. 목록의 **이름**, **상태**, **요청 유형**, **소유자**, **플랫폼**을 확인하세요. 요청이 있으면 하나를 열어 상세를 살펴보세요. 화면에 **보류 중인 에이전트 요청 없음**이 표시되면 아래 예시에서 이름과 상태가 표시되는 위치를 확인하세요. 실제 게시 승인과 파일럿 대상 지정은 [요청 심사와 파일럿 승인 실습]({{ '/labs/publish/1-6/' | relative_url }})에서 진행합니다.

{% include figure.html file="slide-19.png" caption="게시 요청이 있을 때 요청 유형과 상태가 표시되는 위치" %}

### 로컬 에이전트

업무용 PC 등 장치에서 발견된 지원 대상 AI 에이전트를 살펴보는 곳입니다. 항목이 표시되면 이름을 열어 어떤 에이전트가 발견됐는지, 장치 정보가 표시되는지 확인하세요. 목록이 비어 있거나 탭이 표시되지 않으면 아래 Microsoft Learn의 탐지 화면을 참고하세요. 로컬 탐지에는 Microsoft Defender for Endpoint에 등록된 장치와 지원되는 에이전트가 필요합니다. 자세한 화면은 [업무용 PC의 로컬 에이전트 선택 데모]({{ '/labs/protection/3-2/' | relative_url }}#local-agent-demo)에서 이어서 살펴봅니다.

## <span class="step-kicker">Step 6</span> Agent Map에서 에이전트 찾기
{: #step-6}

왼쪽 메뉴에서 **에이전트 → Agent map**을 눌러 **에이전트 맵**을 여세요. 지도에 표시된 원은 에이전트 묶음입니다. 예시의 **Copilot Studio (9)**는 해당 묶음에 에이전트가 9개 있다는 뜻입니다.

{% include figure.html file="workshop-agent-visual-map.png" caption="에이전트 맵의 플랫폼별 묶음, 검색 및 필터, 확대·축소 도구" credit="workshop" %}

1. 왼쪽 필터의 **클러스터 기준**에서 **플랫폼**을 선택하고 **Copilot Studio**, **Foundry** 등 표시되는 묶음을 비교하세요. 태그가 지정된 환경에서는 **태그**로 바꿔 묶음이 어떻게 달라지는지 살펴보세요.
2. **Copilot Studio** 묶음을 눌러 개별 에이전트를 찾으세요. 이름을 알고 있다면 왼쪽 검색창을 사용하고, **상태**, **게시자 유형**, **플랫폼**, **채널** 등의 필터로 범위를 좁히세요. 지도가 작게 보이면 상단의 **+ / −**로 확대하거나 축소하세요.
3. 지도에서 에이전트 하나를 선택해 상세 정보를 살펴보세요. 연결이 표시되면 어떤 항목과 연결되어 있는지 확인하세요. 실습 환경에서 맵을 열 수 없으면 위 화면에서 묶음과 필터의 위치를 확인하세요.

## <span class="step-kicker">Step 7</span> 섀도 AI에서 미관리 AI 도구 확인하기
{: #step-7}

**섀도 AI**는 조직의 승인이나 관리 범위 밖에서 업무에 쓰이는 AI 앱과 에이전트를 말합니다. 예를 들어 직원이 회사에서 검토하지 않은 데스크톱 AI 앱에 내부 문서를 입력하면, 관리자가 사용 경로나 데이터 노출 여부를 파악하기 어려울 수 있습니다.

왼쪽 메뉴에서 **에이전트 → 섀도 AI**를 선택하세요. 이 화면에서는 조직의 장치에서 지원 대상 AI 앱이나 에이전트가 발견됐는지 확인합니다.

{% include figure.html file="workshop-agent-shadow-ai.png" caption="섀도 AI 화면의 검색창, 감지 상태별 건수, 게시자와 인스턴스 열" credit="workshop" %}

1. **섀도 AI 검색**에 예시로 **OpenClaw**를 입력하고, 해당 행의 **상태**, **게시자**, **인스턴스**를 확인하세요.
2. 상단의 **감지됨**과 **감지되지 않음**을 비교하세요. 캡처의 **감지됨 0**은 현재 이 화면에 기록된 탐지가 없다는 뜻입니다. **감지되지 않음 20**은 감지 대상 목록에서 탐지 기록이 없는 유형이 20개라는 뜻입니다.
3. 감지된 항목이 있으면 상세를 열어 **검색된 디바이스**를 확인하세요. 메뉴나 결과가 보이지 않으면 위 캡처에서 각 항목의 위치를 확인하세요.

섀도 AI는 미리 보기 기능입니다. 실제 탐지 결과는 Frontier 참여 여부와 Microsoft Defender for Endpoint가 설정된 장치 등 실습 환경에 따라 달라집니다.

## <span class="step-kicker">Step 8</span> 도구 레지스트리와 도구 요청 살펴보기
{: #step-8}

왼쪽 메뉴에서 **에이전트 → 도구 → 레지스트리**를 여세요. 에이전트가 SharePoint 파일 정보를 조회하거나 다른 서비스에 작업을 요청할 때 사용하는 도구를 확인하는 화면입니다.

{% include figure.html file="workshop-agent-tools-registry.png" caption="도구 레지스트리의 유형 카드, 검색과 필터, 요청(미리 보기) 탭" credit="workshop" %}

| 확인할 항목 | 어떤 용도로 쓰이나요? |
| --- | --- |
| **플러그인** | 에이전트에 기능을 추가하는 설치 패키지입니다. 기술이나 MCP 서버 같은 구성 요소를 묶어 제공할 수 있습니다. |
| **기술** | 에이전트가 특정 작업을 반복해서 수행할 때 재사용하는 지침이나 워크플로입니다. |
| **MCP 서버** | 에이전트가 호출할 수 있는 도구와 리소스를 표준 방식으로 제공합니다. 한 서버가 여러 도구를 제공할 수 있습니다. |
| **커넥터** | SharePoint 같은 서비스나 데이터 원본에 연결합니다. 이 화면에서 커넥터 사용 현황을 보고, 커넥터 정책은 Power Platform 관리 센터에서 설정합니다. |

1. 유형 카드에서 **MCP 서버**를 선택하고 화면에 있는 항목 하나의 **이름**, **상태**, **게시자**를 확인하세요. 검색창과 **상태**, **게시자** 필터의 위치도 찾아보세요.
2. **요청(미리 보기)** 탭을 여세요. 이곳에서 관리자는 **플러그인 사용 요청**이나 **새 MCP 서버 등록 요청**을 검토합니다. MCP 서버 요청이 있으면 **서버 이름**, **게시자**, **요청자**, **요청일**과 제공할 도구를 살펴보세요. 목록이 비어 있으면 탭 위치를 확인한 뒤 다음 단계로 넘어가세요.
3. **모든 에이전트 → 요청**에서는 에이전트의 게시를 검토합니다. **도구 → 요청(미리 보기)**에서는 에이전트가 사용할 도구를 검토합니다. MCP 서버는 등록 승인 뒤 필요한 Microsoft Entra 권한에 동의해야 제작 화면에서 사용할 수 있습니다. 승인 판단과 도구 권한 확인은 [MCP 서버 등록 요청 심사 실습]({{ '/labs/protection/3-2/' | relative_url }})에서 진행합니다.

## <span class="step-kicker">Step 9</span> 에이전트 설정에서 조직 정책 살펴보기
{: #step-9}

왼쪽 메뉴에서 **에이전트 → 설정**을 선택하세요. **에이전트 설정**에서 조직의 공유 및 액세스 범위, 여러 에이전트에 적용할 관리 규칙, 외부 플랫폼 연결 등을 확인할 수 있습니다.

{% include figure.html file="workshop-agent-settings.png" caption="Microsoft 365 관리 센터의 에이전트 설정 목록" credit="workshop" %}

| 확인할 설정 | 어떤 때 사용하나요? |
| --- | --- |
| **공유** | Microsoft 365 Copilot의 에이전트 작성기로 만든 에이전트를 조직 안에서 누가 어떤 방식으로 공유할 수 있는지 정합니다. |
| **사용자 액세스** | 에이전트와 플러그인을 사용할 수 있는 사용자 또는 그룹 범위를 정합니다. |
| **에이전트 및 플러그인 액세스** | Microsoft, 내 조직, 외부 게시자가 만든 에이전트와 플러그인 중 조직에 허용할 범주를 정합니다. |
| **에이전트 관리 규칙** | 조건에 맞는 에이전트에 작업을 일괄 적용합니다. 예를 들어 에이전트 작성기로 만든 에이전트의 소유자가 퇴사하면 이전 소유자의 관리자에게 재할당할 대상을 확인할 수 있습니다. |
| **정책 템플릿** | 에이전트에 적용할 보안 정책과 제어를 미리 묶어 반복해서 사용합니다. |
| **게이트웨이** | 게이트웨이 플랫폼을 통해 에이전트와 도구를 등록하고 관리합니다. |
| **연결된 플랫폼** | 외부 에이전트 플랫폼이나 도구 카탈로그를 연결하고 동기화할 정보를 확인합니다. |
| **에이전트 활동 동기화** | 선택한 에이전트의 추적 정보를 지정한 Application Insights 리소스로 보냅니다. |
| **에이전트 피드백 공유** | 사용자가 남긴 평가와 의견을 에이전트 개발자에게 전달할 범위를 정합니다. |
| **태그** | 부서나 업무 용도 등으로 에이전트를 분류하고, 레지스트리나 지도에서 찾기 쉽게 합니다. |
| **AI 가치** | 화면에 표시되는 경우 AI 가치 지표의 사용 여부와 계산에 필요한 입력값을 확인합니다. |

**사용자 액세스**와 **에이전트 및 플러그인 액세스**를 차례로 열어, 어떤 설정에서 **사용할 사람**을 보고 어떤 설정에서 **허용할 게시자 범주**를 보는지 확인하세요. 이어 **에이전트 관리 규칙**에서 소유자 재할당 규칙의 위치를 찾아보세요. 이 단계에서는 현재 설정을 조회합니다.

## <span class="step-kicker">Step 10</span> 어떤 작업을 어느 관리 화면에서 하는지 연결하기
{: #step-10}

- **신원과 접근 권한**은 Microsoft Entra에서, **문서와 민감정보 보호**는 Microsoft Purview에서, **위험 경고와 인시던트 조사**는 Microsoft Defender에서 이어서 다룹니다.
- [실습 2 · 재무 에이전트 만들기]({{ '/labs/publish/1-1/' | relative_url }})부터 사원 역할로 전환해 Copilot Studio에서 내 재무 에이전트를 만드세요.

<details class="references" markdown="1">
<summary>Microsoft Learn</summary>

- [Microsoft Agent 365 개요](https://learn.microsoft.com/ko-kr/microsoft-agent-365/overview)
- [Microsoft 365 관리 센터의 에이전트 개요](https://learn.microsoft.com/ko-kr/microsoft-agent-365/admin/agent-365-overview)
- [Microsoft 365 관리 센터의 에이전트 레지스트리](https://learn.microsoft.com/ko-kr/microsoft-agent-365/admin/agent-registry-overview)
- [Microsoft 365 관리 센터에서 Agent Map 사용](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/agent-map)
- [에이전트 게시 요청 관리](https://learn.microsoft.com/ko-kr/microsoft-365/admin/manage/agent-requests)
- [Defender for Endpoint의 로컬 AI 에이전트 탐지](https://learn.microsoft.com/ko-kr/defender-endpoint/discover-local-ai-agents)
- [Microsoft 365 관리 센터의 섀도 AI](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-shadow-ai)
- [Microsoft 365 관리 센터의 도구 개요](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-tools-overview)
- [Microsoft 365 관리 센터의 에이전트 설정](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-settings)
- [MCP 서버 등록 요청 검토와 승인](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers#review-and-approve-mcp-requests)

</details>
