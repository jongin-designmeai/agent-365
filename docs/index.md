---
layout: guide
title: Agent 365 관리자 실습
permalink: /
description: 재무팀의 에이전트를 만들고, 누가 어떤 데이터에 접근할 수 있는지 확인하세요. 마지막에는 공급업체 에이전트의 가격표 노출 신고를 직접 조사합니다.
---

## 실습 계정 확인
{: #before-you-start}

실습 계정은 student 뒤에 수강생 번호가 붙는 형식입니다. 예를 들어 계정이 `student31@ikss.kr`이면 아래에 **31**을 입력하세요. 비밀번호는 교육 안내에 따라 입력하세요.

계정의 번호는 재무 에이전트 이름에도 사용합니다. 번호를 적용하면 이 브라우저 프로필에서 실습 계정과 에이전트 이름이 가이드 전체에 표시됩니다.

<form class="student-number-form" id="student-number-form" hidden>
  <label for="student-number">수강생 번호</label>
  <div class="student-number-controls">
    <input id="student-number" name="student-number" type="text" inputmode="numeric" pattern="[0-9]+" required autocomplete="off" placeholder="예: 31">
    <button class="start-link" type="submit">적용</button>
  </div>
  <p role="status" id="student-number-status"></p>
</form>

실습 계정 **student번호@ikss.kr** · 에이전트 이름 **Finance Insights-수강생번호**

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

Entra와 Purview 실습에는 각 단계에 표시된 관리자 계정을 사용하세요. 계정마다 브라우저 프로필을 나누고 전환할 때 우측 상단의 로그인 주소를 확인하세요. 게시부터 데이터 보호까지는 직접 만든 **Finance Insights-수강생번호** 하나를 이어 사용합니다. 사고 조사와 복구를 시작할 때 배정된 **Zava Supplier Lab-팀번호**로 바꾸세요.
