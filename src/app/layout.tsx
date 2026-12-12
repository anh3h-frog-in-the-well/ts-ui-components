import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UI Components",
  description: "A React component library styled with Tailwind CSS.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
