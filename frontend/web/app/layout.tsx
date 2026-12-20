import type { ReactNode } from 'react';

export const metadata = { title: 'EduFollow · Planning' };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body
        style={{ background: '#eff5f5', color: '#17354a', fontFamily: 'system-ui, sans-serif' }}
      >
        {children}
      </body>
    </html>
  );
}
