/**
 * @file page.tsx
 * @description Clerk 회원가입 페이지
 *
 * ClerkProvider의 localization={koKR}로 한국어가 적용됩니다.
 * @see https://clerk.com/docs/guides/customizing-clerk/localization
 */

import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
      <SignUp />
    </div>
  );
}
