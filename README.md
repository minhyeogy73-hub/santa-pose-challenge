# 카메라 게임 (산타 포즈 챌린지 + 표정 한판)

앱 하나에 두 게임이 들어 있다. 첫 화면에서 고른다.

- **표정 한판**: 둘이 나란히 앉아 웃음 참기, 표정 따라하기로 겨루는 얼굴 인식 게임 (MediaPipe Face Landmarker)
- **산타 포즈 챌린지**: 아래 설명

## 산타 포즈 챌린지

크리스마스 파티용 단체 게임. 4팀 대표가 앱이 보여주는 크리스마스 포즈를 동시에 따라 하면, AI(MediaPipe Pose)가 각자의 일치도를 % 로 매기고, 관객 팀들은 AI가 누구를 1등으로 뽑을지 맞힌다.

## 설치 (갤럭시 탭)
1. 이 저장소의 **Releases** 에서 최신 `camera-games.apk` 를 탭에서 내려받는다.
2. 설치할 때 "출처를 알 수 없는 앱" 허용을 묻으면 허용한다.
3. 처음 "실제 카메라로 시작"을 누르면 카메라 권한을 허용한다.

AI 모델이 앱 안에 들어 있어서 설치 후에는 인터넷 없이 동작한다.

## 구조
- `app/src/main/assets/www/index.html` — 게임 선택 화면
- `app/src/main/assets/www/santa/`, `face/` — 각 게임 (HTML/JS)
- `app/debug.keystore` — 개인 설치용 고정 디버그 서명 키 (업데이트를 기존 앱 위에 설치할 수 있게). 스토어 배포용 아님
- `docs/` — 같은 게임의 웹 버전 (GitHub Pages)
- `app/src/main/java/.../MainActivity.java` — 게임을 전체화면 WebView로 띄우고 카메라 권한을 처리
- `.github/workflows/build.yml` — 푸시할 때마다 AI 모델·MediaPipe·폰트를 받아 넣고 APK를 빌드해 Release 에 올림
