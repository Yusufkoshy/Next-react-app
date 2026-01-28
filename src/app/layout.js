export const metadata = {
  title: "Next.js Interview App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Arial", padding: 20 }}>{children}</body>
    </html>
  );
}
