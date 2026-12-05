import './globals.css';
import { StoreProvider } from '@/components/StoreProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { MoodMatcherModal } from '@/components/MoodMatcherModal';

export const metadata = {
  title: 'Cine-Stream | Redux Toolkit & Filtering',
  description: 'Discover popular movies with Next.js 15 App Router, Redux Toolkit global state, multi-filter sidebar, and dark/light theming.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-[#141414] dark:text-white flex flex-col antialiased transition-colors duration-200">
        <StoreProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
          <MoodMatcherModal />
        </StoreProvider>
      </body>
    </html>
  );
}
