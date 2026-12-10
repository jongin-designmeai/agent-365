---
layout: guide
chapter: 3
step: 9
title: 에이전트 리스크 탐지
description: Teams DLP 차단, 커뮤니케이션 규정 준수 검토, 내부 위험 관리 경고와 DSPM을 확인합니다.
role: "Purview 정책 관리자와 검토자 → Teams 테스트 사용자"
minutes: 25
permalink: /labs/security/risk-detection/
---

[Microsoft 원본 5장 · 에이전트 리스크 탐지](https://microsoft.github.io/agent-365-guide/#ch5)

## <span class="step-kicker">Step 1</span> 감사 수집 준비
{: #step-1}

1. [Purview](https://purview.microsoft.com/)의 **감사**에서 검색할 수 있는지 보고, 테스트 계정의 알려진 최근 활동이 조회되는지 확인하세요. 감사 수집이 꺼져 있으면 강사가 실습 테넌트에서 활성화하고 수집을 확인합니다.
2. 테스트 계정, Copilot Studio 게시본, 메시지를 보낼 실습 채팅과 검토자 계정을 정하세요. 결과를 연결할 수 있도록 테스트 시각과 정책 이름을 기록하세요.

## <span class="step-kicker">Step 2</span> Teams DLP로 메시지 제한과 경고 확인
{: #step-2}

1. **데이터 손실 방지 → 정책 → 정책 만들기**에서 사용자 지정 정책을 만들고, 위치는 **Teams 채팅 및 채널 메시지**만 선택합니다. 범위는 교육용 계정이나 그룹에 한정합니다.
2. 고급 규칙에서 **콘텐츠에 중요한 정보 유형 포함 → 신용 카드 번호(Credit Card Number)**를 선택하고, **콘텐츠 제한 → 모든 사용자 차단**과 **일치 시 관리자 경고**를 지정합니다. 테스트 정책을 켜고 사용 가능 상태가 될 때까지 기다리세요.
3. 실습 채팅에 먼저 일반 문장, 다음으로 강사가 제공한 가상 카드 번호가 든 문장을 보내세요. 사용자 화면의 메시지 제한 안내를 확인합니다. **데이터 손실 방지 → 경고**에서 정책 이름, 감지된 정보 유형, 차단 작업과 발생 시각을 대조하세요.

[Microsoft Learn · Teams에 DLP 적용](https://learn.microsoft.com/ko-kr/purview/dlp-microsoft-teams)

## <span class="step-kicker">Step 3</span> 커뮤니케이션 규정 준수에서 상호작용 검토
{: #step-3}

1. **커뮤니케이션 규정 준수 → 정책 → 정책 만들기**에서 AI 에이전트의 부적절한 상호작용을 탐지하는 템플릿을 선택합니다. 가능한 경우 교육용 사용자 범위를 적용하고, 에이전트 소스로 **Microsoft Copilot Studio**, 검토자로 지정된 계정을 선택합니다. 템플릿 이름이 다르면 Microsoft Learn의 안내에서 Copilot Studio 에이전트가 포함되는 옵션을 확인하세요.
2. 강사가 준비한 가상 테스트 상호작용을 실행합니다. 검토자 계정으로 정책의 **보류 중** 항목을 열고, 일치 조건과 표시된 프롬프트·응답을 확인하세요. 어떤 내용이 검토 대상으로 들어왔는지 기록합니다. Teams 메시지 차단은 Step 2에서 별도로 확인합니다.

[Microsoft Learn · 생성형 AI 상호작용 탐지](https://learn.microsoft.com/en-us/purview/communication-compliance-copilot)

## <span class="step-kicker">Step 4</span> 내부 위험 관리와 DSPM에서 신호 연결
{: #step-4}

1. **내부 위험 관리 → 정책**에서 **위험한 에이전트(Risky Agents)** 정책을 엽니다. 서비스가 설정된 테넌트에서는 기본 정책이 제공될 수 있습니다. 감시하는 지표를 확인하고, 실습 테넌트에 별도 구성이 필요한 경우 강사가 지원되는 에이전트 정책을 준비합니다.
2. **경고**에서 실습 에이전트와 시간대가 일치하는 항목을 찾아 해당 활동과 위험 지표를 확인하세요. 같은 시각에 DLP 또는 커뮤니케이션 규정 준수 결과가 있다면 에이전트와 활동을 대조합니다. 시각이 비슷한 것만으로 서로 연결된 경고라고 결론 내리지 마세요.
3. **DSPM → 검색(Discover) → 앱 및 에이전트**에서 같은 에이전트의 보호 상태와 위험 표시를 확인합니다. 사용할 수 있는 상호작용 보고서도 열어 정책 일치나 위험 활동의 범위를 비교하세요.
4. 정책이 전파 중이거나 경고가 없다면 아래 모의 기록으로 각 기능이 확인해 주는 결과를 읽으세요.

| 모의 기록 | 관찰 결과 |
| --- | --- |
| Teams DLP · 10:04 | 가상 카드 번호가 든 메시지 제한, DLP 경고 생성 |
| 커뮤니케이션 규정 준수 · 10:08 | 에이전트 상호작용 1건이 검토자 대기열에 등록됨 |
| 내부 위험 관리 · 10:14 | 에이전트의 민감한 응답 활동과 위험 지표가 표시됨 |
| DSPM · 10:20 | 같은 에이전트의 보호 상태와 위험 상호작용이 표시됨 |

[Microsoft Learn · 내부 위험 관리의 에이전트 모니터링](https://learn.microsoft.com/en-us/purview/insider-risk-management-monitoring-agents) · [Microsoft Learn · Copilot Studio의 Purview 보호](https://learn.microsoft.com/en-us/purview/ai-copilot-studio)
