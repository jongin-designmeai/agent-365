---
layout: guide
title: Agent 365 관리자 워크숍
permalink: /
description: 재무 에이전트를 게시하고 접근 권한과 데이터를 보호한 뒤, 공급업체 에이전트의 사고를 조사하고 복구합니다.
---

## 실습할 차시 선택

<div class="cards">
{% for lab in site.data.chapters %}
  <a class="card" href="{{ lab.path | relative_url }}">
    <small>{{ forloop.index }}차시</small>
    <strong>{{ lab.title }} <span aria-hidden="true">↗</span></strong>
    <span>{{ lab.note }}</span>
  </a>
{% endfor %}
</div>

## 시작 전 팀 정보

팀 번호, 팀 사이트 URL, 샘플 파일 경로, 파일럿 그룹 이름을 준비합니다. 실습 계정은 브라우저 프로필로 나누면 역할 전환이 쉽습니다.

| 역할 | 사용할 때 |
| --- | --- |
| 제작자 | Copilot Studio에서 에이전트 제작·게시·수정 |
| 관리자 | 게시 요청 검토, 신원·정책 설정, 사고 대응 |
| 일반 사용자 | 파일럿 안팎의 설치·실행, 재무팀 안팎의 문서 접근과 복구 결과 비교 |

1~3차시는 팀이 만든 **Finance Insights-팀번호**를 이어 씁니다. 4차시에는 강사가 마련한 **Zava Supplier Lab-팀번호**로 전환합니다.

## 화면 반영이 늦을 때

관리자가 승인한 상태와 사용자가 실제로 접근한 결과를 각각 확인합니다. 배포·로그·정책이 아직 보이지 않으면 강사 리허설 기록으로 해당 단계를 읽고 팀 환경은 확인 대기로 둡니다. 각 단계에서 화면 캡처를 선택하면 원본 크기로 열립니다.
