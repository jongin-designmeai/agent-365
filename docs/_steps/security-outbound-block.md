---
layout: guide
chapter: 3
step: 2
title: 에이전트의 외부 MCP 주소 차단
description: "Finance Insights의 Open-Meteo 호출을 전역 보안 액세스로 차단하고, 트래픽 로그에서 차단 전후와 복구 결과를 확인합니다."
role: "Copilot Studio 에이전트 제작자 · Power Platform 관리자 · 전역 보안 액세스 관리자"
minutes: 20
permalink: /labs/security/outbound-blocking/
---

> **활용 시나리오 · 검토 중인 외부 MCP 주소만 차단하기**
>
> 재무팀이 Finance Insights에 연결한 Open-Meteo 서버를 보안 검토가 끝날 때까지 제한하려고 합니다. 관리자는 Open-Meteo 주소를 차단하고 트래픽 로그에서 적용 결과를 확인한 뒤 연결을 복구합니다.

이 실습은 **Finance Insights가 외부 MCP 서버로 보내는 요청**을 다룹니다. 원격 MCP 서버가 실행 중에 별도로 보내는 외부 요청은 서버 운영 환경에서 관리합니다. 실습에는 Dataverse가 있는 전용 Power Platform 환경과 전역 보안 액세스가 활성화된 교육용 테넌트를 사용하세요. **기본 프로필에 연결한 정책은 테넌트의 해당 전달 트래픽에 적용됩니다.** [Microsoft Learn · Copilot Studio 네트워크 제어](https://learn.microsoft.com/en-us/power-platform/admin/security/secure-web-ai-gateway-agents)

## <span class="step-kicker">Step 1</span> 트래픽 전달과 MCP 연결 준비
{: #step-1}

1. [Power Platform 관리 센터](https://admin.powerplatform.microsoft.com/)에서 **보안 → ID 및 액세스 → 에이전트에 대한 전역 보안 액세스**를 여세요. 기존 **Finance Insights-수강생번호**가 있는 전용 실습 환경을 선택하세요. 정리할 때 되돌릴 수 있도록 현재 전달 설정을 기록하고, 꺼져 있으면 **설정 → 사용**을 켜고 저장하세요.
2. 환경에서 전에 만들었던 사용자 지정 커넥터를 사용하는 경우, 전달 설정을 켠 뒤 해당 커넥터를 편집하고 저장하세요. [Microsoft Learn · 환경별 트래픽 전달과 기존 연결](https://learn.microsoft.com/en-us/power-platform/admin/security/secure-web-ai-gateway-agents#enable-network-controls-for-copilot-studio-agents)
3. [Copilot Studio](https://copilotstudio.microsoft.com/)에서 같은 환경의 **Finance Insights-수강생번호 → 도구 → 도구 추가**를 여세요. 실습 3-1에서 추가한 Open-Meteo가 이미 연결되어 있으면 그대로 사용하세요. 검색 결과에서 찾을 수 없으면 아래 절차로 직접 등록하세요.

{% include figure.html file="slide-84.png" caption="전용 실습 환경에서 에이전트에 대한 전역 보안 액세스를 켜는 위치" %}

### 검색에 나오지 않으면 URL로 직접 등록

**도구 추가 → 새 도구 → Model Context Protocol**을 선택하세요. 아래 이름과 URL을 입력하고, 설명에 도구의 용도를 적으세요. 인증은 **없음(None)**으로 지정한 뒤 **만들기 → 새 연결 → 도구 추가**를 진행합니다. [Microsoft Learn · Copilot Studio에 원격 MCP 직접 연결](https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-existing-server-to-agent)

| 서버 이름 | 서버 URL | 설명 예시 |
| --- | --- | --- |
| Open-Meteo MCP-수강생번호 | `https://open-meteo.caseyjhand.com/mcp` | 지정한 도시의 현재 기온과 앞으로의 날씨를 조회합니다. |

[실습 3-1의 플러그인 상세]({{ '/labs/protection/3-2/' | relative_url }}#step-4)에서는 ZIP에 포함된 MCP를 확인합니다. 여기에서 직접 등록하는 연결은 기존 **Finance Insights**에 도구를 추가하기 위한 것입니다.

## <span class="step-kicker">Step 2</span> 차단 전 Open-Meteo가 동작하는지 확인
{: #step-2}

에이전트를 저장하고 **테스트** 창에서 아래 질문을 보냅니다. **활동 맵**에서 `openmeteo_get_forecast` 호출이 성공했는지 확인하고 시간을 기록하세요.

> Open-Meteo MCP로 서울의 현재 기온을 조회해 줘.

[Entra 관리 센터](https://entra.microsoft.com/)의 **전역 보안 액세스 → 모니터링 → 트래픽 로그**에서 호출 시각과 목적지 `open-meteo.caseyjhand.com`을 찾으세요. 차단 전 트래픽이 확인되어야 이후 차단 결과와 비교할 수 있습니다. 목록에 표시되는 에이전트 이름은 **스키마 이름**일 수 있습니다. [Microsoft Learn · 트래픽 로그 조회](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-view-traffic-logs)

## <span class="step-kicker">Step 3</span> Open-Meteo 목적지만 차단
{: #step-3}

### 웹 콘텐츠 필터링 정책(V1) 만들기

상단에서 **수강생 번호**를 적용하고 아래 정책 이름을 복사하세요.

{% include network-value.html field="open-meteo-block-policy" label="정책 이름" %}

Entra 관리 센터에서 **전역 보안 액세스 → 보안 → 웹 콘텐츠 필터링 정책 → 정책 만들기**를 여세요. **기본** 탭에서 위의 정책 이름을 입력하고, **작업**을 **Block(차단)**으로 선택한 뒤 **다음**을 누르세요.

{% include figure.html file="gsa-open-meteo-policy-basics.png" caption="기본 탭에서 정책 이름과 Block을 지정하는 위치입니다. 캡처의 이름은 예시이며 실습에서는 위에서 복사한 이름을 사용하세요." credit="workshop" %}

**정책 규칙 → 규칙 추가**를 누르세요. 이름은 `open-meteo`, 대상 유형은 **FQDN**, 대상은 **`open-meteo.caseyjhand.com`**을 입력한 뒤 **추가**를 누르세요. FQDN에는 `https://`나 `/mcp`를 넣지 않습니다. 다음 화면에서 설정을 검토한 뒤 정책을 만드세요. [Microsoft Learn · 웹 콘텐츠 필터링 규칙](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-configure-web-content-filtering#create-a-web-content-filtering-policy)

{% include figure.html file="gsa-open-meteo-policy-rule.png" caption="규칙 추가에서 Open-Meteo의 FQDN을 입력하고 추가하는 위치" credit="workshop" %}

**보안 → 보안 프로필 → 기본 프로필(Baseline profile) → 편집 → 정책 연결 → 기존 정책**에서 방금 만든 정책을 추가하고 저장하세요. 이 실습에서 만든 정책 이름을 기록해 두세요. [Microsoft Learn · 기본 프로필에 정책 연결](https://learn.microsoft.com/en-us/power-platform/admin/security/secure-web-ai-gateway-agents#link-policies-to-the-baseline-profile)

## <span class="step-kicker">Step 4</span> 차단 결과를 확인하고 원복
{: #step-4}

변경이 적용되면 같은 테스트 창에서 Step 2의 질문을 다시 보내세요. Open-Meteo가 실패하면 **트래픽 로그**에서 대상 호스트, 차단 동작, 적용 정책을 대조하세요. 에이전트 응답이나 HTTP 오류만으로 차단 원인을 단정하지 말고 같은 시각의 로그를 확인합니다.

| 실행 | 비교할 결과 |
| --- | --- |
| 차단 전 Open-Meteo | 도구 호출 성공 및 트래픽 로그의 허용 기록 |
| 차단 후 Open-Meteo | 도구 호출 실패 및 해당 주소의 차단 기록 |
| 정책 연결 해제 후 Open-Meteo | 새 요청의 도구 호출 성공 및 허용 기록 |

검증이 끝나면 **기본 프로필에서 이 실습용 정책의 연결만 해제하고 저장**하세요. Open-Meteo를 다시 호출해 복구된 것을 확인합니다. 위 표는 기대 결과입니다. 실제 평가 결과는 실습 테넌트의 기록을 기준으로 비교하세요.

## <span class="step-kicker">Step 5</span> 실습 리소스 정리
{: #step-5}

1. **실습용 차단 정책 삭제.** Step 4에서 기본 프로필의 정책 연결을 해제하고 Open-Meteo 호출이 복구된 것을 확인한 뒤, Entra 관리 센터의 **전역 보안 액세스 → 보안 → 웹 콘텐츠 필터링 정책(V1)**에서 Step 3에 만든 본인 수강생 번호의 정책을 삭제하세요. 기본 프로필과 정책 목록에서 해당 이름이 사라졌는지 확인하세요.
2. **Finance Insights에서 실습용 Open-Meteo 도구 제거.** Step 1에서 이 에이전트에 Open-Meteo를 새로 추가했다면 **Copilot Studio → Finance Insights-수강생번호 → 도구 → Open-Meteo 옆 … → 삭제**를 선택하세요. 실습 중 변경한 구성을 게시했다면 제거한 뒤 다시 게시하세요. 실습 시작 전에 연결되어 있던 도구는 그대로 사용하세요. [Microsoft Learn · 에이전트에서 도구 삭제](https://learn.microsoft.com/en-us/microsoft-copilot-studio/copilot-plugins-enable-admin#delete-a-tool-from-your-agent)
3. **직접 등록한 MCP 연결과 커넥터 삭제.** Step 1에서 URL로 직접 등록한 경우, 같은 환경의 [Power Apps](https://make.powerapps.com/)에서 이번 실습용 **연결**과 **사용자 지정 커넥터**를 찾으세요. 다른 에이전트나 앱, 흐름에서 사용하지 않는 것을 확인한 뒤 연결을 먼저 삭제하고, 이어서 **Open-Meteo MCP-수강생번호** 커넥터를 삭제하세요. [Microsoft Learn · 연결 삭제](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/add-manage-connections#update-or-delete-a-connection) · [Microsoft Learn · 사용자 지정 커넥터 삭제](https://learn.microsoft.com/en-us/azure/logic-apps/flow-from-logic-apps#delete-custom-connector-from-power-apps)
4. **환경의 트래픽 전달 설정 복원.** Step 1에서 전달을 새로 켰고 다른 실습이나 에이전트에서 사용할 필요가 없으면, **Power Platform 관리 센터 → 보안 → ID 및 액세스 → 에이전트에 대한 전역 보안 액세스**에서 해당 환경의 설정을 실습 전 상태로 되돌리고 저장하세요.
