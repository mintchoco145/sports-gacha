# 오늘의 운동 뽑기

도트 캡슐 뽑기로 오늘 할 운동을 정하는 게임. 13종목, 도감, 하루 5회 제한, 공유, 전체 순위(Supabase).

- 배포: https://sports-gacha.vercel.app
- 정적 사이트(`index.html` + `config.js`). `config.js`에 Supabase 공개 URL/anon 키가 들어 있고, 테이블은 `supabase/schema.sql` 참고.

## 글로벌 라이프 도전기 (카드뉴스)

- 배포: https://global-life-challenge.web.app
- `cardnews-site/`: 카드뉴스를 보여 주는 정적 사이트 (Firebase Hosting)
- `cardnews/`: 카드뉴스 PNG·PDF와 제작 스크립트. 원본 그림은 `cardnews/source/`

## 작업 문서

- `CLAUDE.md`: AI와 작업할 때의 규칙
- `WORKLOG.md`: 작업 기록
