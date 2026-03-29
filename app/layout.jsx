import './globals.css';
import { Navbar } from '../components/Navbar';
import { Loader } from '../components/Loader';

export const metadata = {
  title: 'Flux Aura Digital | Digital Marketing Agency',
  description:
    'Flux Aura Digital is a futuristic digital marketing agency focused on social media marketing, branding, growth strategy, and high-performance web experiences.',
  keywords: ['Digital Marketing Agency', 'Social Media Marketing', 'Growth Strategy', 'Branding Agency'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen overflow-x-hidden bg-[#05050a] text-white antialiased">
        <Loader />
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
