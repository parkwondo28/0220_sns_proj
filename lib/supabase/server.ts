/**
 * @file server.ts
 * @description Clerk + Supabase 네이티브 통합 클라이언트 (Server Component / Server Action용)
 *
 * 2025년 4월 이후 권장 방식 (JWT 템플릿 deprecated):
 * - Clerk 대시보드에서 Supabase 통합 활성화 시 session token에 role: "authenticated" 자동 추가
 * - auth().getToken()으로 현재 세션 토큰을 Supabase 요청에 주입
 * - Supabase가 Clerk 도메인으로 토큰 검증 (Third-Party Auth)
 *
 * @dependencies @clerk/nextjs, @supabase/supabase-js
 * @see https://clerk.com/docs/guides/development/integrations/databases/supabase
 * @see https://supabase.com/docs/guides/auth/third-party/clerk
 */

import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { auth } from "@clerk/nextjs/server";

/**
 * Supabase 클라이언트 생성 (퀵스타트 호환)
 *
 * Supabase Next.js 퀵스타트 문서의 `await createClient()` 패턴과 호환됩니다.
 * 내부적으로 createClerkSupabaseClient를 사용합니다.
 *
 * @see https://supabase.com/docs/guides/getting-started/quickstarts/nextjs
 */
export async function createClient() {
  return createClerkSupabaseClient();
}

/**
 * Clerk 세션 토큰을 사용하는 Supabase 클라이언트 생성
 *
 * Server Component, Server Action, Route Handler에서 사용.
 * 각 요청 컨텍스트의 인증 상태에 따라 토큰이 자동 주입됩니다.
 *
 * @example
 * ```tsx
 * // Server Component
 * import { createClerkSupabaseClient } from '@/lib/supabase/server';
 *
 * export default async function MyPage() {
 *   const supabase = createClerkSupabaseClient();
 *   const { data } = await supabase.from('table').select('*');
 *   return <div>...</div>;
 * }
 * ```
 */
export function createClerkSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY must be set"
    );
  }

  return createSupabaseClient(supabaseUrl, supabaseKey, {
    async accessToken() {
      const { getToken } = await auth();
      return getToken ? await getToken() : null;
    },
  });
}
