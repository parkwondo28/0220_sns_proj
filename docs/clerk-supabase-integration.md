# Clerk + Supabase 통합 가이드

2025년 4월 이후 권장되는 **네이티브 통합** 방식을 기준으로 작성되었습니다.
JWT 템플릿 방식은 deprecated 되었습니다.

## 참고 문서

- [Clerk 공식 문서 - Supabase 통합](https://clerk.com/docs/guides/development/integrations/databases/supabase)
- [Supabase 공식 문서 - Clerk Third-Party Auth](https://supabase.com/docs/guides/auth/third-party/clerk)

---

## 1. Clerk 대시보드에서 Supabase 통합 활성화

1. [Clerk 대시보드](https://dashboard.clerk.com) 로그인
2. **Configure** → **Integrations** → **Supabase** 이동
3. [Supabase 통합 설정 페이지](https://dashboard.clerk.com/setup/supabase)에서 **Activate Supabase integration** 클릭
4. 표시되는 **Clerk domain** (예: `your-instance.clerk.accounts.dev`) 복사

> 이 단계를 완료하면 Clerk 세션 토큰에 `role: "authenticated"` 클레임이 자동으로 추가됩니다.

---

## 2. Supabase 대시보드에서 Clerk를 Third-Party Auth로 추가

### Supabase Cloud 사용 시

1. [Supabase 대시보드](https://supabase.com/dashboard) 로그인
2. 프로젝트 선택 → **Authentication** → **Sign In / Up** (또는 **Providers**)
3. **Add provider** 클릭 → **Clerk** 선택
4. 1단계에서 복사한 **Clerk domain** 붙여넣기
5. 저장

### 로컬 개발 (Supabase CLI) 사용 시

`supabase/config.toml` 파일에서 다음 설정을 수정합니다:

```toml
[auth.third_party.clerk]
enabled = true
domain = "your-instance.clerk.accounts.dev"  # Clerk domain으로 교체
```

---

## 3. 프로젝트 내 Supabase 클라이언트 사용법

### Server Component / Server Action / Route Handler

```tsx
import { createClerkSupabaseClient } from "@/lib/supabase/server";

export default async function MyPage() {
  const supabase = createClerkSupabaseClient();
  const { data, error } = await supabase.from("users").select("*");
  // ...
}
```

### Client Component

```tsx
"use client";

import { useClerkSupabaseClient } from "@/lib/supabase/clerk-client";

export default function MyComponent() {
  const supabase = useClerkSupabaseClient();

  async function handleFetch() {
    const { data } = await supabase.from("users").select("*");
    // ...
  }

  return <button onClick={handleFetch}>조회</button>;
}
```

### 인증 불필요한 공개 데이터

```tsx
import { supabase } from "@/lib/supabase/client";
// anon key만 사용, RLS 정책이 anon에 허용한 데이터만 접근
```

### 관리자 권한 (RLS 우회)

```tsx
import { getServiceRoleClient } from "@/lib/supabase/service-role";
// 서버 전용, 클라이언트에 노출 금지
```

---

## 4. RLS 정책에서 Clerk 사용자 식별

Clerk 세션 토큰의 `sub` 클레임이 Clerk User ID입니다.
Supabase RLS 정책에서는 `auth.jwt()->>'sub'`로 접근합니다.

```sql
-- 예: user_id 컬럼이 Clerk ID인 테이블
CREATE POLICY "Users can view own data"
ON my_table FOR SELECT
TO authenticated
USING ((auth.jwt()->>'sub') = user_id::text);
```

---

## 5. 사용자 동기화 (Clerk → Supabase users 테이블)

이 통합은 **데이터베이스 접근 권한**만 제공합니다.
Clerk 사용자 정보를 Supabase `users` 테이블에 저장하려면:

- `SyncUserProvider` + `useSyncUser` 훅 사용 (이미 구현됨)
- 또는 [Clerk Webhooks](https://clerk.com/docs/guides/development/webhooks/overview) 사용

---

## 6. 환경 변수

`.env` 파일에 다음이 설정되어 있어야 합니다:

```bash
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=  # sync-user 등 관리자 작업용
```

---

## 7. 트러블슈팅

| 증상 | 확인 사항 |
|------|----------|
| 401 Unauthorized | Clerk 대시보드에서 Supabase 통합 활성화 여부 |
| RLS 정책 위반 | Supabase 대시보드에 Clerk domain 등록 여부 |
| 토큰에 role 없음 | Clerk Supabase 통합이 활성화되면 `role: "authenticated"` 자동 추가 |
