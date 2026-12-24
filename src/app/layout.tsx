import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Donny Crypt | The Crypto Sage',
  description: 'Donny Crypt — Web3 community growth, organic marketing, raids, and Space hosting. Focus. Power. Legacy.',
  openGraph: { title: 'Donny Crypt | The Crypto Sage', description: 'Engage. Grow. Win.', type: 'website' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
