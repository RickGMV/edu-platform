import "./globals.css";

export const metadata = {
  title: "Edu Platform",
  description: "MVP образовательной платформы",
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
