# 작업: Supabase Next.js 연결 (퀵스타트 기반)

**작업일**: 2025-02-20  
**요청**: [Supabase Next.js 퀵스타트](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs) 문서와 웹 검색, Context7 MCP를 활용한 모범 사례 기반으로 Supabase 연결

---

## 작업 내용

### 1. server.ts에 createClient 퀵스타트 호환 API 추가

- Supabase 공식 퀵스타트의 `await createClient()` 패턴과 호환되도록 `createClient` 함수 추가
- 기존 `createClerkSupabaseClient` 유지 (Clerk 인증 연동)

### 2. instruments 테이블 마이그레이션

- `supabase/migrations/20250220120000_create_instruments_table.sql` 생성
- violin, viola, cello 샘플 데이터 포함
- RLS 활성화 + anon 공개 읽기 정책

### 3. 데모 페이지 생성

- `app/instruments/page.tsx`: Supabase 데이터 조회 데모
- 퀵스타트와 동일한 패턴으로 `createClient` 사용
- 에러 처리 및 로딩 상태 포함

### 4. client.ts 개선

- 환경 변수 검증 추가
- JSDoc 주석 추가

---

## 마이그레이션 적용 방법

### Supabase Cloud 사용 시

1. [Supabase 대시보드](https://supabase.com/dashboard) → SQL Editor
2. `supabase/migrations/20250220120000_create_instruments_table.sql` 내용 복사 후 실행

또는 Supabase CLI로:

```bash
supabase link --project-ref <프로젝트_REF>
supabase db push
```

### 로컬 Supabase 사용 시

```bash
supabase db reset
```

---

## 연결 확인

1. `pnpm dev` 실행
2. http://localhost:3000/instruments 접속
3. violin, viola, cello 데이터가 JSON으로 표시되면 연결 성공

---

## 참고 문서

- [Supabase Next.js 퀵스타트](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
- [Supabase SSR 클라이언트 생성](https://supabase.com/docs/guides/auth/server-side/creating-a-client)
