# Agent 365 보안·거버넌스 실습 가이드

[워크숍 열기](https://jongin-designmeai.github.io/agent-365/)

GitHub Pages가 `main` 브랜치의 `/docs`를 Jekyll로 게시합니다.

- 워크숍 안내는 `docs/index.md`, 주제 소개는 `docs/labs/`, 주제 메뉴 이름은 `docs/_data/chapters.yml`에서 수정합니다.
- 실습 단위마다 별도 Markdown 파일을 사용하고 본문은 `Step 1`, `Step 2`처럼 조작 순서로 나눕니다. 예를 들어 [재무 에이전트 만들기 원본](docs/_steps/1-1.md)의 `chapter`, `step`, `title`, `role`, `minutes`가 메뉴·제목·계정·단계 예상 시간을 구성합니다. 공개 주소는 `permalink`로 지정합니다. 예를 들어 `/labs/publish/1-1/`이며, 개편 전 주소는 `redirect_from`으로 유지합니다.
- 단계의 설명 아래에 있는 `figure.html` include로 캡처를 배치합니다. 자체 캡처는 `docs/assets/img/`에 추가하고 include에 `credit="workshop"`을 지정합니다. 공개 전에 실습 계정과 테넌트 식별 정보를 확인하세요.
- [저작권 안내](docs/notices.md) · [Microsoft 원본 라이선스](docs/microsoft-images-license.txt)
