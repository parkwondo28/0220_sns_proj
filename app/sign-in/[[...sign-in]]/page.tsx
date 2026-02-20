/**
 * @file page.tsx
 * @description Clerk 로그인 페이지
 *
 * ClerkProvider의 localization={koKR}로 한국어가 적용됩니다.
 * @see https://clerk.com/docs/guides/customizing-clerk/localization
 */

import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
      <SignIn />
    </div>
  );
}
