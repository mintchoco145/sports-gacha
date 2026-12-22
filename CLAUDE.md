# 작업 공간 안내

## 폴더 역할
- 루트 `index.html`, `config.js`: 오늘의 운동 뽑기 (Vercel, https://sports-gacha.vercel.app). 옮기지 않는다.
- `supabase/`: 운동 뽑기 DB 스키마
- `archive/`: 이전 버전
- `cardnews/`: 카드뉴스 결과물과 제작 스크립트, 원본 그림(`source/`)
- `cardnews-site/`: 카드뉴스 웹사이트 (Firebase, https://global-life-challenge.web.app)
- `beauty-resume/`: 복사본. 실제 작업은 바깥 폴더의 별도 저장소에서 한다.
- `glowlab/`: GLOWLAB 쇼핑 프로토타입 복사본. 자체 Git 저장소가 있고 https://mintchoco145.github.io/glowlab/ 로 배포한다.

## 명령
- 카드뉴스 다시 만들기: 루트에서 `python cardnews/make.py` (결과 파일을 덮어쓴다)
- 카드뉴스 사이트 미리보기: `python -m http.server 5179 --directory cardnews-site/public`
- 카드뉴스 사이트 배포: `cardnews-site/`에서 `firebase deploy --only hosting`

## 규칙
- 답변은 한국어로 한다.
- 파일을 옮기거나 덮어쓰거나 지우기 전에 먼저 확인받는다.
- 커밋과 배포는 요청받았을 때만 한다.
- `git add .`를 쓰지 않고 파일을 골라 추가한다.
- 이력서, 증명서 같은 개인정보 파일은 커밋하거나 배포하지 않는다.
