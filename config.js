// 관리자 페이지 접속 정보 — Supabase 프로젝트 만든 뒤 채움.
// 둘 다 공개돼도 되는 값이에요 (anon 키는 '손님용' 키. 실제 자료는 로그인 + 2단계 인증 + 관리자 등록이 있어야 보임).
// service_role 키는 절대 여기 넣지 않는다.
window.JIKGU_ADMIN = {
  SUPABASE_URL: "https://efuaaprzqsbxgphiblex.supabase.co",       // 예) https://xxxx.supabase.co
  SUPABASE_ANON_KEY: "sb_publishable_UdX7-s-JgdRD5DD2H3T9Og_2L-PQBCh",  // publishable 키 (공개용)
};
