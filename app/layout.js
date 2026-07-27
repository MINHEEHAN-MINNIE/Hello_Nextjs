// 루트 레이아웃: App Router에서 필수 파일입니다.
// <html>, <body> 태그는 반드시 여기에 있어야 합니다.
export const metadata = {
  title: "Hello Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
