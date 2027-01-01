# GEMINI.md — INWARD (구 서재 / 저장소 paulkim910728/Seojae)

이 파일은 Google Antigravity(Gemini)가 이 저장소에서 일할 때 먼저 읽는 안내입니다. 버전 규칙은 `ANTIGRAVITY_HANDOFF.md`도 함께 보세요. 2027-01-01 Claude에서 넘겨받은 내용 기준.

## 프로젝트
- INWARD: 독서 기록 웹앱(진도, 원문 문장·내 생각 메모, 7일 리듬, 완독 서가, AI 독서 코치, 옵시디언 .md 내보내기).
- 배포: https://paulkim910728.github.io/Seojae/ (main → GitHub Pages)
- 백엔드: Supabase "SeoJae"(ref `gxhxeipekggkejkjhybr`). 테이블 `books`, `memos`(quote 칸), `reading_logs`, `user_settings`(계정별 RLS + Realtime). Edge Function `search-books`(Google Books 키 서버 보관 + Open Library 폴백).

## 구조
- `index.html` — 앱 전체(단일 파일). `APP_VERSION`, `APP_BUILD_DATE`, `CHANGELOG` 배열이 위쪽에 있음.
- `VERSION`, `CHANGELOG.md`, `ANTIGRAVITY_HANDOFF.md`, `.gitignore`

## 지금 상태 (2027-01-01)
- main = **v0.9.1** (`4949cd5`, iPad 슬라이더 오터치 방지, 원 전용 드래그, 되돌리기 토스트).
- 브랜치 `feat/beta-polish` = v0.9.0(`ec6a305`) 기준 개선안 6커밋(검색 표지, 첫 화면 안내, 별점·한줄평·읽기 중단, 한 해 목표·결산·공유 카드, PWA 홈 화면 설치, 새 아이콘). **미병합.**
- v0.9.1 위로 옮기면 두 번째 커밋(first-screen-guide)에서 `index.html` 충돌이 남(1/1 시험).

## 꼭 지킬 것
1. 기존 `seojae` JSON 백업 형식과 호환 유지.
2. Supabase 테이블 이름·칸 이름을 바꾸지 말 것. Google Books 키는 서버(`search-books`)에만.
3. 버전: 기능 추가는 MINOR, 버그 수정은 PATCH. `APP_VERSION`, `APP_BUILD_DATE`, `CHANGELOG` 배열, `VERSION`, `CHANGELOG.md`를 함께 갱신하고 태그.
4. PWA를 넣은 뒤 `sw.js`를 고치면 맨 위 `SW_VERSION`을 올릴 것. 모든 경로는 상대 경로.
5. 공유 카드에 "내 생각" 메모를 넣지 말 것.
6. 바코드로 책 추가는 소유자가 보류함(넣지 말 것).

## 일하는 방식
- 작업 전 `git status`, `git diff --stat` 확인. 구현 전 3줄 정리(목표 / 수정 파일 / 검증 방법).
- main 직접 커밋 금지. 브랜치 → 소유자 폰 확인 → 병합.
- Supabase SQL·설정 변경은 소유자에게 요청.
- 완료 보고는 구글 문서 "[AI 오피스] Antigravity 작업함"에.

## 다음 작업
1. `feat/beta-polish`를 main(v0.9.1) 위로 옮긴 새 브랜치(예: `feat/beta-polish-v0.10`) 만들기. 충돌은 v0.9.1의 슬라이더·되돌리기를 유지하고 개선안을 더하는 쪽으로. 버전 v0.10.0.
2. 소유자 폰(아이폰 Safari, 안드로이드 Chrome)에서 홈 화면 설치·로그인 복귀·공유 카드 확인 후 병합.
3. 모바일 UI: PC 옵시디언 모달 닫기 버튼 대비, 모바일 책 카드 버튼 38~44px, 책 소개 접기.
4. 한 해 목표를 기기 저장에서 `user_settings` 동기화로 옮길지 소유자에게 확인.
