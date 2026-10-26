import type { Metadata, Viewport } from "next";
import RegisterPwa from "@/components/RegisterPwa";
import FloatingContact from "@/components/FloatingContact";
import LoadingProvider from "@/components/ui/LoadingProvider";
import "./fonts.css";
import "./globals.css";
import "./lickham.css";
import "./contact.css";
import "./loading.css";

const APP_NAME = "Lịch Khám Thai";
const THEME_COLOR = "#f8e4eb";

export const metadata: Metadata = {
  title: APP_NAME,
  description: "Lịch khám thai cá nhân hóa — BSCKII Nguyễn Trọng Hùng",
  applicationName: APP_NAME,
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: APP_NAME,
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: THEME_COLOR,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body style={{ margin: 0 }}>
        <RegisterPwa />
        <LoadingProvider>
          {children}
          <FloatingContact />
        </LoadingProvider>
      </body>
    </html>
  );
}
