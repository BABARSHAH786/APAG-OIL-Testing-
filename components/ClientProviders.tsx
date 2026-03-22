'use client';

import { useTheme } from '@/contexts/ThemeContext';
import { useBookmarks } from '@/contexts/BookmarkContext';
import Navbar from '@/components/Navbar';
import { ReactNode } from 'react';

export default function ClientProviders({ children }: { children: ReactNode }) {
  const { isDark, toggleTheme } = useTheme();
  const { bookmarks } = useBookmarks();

  return (
    <>
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      {children}
    </>
  );
}
