import '../src/styles/globals.css';
import React from 'react';
import type { AppProps } from 'next/app';
import { AuthProvider } from '../src/services/auth';

const MyApp: React.FC<AppProps> = ({ Component, pageProps }) => {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-neutral-950 text-neutral-100 antialiased selection:bg-teal-500 selection:text-black">
        <main>
          <Component {...pageProps} />
        </main>

        <footer className="py-12 flex flex-col items-center text-neutral-600 text-xs">
          <div className="h-px w-20 bg-neutral-800 mb-4" />
          <p className="uppercase tracking-[0.4em]">TaskForge Workspace</p>
          <p className="text-[10px] tracking-wider mt-1">Productivity Engine v1.0</p>
        </footer>
      </div>
    </AuthProvider>
  );
};

export default MyApp;
