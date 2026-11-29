# 산타 포즈 챌린지

크리스마스 파티용 단체 게임. 4팀 대표가 앱이 보여주는 크리스마스 포즈를 동시에 따라 하면, AI(MediaPipe Pose)가 각자의 일치도를 % 로 매기고, 관객 팀들은 AI가 누구를 1등으로 뽑을지 맞힌다.

## 설치 (갤럭시 탭)
1. 이 저장소의 **Releases** 에서 최신 `santa-pose-challenge.apk` 를 탭에서 내려받는다.
2. 설치할 때 "출처를 알 수 없는 앱" 허용을 묻으면 허용한다.
3. 처음 "실제 카메라로 시작"을 누르면 카메라 권한을 허용한다.

AI 모델이 앱 안에 들어 있어서 설치 후에는 인터넷 없이 동작한다.

## 구조
- `app/src/main/assets/www/index.html` — 게임 전체 (HTML/JS)
- `app/src/main/java/.../MainActivity.java` — 게임을 전체화면 WebView로 띄우고 카메라 권한을 처리
- `.github/workflows/build.yml` — 푸시할 때마다 AI 모델·MediaPipe·폰트를 받아 넣고 APK를 빌드해 Release 에 올림
