import type { Metadata } from "next";
import "@/styles/globals.css";
import { Providers } from "@/components/providers";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Resume Genie — AI-Powered Career Suite",
  description: "Analyze your resume, generate cover letters, get career coaching, and find matching jobs — all powered by AI.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-body antialiased">
        <Providers>
          {children}
          <Toaster position="bottom-right" toastOptions={{ style: { background: "hsl(222,40%,9%)", border: "1px solid hsl(222,30%,16%)", color: "hsl(45,30%,92%)" } }} />
        </Providers>
      </body>
    </html>
  );
}
