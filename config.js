// ─────────────────────────────────────────────────────────────
//  SAFE MAP 설정 파일
//  README의 순서대로 값을 채우세요. (GitHub에서 이 파일만 고쳐도 돼요. 다시 빌드할 필요 없음)
//  여기 들어가는 값은 원래 공개돼도 괜찮은 값이에요. 비밀 키(OpenRouteService)는 절대 넣지 마세요!
//  firebase 값이 비어 있으면 "데모 모드"로 실행됩니다(내 기기에만 저장).
// ─────────────────────────────────────────────────────────────
export const CONFIG = {
  // Firebase 콘솔 > 프로젝트 설정 > 내 앱 > SDK 설정의 firebaseConfig를 그대로 붙여 넣기
  firebase: {
    apiKey: 'AIzaSyCjvXTbWwpFWUQIbEzPm37WLp6jFj56jn4',
    authDomain: 'safe-map-9d2e9.firebaseapp.com',
    projectId: 'safe-map-9d2e9',
    storageBucket: 'safe-map-9d2e9.firebasestorage.app',
    messagingSenderId: '368814676618',
    appId: '1:368814676618:web:3fdbc2aa77236c271feb73',
  },
  // Cloudflare Worker 주소 (예: https://safe-map-route.내이름.workers.dev)
  // 비어 있으면 길안내가 "데모 경로"로 동작합니다.
  workerUrl: 'https://safe-map-route.0611gareddug.workers.dev',
  // 폰 구글 로그인용 주소: Worker가 앱과 로그인(/__/auth)을 같은 주소에서 보여 준다.
  // README의 '폰 로그인 설정'을 마친 뒤 true로 두면, 폰에서는 이 주소로 옮겨서 로그인해요.
  mobileLoginViaWorker: false,
  // 위치를 못 받을 때 처음 보여 줄 지도 중심 (서울시청)
  defaultCenter: { lat: 37.5663, lng: 126.9779 },
  // 지도 배경 (OpenStreetMap 데이터 기반)
  tileUrl: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  tileAttribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> 기여자',
  safetyReportUrl: 'https://www.safetyreport.go.kr/',
};
export const FIREBASE_SDK = 'https://www.gstatic.com/firebasejs/10.12.2';
