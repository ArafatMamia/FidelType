import './globals.css';
import Header from '../components/Header';

export const metadata = {
  title: 'FidelType — Amharic Typing Tutor',
  description: 'Learn to type Amharic with GeezIME layouts, lessons, games and speed tests.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="min-h-screen flex flex-col">
          <Header />
          {children}
        </div>
      </body>
    </html>
  );
}
