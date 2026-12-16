"use client";

import { Button, Text, Title, useMantineTheme, type TitleOrder } from "@mantine/core";
import Link from "next/link";
import type { ReactNode } from "react";

/** Small tracked uppercase label that sits above headings. */
export function HomeEyebrow({ children }: { children: ReactNode }) {
  return (
    <Text fz="xs" fw={500} lts="0.2em" tt="uppercase">
      {children}
    </Text>
  );
}

type HomeHeadingProps = {
  children: ReactNode;
  order?: TitleOrder;
  fz?: { base: string; md: string };
  maw?: number;
  ta?: "left" | "center";
  c?: string;
};

/** Tight grotesk heading used throughout the home page. */
export function HomeHeading({
  children,
  order = 2,
  fz = { base: "2.5rem", md: "3.75rem" },
  maw,
  ta,
  c,
}: HomeHeadingProps) {
  const theme = useMantineTheme();

  return (
    <Title
      order={order}
      ff={theme.other!.fonts.grotesk}
      fw={600}
      fz={fz}
      lh={1.05}
      lts="-0.035em"
      maw={maw}
      ta={ta}
      c={c ?? "inherit"}
    >
      {children}
    </Title>
  );
}

type HomePillLinkProps = {
  href: string;
  children: ReactNode;
  tone?: "clay" | "cream";
};

/** Rounded pill button that links to another page. */
export function HomePillLink({ href, children, tone = "clay" }: HomePillLinkProps) {
  const theme = useMantineTheme();
  const { cream, ink, journalAccent, journalOnAccent } = theme.other!.colors;

  return (
    <Button
      component={Link}
      href={href}
      radius="xl"
      size="lg"
      px="xl"
      bg={tone === "clay" ? journalAccent : cream}
      c={tone === "clay" ? journalOnAccent : ink}
      ff={theme.other!.fonts.grotesk}
      fz="xs"
      fw={500}
      lts="0.2em"
      tt="uppercase"
    >
      {children}
    </Button>
  );
}
