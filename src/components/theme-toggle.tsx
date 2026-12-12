"use client";

import { useState } from "react";
import { Button } from "./button";
import { Icon } from "./icon";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  function toggleTheme() {
    const nextIsDark = !isDark;
    document.documentElement.classList.toggle("dark", nextIsDark);
    setIsDark(nextIsDark);
  }

  return (
    <Button
      aria-pressed={isDark}
      size="icon"
      variant="outline"
      onClick={toggleTheme}
      title={`Switch to ${isDark ? "light" : "dark"} theme`}
    >
     <Icon src={isDark ? '/light.svg' : '/dark.svg'} height={16} width={16}></Icon>
    </Button>
  );
}
