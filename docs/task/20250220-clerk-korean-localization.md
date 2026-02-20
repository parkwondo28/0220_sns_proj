# 작업: Clerk 컴포넌트 한국어 로컬라이제이션

**작업일**: 2025-02-20  
**요청**: [Clerk 로컬라이제이션 문서](https://clerk.com/docs/guides/customizing-clerk/localization)와 웹 검색, Context7 MCP를 활용한 모범 사례 기반으로 Clerk 컴포넌트를 한국어로 변경

---

## 작업 내용

### 1. 한국어 로컬라이제이션 설정

- **`lib/clerk-localization.ts`** 생성
  - `@clerk/localizations`의 `koKR` 기반
  - signIn/signUp 부제목 커스텀: "{{applicationName}}(으)로 접속" / "가입"

### 2. layout.tsx 수정

- `koKR` → `koreanLocalization`으로 변경
- 커스텀 부제목이 적용된 한국어 로컬 사용

### 3. sign-in / sign-up 페이지 추가

- **`app/sign-in/[[...sign-in]]/page.tsx`**: 로그인 전용 페이지
- **`app/sign-up/[[...sign-up]]/page.tsx`**: 회원가입 전용 페이지
- `.env`의 `NEXT_PUBLIC_CLERK_SIGN_IN_URL="/sign-in"`과 연동

### 4. Navbar 개선

- `SignUpButton` 추가 (회원가입 버튼)
- 로그인/회원가입 버튼 모두 모달 모드 사용

### 5. Supabase server.ts 타입 충돌 수정

- `createClient` import와 export 충돌 해결
- `createClient as createSupabaseClient`로 import 별칭 사용

---

## 적용 범위

- **Clerk 컴포넌트**: SignIn, SignUp, UserButton 등 `@clerk/localizations` koKR 적용
- **앱 내 컴포넌트**: ClerkProvider의 `localization` prop으로 전역 적용
- **Clerk Account Portal**: Clerk 호스팅 포털은 영어 유지 (Clerk 제한 사항)

---

## 참고 문서

- [Clerk - Localization](https://clerk.com/docs/guides/customizing-clerk/localization)
- [Clerk - Custom Sign-In Page](https://clerk.com/docs/guides/development/custom-sign-in-or-up-page)
