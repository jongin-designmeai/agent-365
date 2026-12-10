---
layout: guide
title: 도구와 데이터 보호
permalink: /labs/protection/
redirect_from: /labs/security/
chapter: 3
description: 에이전트의 위험 신호와 보호 정책을 확인하고, MCP 서버가 요청한 권한을 검토합니다.
---

## 시작하기 전에

### 실습 1~4 · 에이전트 위험 탐지와 보호

Purview에서 위험 신호를 확인하고, Entra와 Defender의 보호 정책과 네트워크 로그를 살펴봅니다.

Teams에 게시된 테스트 에이전트와 해당 에이전트의 Entra 에이전트 ID, 일반 테스트 계정을 확인하세요. 네트워크 로그를 확인하려면 Dataverse가 있는 실습용 Power Platform 환경과 원격 MCP 도구가 필요합니다. 사용할 에이전트가 없다면 [에이전트 만들기와 Teams 게시]({{ '/labs/publish/1-1/' | relative_url }})부터 진행하세요.

실습에 따라 Purview 정책 편집·검토, Entra 조건부 액세스, Defender 보안, Power Platform 관리 또는 전역 보안 액세스(Global Secure Access) 설정·로그 조회 권한을 사용합니다. 권한이 없거나 로그 수집이 끝나지 않았다면 각 실습의 예시 화면과 모의 기록으로 결과를 확인하세요.

### 실습 6 · MCP 서버 등록 요청 검토

도구 레지스트리에서 MCP 서버의 게시자와 기능을 확인하세요. 실제 등록 요청이 없으면 실습의 예시를 열어 재무팀의 가격 조회에 필요한 권한과 서버가 요청한 권한을 비교하세요.

{% include step-list.html %}

## 실습을 마치면

에이전트의 위험 신호, 보호 정책 결과와 네트워크 활동을 각 관리 화면에서 확인할 수 있습니다. MCP 서버가 업무에 필요한 권한만 요청했는지 검토하고 등록 여부를 판단할 수 있습니다.
