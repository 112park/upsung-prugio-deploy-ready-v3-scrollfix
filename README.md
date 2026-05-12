# 업성 푸르지오 레이크시티 배포본

## 바로 배포 방법
1. 이 폴더 전체를 GitHub 레포지토리에 올립니다.
2. Vercel에서 해당 레포지토리를 Import 합니다.
3. Framework Preset은 `Other` 또는 자동 감지 그대로 두면 됩니다.
4. Deploy를 누르면 `index.html` 기준으로 바로 화면이 나옵니다.

## 상담 신청 DB 저장 설정
문의폼은 `/api/register`로 전송되며 Vercel Serverless Function에서 Supabase에 저장합니다.
Vercel Project Settings → Environment Variables에 아래 값을 넣으세요.

- `SUPABASE_URL` : Supabase Project URL
- `SUPABASE_SERVICE_ROLE_KEY` : Supabase service role key 권장. 서버 환경변수에만 넣으세요.
- `SUPABASE_TABLE` : 기본값은 `customers`입니다. 테이블명이 다르면 넣으세요.

현재 API는 기존 상담 테이블에 맞추기 쉽도록 최소 컬럼만 저장합니다.
필요 컬럼: `name`, `phone`, `message`, `agree_marketing`

서비스, 희망일시, 연령대 정보는 `message` 안에 묶어서 저장됩니다.

## 도메인 연결 후 수정 권장
`robots.txt`, `sitemap.xml`, `index.html`의 canonical/OG URL은 배포 도메인에 맞춰 바꾸면 SEO에 더 좋습니다.
현재는 잘못된 기존 워드프레스 도메인으로 canonical이 잡히지 않도록 안전하게 정리해두었습니다.

## 이번 정리 내용
- 깨진 한글 파일명 구조를 `index.html + assets/`로 정리
- `.다운로드`가 붙어 깨지던 JS/CSS 경로 제거
- 외부 워드프레스/Elementor API 참조 제거
- 오래된 원본 도메인 링크를 현재 페이지 앵커로 변경
- 이미지 WebP 재압축 및 lazy loading 적용
- Vercel 정적 배포/서버리스 API 구성 추가
- `robots.txt`, `sitemap.xml`, `favicon.svg`, `site.webmanifest` 추가
