# 서재(Seojae) v0.8.1 — Antigravity 핸드오프 & 버전 관리 가이드

## 포함된 파일
- `index.html`: 최신 단일 파일 웹 앱 (`APP_VERSION = 'v0.8.1'`)
- `VERSION`: 현재 릴리스 버전 (`0.8.1`)
- `CHANGELOG.md`: 버전별 변경 이력 (SemVer)
- `.gitignore`: `.env.local`, `.DS_Store`, `node_modules/`, `.vercel/` 제외 규칙

## Git 초기 세팅 & 태그 명령어 (터미널 복붙용)
```bash
git init
git add .
git commit -m "feat: initialize Seojae reading tracker v0.6.0"
git tag -a v0.6.0 -m "Release v0.6.0"
```

## Antigravity에서 버전 올릴 때 규칙
1. 기능 추가 시 `MINOR` 증가 (`v0.6.0` -> `v0.7.0`), 버그 수정 시 `PATCH` 증가 (`v0.6.1`).
2. `index.html` 상단의 `APP_VERSION`, `APP_BUILD_DATE`, `CHANGELOG` 배열과 루트의 `VERSION`, `CHANGELOG.md`를 함께 갱신.
3. 커밋 후 `git tag -a vX.Y.Z -m "Release vX.Y.Z"`로 릴리스 태그 기록.
