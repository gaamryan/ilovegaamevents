// Only the 404 page renders through React; the wall pages are plain HTML from src/app/[[...path]]/route.ts.
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body style={{ background: "#161616", color: "#eee", fontFamily: "ui-monospace, monospace" }}>{children}</body>
    </html>
  );
}
