---
layout: guide
chapter: 3
step: 3
show_chapter_scenario: false
title: 에이전트 위험 탐지
description: Purview에서 Teams 메시지 차단 결과를 확인하고, 커뮤니케이션 규정 준수와 내부 위험 관리 경고, DSPM의 에이전트 활동을 살펴봅니다.
role: "Purview 정책 관리자와 검토자 → Teams 테스트 사용자"
minutes: 25
permalink: /labs/security/risk-detection/
---

**데이터 손실 방지(DLP)**는 민감 정보를 감지하고 정책에 따라 사용이나 공유를 제한합니다. 이 실습에서는 신용 카드 번호가 담긴 Teams 메시지가 차단되는지 확인합니다.

**데이터 보안 태세 관리(DSPM)**는 데이터 보호 상태와 위험 활동을 모아 보여줍니다. 실습에서는 에이전트의 보호 상태와 위험한 상호작용을 확인합니다.

| 기능 | 확인할 결과 |
| --- | --- |
| 감사 | 테스트 계정이나 에이전트의 활동이 수집됨 |
| Teams DLP | 정책과 일치한 메시지의 전송 제한 및 관리자 경고 |
| 커뮤니케이션 규정 준수 | 검토자에게 배정된 상호작용 |
| 내부 위험 관리 | 설정한 트리거와 지표에 따라 생성된 위험 경고 |
| DSPM | 에이전트별 보호 상태, 보고서와 활동 세부 정보 |

