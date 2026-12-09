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

## 실습 순서
{: #lab-sequence}

<ol class="lesson-list lab-sequence">
{% for lab in site.data.chapters %}
  <li><a href="{{ lab.path | relative_url }}">
    <b class="number">{{ forloop.index }}</b>
    <span><strong>{{ lab.title }}</strong><span class="hint">{{ lab.note }}</span></span>
    <span class="arrow" aria-hidden="true">→</span>
  </a></li>
{% endfor %}
</ol>
