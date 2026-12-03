import "animate.css";
import "./globals.css";
import SystemLayer from "@/components/system/SystemLayer";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata = {
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: any) {
  return (
    <html lang="en">
      <body>
        {children}
        <SystemLayer />
      </body>
    </html>
  );
}
