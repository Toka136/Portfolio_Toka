import type { Metadata } from "next";
import { DM_Mono, DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { themeInitScript, ThemeProvider } from "@/context/ThemeProvider";


export const metadata: Metadata = {
  title: "Toka Karam",
  description: "Personal portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
   return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: themeInitScript,
          }}
        />
      </head>

      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
