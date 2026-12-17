---
layout: guide
title: 도구와 데이터 보호
permalink: /labs/protection/
redirect_from: /labs/security/
chapter: 3
description: 에이전트의 위험 신호와 보호 정책을 확인하고, 플러그인 패키지를 등록하고 사용 범위를 검토합니다.
---

## 시작하기 전에

### 실습 1~2 · 도구 등록과 외부 주소 차단

교육용 ZIP을 레지스트리에 올리고 파일럿 계정에 설치합니다. 이어서 기존 Finance Insights 에이전트에 MCP를 연결하고, 전역 보안 액세스에서 Open-Meteo 주소를 차단한 뒤 트래픽 로그로 확인합니다.

### 실습 3~6 · 에이전트 위험 탐지와 보호

Purview에서 위험 신호를 확인하고 Entra와 Defender의 보호 정책과 네트워크 로그를 살펴봅니다.

Teams에 게시된 테스트 에이전트, 해당 에이전트의 Entra 에이전트 ID, 테스트 계정을 확인하세요. 외부 주소 차단과 트래픽 로그 조회에는 Dataverse가 있는 실습용 Power Platform 환경과 전역 보안 액세스가 필요합니다. 사용할 에이전트가 없다면 [에이전트 만들기와 Teams 게시]({{ '/labs/publish/1-1/' | relative_url }})부터 진행하세요.

{% include step-list.html %}

## 실습을 마치면

에이전트의 위험 신호, 보호 정책 결과와 네트워크 활동을 각 관리 화면에서 확인할 수 있습니다. 도구 레지스트리에 교육용 플러그인을 설치하고, 에이전트의 외부 목적지 접근을 차단한 뒤 로그에서 결과를 확인할 수 있습니다.
