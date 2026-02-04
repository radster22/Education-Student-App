import React, { ReactNode } from 'react';
import './globals.css';
import { Toaster } from '../../components/ui/sonner';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Toaster />
    </>
  );
}
