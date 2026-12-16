"use client";

import { Anchor, Group, Paper, Text, useMantineTheme } from "@mantine/core";
import { IconBrandInstagram } from "@tabler/icons-react";
import { HOME_BRAND, HOME_FOOTER_LOCATION, HOME_INSTAGRAM_URL } from "./Home.constants";

export function HomeFooter() {
  const theme = useMantineTheme();
  const { journalSurface, journalText } = theme.other!.colors;

  return (
    <Paper
      component="footer"
      radius="md"
      bg={journalSurface}
      px={{ base: "lg", md: "xxl" }}
      py="lg"
    >
      <Group justify="space-between" gap="md" fz="sm">
        <Text inherit>
          © {new Date().getFullYear()} {HOME_BRAND}
        </Text>
        <Anchor
          href={HOME_INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          c={journalText}
          underline="hover"
          inherit
          py="xs"
        >
          <Group gap="xs" wrap="nowrap">
            <IconBrandInstagram size={22} stroke={1.6} aria-hidden />
            <Text inherit>@{HOME_BRAND}</Text>
          </Group>
        </Anchor>
        <Text inherit>{HOME_FOOTER_LOCATION}</Text>
      </Group>
    </Paper>
  );
}
