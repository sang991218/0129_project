import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Providers from './providers';
import Link from 'next/link';
import { Home, BookOpen, MessageCircle } from 'lucide-react';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: '레시피 앱 - AI 요리 도우미',
  description: 'AI 챗봇과 함께하는 스마트 레시피 앱',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-base font-medium`}
      >
        <Providers>
          {/* Navigation */}
          <nav className="sticky top-0 z-50 bg-black/50 backdrop-blur-xl border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex items-center justify-between h-16">
                <Link href="/" className="flex items-center gap-2">
                  <span className="text-2xl">🍳</span>
                  <span className="text-xl font-bold text-white">레시피 앱</span>
                </Link>

                <div className="flex items-center gap-2">
                  <Link
                    href="/"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <Home className="w-4 h-4" />
                    <span className="hidden sm:inline">홈</span>
                  </Link>
                  <Link
                    href="/recipes"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span className="hidden sm:inline">레시피</span>
                  </Link>
                  <Link
                    href="/chat"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span className="hidden sm:inline">챗봇</span>
                  </Link>
                </div>
              </div>
            </div>
          </nav>

          {/* Main content */}
          <main className="min-h-screen">{children}</main>

          {/* Footer */}
          <footer className="border-t border-white/10 py-8 mt-16">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <p className="text-gray-500 text-sm">
                © 2026 레시피 앱. Made with ❤️ and AI
              </p>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
