"use client";

import { Anchor, Group, useMantineTheme } from "@mantine/core";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MobileNavigationMenu } from "../navigation-bar/MobileNavigationMenu";
import {
  isNavigationLinkActive,
  NAVIGATION_LINKS,
} from "../navigation-bar/NavigationBar.constants";
import { HOME_BRAND } from "./Home.constants";
import { HomeColorSchemeToggle } from "./HomeColorSchemeToggle";

export function HomeHeader() {
  const pathname = usePathname();
  const theme = useMantineTheme();
  const { journalAccent, journalText } = theme.other!.colors;

  return (
    <Group component="header" justify="space-between" pt="xl" pb="xs" px="xxs">
      <Anchor
        component={Link}
        href="/"
        underline="never"
        c={journalText}
        ff={theme.other!.fonts.grotesk}
        fz={{ base: "1.5rem", md: "1.875rem" }}
        fw={600}
        lts="-0.03em"
      >
        {HOME_BRAND}
      </Anchor>

      <Group gap="xl" wrap="nowrap">
        <Group component="nav" aria-label="Main" gap="xxl" visibleFrom="md">
          {NAVIGATION_LINKS.map((item) => {
            const isActive = isNavigationLinkActive(pathname, item.href);

            return (
              <Anchor
                key={item.label}
                component={Link}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                underline="hover"
                c={isActive ? journalAccent : journalText}
                fz="xs"
                fw={500}
                lts="0.2em"
                tt="uppercase"
                py="sm"
              >
                {item.label}
              </Anchor>
            );
          })}
        </Group>

        <HomeColorSchemeToggle />

        <Group hiddenFrom="md">
          <MobileNavigationMenu tone="light" />
        </Group>
      </Group>
    </Group>
  );
}
