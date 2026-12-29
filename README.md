# 게임 클라이언트 포트폴리오 사이트

HTML/CSS/JS만으로 만든 정적 사이트입니다. 빌드 과정 없이 GitHub Pages에 그대로 올리면 됩니다.

## 화면 구성
| 파일 | 내용 |
|---|---|
| `index.html` | 1. 메인(대표 영상 자동재생) → 2. 프로젝트 목록 |
| `about.html` | 소개 · 이력 · 연락처 (메인의 "소개 · 이력" 버튼으로 열림) |
| `project.html?id=…` | 3. 프로젝트 상세 (요약 / 만든 것 / 문제 해결 탭) |
| `assets/js/data.js` | **내용은 전부 여기서 고칩니다** |
| `assets/media/` | 영상, GIF, 이미지, 이력서 PDF |

## 내용 바꾸기
1. `assets/js/data.js`를 엽니다.
2. `PROFILE`에 이름, 소개, 대표 수치, 연락처를 적습니다.
   - `photo`: 프로필 사진 경로 (About Me에 나옴). 세로 4:5 비율이 잘 맞습니다.
   - `strengths`: About Me 아래 강점 카드 2개
   - `career`: 02 Career & Contact의 교육 · 자격 · 수상 타임라인 (그룹을 더 추가해도 됩니다)
3. `PROJECTS`에 프로젝트를 적습니다.
   - 하나를 통째로 복사해서 늘리면 됩니다
   - `id`는 영어 소문자와 `-`만 쓰세요. 주소가 `project.html?id=이값`이 됩니다.
   - `featured: true`인 프로젝트가 메인 자동재생 영상에 순서대로 나옵니다.
   - 영상 경로를 비워 두면 색 자리표시가 보입니다.

## 영상 준비 팁
- **mp4 (H.264)** 로 저장하세요. 메인 영상은 15~30초, 720p, 10MB 이하를 권장합니다.
- 브라우저는 소리 있는 자동재생을 막기 때문에 메인 영상은 음소거로 재생됩니다. 소리가 필요 없게 편집하세요.
- GitHub은 파일 하나가 **100MB를 넘으면 올라가지 않습니다.** 긴 영상은 YouTube에 올리고 `links.video`에 주소를 적으세요.
- ffmpeg로 줄이기:
  ```
  ffmpeg -i 원본.mp4 -vf scale=1280:-2 -c:v libx264 -crf 28 -an -movflags +faststart 결과.mp4
  ```

## 내 컴퓨터에서 미리 보기
`index.html`을 더블클릭해도 열립니다.

## GitHub Pages에 올리기
1. GitHub에서 새 저장소를 만듭니다. 이름을 **`내아이디.github.io`** 로 하면 주소가 `https://내아이디.github.io`가 됩니다.
2. 이 폴더(`site`) 안의 파일 전부를 저장소 최상단에 올립니다.
   ```
   git init
   git add .
   git commit -m "portfolio"
   git branch -M main
   git remote add origin https://github.com/내아이디/내아이디.github.io.git
   git push -u origin main
   ```
3. 저장소 **Settings → Pages → Build and deployment**에서 Source를 `Deploy from a branch`, Branch를 `main` / `(root)`로 저장합니다.
4. 1~2분 뒤 `https://내아이디.github.io` 에서 확인합니다.

이후에는 파일을 고치고 `git add . && git commit -m "수정" && git push` 만 하면 바로 반영됩니다.

## 올릴 때
`assets/js`나 `assets/css`를 고쳤으면 `index.html`, `about.html`, `project.html`의 `?v=` 뒤 숫자를 바꾸세요. 방문자 브라우저가 옛 파일을 쓰지 않게 합니다.
