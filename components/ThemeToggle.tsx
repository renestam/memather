'use client';

import { useTheme } from "next-themes";
import { useState, useEffect } from "react";

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = useState(false)

    // eslint-disable-next-line react-hooks/set-state-in-effect
    useEffect(() => setMounted(true), [])

    if (!mounted) return null

    return (
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="text-[1.6rem] h-11.25 cursor-pointer bg-surface border-2 border-muted-3 rounded-full p-0 aspect-square"
        >
          {theme === 'dark' ? '🌛' : '🌞'}
        </button>
    );
}