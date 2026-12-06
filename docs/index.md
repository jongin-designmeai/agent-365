---
layout: guide
title: Agent 365 관리자 실습
permalink: /
description: 재무팀의 에이전트를 만들고, 누가 어떤 데이터에 접근할 수 있는지 확인하세요. 마지막에는 공급업체 에이전트의 가격표 노출 신고를 직접 조사합니다.
---

<a class="start-link" href="{{ '/labs/publish/1-1/' | relative_url }}">실습 1 · 재무 에이전트 만들기 <span aria-hidden="true">→</span></a>

## 차시 선택

<div class="cards">
{% for lab in site.data.chapters %}
  <a class="card" href="{{ lab.path | relative_url }}">
    <small>{{ forloop.index }}차시</small>
    <strong>{{ lab.title }}</strong>
    <span>{{ lab.note }}</span>
    <i aria-hidden="true">↗</i>
  </a>
{% endfor %}
</div>

## 시작 전 내 팀 정보 확인
{: #before-you-start}

팀 안내에서 **팀 번호, 제작 환경, SharePoint 사이트 URL과 샘플 파일 경로, 파일럿 그룹 이름**을 찾으세요. 가이드의 `팀번호`를 내 번호로 바꿔 입력하세요. 캡처의 이름과 그룹은 Microsoft 예시 환경의 값입니다.

| 사용할 계정 | 이 계정으로 할 일 |
| --- | --- |
| 제작자 | Copilot Studio에서 제작·테스트·게시하고 지식 원본을 수정합니다. |
| 관리자 | Microsoft 365 관리 센터에서 승인을 처리합니다. Entra와 Purview에서는 단계 상단에 표시된 역할 계정을 사용합니다. |
| 일반 사용자 | 파일럿 그룹 안팎에서 에이전트를 찾고, 재무팀 안팎에서 같은 파일을 엽니다. |

계정마다 브라우저 프로필을 나누고 전환할 때 우측 상단의 로그인 주소를 확인하세요. 1~3차시는 직접 만든 **Finance Insights-팀번호** 하나를 이어 사용합니다. 4차시로 넘어갈 때만 배정된 **Zava Supplier Lab-팀번호**로 바꾸세요.
