# Changelog

All notable changes to **INWARD** (formerly **서재 / Seojae**) are documented in this file.
Versioning follows [Semantic Versioning](https://semver.org/) (`MAJOR.MINOR.PATCH`).

## [0.9.0] - 2026-12-27
### Changed
- 글로벌 브랜드 리브랜딩: **INWARD** (옵시디언+샴페인 브라스 입체 심볼, Didone 세리프 워드마크, 파비콘 및 iOS 홈 화면 타이틀)
- **01 · Obsidian & Brass** 디자인 시스템 전면 적용 (라이트 기본: Alabaster & Brass / 다크 모드: Obsidian & Brass)
- 모바일(390px) UI 전면 정리: Pretendard Variable 웹폰트 + `word-break: keep-all`, 1줄 슬림 헤더, `⚙️ 설정 · 도구` 바텀시트, 6탭 균등 정렬
- 기존 12주 독서 잔디를 직관적인 **7일 리듬 바**(월~일 캡슐 그래프 · 목표선 · 이번 주 합계 · 집중 시간 · 읽기 속도)로 교체

### Added
- **완독 탭 전용 `MY ARCHIVE · 완독 서가`**: 완독한 책들이 분량에 비례하는 양장 책등으로 황동 선반 위에 차곡차곡 쌓이며, 클릭 시 해당 책 상세·메모로 바로 이동
- **`❝` 3초 문장 · 페이지 퀵 북마크**: 책 카드 하단 `❝` 버튼으로 책 속 원문(`quote`)과 내 생각(`text`)을 분리 저장 및 AI 코치 정리 지원
- **`INWARD ECHO · 오늘의 되새김`**: 매일 내 서재 문장 1개를 꺼내 보여주는 리서피스 카드 (`↻ 다른 문장` 셔플 · 책 상세 점프)
- **`❝ 문장 서랍 · AI 리콜`**: 전체 서재 횡단 검색(키워드·`#태그`·페이지), 필터(`전체 / ❝ 원문만 / 완독 책만`), **✨ 내 문장에게 질문하기** (Gemini 2.5 Flash + 로컬 스마트 리콜 폴백)
- Supabase `public.memos.quote` 컬럼 연동 및 옵시디언(`.md`) 추출 시 `❝ 원문` · `✍️ 내 생각` 자동 구조화 (기존 `seojae` JSON 백업 100% 호환)

## [0.8.1] - 2026-12-26
### Fixed
- Google Books API 무인증 429 한도 초과 문제를 해결하기 위해 Supabase Edge Function(`search-books`) 프록시 연동 (API 키 서버 보관)
- 한국어·글로벌 검색 자동 폴백(Google Books + Open Library) 및 검색 결과 하단 `직접 입력하기` 버튼 상시 제공

## [0.8.0] - 2026-12-26
### Added
- Supabase Auth 정식 계정 로그인 모달 추가 (이메일·비밀번호 로그인/회원가입/비밀번호 재설정 + Google 소셜 로그인)
- 정규화된 멀티유저 DB 스키마 정식 연동 (`books`, `memos`, `reading_logs`, `user_settings` + `user_id` RLS + Realtime 구독)
- 최초 로그인 시 로컬 서재 데이터 자동 UUID 변환 및 클라우드 마이그레이션
- 동기화 오류 실시간 표시 (가짜 초록불 제거)

## [0.7.0] - 2026-12-26
### Added
- Google Books 표지 이미지(`coverUrl` / `cover_url`) 검색·저장 및 책 카드 · 상세 · 월간 캘린더 · 타이머 탭 표시
- AI 독서 코치(`✨ AI 설정` 모달, Gemini 2.5 Flash 메모 정리·피드백·해시태그·후속 질문 + 무료 로컬 스마트 정리 폴백)
- 책별 독서 코스(`⚡ 속도·완독 코스` / `🧠 사색·정리 코스`) 및 목표 설정
- 독서 메모 템플릿 3종(`고전·인문형`, `에세이형`, `실용·액션형`) 및 메모 삭제·AI 피드백 복사 기능
- 옵시디언(`.md`) 추출 시 AI 코치 피드백·해시태그·독서 코스 메타데이터 자동 포함

## [0.6.0] - 2026-12-26
### Added
- 앱 상단 `v0.6.0` 버전 배지 및 업데이트 이력 모달 추가
- 옵시디언(`.md`) 내보내기 YAML 프론트매터에 앱 버전(`source: "서재 v0.6.0"`) 자동 기록
- Git 버전 관리용 `VERSION`, `CHANGELOG.md`, `.gitignore` 추가

## [0.5.0] - 2026-12-22
### Added
- 옵시디언(`.md`) 메모 추출 모달 (전체 서재 / 메모 있는 책 / 특정 책 1권)
- YAML 프론트매터, 인용 콜아웃(`> [!quote]`), `.md` 저장, 클립보드 복사, `obsidian://new` 딥링크

## [0.4.0] - 2026-12-22
### Changed
- 기본 테마를 아쿠아 브리즈(`#22D3EE`) 라이트 모드로 전환
- 상단 토글로 미드나잇 인디고 + 라벤더 스카이 다크 모드 전환 지원

## [0.3.0] - 2026-12-21
### Added
- 전용 `⏱ 타이머` 탭 (원형 스톱워치, 빗소리 Web Audio API, Wake Lock, 하단 미니 타이머 바)
- 읽는 중 즉시 메모, 실시간 읽기 속도(`쪽/시간`) 및 완독 예측(`남은 시간`, `D-day`, 계산 공식)

## [0.2.0] - 2026-12-20
### Added
- Supabase JS 실시간 DB 동기화(`books`, `reading_logs`, `app_settings`) 및 `localStorage` 자동 폴백

## [0.1.0] - 2026-12-19
### Added
- 원탭 슬라이더 · 퀵 버튼 · 숫자 키패드 진행률 업데이트, 도서 자동 검색
- 책 표지 월간 캘린더, 오늘 목표, 12주 잔디, JSON 백업·복원
