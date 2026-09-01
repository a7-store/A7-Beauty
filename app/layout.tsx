import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CartDrawer } from '../components/CartDrawer';
import { QuickViewModal } from '../components/QuickViewModal';
import '../app/globals.css';

export const metadata = {
  title: 'FASEL | فاصل — Streetwear مصري بطريقتنا',
  description: 'اكتشف فاصل، براند Streetwear مصري معاصر بطابع عصري وأنيق. ملابس مصممة للفصل عن العادي بقطن مصري 100%.',
  keywords: ['Streetwear مصري', 'هوديز أوفرسايز', 'ملابس شبابية مصرية', 'فاصل', 'FASEL', 'كارجو مصر', 'الدفع عند الاستلام'],
  openGraph: {
    title: 'FASEL | فاصل — Streetwear مصري',
    description: 'ملابس مصممة للفصل عن العادي. شحن لجميع محافظات مصر مع خاصية الدفع عند الاستلام.',
    url: 'https://fasel.eg',
    siteName: 'FASEL Streetwear',
    locale: 'ar_EG',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className="dark bg-[#000000] text-white antialiased selection:bg-white selection:text-black">
      <body className="min-h-screen flex flex-col font-sans bg-[#000000]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <QuickViewModal />
      </body>
    </html>
  );
}
