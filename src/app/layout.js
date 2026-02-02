import "./globals.css";
import BottomNav from "./components/BottomNav";
import { TimerProvider } from "./context/TimerContext";
import GlobalTimer from "./components/GlobalTimer";

export const metadata = {
  title: "Cute Organizer",
  description: "A cute, aesthetic personal productivity tracker.",
  manifest: "/manifest.json",
};

export const viewport = {
  themeColor: "#FFD1DC",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-background text-foreground font-sans antialiased overflow-x-hidden pb-20">
        <TimerProvider>
          <main className="flex-1 w-full max-w-md mx-auto min-h-screen relative bg-background shadow-2xl md:my-8 md:rounded-[3rem] md:overflow-hidden md:border-8 md:border-white">
            {/* Desktop View Mimic: On desktop, we center a 'mobile phone' view */}
            <div className="h-full w-full overflow-y-auto px-6 py-8 md:scrollbar-hide">
              {children}
            </div>
            <GlobalTimer />
            <BottomNav />
          </main>

          {/* Desktop Background Decoration (only visible on large screens) */}
          <div className="fixed inset-0 -z-10 hidden md:block bg-gradient-to-br from-pastel-pink/30 via-pastel-blue/20 to-pastel-lavender/30" />
        </TimerProvider>
      </body>
    </html>
  );
}
