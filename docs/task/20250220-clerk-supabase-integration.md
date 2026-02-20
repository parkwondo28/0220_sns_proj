# 작업: Clerk + Supabase 통합 (모범 사례 적용)

**작업일**: 2025-02-20  
**요청**: [Clerk Supabase 통합 문서](https://clerk.com/docs/guides/development/integrations/databases/supabase)와 웹 검색, Context7 MCP를 활용한 공식 문서 검색을 기반으로 모범적인 사례에 맞춰 Supabase와 Clerk를 통합

---

## 작업 내용

### 1. Supabase Clerk 클라이언트 코드 개선

#### `lib/supabase/server.ts`
- `auth()` 비동기 처리 보강: `getToken` 존재 여부 확인 후 호출
- 환경 변수 누락 시 명시적 에러 메시지
- 파일 상단 JSDoc 추가 (기능, 의존성, 참고 문서)

#### `lib/supabase/clerk-client.ts`
- 환경 변수 검증 추가
- 파일 상단 JSDoc 추가

### 2. Supabase config.toml 업데이트

- Clerk Third-Party Auth 설정 주석 보강
- Clerk domain 설정 방법 안내 (로컬 개발용)

### 3. 통합 가이드 문서 작성

- `docs/clerk-supabase-integration.md` 생성
- Clerk 대시보드 → Supabase 통합 활성화 절차
- Supabase 대시보드 → Clerk Third-Party Auth 설정 절차
- 프로젝트 내 클라이언트 사용법 (Server/Client/anon/service-role)
- RLS 정책 예시
- 트러블슈팅 가이드

---

## 참고한 자료

- [Clerk Docs - Integrate Supabase with Clerk](https://clerk.com/docs/guides/development/integrations/databases/supabase)
- [Supabase Docs - Clerk Third-Party Auth](https://supabase.com/docs/guides/auth/third-party/clerk)
- Context7 MCP: `/clerk/clerk-docs`, `/supabase/supabase`, `/supabase/supabase-js`
- Tavily 검색: Clerk Supabase integration 2025 best practices

---

## 사용자 수동 작업 필요

1. **Clerk 대시보드**: [Supabase 통합](https://dashboard.clerk.com/setup/supabase) 활성화
2. **Supabase 대시보드**: Authentication → Providers → Clerk 추가 후 Clerk domain 입력

위 두 단계를 완료해야 Clerk 세션 토큰이 Supabase에서 정상 검증됩니다.
