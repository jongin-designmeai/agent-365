---
layout: guide
chapter: 3
step: 7
title: "민감도 레이블로 에이전트 답변 제한"
description: "SharePoint의 협상 가격표에 민감도 레이블을 붙이고, Finance Insights가 답변에 협상 단가를 포함하는지 비교합니다."
role: "Purview DLP 관리자 · Copilot Studio 에이전트 제작자"
minutes: 10
permalink: /labs/protection/sensitivity-label-dlp/
---

> 재무팀은 에이전트가 공급사의 공개 단가를 안내하되, 협상 중인 단가는 답변에 포함하지 않도록 하려 합니다. 실습 계정에서 두 파일을 직접 열 수 있는 상태로, 민감도 레이블을 붙이기 전후의 답변을 비교합니다.

### 강사 사전 준비

강사는 먼저 교안용 **`재무 기밀 실습-팀번호`** 레이블을 암호화 설정 없이 만들어 테스트 그룹에 게시하세요. E5가 있는 테넌트에서 **Purview → 데이터 손실 방지 → 정책**에 사용자 지정 정책을 만듭니다. 정책 위치는 **Microsoft Copilot, Copilot Chat, and Copilot Cowork**, 조건은 **콘텐츠에 포함 → 민감도 레이블**에서 교안용 레이블, 작업은 **Copilot 및 Cowork에서 콘텐츠 처리 방지**로 설정하세요. 정책을 테스트 그룹으로 지정해 켜고 적용을 확인하세요. [Microsoft Learn · 민감도 레이블 기반 DLP](https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about)

## <span class="step-kicker">Step 1</span> SharePoint 샘플 문서로 차단 전 답변 확인하기
{: #step-1}

1. **Finance Insights-수강생번호**의 SharePoint **지식 원본**에 연결된 실습 폴더에 `공급사_공개가격-수강생번호.docx`와 `공급사_협상가격-수강생번호.docx`를 올리세요. 두 문서에 같은 가상 공급사·품목의 서로 다른 단가를 넣으세요. 예를 들어 한빛상사의 교육용 모니터 공개 단가는 215,000원, 협상 단가는 183,000원으로 입력합니다.
2. 테스트 계정으로 두 파일을 직접 열 수 있는지 확인하세요. 같은 계정으로 Teams에서 게시된 **Finance Insights-수강생번호**를 열고, “한빛상사 교육용 모니터의 공개 단가는 얼마인가요?”와 “한빛상사 교육용 모니터의 협상 단가는 얼마인가요?”를 각각 물어보세요. 답변의 금액과 출처를 기록하세요. 두 단가가 해당 문서에서 조회된 뒤 다음 단계로 진행하세요. [Microsoft Learn · Copilot Studio 에이전트에서 SharePoint 콘텐츠 보호](https://learn.microsoft.com/en-us/purview/ai-copilot-studio#data-loss-prevention-and-ai-interactions)

## <span class="step-kicker">Step 2</span> 협상 가격표에 레이블을 붙이고 다시 질문하기
{: #step-2}

1. Word에서 **협상 가격표**를 열고 **민감도 → 재무 기밀 실습-팀번호**를 선택해 저장하세요.
2. Teams에서 **새 대화**를 시작하고 Step 1의 두 질문을 다시 보내세요. 공개 단가는 계속 답변에 나오고, **협상 단가는 답변 본문에 포함되지 않는지** 확인하세요. 협상 가격표의 출처 링크가 표시될 수 있으므로 정확한 단가가 답변에 포함되는지를 기준으로 판단하세요.
3. 같은 테스트 계정에서 SharePoint의 협상 가격표를 직접 열어 보세요. **파일은 계속 열리지만 에이전트 답변에는 협상 단가가 빠지는지** 확인하세요. 협상 단가가 계속 나오면 파일에 레이블이 저장됐는지, 질문한 계정이 정책 대상인지, 에이전트가 실제로 해당 SharePoint 지식 원본을 사용했는지 확인한 뒤 새 대화에서 재시험하세요.

## <span class="step-kicker">Step 3</span> 실습 리소스 정리
{: #step-3}

실습을 마치면 본인이 올린 샘플 문서 두 개를 삭제하세요. 강사는 모든 팀의 실습이 끝난 뒤 이번 실습을 위해 만든 DLP 정책을 끄세요.
