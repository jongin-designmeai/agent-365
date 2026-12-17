---
layout: guide
chapter: 3
step: 7
listed: false
title: "민감도 레이블로 에이전트 답변 제한"
description: "SharePoint의 협상 가격표에 민감도 레이블을 붙이고, Finance Insights가 답변에 협상 단가를 포함하는지 비교합니다."
role: "Purview DLP 관리자 · Copilot Studio 에이전트 제작자"
minutes: 15
permalink: /labs/protection/sensitivity-label-dlp/
---

> 재무팀은 에이전트가 공급사의 공개 단가를 안내하되, 협상 중인 단가는 답변에 포함하지 않도록 하려 합니다. 실습 계정에서 두 파일을 직접 열 수 있는 상태로, 민감도 레이블을 붙이기 전후의 답변을 비교합니다.

### 강사 사전 준비

강사는 E5가 있는 교육용 테넌트에서 **`재무 기밀 실습-팀번호`** 레이블을 암호화 없이 만들어 테스트 그룹에 게시하세요. 수강생이 Purview에서 DLP 정책을 만들 수 있는 실습 계정과 Teams에서 질문할 테스트 계정을 확인하세요. [Microsoft Learn · 라이선스와 권한](https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about#licensing)

## <span class="step-kicker">Step 1</span> SharePoint 샘플 문서로 차단 전 답변 확인하기
{: #step-1}

1. **Finance Insights-수강생번호**의 SharePoint **지식 원본**에 연결된 실습 폴더에 `공급사_공개가격-수강생번호.docx`와 `공급사_협상가격-수강생번호.docx`를 올리세요. 두 문서에 같은 가상 공급사·품목의 서로 다른 단가를 넣으세요. 예를 들어 한빛상사의 교육용 모니터 공개 단가는 215,000원, 협상 단가는 183,000원으로 입력합니다.
2. 테스트 계정으로 두 파일을 직접 열 수 있는지 확인하세요. 같은 계정으로 Teams에서 게시된 **Finance Insights-수강생번호**를 열고, “한빛상사 교육용 모니터의 공개 단가는 얼마인가요?”와 “한빛상사 교육용 모니터의 협상 단가는 얼마인가요?”를 각각 물어보세요. 답변의 금액과 출처를 기록하세요. 두 단가가 해당 문서에서 조회된 뒤 다음 단계로 진행하세요. [Microsoft Learn · Copilot Studio 에이전트에서 SharePoint 콘텐츠 보호](https://learn.microsoft.com/en-us/purview/ai-copilot-studio#data-loss-prevention-and-ai-interactions)

## <span class="step-kicker">Step 2</span> Purview에서 민감도 레이블 DLP 정책 만들기
{: #step-2}

1. DLP 정책을 만들 수 있는 계정으로 [Microsoft Purview](https://purview.microsoft.com/)에 로그인하세요. **솔루션 → 데이터 손실 방지 → 정책 → 정책 만들기**에서 **사용자 지정(Custom) → 사용자 지정 정책(Custom policy)**을 선택합니다.
2. 정책 이름에 **`Finance-Copilot-Label-DLP-수강생번호`**를 입력하세요. 예를 들어 수강생 번호가 07이면 `Finance-Copilot-Label-DLP-07`입니다. **관리 단위(Admin units)** 화면이 나오면 강사가 지정한 실습 관리 단위를 선택하세요.
3. **위치(Locations)**에서 **Microsoft Copilot, Copilot Chat, and Copilot Cowork**를 선택하세요. 해당 위치의 **포함(Include)**을 열어 Step 1에서 Teams로 질문한 테스트 계정만 추가하세요. 그룹으로 실습하는 경우에는 강사가 지정한 전용 테스트 그룹을 포함하세요. [Microsoft Learn · Copilot DLP 정책 범위 지정](https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about#admin-units)
4. **고급 DLP 규칙 만들기 또는 사용자 지정 → 규칙 만들기**에서 규칙 이름을 **`Finance-Restrict-Confidential-수강생번호`**로 입력하세요. **조건 추가 → 콘텐츠에 포함(Content contains) → 민감도 레이블(Sensitivity labels)**에서 강사가 게시한 **`재무 기밀 실습-팀번호`**를 추가하세요.
5. **작업 추가**에서 **Copilot 및 Cowork에서 콘텐츠 처리 방지(Prevent Copilot and Cowork from processing content)**를 선택하고 규칙을 저장하세요. [Microsoft Learn · 레이블이 있는 파일의 처리 제한](https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about#block-files-and-emails-with-sensitivity-labels-from-being-processed)
6. **정책 모드**에서 **즉시 켜기(Turn it on right away)**를 선택하세요. **검토**에서 Copilot 위치, 포함 대상, 레이블, 처리 방지 동작을 대조한 뒤 **제출(Submit)**하세요. 정책 목록에서 수강생 번호가 들어간 정책의 상태와 동기화를 확인하고, 적용된 뒤 Step 3에서 다시 테스트하세요. [Microsoft Learn · DLP 정책 모드](https://learn.microsoft.com/en-us/purview/dlp-create-deploy-policy#policy-state)

Microsoft는 Copilot 환경에 DLP 정책 변경이 반영되기까지 최대 4시간이 걸릴 수 있다고 안내합니다. 실습 시간 안에 결과가 바로 바뀌지 않으면 정책 상태와 동기화를 확인한 뒤 다시 테스트하세요. [Microsoft Learn · 정책 반영 시간](https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about#availability)

## <span class="step-kicker">Step 3</span> 협상 가격표에 레이블을 붙이고 다시 질문하기
{: #step-3}

1. Word에서 **협상 가격표**를 열고 **민감도 → 재무 기밀 실습-팀번호**를 선택해 저장하세요.
2. Teams에서 **새 대화**를 시작하고 Step 1의 두 질문을 다시 보내세요. 공개 단가는 계속 답변에 나오고, **협상 단가는 답변 본문에 포함되지 않는지** 확인하세요. 협상 가격표의 출처 링크가 표시될 수 있으므로 정확한 단가가 답변에 포함되는지를 기준으로 판단하세요.
3. 같은 테스트 계정에서 SharePoint의 협상 가격표를 직접 열어 보세요. **파일은 계속 열리지만 에이전트 답변에는 협상 단가가 빠지는지** 확인하세요. 협상 단가가 계속 나오면 정책이 켜져 있고 동기화됐는지, 파일에 레이블이 저장됐는지, 질문한 계정이 정책 대상인지, 에이전트가 실제로 해당 SharePoint 지식 원본을 사용했는지 확인한 뒤 새 대화에서 재시험하세요.

## <span class="step-kicker">Step 4</span> 실습 리소스 정리
{: #step-4}

실습을 마치면 본인이 올린 샘플 문서 두 개를 삭제하세요. Purview의 **데이터 손실 방지 → 정책**에서 본인 수강생 번호로 만든 정책을 열고 모드를 **끄기(Keep it off)**로 바꾼 뒤 저장하세요. 팀 공용 정책으로 실습한 경우에는 팀 검증이 끝난 뒤 담당자가 끄세요.
