import './globals.css'; // or your form.css if you move it here
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Ember',
  description: 'The spark that stays lit between sessions',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
