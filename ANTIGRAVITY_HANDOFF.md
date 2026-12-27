# INWARD (구 서재 / Seojae) v0.9.0 — Antigravity 핸드오프 & 버전 관리 가이드

## 포함된 파일
- `index.html`: 최신 단일 파일 웹 앱 (`APP_VERSION = 'v0.9.0'`, INWARD Obsidian & Brass 리브랜딩 · 7일 리듬 · 완독 서가 · 문장 서랍 & AI 리콜)
- `VERSION`: 현재 릴리스 버전 (`0.9.0`)
- `CHANGELOG.md`: 버전별 변경 이력 (SemVer)
- `.gitignore`: `.env.local`, `.DS_Store`, `node_modules/`, `.vercel/` 제외 규칙

## 주요 인프라 구성
- **GitHub Pages**: `https://paulkim910728.github.io/Seojae/` (`main` 브랜치 자동 배포)
- **Supabase Project**: `gxhxeipekggkejkjhybr` (`ap-northeast-2`)
  - 정규화 테이블: `books`, `memos` (`quote` 컬럼 포함), `reading_logs`, `user_settings` (계정별 RLS + Realtime)
  - Edge Function: `search-books` (Google Books API Key 서버 보관 + Open Library 폴백)

## Antigravity에서 버전 올릴 때 규칙
1. 기능 추가 시 `MINOR` 증가 (`v0.9.0` -> `v0.10.0`), 버그 수정 시 `PATCH` 증가 (`v0.9.1`).
2. `index.html` 상단의 `APP_VERSION`, `APP_BUILD_DATE`, `CHANGELOG` 배열과 루트의 `VERSION`, `CHANGELOG.md`를 함께 갱신.
3. 커밋 후 `git tag -a vX.Y.Z -m "Release vX.Y.Z"`로 릴리스 태그 기록.
