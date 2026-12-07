import { Roboto } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import './globals.css';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700', '900'],
  style: ['normal', 'italic'],
  variable: '--font-roboto',
  display: 'swap',
});

export const metadata = {
  title: 'JSSL | JSW Severfield Structures Limited',
  description:
    'JSW Severfield Structures Limited: integrated design, fabrication and erection of structural steel across commercial, residential, industrial, infrastructure and data centre projects.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={roboto.variable} data-scroll-behavior="smooth">
      <body>
        {/* Header & Footer are shared by every page */}
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
