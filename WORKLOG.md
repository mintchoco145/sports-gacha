# 작업 기록

최신 날짜를 위에 적는다. 12-22까지의 항목은 Git 커밋 기록을 바탕으로 정리했다.

## 2026-12-23
- 사이트 열림 확인: 대시보드, 운동 뽑기, 카드뉴스, GLOWLAB, 뷰티 이력서
- 대시보드(Firebase Firestore): 비공개 임시 기록으로 저장·새로고침 유지·삭제 확인 (임시 기록은 삭제함)
- 운동 뽑기 DB(Supabase): 읽기 확인. 뷰티 이력서 DB(Supabase): 응답만 확인, 로그인 저장은 미확인
- `chore/workspace-setup`을 `main`에 합치고 푸시 (`b790072`)
- 대시보드 백업: `Downloads`의 `growth-archive-backup-2026-12-23.json`(기록 1개), `growth-dashboard-backup-2026-12-23.zip`(원본 폴더+기록). zip은 USB에 복사함
- 대시보드 로그아웃 (크롬, 앱 내 브라우저)
- 바탕 화면 자료 압축(`Downloads\desktop-backup-2026-12-23.zip`)은 **실패**: C 드라이브 공간 부족. 불완전한 파일은 삭제함
- 바탕 화면 자료를 USB(`D:\desktop-backup-2026-12-23.zip`, 약 1.9GB)에 백업. 파일 538개 모두 원본과 해시 일치 (`mintchoco_lover`, `beauty-resume` 폴더는 제외)
- 세이브 지점 태그 `savepoint-2026-12-23` 생성 (`my-home`, `glowlab`, 로컬만)
- 인계 스킬 `.claude/skills/handoff/SKILL.md` 추가
- 위 기록과 스킬을 커밋해 `chore/workspace-setup`에 푸시 (`7ff7300`, `main`에는 미반영)
- C 드라이브 여유 약 1.1GB → 7.46GB: npm 캐시와 오래된 임시 파일 삭제, Anaconda3 제거

## 2026-12-22
- 작업 공간 점검: 카드뉴스 원본을 `cardnews/source/`에 백업, 무시 설정과 협업 문서·스킬 추가
- 수업 작업물 `glowlab/`을 작업 공간에 복사 (원본 유지)
- `beauty-resume`를 이 저장소에서 분리, 분리 전 Supabase 클라우드 저장 추가
- 카드뉴스 "글로벌 라이프 도전기" 웹사이트 배포, 이전·다음 버튼이 있는 슬라이드로 변경
- 성장 기록장 대시보드 My Growth Archive 제작 (https://my-growth-archive.web.app)
- 바탕 화면에 문서 전용 작업 지도 `내_작업실` 생성

## 2026-12-21
- `beauty-resume` 제작: 영문 이력서 모드, 자기소개서 도우미, 네이비 테마

## 2026-12-17
- 오늘의 운동 뽑기 제작: 전체 순위(Supabase), 종목 추가, 하루 제한, 공유
- GLOWLAB 시제품 제작 후 별도 저장소(glowlab)로 이동

## 현재 파일 구조
- `my-home/`: `index.html`·`config.js`(운동 뽑기), `supabase/`, `archive/`, `cardnews/`, `cardnews-site/`, `beauty-resume/`(복사본), `glowlab/`(자체 저장소), `.claude/skills/`(`interview`, `wrapup`, `handoff`)
- 백업: USB `D:\desktop-backup-2026-12-23.zip`
- 바깥: 바탕 화면의 `beauty-resume/`(실제 작업), `내_작업실/`(문서 지도, Git 없음)
- 대시보드 원본: `G:\내 드라이브\평택대학교 AI 교육실습`

## 다음 할 일
- [x] 실패한 `desktop-backup-2026-12-23.zip` 삭제
- [x] 바탕 화면 과제·취업 자료, `내_작업실`, `sports-gacha` zip·pdf 백업 → USB(D:)
- [x] 과제 제출 확인: 수업 시트에 대시보드 링크, 강사님께 아카이브 주소 전달 (2026-12-23 본인 확인)
- [x] GitHub 로그인 메일 변경: 필요 없음 (본인 계정 사용, 2026-12-23 본인 확인)
- [ ] (선택) 대시보드 프로젝트 카드 링크 3개, 푸터 "초안" 삭제
- [x] 원본과 복사본 중 `glowlab` 작업 위치 정하기 → `my-home/glowlab`
- [x] 변경 사항 커밋 (`chore/workspace-setup` 브랜치)
