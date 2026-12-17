---
layout: guide
title: Agent 365 관리자 실습
permalink: /
description: 에이전트를 배포하고 권한을 관리한 뒤, 도구와 데이터를 보호하고 보안 사고에 대응합니다.
---

<a id="guide-download" class="start-link" href="{{ '/assets/agent-365-lab-guide.pdf' | relative_url }}?v={{ site.github.build_revision }}" download="Agent 365 실습 가이드.pdf">실습 가이드 다운로드 (PDF)</a>

## 실습 계정 확인
{: #before-you-start}

실습 계정의 아이디는 `student` 뒤에 수강생 번호가 붙는 형식입니다. 예를 들어 발급받은 계정이 **`student61@ikss.kr`**이면 아래 입력칸에 **61**을 입력하고 **적용**을 누르세요. 비밀번호는 교육 안내에 따라 입력하세요.

번호를 적용하면 이 브라우저에서 가이드에 표시되는 실습 계정과 에이전트 이름에 같은 번호가 들어갑니다.

{% include student-number-form.html input_id="student-number-inline" %}

실습 계정 **student번호@ikss.kr** · 재무 에이전트 **Finance Insights-수강생번호**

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

{% include figure.html file="koss-training-events.png" caption="KOSS Microsoft 교육·행사 소식 신청 안내와 QR 코드" %}
