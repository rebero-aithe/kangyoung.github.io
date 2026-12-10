# 포트폴리오 (웹 + PDF)

내용은 `site/data.js` 하나만 수정하면 됩니다. 웹페이지와 PDF가 모두 같은 데이터로 만들어집니다.

- **화면**: 반응형 쇼케이스 (다크/라이트 테마, 핵심 성과 카드, 스크롤 애니메이션, 섹션 내비게이션)
- **인쇄/PDF**: 같은 페이지가 흰 배경의 A4 문서형 레이아웃으로 바뀜
- `profile.highlights`에 넣은 성과 수치는 첫 화면과 PDF 상단에 크게 표시됩니다.

## 폴더 구성

```
site/
  data.js      ← 포트폴리오 내용 (여기만 수정)
  index.html   ← 페이지 뼈대
  app.js       ← data.js를 읽어 화면을 그림
  style.css    ← 웹 스타일 + 인쇄(PDF) 스타일
scripts/
  build-pdf.mjs ← Playwright로 site/portfolio.pdf 생성
.github/workflows/deploy.yml ← 푸시하면 PDF 생성 + GitHub Pages 배포
```

## 1. 내 컴퓨터에서 확인하기

`site/index.html`을 브라우저로 바로 열어도 됩니다.
PDF가 필요하면 우측 상단 **인쇄 / PDF로 저장** 버튼을 누르고, 대상에서 "PDF로 저장"을 고르세요.
(인쇄 설정에서 "배경 그래픽"을 켜면 칩 색상까지 나옵니다.)

PDF 파일을 명령어로 만들고 싶다면:

```bash
npm install
npx playwright install chromium
npm run pdf        # site/portfolio.pdf 생성
```

## 2. GitHub Pages에 올리기

1. GitHub에서 새 저장소를 만듭니다. 저장소 이름을 `내아이디.github.io`로 하면 주소가 `https://내아이디.github.io`가 됩니다.
2. 이 폴더 전체를 그 저장소의 `main` 브랜치에 푸시합니다.
   ```bash
   git init
   git add .
   git commit -m "portfolio"
   git branch -M main
   git remote add origin https://github.com/내아이디/내아이디.github.io.git
   git push -u origin main
   ```
3. 저장소 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 바꿉니다.
4. **Actions** 탭에서 워크플로가 끝나면 사이트가 열리고, 페이지에 **PDF 다운로드** 버튼이 나타납니다.
   PDF 주소는 `https://내아이디.github.io/portfolio.pdf`입니다.

이후로는 `site/data.js`를 고쳐서 푸시할 때마다 웹과 PDF가 함께 갱신됩니다.

## 지원서에 넣을 때 팁

- 지원서의 포트폴리오 칸에는 웹 주소를, 파일 첨부 칸에는 `portfolio.pdf`를 넣으세요.
- 회사마다 강조할 프로젝트가 다르면 `projects` 배열의 순서만 바꿔서 다시 푸시하면 됩니다.
- PDF에서는 링크를 클릭할 수 없는 경우를 대비해 프로젝트 링크 주소가 함께 인쇄됩니다.
