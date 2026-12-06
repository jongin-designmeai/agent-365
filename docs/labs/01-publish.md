---
layout: guide
title: 게시와 파일럿 배포
permalink: /labs/publish/
chapter: 1
time: 2시간 30분
description: 재무 에이전트를 만들고 조직에 게시를 요청한 뒤 관리자와 일반 사용자 화면에서 배포 범위를 확인합니다.
---

## 재무 에이전트 제작 · 50분

**사용할 계정**　강사의 관리자 화면을 본 뒤 팀 제작자 계정으로 전환합니다.

**강의·데모 · 17분**　“재무팀이 만든 에이전트를 누구에게 열고 어떤 자료와 도구까지 허용할까요?” 첫 12분 동안 Registry와 게시 요청(4분), Entra 신원과 로그인(3분), 도구와 데이터 보호(3분), Defender 사고 조사(2분) 화면을 따라갑니다. 이어 5분 동안 제작자 화면에서 지식 연결과 파일 크기 조회를 봅니다.

### 1. 팀 에이전트와 지식 원본 만들기 · 20분

1. [Copilot Studio](https://copilotstudio.microsoft.com/)에서 강사가 지정한 환경을 선택합니다. **Agents → New agent**에서 빈 에이전트를 만듭니다.
2. 이름을 `Finance Insights-팀번호`로 정합니다. 지침 예시는 “재무팀의 업무 문의에 연결된 팀 문서를 근거로 답하고, 확인할 수 없는 수치는 추정하지 않는다”입니다.
3. **Knowledge → Add knowledge → SharePoint**에서 팀 사이트 주소를 입력하고 연결합니다. 준비 상태가 되면 테스트 창을 엽니다.
4. 샘플 문서에 실제로 적힌 항목 하나를 질문합니다. 응답의 출처를 열어 팀 사이트의 문서인지 확인합니다.

{% include figure.html file="slide-05.png" caption="빈 에이전트 만들기" %}
{% include figure.html file="slide-07.png" caption="Copilot Studio에서 지식 원본 추가" %}

### 2. 파일 조회 작업 연결 · 11분

1. 같은 에이전트의 **Tools → Add a tool → Connector**에서 SharePoint를 검색하고 **Get file metadata using path** 작업을 선택합니다.
2. 실습 계정의 연결을 선택하거나 새 연결을 만듭니다. 사이트 주소와 파일 경로는 팀 안내에 있는 값을 지정합니다.
3. 테스트 창에서 “파일 조회 도구로 샘플 파일 크기를 알려줘”라고 요청합니다. 작업 실행 결과에 나온 크기를 확인합니다. 앞 단계의 문서 내용 질문과 이번 도구 호출을 구별합니다.

**관리자 판단 · 2분**　이 에이전트가 참조할 지식 원본과 실행할 도구를 하나씩 짚고, 재무팀 문의에 필요한 이유를 설명하세요.

**주요 자료**　[Microsoft 웹 가이드 0장 1~7단계](https://microsoft.github.io/agent-365-guide/#ch0) · [Copilot Studio 커넥터 작업 추가](https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-connectors#add-a-tool-from-a-prebuilt-connector)

**보조 자료**　[SharePoint 파일 메타데이터 조회](https://learn.microsoft.com/en-us/connectors/sharepointonline/#get-file-metadata-using-path) · [Agent 365 개요](https://learn.microsoft.com/en-us/microsoft-agent-365/overview) · 제공 플레이북 5~17쪽

**휴식 10분**

## 게시 요청과 파일럿 승인 · 50분

**사용할 계정**　제작자 → AI 관리자 → 파일럿 그룹 안팎의 일반 계정.

**강의·데모 · 9분**　강사가 같은 요청을 제작자 화면에서 제출하고 관리자 화면에서 찾는 과정을 보여줍니다. 에이전트 이름, 제작자, 허용할 그룹을 확인하세요.

### 3. 게시하고 조직 카탈로그에 제출하기 · 8분

1. 제작자 화면에서 팀 에이전트를 게시하고 **Teams 및 Microsoft 365 Copilot** 채널을 엽니다. 조직에 제공하는 옵션에서 관리자 승인용 제출 화면으로 이동합니다.
2. 대상이 팀 에이전트인지 확인하고 **조직 카탈로그에 제출**합니다. 제출 상태를 확인한 뒤 관리자 계정으로 전환합니다.

{% include figure.html file="slide-15.png" caption="조직 카탈로그 제출 화면" %}

### 4. 요청 심사와 대상 지정 · 18분

1. [Microsoft 365 관리 센터](https://admin.microsoft.com/)에서 **Agents → All agents → Requests**를 엽니다. 팀 번호와 제작자로 자신의 요청을 찾습니다.
2. 상세 화면에서 소유자, 재무 사이트, 조회 도구와 요청 권한을 확인합니다. 설명에 없는 원본이나 과도한 권한이 보이면 승인을 보류하고 제작자에게 확인합니다.
3. 승인 화면에서 **설치 가능 대상**을 지정된 재무 파일럿 그룹으로 설정합니다. **사전 설치 대상**은 없음으로 둡니다. 최종 요약에서 대상을 다시 보고 제출합니다.

{% include figure.html file="slide-19.png" caption="관리자에게 도착한 게시 요청 목록" %}

### 5. 파일럿 사용자 비교 · 13분

파일럿 안 일반 계정으로 Teams 또는 Microsoft 365 Copilot에서 팀 이름을 검색하고 설치·실행합니다. 그룹 밖 일반 계정의 같은 채널에서 검색 결과를 비교합니다. 반영이 지연되면 강사 캡처로 두 화면을 비교하고 휴식 후 같은 게시본을 다시 확인합니다. 선택 실습으로 짝 또는 강의용 일반 계정에 직접 공유한 링크를 열어 대화할 수 있습니다. 이 결과는 직접 공유 범위에 해당합니다.

**관리자 판단 · 2분**　승인한 범위와 일반 사용자로 실제 확인한 범위를 나눠 설명하세요. 사전 설치를 선택하지 않은 파일럿 사용자는 어디에서 에이전트를 찾아야 할까요?

**주요 자료**　[AB-650 Lab 7 실습 2 작업 1](https://microsoftlearning.github.io/AB-650T00_administer_microsoft_365_and_ai_services/Instructions/Labs/LP3/07-govern-agents-operate-ai.html#task-1-publish-one-pending-request-and-leave-another-pending) · [웹 가이드 1장 승인·배포](https://microsoft.github.io/agent-365-guide/#ch1)

**보조 자료**　[AB-6007 실습 1 작업 4](https://microsoftlearning.github.io/Administer-and-Secure-agents-with-Microsoft-Agent-365/Instructions/Labs/01-discover-govern-agents-template.html#task-4-onboard-an-agent) · [AB-650 Lab 7 실습 4 작업 1](https://microsoftlearning.github.io/AB-650T00_administer_microsoft_365_and_ai_services/Instructions/Labs/LP3/07-govern-agents-operate-ai.html#task-1-verify-agent-availability-and-sharing-scope) · [직접 공유](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-share-agent#share-an-agent-for-viewing-and-testing)

**휴식 10분**

## 인벤토리와 활동 확인 · 30분

**사용할 계정**　AI 관리자. Copilot Studio Monitor를 열 때는 제작자 계정을 사용합니다.

**강의·데모 · 9분**　Agent Map에서 연결 관계를 봅니다. 강사의 플레이북 화면에서 외부 플랫폼 동기화로 찾은 에이전트와 단말에서 발견한 로컬 에이전트의 출처·관리 상태를 비교합니다.

1. **Registry · 8분** — **Agents → All agents → Registry**에서 팀 이름을 검색합니다. 게시 상태, 소유자, 지식 원본, 도구와 권한을 확인합니다. 팀 이름과 표시된 Entra Agent ID를 팀 안내에 적습니다.
2. **Agent Map · 5분** — 팀 에이전트를 선택하고 연결된 에이전트가 있는지 확인합니다. 연결이 비어 있으면 강사의 Researcher 예시에서 두 에이전트의 관계를 읽습니다.
3. **Activity · 6분** — 조회 기간을 선택해 활성 사용자와 세션을 확인합니다. 앞서 일반 사용자가 실행한 시점과 비교합니다. 아직 비어 있으면 리허설 화면에서 지표를 읽고, 팀 데이터는 확인 대기로 둡니다.

{% include figure.html file="slide-27.png" caption="플랫폼으로 필터링한 Agent Registry" %}
{% include figure.html file="slide-29.png" caption="관리 센터의 기간별 활동 지표" %}

**관리자 판단 · 2분**　“누가 이 에이전트를 책임지며 실제 사용을 보여주는 근거는 무엇인가?” 점심 후에는 같은 팀 에이전트의 신원을 Entra에서 찾습니다.

**주요 자료**　[웹 가이드 2장 인벤토리·활동](https://microsoft.github.io/agent-365-guide/#ch2) · 제공 플레이북 11~17쪽, 29~42쪽, 63~70쪽

**보조 자료**　[AB-6007 실습 1 작업 2](https://microsoftlearning.github.io/Administer-and-Secure-agents-with-Microsoft-Agent-365/Instructions/Labs/01-discover-govern-agents-template.html#task-2-analyze-agent-relationships-using-agent-map) · [AB-650 Lab 7 실습 3 작업 1](https://microsoftlearning.github.io/AB-650T00_administer_microsoft_365_and_ai_services/Instructions/Labs/LP3/07-govern-agents-operate-ai.html#task-1-inventory-the-registry-entry-you-published) · [외부 플랫폼](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/connected-platforms) · [로컬 에이전트 발견](https://learn.microsoft.com/en-us/defender-endpoint/discover-local-ai-agents)

**점심 1시간 30분**
