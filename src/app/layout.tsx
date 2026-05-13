import "./globals.css";

export const metadata = {
  title: "Realtime Chat App",
  description: "Premium realtime messaging platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}