import { IconMoon, IconSun } from "@tabler/icons-react";

import { useColorMode } from "../../Context/ColorMode";
import { IconButton } from "../IconButton/IconButton";

export function ColorModeButton() {
  const { colorMode, toggleColorMode } = useColorMode();
  const isDark = colorMode === "dark";

  return (
    <IconButton label={isDark ? "Switch to light mode" : "Switch to dark mode"} onClick={toggleColorMode}>
      {isDark ? <IconSun size={20} stroke={1.8} /> : <IconMoon size={20} stroke={1.8} />}
    </IconButton>
  );
}
