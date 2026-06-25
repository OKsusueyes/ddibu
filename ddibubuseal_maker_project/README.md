# 💾 정방형 띠부실 스티커 메이커 (Ddibubuseal Maker)

사용자가 업로드한 모든 종류의 사진을 자동으로 깔끔한 **1:1 비율(정방형) 스티커** 형태로 크롭하고, 이름표와 도감번호를 합성해주는 초간단 순수 웹 기반 애플리케이션(Static Web App)입니다.

서버 연동 없이 오직 브라우저의 클라이언트 스크립트(HTML5 Canvas)로만 작동하므로, **GitHub Pages**나 **Render.com**의 프리티어(Free Static Site) 환경에서 **유지비 0원**으로 평생 무료 배포가 가능합니다.

---

## 📁 파일 구조 설명
- `index.html` : 웹앱의 뼈대를 담당하는 메인 파일 (Windows 98 스타일 레트로 윈도우 레이아웃)
- `style.css` : 플로피디스크 회색, 청록색 바탕, 입체감 있는 3D 테두리를 구현한 고품격 테마 파일
- `app.js` : 이미지 크롭 알고리즘, Canvas 드로잉 및 실시간 텍스트 매핑, 다운로드 기능을 가진 핵심 스크립트
- `render.yaml` : Render 서비스에서 인프라 구성을 자동 매핑해 주는 빌드 청사진 파일

---

## 🚀 GitHub 업로드 및 Render 무료 배포 프로토콜

### 1단계: GitHub 저장소 만들기
1. 본인의 깃허브 계정에 로그인한 후 **[New Repository]** 버튼을 클릭합니다.
2. 저장소 이름(예: `ddibu-sticker-maker`)을 정하고 Public으로 생성합니다.
3. 다운로드 받은 ZIP 파일의 압축을 푼 뒤, 폴더 안의 4개 파일(`index.html`, `style.css`, `app.js`, `render.yaml`, `README.md`)을 그대로 드래그앤드롭 하거나 Git CLI를 통해 **Root(최상위 디렉토리)**에 커밋 후 Push합니다.

### 2단계: Render.com 연동 및 무제한 무료 호스팅 배포
1. [Render(https://render.com/)](https://render.com/) 대시보드로 이동합니다.
2. 우측 상단의 **`New +`** 버튼을 클릭하고 **`Static Site`**를 선택합니다.
3. 깃허브 계정을 최초 연동한 후, 방금 만든 `ddibu-sticker-maker` 리포지토리를 선택(Connect)합니다.
4. 아래와 같이 빌드 설정을 아주 심플하게 세팅합니다.
   - **Name**: `ddibu-maker` (원하는 주소 명칭 결정)
   - **Branch**: `main` (또는 코드가 올라간 기본 브랜치)
   - **Build Command**: ` ` (아무것도 적지 말고 **공백 상태 유지**)
   - **Publish Directory**: `.` (점 하나만 입력하여 최상위 폴더 자체를 인덱싱)
5. 최하단의 **[Create Static Site]** 버튼을 누르면 배포 프로세스가 가동되며 약 30초~1분 이내에 세상에 단 하나뿐인 무료 웹 서비스 링크(`https://ddibu-maker.onrender.com`)가 정상 발급됩니다!
