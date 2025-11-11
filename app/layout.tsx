import type { Metadata } from "next"; 
import "./globals.css"; 

export const metadata: Metadata = {
  title: "For Test API",
  description: "Test AWS API Gateway",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        {children}
      </body>
    </html>
  );
}
