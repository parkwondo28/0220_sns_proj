/**
 * @file page.tsx
 * @description Supabase Next.js 퀵스타트 데모 페이지
 *
 * instruments 테이블에서 데이터를 조회하여 Supabase 연결을 검증합니다.
 * @see https://supabase.com/docs/guides/getting-started/quickstarts/nextjs
 */

import { createClient } from "@/lib/supabase/server";
import { Suspense } from "react";

async function InstrumentsData() {
  const supabase = await createClient();
  const { data: instruments, error } = await supabase
    .from("instruments")
    .select();

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">
        <p className="font-medium">Supabase 연결 오류</p>
        <p className="mt-1 text-sm">{error.message}</p>
      </div>
    );
  }

  return (
    <pre className="overflow-auto rounded-lg border bg-muted p-4 text-sm">
      {JSON.stringify(instruments, null, 2)}
    </pre>
  );
}

export default function InstrumentsPage() {
  return (
    <div className="container mx-auto max-w-2xl space-y-4 py-8">
      <h1 className="text-2xl font-bold">Supabase 연결 테스트</h1>
      <p className="text-muted-foreground">
        instruments 테이블에서 데이터를 조회합니다.
      </p>
      <Suspense fallback={<div>Loading instruments...</div>}>
        <InstrumentsData />
      </Suspense>
    </div>
  );
}
