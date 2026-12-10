---
layout: guide
title: 에이전트 리스크 탐지와 보호
permalink: /labs/security/
chapter: 5
description: Microsoft 원본 5~8장 순서로 Purview에서 위험을 탐지하고, Entra와 Defender에서 보호를 검증한 뒤 네트워크 로그를 확인합니다.
---

## 실습 준비

강사가 **Teams에 미리 게시한 테스트 에이전트**, 해당 에이전트의 Entra Agent ID, 일반 테스트 계정, Dataverse가 있는 전용 Power Platform 환경을 준비합니다. 가능하면 실습용 원격 MCP 도구를 하나 연결해 둡니다. 준비된 에이전트가 없다면 [에이전트 제작과 Teams 게시]({{ '/labs/publish/1-1/' | relative_url }})를 먼저 마치고 돌아오세요.

Purview 정책 관리자와 검토자, Entra 조건부 액세스 관리자, Defender 보안 관리자, Power Platform 관리자, Global Secure Access 설정·로그 조회 역할은 실습별로 사용합니다. 권한이 강사에게만 있으면 강사가 설정 화면을 조작하고 참가자는 같은 검증 항목을 확인합니다. 라이선스, 연결 상태 또는 로그 수집 때문에 현장에서 재현하기 어려운 부분은 각 페이지의 모의 기록으로 진행합니다.

{% include step-list.html %}

## 다음 실습

이 네 가지 실습 후 [에이전트 제작·승인·배포]({{ '/labs/publish/' | relative_url }})부터 이어갑니다. 이후에는 Entra 신원과 권한 관리, 데이터 보호, 사고 조사와 복구를 각각 실습합니다.
