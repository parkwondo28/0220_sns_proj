/**
 * @file client.ts
 * @description 인증 불필요한 공개 데이터용 Supabase 클라이언트
 *
 * anon key만 사용. RLS 정책이 anon에 허용한 데이터만 접근 가능.
 * Server/Client Component 모두 사용 가능.
 */

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY must be set"
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
