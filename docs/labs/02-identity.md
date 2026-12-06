---
layout: guide
title: 신원과 조건부 액세스
permalink: /labs/identity/
chapter: 2
time: 1시간
description: 1차시의 Agent ID를 찾아 실습 그룹 역할을 할당하고 Teams에서 같은 도구를 호출해 정책 평가를 읽습니다.
---

## 에이전트 신원과 정책 평가 · 50분

**사용할 계정**　Entra 관리자 → 파일럿 일반 계정(Teams) → Entra 관리자(로그). 1차시 팀 이름과 Agent ID, 팀 카탈로그·실습 보안 그룹 이름을 준비합니다.

**강의·데모 · 13분**　강사와 함께 Agent ID와 Blueprint에서 소유자·스폰서를 찾습니다. 담당자가 퇴사한 사례에서 새 소유자 지정과 자동 재할당 규칙을 봅니다. 샘플 액세스 패키지에서 역할·만료를, 온보딩 정책 템플릿에서 공통 보호 설정을, 조건부 액세스 화면에서 보고서 전용 평가 결과를 각각 확인합니다.

### 1. 같은 에이전트의 신원 찾기 · 5분

[Microsoft Entra 관리 센터](https://entra.microsoft.com/)에서 **Agent identities**를 열고 `Finance Insights-팀번호`를 찾습니다. 1차시 팀 게시본과 대조하고 Entra의 **Object ID**, Blueprint, 소유자와 스폰서를 확인합니다. 다음 작업에서는 이 Object ID를 씁니다.

### 2. 팀 액세스 패키지 만들기 · 10분

1. **ID Governance → Entitlement management → Access packages → New access package**를 엽니다. 이름을 `Finance-Access-팀번호`로 입력하고 준비된 카탈로그를 선택합니다.
2. **Resource roles**에서 팀 실습 보안 그룹을 추가하고 역할을 **Member**로 지정합니다. 다른 팀의 그룹과 이름을 비교합니다.
3. 할당 정책에서 관리자가 에이전트에 직접 할당할 수 있도록 설정하고 강사가 지정한 만료 기간을 선택합니다. 최종 요약에서 그룹·역할·만료를 확인하고 만듭니다.

{% include figure.html file="ap-pkg2-basics.png" caption="패키지의 이름과 카탈로그 선택" %}
{% include figure.html file="acc-pkg-3-roles.png" caption="액세스 패키지의 리소스 역할 설정" %}

### 3. 에이전트에 패키지 할당하기 · 5분

방금 만든 패키지의 **Assignments → New assignment**를 선택합니다. 할당 정책과 팀의 에이전트 신원을 선택하고 Object ID를 대조한 뒤 할당합니다. 상태가 **Delivered**인지와 만료일을 확인합니다. 처리가 진행 중이면 정책 설정부터 하고 돌아옵니다.

### 4. 커넥터를 대상으로 보고서 전용 평가 설정하기 · 10분

1. **Protection → Conditional Access → Policies → New policy**에서 이름을 `CA-Finance-Report-팀번호`로 정합니다.
2. **Assignments**에서 에이전트 신원을 대상으로 선택하고 팀의 Agent ID만 포함합니다. **Target resources**에는 리허설에서 확인한 SharePoint 커넥터의 대상 리소스를 지정합니다.
3. **Grant → Block access**를 선택하고 **Enable policy → Report-only**로 저장합니다. 저장 전 대상 신원, 리소스, 모드를 한 번 더 읽습니다. 이 설정에서는 실제 차단을 집행하지 않고 예상 영향을 평가합니다.

### 5. Teams 호출과 로그인 대조하기 · 5분

파일럿 일반 계정으로 Teams의 같은 에이전트에 “파일 조회 도구로 샘플 파일 크기를 알려줘”라고 요청하고 시각을 확인합니다. 관리자는 Entra의 **Monitoring & health → Sign-in logs**에서 에이전트 또는 서비스 주체 로그인 기록을 엽니다. 같은 Agent ID·리소스·시각이 맞는 행의 **Conditional Access / Report-only** 결과를 읽습니다. 5분 안에 팀 기록이 보이지 않으면 강사가 확보한 로그로 판독합니다.

{% include figure.html file="slide-46.png" caption="에이전트 호출 시각과 대조할 Entra 로그인 기록" %}

**관리자 판단 · 2분**　패키지 상태에서 확인한 역할과 로그인 로그에서 확인한 정책 결과를 각각 말합니다. 파일 크기 조회는 1차시에도 가능했습니다. 이번에 부여한 역할의 근거는 패키지 할당 기록에서 찾습니다.

**주요 자료**　[AB-650 Lab 7 실습 1 작업 1](https://microsoftlearning.github.io/AB-650T00_administer_microsoft_365_and_ai_services/Instructions/Labs/LP3/07-govern-agents-operate-ai.html#task-1-locate-the-agent-id-and-establish-relationships) · [작업 3 직접 할당](https://microsoftlearning.github.io/AB-650T00_administer_microsoft_365_and_ai_services/Instructions/Labs/LP3/07-govern-agents-operate-ai.html#task-3-assign-the-finance-access-package-to-the-agent-identity) · [작업 4 보고서 전용](https://microsoftlearning.github.io/AB-650T00_administer_microsoft_365_and_ai_services/Instructions/Labs/LP3/07-govern-agents-operate-ai.html#task-4-scope-a-report-only-conditional-access-policy-to-the-agent) · [웹 가이드 6장](https://microsoft.github.io/agent-365-guide/#ch6)

**보조 자료**　[패키지 만들기](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-create) · [AB-6007 실습 2 작업 1](https://microsoftlearning.github.io/Administer-and-Secure-agents-with-Microsoft-Agent-365/Instructions/Labs/02-secure-onboarding-identity-governance.html#task-1-create-an-access-package-for-agent-identities) · [작업 4 온보딩 템플릿](https://microsoftlearning.github.io/Administer-and-Secure-agents-with-Microsoft-Agent-365/Instructions/Labs/02-secure-onboarding-identity-governance.html#task-4-create-a-new-security-template-for-agents) · [로그의 보고서 전용 결과](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-in-log-activity-details#report-only) · 제공 플레이북 25~28쪽, 72~78쪽

**휴식 10분**
