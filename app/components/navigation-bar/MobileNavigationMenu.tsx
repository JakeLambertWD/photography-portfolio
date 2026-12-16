"use client";

import { Burger, Menu, useMantineTheme } from "@mantine/core";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  FROSTED_GLASS_STYLE,
  isNavigationLinkActive,
  NAVIGATION_LINKS,
} from "./NavigationBar.constants";

type MobileNavigationMenuProps = {
  /** "dark" for the frosted menu over dark pages, "light" for the Soft journal home page (follows its light/dark scheme). */
  tone?: "dark" | "light";
};

export function MobileNavigationMenu({ tone = "dark" }: MobileNavigationMenuProps) {
  const pathname = usePathname();
  const theme = useMantineTheme();

  const [opened, setOpened] = useState(false);

  const isLight = tone === "light";
  const { journalAccent, journalSurface, journalText } = theme.other!.colors;
  const textColor = isLight ? journalText : theme.colors.brown[0];
  const activeColor = isLight ? journalAccent : theme.colors.yellow[5];

  return (
    <Menu
      opened={opened}
      onChange={setOpened}
      position="bottom-end"
      width={200}
      radius="xl"
      styles={{
        dropdown: isLight
          ? { background: journalSurface, borderColor: journalSurface }
          : FROSTED_GLASS_STYLE,
      }}
    >
      <Menu.Target>
        <Burger opened={opened} color={textColor} size="sm" aria-label="Toggle navigation" />
      </Menu.Target>

      <Menu.Dropdown p="xs">
        {NAVIGATION_LINKS.map((item) => (
          <Menu.Item
            key={item.label}
            component={Link}
            href={item.href}
            fz="sm"
            py="sm"
            c={isNavigationLinkActive(pathname, item.href) ? activeColor : textColor}
          >
            {item.label}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
}
