# ✈️ 우리가족 스마트 여행 플래너

가족 여행의 장소·일정·가계부·준비물을 한 곳에서 관리하는 웹 앱이에요.
휴대폰에서 열고 "홈 화면에 추가"하면 앱처럼 쓸 수 있어요.

## 👨‍👩‍👧 가족과 같이 고치기 켜는 방법 (Firebase, 무료)

설정하지 않아도 앱은 지금처럼 잘 동작해요(이 기기에만 저장).
가족이 같은 여행을 함께 보고 고치려면 아래를 한 번만 해 주세요. 10분쯤 걸려요.

1. https://console.firebase.google.com 에 구글 계정으로 들어가서 **프로젝트 추가**를 눌러요.
   이름은 아무거나(예: `family-trip`). Google 애널리틱스는 꺼도 돼요.
2. 왼쪽 메뉴 **빌드 → Firestore Database → 데이터베이스 만들기**.
   위치는 `asia-northeast3 (서울)`, 시작 모드는 **프로덕션 모드**를 골라요.
   (**테스트 모드는 고르지 마세요.** 한 달 동안 누구나 읽고 쓸 수 있게 열려요)
3. Firestore 화면 위쪽 **규칙** 탭에서 원래 있던 내용을 지우고,
   이 저장소의 `firestore.rules` 파일 내용을 그대로 붙여 넣은 뒤 **게시**를 눌러요.
4. 프로젝트 개요 옆 ⚙️ → **프로젝트 설정** → 아래쪽 **내 앱**에서 웹 아이콘(`</>`)을 눌러 앱을 등록해요.
   (Firebase 호스팅은 체크하지 않아도 돼요)
5. 화면에 나오는 `const firebaseConfig = { ... };`에서 `{ ... }` 부분을 복사해요.
6. `index.html`에서 `const FIREBASE_CONFIG = null;` 줄을 찾아 `null` 자리에 붙여 넣고 저장해서 GitHub에 올려요.
   ```js
   const FIREBASE_CONFIG = {
       apiKey: "AIza...",
       authDomain: "family-trip.firebaseapp.com",
       projectId: "family-trip",
       storageBucket: "family-trip.firebasestorage.app",
       messagingSenderId: "1234567890",
       appId: "1:1234567890:web:abcdef"
   };
   ```
   이 값은 원래 공개되는 값이라 코드에 넣어도 괜찮아요. 보안은 3번의 규칙이 맡아요.

### 쓰는 법
- 여행을 열고 위쪽 🔗 → **초대 코드 만들기** → **초대 링크 보내기**로 카톡에 보내요.
- 가족은 링크를 누르거나, 앱 첫 화면 **가족 여행에 들어가기**에 코드 16자리를 넣으면 돼요. (`-`는 넣어도 되고 빼도 돼요)
- 누가 고치든 몇 초 안에 서로의 화면에 보여요. 인터넷이 끊겨도 쓸 수 있고, 연결되면 맞춰져요.
- 서로 다른 칸(예: 엄마는 준비물, 아빠는 가계부)을 동시에 고쳐도 둘 다 남아요.
  같은 칸(예: 둘 다 가계부)을 거의 같은 순간에 고치면 나중에 저장한 쪽이 남아요.

### 보안
- 초대 코드는 브라우저의 안전한 난수로 만든 16자리예요. 경우의 수가 너무 많아서 짐작으로 맞힐 수 없어요.
- 규칙(`firestore.rules`) 때문에 코드를 모르면 여행을 읽을 수도, 목록을 훑을 수도, 지울 수도 없어요.
- 그래도 코드를 아는 사람은 그 여행을 보고 고칠 수 있으니, 가족에게만 보내 주세요.
- 구글 계정과 GitHub 계정에 **2단계 인증**을 꼭 켜 두세요. Firebase와 앱 코드를 바꿀 수 있는 열쇠가 이 두 계정이에요.
  - 구글: https://myaccount.google.com/security → 2단계 인증
  - GitHub: https://github.com/settings/security → Two-factor authentication

### 알아 두면 좋은 점
- 무료 요금제(Spark)로 가족이 쓰기엔 충분해요. 카드 등록은 필요 없어요.
- 이 기기에서 여행을 지우거나 "같이 고치기 그만두기"를 해도 가족 쪽 여행은 그대로 남아요.

## 지도
- 카카오맵 JavaScript 키는 `index.html`의 `KAKAO_JS_KEY`에 있어요.
  [카카오 개발자 사이트](https://developers.kakao.com) → 내 애플리케이션 → 앱 설정 → 플랫폼 → Web에
  이 앱 주소(GitHub Pages 주소)만 등록해 두면, 다른 사이트에서 이 키를 쓸 수 없어요.
- 카카오맵을 못 불러오면 무료 기본 지도(OpenStreetMap)로 바뀌어요.

## 파일
- `index.html`: 앱 전체
- `sw.js`: 인터넷이 끊겨도 앱이 열리게 해 주는 파일
- `manifest.json`, 아이콘: 홈 화면 앱 설정
- `firestore.rules`: 가족과 같이 고치기용 Firebase 보안 규칙
- `neon/`: 예전 디자인 시안 (본 앱과 따로 동작)
