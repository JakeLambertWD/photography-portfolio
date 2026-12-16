"use client";

import {
  ActionIcon,
  Box,
  useComputedColorScheme,
  useMantineColorScheme,
  useMantineTheme,
} from "@mantine/core";
import { IconMoon, IconSun } from "@tabler/icons-react";

/** Sun/moon button that flips the Mantine colour scheme. Mantine remembers the choice in localStorage. */
export function HomeColorSchemeToggle() {
  const theme = useMantineTheme();
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme("light", { getInitialValueInEffect: true });

  return (
    <ActionIcon
      variant="transparent"
      size="lg"
      radius="xl"
      c={theme.other!.colors.journalText}
      onClick={() => setColorScheme(computedColorScheme === "dark" ? "light" : "dark")}
      aria-label="Toggle dark mode"
    >
      {/* Both icons render; CSS shows the right one so server and client markup always match. */}
      <Box component={IconMoon} size={20} stroke={1.6} darkHidden aria-hidden />
      <Box component={IconSun} size={20} stroke={1.6} lightHidden aria-hidden />
    </ActionIcon>
  );
}
