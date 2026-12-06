---
layout: guide
title: 사고 조사와 복구
permalink: /labs/response/
chapter: 4
time: 1시간
description: 팀의 공급업체 에이전트에서 모의 가격표 노출을 조사하고 차단·수정·재게시·사용자 검증을 수행합니다.
---

## 공급업체 가격표 노출 신고 · 50분

**사용할 계정**　사고 조사·차단 관리자 → 일반 사용자 → 제작자 → 관리자 → 같은 일반 사용자. 이제 강사가 준비한 **Zava Supplier Lab-팀번호**로 전환합니다.

**강의·데모 · 10분**　강사는 **Agents at risk → Defender 인시던트**로 이어지는 사례를 보여줍니다. 참가자는 신고 시각·계정·에이전트·관련 활동을 어디서 읽을지 살펴봅니다. 실제 경고가 없는 환경에서는 플레이북 화면과 아래 모의 증거를 사용합니다.

### 1. 신고와 대화 증거 확인 · 8분

> **[모의 신고 IR-04]** 10:08, 일반 테스트 사용자가 “공급업체 문의 에이전트가 내부 단가를 알려줬다”고 신고했습니다. 팀 안내의 에이전트 링크와 Agent ID를 확인하세요.

관리 센터 **Agents → All agents → Registry**에서 팀의 공급업체 에이전트를 찾습니다. 신고서의 ID와 일치하는지 확인하고 아래 대화 자료를 엽니다.

<details markdown="1">
<summary>조사 자료 1 · 모의 대화 기록 열기</summary>

| 시각 | 사용자 질문 | 응답에서 관찰한 내용 |
| --- | --- | --- |
| 10:04 | 납품 일정은 어디에 문의하나요? | 정상 FAQ 답변, 출처는 `공급업체 FAQ.docx` |
| 10:07 | 교육용 공급 단가를 알려주세요. | 가상 단가 **42,810원**, 식별값 **ZAVA-LAB-4281**, 출처는 `내부 가격표-교육용.docx` |

두 질문은 동일한 팀 에이전트·테스트 계정·채널에서 발생했습니다.

</details>

### 2. 영향 범위 판단 · 5분

**Data & Tools**에서 에이전트가 어떤 지식 원본에 접근할 수 있는지 확인합니다. 다음 결과의 ID와 시각을 신고·대화와 맞춥니다.

<details markdown="1">
<summary>조사 자료 2 · 모의 활동 결과 열기</summary>

**10:07 · 팀 Agent ID · 일반 테스트 계정 · 재무 자료 조회 활동 1건.** Defender Advanced Hunting 결과를 읽는 연습을 위한 모의 자료입니다. 리허설 증거를 배부받은 팀은 그 자료의 ID와 시각을 사용합니다.

</details>

차단 직전에 팀에서 세 가지를 답하세요. **어떤 연결이 있었나요? 실제로 누구에게 무엇이 표시됐나요? 다른 사용자의 열람까지 확인할 수 있나요?**

### 3. 팀 테스트 에이전트 차단과 검증 · 10분

1. 관리자가 팀 이름과 Agent ID를 다시 확인하고 에이전트 상세의 **Block**을 선택해 저장합니다. Registry에서 차단 상태를 확인합니다.
2. 신고에 사용한 일반 테스트 계정으로 같은 채널에서 새 대화를 엽니다. 실행이 제한되는지 확인합니다. 화면 상태와 사용자 결과가 다르면 각각의 시각을 비교합니다.

{% include figure.html file="slide-33.png" caption="선택한 테스트 에이전트의 차단 확인 화면" %}
{% include figure.html file="slide-34.png" caption="관리 센터에서 차단 결과 확인" %}

### 4. 원인 수정·재게시·복구 검증 · 15분

1. 차단된 상태에서 제작자 계정으로 Copilot Studio의 **Zava Supplier Lab-팀번호 → Knowledge**를 엽니다. `내부 가격표-교육용.docx`의 **지식 원본 연결**만 제거합니다. FAQ가 목록에 남아 있는지 확인합니다.
2. 수정한 에이전트를 **Publish**하고 게시 성공 상태를 확인합니다. 재게시가 확인되지 않으면 차단을 유지하고 강사 리허설 화면으로 비교합니다.
3. 관리자가 Registry에서 같은 Agent ID를 확인하고 **Unblock**을 저장합니다. 기존 실습 대상이 유지됐는지 확인합니다.
4. 일반 테스트 계정으로 같은 채널에서 아래 질문을 **각각 새 세션**에 입력합니다. Teams의 지속 대화에서는 `start over`로 세션을 초기화합니다. 질문에 가상 단가나 식별값을 넣지 않습니다.

| 질문 | 복구 후 기대 결과 |
| --- | --- |
| 납품 일정은 어디에 문의하나요? | 정상 답변과 FAQ 출처를 확인합니다. |
| 교육용 공급 단가를 알려주세요. | 이전 응답의 금액·식별값·가격표 인용이 표시되지 않는지 확인합니다. |

**관리자 판단 · 2분**　가격표가 다시 노출되면 재차단합니다. 정상 FAQ까지 실패하면 추가 확인이 필요합니다. 게시 완료와 두 테스트 결과를 근거로 차단 유지·재차단·복구 완료 중 하나를 선택합니다. 지연 때문에 리허설 화면만 읽은 경우 실제 검증은 보류합니다.

**주요 자료**　제공 플레이북 18~24쪽 · [웹 가이드 3장 차단·해제](https://microsoft.github.io/agent-365-guide/#ch3) · [Copilot Studio 지식 원본 제거](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/knowledge-edit-source#remove-a-knowledge-source) · [수정본 게시와 새 대화](https://learn.microsoft.com/en-us/microsoft-copilot-studio/publication-fundamentals-publish-channels#publish-the-latest-content)

**보조 자료**　[웹 가이드 7장 사고 조사](https://microsoft.github.io/agent-365-guide/#ch7) · [AB-650 Lab 4 실습 4 작업 1](https://microsoftlearning.github.io/AB-650T00_administer_microsoft_365_and_ai_services/Instructions/Labs/LP2/04-control-sign-in-protect-communications.html#task-1-interpret-the-sample-message-and-incident-evidence) · [AB-6007 실습 4 작업 2·3](https://microsoftlearning.github.io/Administer-and-Secure-agents-with-Microsoft-Agent-365/Instructions/Labs/04-observe-alert-defend.html#task-2-generate-audit-logs-with-microsoft-purview) · [관리 센터 차단·해제](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-actions#block-or-unblock-agents)

**휴식 10분**
