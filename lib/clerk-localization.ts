/**
 * @file clerk-localization.ts
 * @description Clerk 한국어 로컬라이제이션 설정
 *
 * @clerk/localizations의 koKR을 기반으로 앱별 커스텀 문구를 덮어씁니다.
 * @see https://clerk.com/docs/guides/customizing-clerk/localization
 */

import { koKR } from "@clerk/localizations";

/** 로그인/회원가입 화면의 부제목 오버라이드 */
const signInSubtitle = { subtitle: "{{applicationName}}(으)로 접속" } as const;
const signUpSubtitle = { subtitle: "{{applicationName}}(으)로 가입" } as const;

/**
 * koKR 기반 + 앱별 커스텀 오버라이드
 * Clerk는 깊은 병합을 수행하므로 필요한 키만 오버라이드합니다.
 */
export const koreanLocalization = {
  ...koKR,
  signIn: {
    ...koKR.signIn,
    start: { ...(koKR.signIn as { start?: object })?.start, ...signInSubtitle },
    emailCode: {
      ...(koKR.signIn as { emailCode?: object })?.emailCode,
      ...signInSubtitle,
    },
    emailLink: {
      ...(koKR.signIn as { emailLink?: object })?.emailLink,
      ...signInSubtitle,
    },
    phoneCode: {
      ...(koKR.signIn as { phoneCode?: object })?.phoneCode,
      ...signInSubtitle,
    },
  },
  signUp: {
    ...koKR.signUp,
    start: { ...(koKR.signUp as { start?: object })?.start, ...signUpSubtitle },
    emailCode: {
      ...(koKR.signUp as { emailCode?: object })?.emailCode,
      ...signUpSubtitle,
    },
    emailLink: {
      ...(koKR.signUp as { emailLink?: object })?.emailLink,
      ...signUpSubtitle,
    },
    phoneCode: {
      ...(koKR.signUp as { phoneCode?: object })?.phoneCode,
      ...signUpSubtitle,
    },
  },
};
