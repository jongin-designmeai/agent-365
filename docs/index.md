---
layout: guide
title: Agent 365 관리자 실습
permalink: /
description: 재무팀의 에이전트를 만들고, 누가 어떤 데이터에 접근할 수 있는지 확인하세요. 마지막에는 공급업체 에이전트의 가격표 노출 신고를 직접 조사합니다.
---

## 실습 계정 확인
{: #before-you-start}

실습 계정은 student 뒤에 수강생 번호가 붙는 형식입니다. 예를 들어 발급받은 계정이 **`student61@ikss.kr`**이면 아래 입력칸에 **61**을 입력하고 **적용**을 누르세요. 비밀번호는 교육 안내에 따라 입력하세요.

계정 정보는 재무 에이전트처럼 수강생별로 이름이 겹치지 않아야 하는 곳에 사용합니다. 번호를 적용하면 이 브라우저 프로필에서 실습 계정과 에이전트 이름이 가이드 전체에 표시됩니다.

{% include student-number-form.html input_id="student-number-inline" %}

실습 계정 **student번호@ikss.kr** · 재무 에이전트 **Finance Insights-수강생번호** · 사고 대응 에이전트 **Zava Supplier Lab-수강생번호**

<a class="start-link" href="{{ '/labs/publish/overview/' | relative_url }}">실습 1 · Agent 365 개요 살펴보기 <span aria-hidden="true">→</span></a>

## 주제 선택

<div class="cards">
{% for lab in site.data.chapters %}
  <a class="card" href="{{ lab.path | relative_url }}">
    <strong>{{ lab.title }}</strong>
    <span>{{ lab.note }}</span>
    <i aria-hidden="true">↗</i>
  </a>
{% endfor %}
</div>

## 실습 환경 확인

팀 안내에서 **수강생 번호, 팀 번호, 제작 환경, SharePoint 사이트 URL과 샘플 파일 경로, 파일럿 그룹 이름**을 찾으세요. 팀별 실습 자료의 `팀번호`에는 배정된 팀 번호를 입력하세요. 캡처의 이름과 그룹은 Microsoft 예시 환경의 값입니다.

| 사용할 계정 | 이 계정으로 할 일 |
| --- | --- |
| 사원 | Copilot Studio에서 에이전트를 만들고 게시를 요청할 수 있는 계정입니다. 에이전트를 테스트하거나 지식 원본 연결을 수정할 때도 사용합니다. |
| 에이전트 관리자 | Microsoft 365 관리 센터에서 게시 요청을 검토하고 설치할 그룹을 지정합니다. 실습에서는 **AI 관리자(AI Administrator)** 역할의 계정을 사용합니다. |
| 일반 사용자 | 파일럿 그룹 안팎에서 에이전트를 찾고, 재무팀 안팎에서 같은 파일을 엽니다. |

Entra와 Purview 실습에는 각 단계에 표시된 관리자 계정을 사용하세요. 계정마다 브라우저 프로필을 나누고 전환할 때 우측 상단의 로그인 주소를 확인하세요. 게시부터 데이터 보호까지는 직접 만든 **Finance Insights-수강생번호** 하나를 이어 사용합니다. 사고 조사와 복구에서는 강사가 수강생 번호에 맞춰 준비한 **Zava Supplier Lab-수강생번호**를 사용하세요.
