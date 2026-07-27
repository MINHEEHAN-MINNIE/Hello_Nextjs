// 이 파일의 위치(app/hello/page.js)가 곧 URL 경로(/hello)가 됩니다.
export default function HelloPage() {
  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: "3rem" }}>
      <h1>Hello, World!</h1>
      <p>Next.js App Router로 만든 첫 페이지입니다.</p>
    </main>
  );
}
