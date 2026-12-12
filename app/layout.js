import './globals.css';
import Script from 'next/script';
import Header from '../components/Header';
import Footer from '../components/Footer';
import UiLang from '../components/UiLang';

export const metadata = {
  title: 'FidelType — Amharic Typing Tutor',
  description: 'Learn to type Amharic with GeezIME layouts, lessons, games and speed tests.',
  manifest: '/manifest.json',
  themeColor: '#006948',
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'FidelType' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "(function(){try{var l=localStorage.getItem('fidelLang');if(l&&l!=='am')document.documentElement.classList.add('nonam');}catch(e){}})();" }} />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" rel="stylesheet" />
      </head>
      <body className="antialiased bg-light-surface text-light-on-surface">
        <div className="min-h-screen flex flex-col">
          <Header />
          <div className="flex-1 flex flex-col">{children}</div>
          <Footer />
        </div>
        <Script src="/ui-lang.js" strategy="afterInteractive" />
        <UiLang />
      </body>
    </html>
  );
}
