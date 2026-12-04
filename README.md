# 우리집 크리스마스

책상 위의 작은 눈 마을. 사진이나 생성 이미지를 쓰지 않고, 종이 조각과 접힘을 Three.js로 만든 실시간 크리스마스 팝업북입니다.

## 바로 열기 / GitHub Pages

1. ZIP의 압축을 풉니다.
2. 폴더 안 `index.html`을 최신 Chrome, Edge, Safari에서 엽니다. WebGL 2가 필요합니다.
3. 배포하려면 GitHub Pages의 공개 소스 브랜치(또는 `docs/`) 안에 `christmas-pop-up` 폴더 전체를 복사합니다. 하위 폴더 구조를 유지해 올리면 `.../christmas-pop-up/`에서 열립니다. 기존 홈 페이지는 건드릴 필요가 없습니다. 서버 코드, 빌드, 계정, API 키 및 외부 CDN은 필요하지 않습니다.

## 책상 위에서 보기

- 화면을 톡 누르면 종이 구조물이 내려가거나 펼쳐집니다. 손가락이나 마우스로 끌면 시점이 돌아갑니다.
- 첫 입력에서 음악을 시작합니다. 아래 `음악 켜기/끄기` 버튼으로 제어할 수 있습니다.
- `전체화면` 버튼을 누릅니다. iPad Safari 등 전체화면을 제한하는 브라우저에서는 간소화 화면을 적용합니다. 주소창 없는 액자로 사용하려면 Safari 공유 메뉴에서 `홈 화면에 추가`를 사용하세요.
- 화면 유지는 지원 브라우저에서 첫 입력 후 요청합니다. OS 잠금, 배터리 절약, 백그라운드 제한은 브라우저가 재정의할 수 없습니다.
- 시각은 기기 현지 시간입니다. D-Day는 매년 현지 12월 25일 00:00에 `메리 크리스마스!`로 바뀝니다. 다음 해 1월 1일부터 새 카운트다운이 시작됩니다.

## 캐롤

약 7분 동안 `징글벨` → `We Wish You a Merry Christmas` → `장식하세(Deck the Halls)` → `고요한 밤` → `기쁘다 구주 오셨네` → `오 소나무(O Tannenbaum)` 순으로 연주되고 다시 첫 곡으로 이어집니다. 오래된 선율에 새 반주와 연결구를 붙여 펠트 피아노, 오르골, 벨 등을 런타임에 합성합니다. 기존 음원·가사·현대 편곡은 넣지 않았습니다. `창밖을 보라`는 원곡 권리 상태를 충분히 확인할 수 없어 수록하지 않았습니다.

- 참고: [Ohio State University Libraries: Public Domain Christmas Songs](https://library.osu.edu/site/copyright/2018/12/21/public-domain-christmas-songs)

## 파일

- `index.html`, `style.css`, `popup.bundle.js`: 배포 및 로컬 실행에 사용되는 화면, 스타일, 자체 포함 런타임.
- `scene.js`, `app.js`, `carols.js`: 읽고 수정할 수 있는 원본 소스. 수정 후 동봉된 `build.ps1`로 번들을 갱신합니다. 배포만 할 때는 이 과정이 필요하지 않습니다.
- `vendor/`: 로컬 Three.js r187. `lib/`: [xikhar/papercraft](https://github.com/xikhar/papercraft) 유틸리티와 참고용 원본 3D 하네스. MIT 고지는 `licenses/`에 있습니다.