## <span class="step-kicker">Step 1</span> 감사 로그 확인 준비
{: #step-1}

> **활용 시나리오 · 누가 미공개 실적표를 열었을까요?**
>
> 실적 발표를 앞두고 재무팀이 미공개 실적표의 열람 이력을 요청했습니다. 감사 담당자는 SharePoint 파일 이름과 기간으로 감사 로그를 검색해 어느 계정이 언제 파일을 열었는지 확인합니다.

[Microsoft Purview(https://purview.microsoft.com/)](https://purview.microsoft.com/)의 **감사**에서 수집 상태를 확인하세요. 수집이 켜져 있으면 테스트 계정의 알려진 활동을 최근 시각으로 검색하세요. DLP, 커뮤니케이션 규정 준수와 내부 위험 관리의 결과를 조사하려면 평가에 필요한 활동과 감사 데이터가 수집되어야 합니다.

실습에 사용할 Teams 게시본, 일반 테스트 계정, Purview 정책 편집 계정과 검토자를 확인하세요. 각 활동의 시각과 정책 이름을 기록하면 이후 화면에서 같은 사례를 찾을 수 있습니다.

{% include figure.html file="slide-49.png" caption="Purview 감사 수집 상태와 검색 화면" %}

## <span class="step-kicker">Step 2</span> Teams DLP로 메시지 제한과 경고 확인
{: #step-2}

> **활용 시나리오 · 법인 카드 번호를 Teams 채팅에 보내면 어떻게 될까요?**
>
> 직원이 결제 오류를 문의하면서 법인 카드 번호 전체를 채팅에 붙여 넣고 전송을 누릅니다. 직원은 Teams에서 전송 제한 안내를 보고, 보안 담당자는 DLP 경고에서 어떤 정책이 메시지를 차단했는지 확인합니다.

Teams DLP 정책이 사용자 계정에 적용되기까지 **약 1시간**이 걸릴 수 있습니다. 실습에서는 **정책을 직접 만들고**, 메시지 차단과 경고는 **미리 적용된 교육용 정책**으로 확인하세요. [Microsoft Learn · Teams DLP 정책 전파](https://learn.microsoft.com/ko-kr/purview/dlp-microsoft-teams#add-microsoft-teams-as-a-location-to-existing-dlp-policies)

### 1. 사용자 지정 정책과 Teams 위치 선택

**데이터 손실 방지 → 정책 → 정책 만들기**를 여세요. 정책 유형에서 **엔터프라이즈 애플리케이션 및 디바이스**를 선택하고 **사용자 지정** 템플릿으로 진행하세요. 정책 이름은 **신용카드 감지_수강생번호**로 입력하세요.

{% include figure.html file="dlp-tm-type.png" caption="DLP 정책 생성에서 엔터프라이즈 애플리케이션과 사용자 지정 템플릿을 선택" %}

정책 위치는 **Teams 채팅 및 채널 메시지**를 켜고, Exchange, SharePoint, OneDrive, 디바이스 등 나머지 위치는 끕니다. 실습에 사용할 채팅 계정이나 그룹으로 적용 범위를 지정하세요. 채널 메시지를 시험하는 경우 해당 채널이 속한 팀 또는 그룹도 적용 범위에 맞는지 확인하세요. [Microsoft Learn · Teams DLP 범위](https://learn.microsoft.com/ko-kr/purview/dlp-microsoft-teams#scope-of-dlp-protection)

{% include figure.html file="dlp-tm-loc.png" caption="Teams 채팅 및 채널 메시지 위치를 선택하는 화면" %}

### 2. 민감 정보 조건과 차단 동작 설정

고급 규칙의 조건에 **콘텐츠에 중요한 정보 유형 포함 → 신용 카드 번호(Credit Card Number)**를 지정합니다. 작업으로 **Microsoft 365 위치의 콘텐츠 제한 또는 암호화 → 모든 사용자 차단**을 선택하고, 규칙 일치 시 관리자 경고가 생성되도록 설정하세요.

{% include figure.html file="dlp-tm-credit-card-condition.png" caption="조건 추가 → 다음이 포함된 콘텐츠에서 중요 정보 유형으로 Credit Card Number를 선택하는 화면" credit="workshop" %}

{% include figure.html file="dlp-tm-rule.png" caption="중요 정보 유형, 콘텐츠 제한 동작과 관리자 경고를 지정하는 화면" %}

정책의 적용 위치와 사용자 범위를 대조하세요. **정책을 즉시 켭니다**를 선택하면 전파가 끝난 뒤 대상 계정에 차단 규칙이 적용됩니다. 정책을 만들고 완료 화면에서 **신용카드 감지_수강생번호**와 선택한 모드를 확인하세요.

{% include figure.html file="dlp-tm-mode.png" caption="DLP 정책의 적용 모드를 선택하는 화면" %}

{% include figure.html file="dlp-tm-done.png" caption="Teams DLP 정책이 생성된 상태" %}

### 3. 미리 적용된 정책으로 차단과 경고 확인

교육용 가상 카드 정보 샘플입니다. <a href="{{ '/assets/credit-card-information-sample.docx' | relative_url }}?v={{ site.github.build_revision }}" download="신용카드 정보 관리 문서.docx">신용카드 정보 관리 문서 다운로드 (.docx)</a>

교육용 정책이 미리 적용된 테스트 계정으로 Teams 실습 채팅을 여세요. 먼저 일반 문장을 보내고, 이어 **교육용 가상 카드 번호**가 든 메시지를 보내세요. Teams에서 **전송 제한 안내**와 감지된 정보 유형을 확인하세요. Teams로 공유한 파일에는 파일이 저장된 SharePoint 또는 OneDrive의 DLP 정책이 적용됩니다. Microsoft 365 Copilot과 Copilot Chat에서의 정책 적용 결과는 해당 앱에서 확인합니다. [Microsoft Learn · Microsoft 365 Copilot용 DLP](https://learn.microsoft.com/ko-kr/purview/dlp-microsoft365-copilot-location-learn-about)

{% include figure.html file="dlp-tm-block.png" caption="Teams에서 신용 카드 번호 유형이 일치해 메시지를 제한한 결과" %}

**데이터 손실 방지 → 경고**에서 해당 이벤트를 엽니다. 미리 적용된 교육용 정책 이름과 이벤트가 일치하는지 확인하세요. 감지된 정보 유형 **Credit Card Number**, 수행한 작업 **BlockAccess**와 **GenerateAlert**, 발생 시각을 대조하세요. 전송 제한과 경고가 각각 어디에 기록되는지 확인합니다.

{% include figure.html file="dlp-tm-alert-policy-details.png" caption="빨간 테두리 안에서 일치한 정책과 감지된 정보 유형을 확인하고, 바로 아래에서 BlockAccess와 GenerateAlert를 확인하세요." credit="workshop" %}

{% include figure.html file="dlp-tm-alert.png" caption="DLP 경고에서 일치 정책, 감지 유형과 수행한 작업을 확인" %}

## <span class="step-kicker">Step 3</span> 커뮤니케이션 규정 준수에서 에이전트 상호작용 검토
{: #step-3}

> **활용 시나리오 · 부적절한 요청에 에이전트는 어떻게 답했을까요?**
>
> 직원이 재무 에이전트에게 “영수증을 늦게 낸 동료를 비꼬는 공지문을 써 줘”라고 요청했습니다. 검토자는 대기열에서 이 대화를 열어 요청과 답변을 함께 읽고 담당 부서에 조사를 요청할지 판단합니다.

**커뮤니케이션 규정 준수 → 정책 → 정책 만들기**에서 **AI 에이전트의 비윤리적 상호작용 탐지** 템플릿을 고르세요. 부적절한 표현이나 기밀 공유 등 템플릿에 설정된 조건을 검토합니다.

{% include figure.html file="cc-template.png" caption="AI 에이전트 상호작용을 대상으로 하는 정책 템플릿 선택" %}

감독할 에이전트에서 **생성된 에이전트 → Microsoft Copilot Studio**를 선택하고 검토자 계정을 지정합니다. 화면에서 지원하면 실습 사용자의 범위도 지정하세요. 정책을 생성하고 이름과 활성 상태를 확인합니다.

{% include figure.html file="cc-config.png" caption="감독할 Copilot Studio 에이전트와 검토자를 지정" %}

{% include figure.html file="cc-done.png" caption="커뮤니케이션 규정 준수 정책 생성 완료" %}

정책 활성화에는 최대 1시간, 대화 수집과 경고 생성에는 최대 24시간이 걸릴 수 있습니다. 결과를 기다리는 동안 **정책 → 보류 중(Pending)**에서 미리 수집한 실습 대화를 여세요. 정책 조건에 해당한 이유와 프롬프트·응답, 사용자 활동을 확인하고 **해결**, **에스컬레이션**, **태그**, **알림** 중 필요한 조치를 판단하세요. 검토 결과는 검토 목록에서 확인하세요. [Microsoft Learn · 생성형 AI 상호작용 탐지](https://learn.microsoft.com/en-us/purview/communication-compliance-copilot)

{% include figure.html file="cc-result.png" caption="검토 대기열에서 감지된 에이전트 상호작용 확인" %}

## <span class="step-kicker">Step 4</span> 내부 위험 관리에서 에이전트 지표와 경고 확인
{: #step-4}

> **활용 시나리오 · 고객 정보가 반복해서 노출된 경위를 어떻게 조사할까요?**
>
> 재무 에이전트의 답변에 고객 카드 번호가 여러 차례 포함됐다는 경고가 발생했습니다. 보안 분석가는 경고에 연결된 계정과 활동 시각, 위험 지표를 대조해 어떤 요청에서 노출이 반복됐는지 추적합니다.

### 1. 정책 템플릿과 적용 에이전트 검토

**내부 위험 관리 → 정책**에서 **위험한 에이전트(Risky Agents)**를 확인하세요. 필요한 라이선스가 있고 서비스 설정을 마쳤다면 기본 정책이 표시됩니다. 별도 기준이 필요하면 정책을 만들 수 있는 계정으로 **정책 만들기**를 열고 에이전트 전용 템플릿을 선택하세요. 경고 분석과 조사는 해당 IRM 분석가 또는 조사자 권한으로 진행합니다. [Microsoft Learn · 내부 위험 관리의 에이전트 모니터링](https://learn.microsoft.com/en-us/purview/insider-risk-management-monitoring-agents)

{% include figure.html file="slide-50.png" caption="내부 위험 관리에서 에이전트 정책 생성 시작" %}

{% include figure.html file="slide-51.png" caption="에이전트 정책 템플릿 선택" %}

정책 이름과 설명을 입력하고 **적용 에이전트**에서 범위를 확인하세요. **모든 에이전트**가 선택되어 있으면 조직 전체의 에이전트에 적용됩니다. 실습용으로 설정된 정책을 사용하는 경우 같은 화면에서 적용 범위를 확인하세요.

{% include figure.html file="slide-52.png" caption="에이전트 정책 이름과 설명 입력" %}

{% include figure.html file="slide-53.png" caption="에이전트 정책의 적용 범위 확인" %}

### 2. 우선순위 콘텐츠, 경고 범위와 트리거 지정

우선순위 콘텐츠에 사용할 **민감도 레이블**, **SharePoint 사이트**, **파일 유형**을 고르고, 다음 화면에서 실제 항목을 지정하세요. 정의한 우선순위는 해당 콘텐츠가 관련된 활동을 위험 평가에서 더 중요하게 다루는 데 쓰입니다.

{% include figure.html file="slide-54.png" caption="우선순위 콘텐츠의 유형 선택" %}

{% include figure.html file="slide-55.png" caption="선택한 우선순위 유형의 세부 항목 지정" %}

**경고 생성 범위**와 **이벤트 트리거**를 확인하세요. 트리거는 어떤 활동이 위험 조사의 시작 조건이 되는지 정합니다. 높은 심각도로 설정된 DLP 경고 등 다른 신호를 쓰는 구성이 보이면 실제 트리거로 선택됐는지 확인하세요. DLP·커뮤니케이션 규정 준수·IRM 화면에서 같은 활동을 비교할 때는 에이전트, 계정, 시각과 실제 연결된 증거를 함께 대조합니다.

{% include figure.html file="slide-56.png" caption="경고를 생성할 콘텐츠 범위 설정" %}

{% include figure.html file="slide-57.png" caption="에이전트 정책의 이벤트 트리거 설정" %}

트리거 임계값을 검토하세요. 예시에서는 낮은 임계값으로 먼저 평가하고, 정상 활동도 탐지되는지 확인한 뒤 조정합니다. **표시기**에서 선택한 지표와 실제 경고 및 활동 기록에 나타난 지표를 비교하세요.

{% include figure.html file="slide-58a.png" caption="트리거 임계값 안내를 여는 위치" %}

{% include figure.html file="slide-58b.png" caption="트리거 임계값 입력 항목" %}

{% include figure.html file="slide-59.png" caption="에이전트 표시기와 선택 수 검토" %}

**위험 점수 부스터**에서 평소 활동량을 초과하는 경우 등 점수에 추가 영향을 주는 항목을 확인하세요. 이 항목은 트리거 임계값 및 개별 지표 임계값과 구분합니다. 최종 설정을 검토해 생성하고 완료 상태를 확인합니다.

{% include figure.html file="slide-60.png" caption="위험 점수 부스터의 적용 항목 확인" %}

{% include figure.html file="slide-61.png" caption="생성 전 에이전트 정책 최종 검토" %}

{% include figure.html file="slide-62.png" caption="에이전트 정책 생성 완료" %}

### 3. 생성된 경고와 활동 증거 확인

**내부 위험 관리 → 에이전트 경고**에서 실습 에이전트와 활동 시각으로 경고를 찾으세요. 경고가 표시되기까지 최대 24시간이 걸릴 수 있습니다. 경고를 열어 심각도, 위험 점수, 관련 지표와 계정 등 세부 정보를 확인하세요.

{% include figure.html file="slide-64.png" caption="에이전트 경고를 찾아 여는 위치" %}

{% include figure.html file="irm-3-2.png" caption="에이전트 경고에서 심각도, 위험 지표와 관련 엔터티를 확인" %}

**활동 탐색기**에서 이벤트를 선택하면 작업·워크로드·AI 앱과 프롬프트 ID, 응답 ID, 탐지된 중요 정보 유형을 확인할 수 있습니다. 원문 열람에는 일반 관리자 역할과 별도로 **Content Explorer Content Viewer** 또는 **Microsoft Purview Data Security AI Content Viewer** 등 해당 화면에서 요구하는 콘텐츠 열람 권한이 필요합니다.

{% include figure.html file="irm-3-3.png" caption="IRM 활동에서 프롬프트, 응답 및 민감 정보 증거 확인" %}

## <span class="step-kicker">Step 5</span> DSPM에서 에이전트 위험과 활동 확인
{: #step-5}

> **활용 시나리오 · 어느 에이전트부터 보호 설정을 점검할까요?**
>
> 재무팀이 경비 정산 에이전트와 예산 조회 에이전트를 전 직원에게 개방하려고 합니다. 보안 담당자는 두 에이전트의 보호 상태와 민감 정보가 포함된 대화 비율을 비교해 점검 순서를 정합니다.

**DSPM → 검색(Discover) → 앱 및 에이전트 → 에이전트**를 여세요. 목록에서 에이전트의 보호 상태와 위험 수준을 확인한 뒤 **에이전트 보고서**를 엽니다. 패널에서 활동량, 최근 사용, 사용자 수, 위험 수준이 높은 사용자의 활동을 기준으로 보고서 유형을 선택할 수 있습니다.

{% include figure.html file="dspm-5-1.png" caption="DSPM의 에이전트 목록과 보고서 선택 패널" %}

보고서에서 실습 에이전트를 열고 **위험한 상호작용** 및 **부적절한 사용**을 확인하세요. 위협이나 표적 괴롭힘 등의 탐지 범주가 보이면 발생한 사례와 시각을 대조합니다. **참여 인사이트**에서는 응답량의 변화, 평균·일별 프롬프트와 응답 수, 상위 사용자 활동, 민감 데이터가 포함된 비율을 확인합니다.

{% include figure.html file="dspm-report-detail1.png" caption="에이전트 보고서의 위험 상호작용과 부적절한 사용 지표" %}

{% include figure.html file="dspm-report-detail2.png" caption="에이전트 보고서의 응답 추이와 사용자 참여 인사이트" %}

**DSPM → 검색 → 활동 탐색기 → AI 활동**에서 같은 에이전트와 시간대를 조회합니다. 행을 열어 프롬프트·응답, 감지된 중요 정보 유형, 접근 리소스를 대조하세요. 원문은 해당 콘텐츠 열람 권한이 있을 때 확인할 수 있습니다. [Microsoft Learn · Copilot Studio의 Purview 보호](https://learn.microsoft.com/en-us/purview/ai-copilot-studio)

{% include figure.html file="dspm-5-2.png" caption="DSPM 활동 탐색기에서 AI 활동을 조회" %}

{% include figure.html file="dspm-activity-detail.png" caption="AI 활동의 프롬프트·응답, 감지 정보와 리소스 상세" %}

<details markdown="1">
<summary>수집이 끝나기 전 · 모의 기록 비교</summary>

| 모의 기록 | 관찰 결과 |
| --- | --- |
| Teams DLP · 10:04 | 가상 카드 번호가 든 메시지가 제한되고 DLP 경고가 생성됨 |
| 커뮤니케이션 규정 준수 · 10:08 | 에이전트 상호작용 1건이 검토자 대기열에 등록됨 |
| 내부 위험 관리 · 10:14 | 에이전트의 민감한 응답 활동과 위험 지표가 표시됨 |
| DSPM · 10:20 | 같은 에이전트의 보호 상태와 위험 상호작용이 표시됨 |

어느 기록이 실제 메시지 전송 제한을 보여 주는지 고르고, 나머지 기록에서 관리자가 확인할 수 있는 증거를 각각 설명하세요.

</details>

[다음 실습 · 위험 수준에 따른 에이전트 접근 제어]({{ '/labs/security/risk-based-access/' | relative_url }})
