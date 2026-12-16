"use client";

import { Stack } from "@mantine/core";
import { HomeEyebrow, HomeHeading, HomePillLink } from "./HomeTypography";

type HomeStatementProps = {
  eyebrow: string;
  title: string;
  maw: number;
  action?: { label: string; href: string };
};

/** Centred eyebrow + large heading, with an optional pill button underneath. */
export function HomeStatement({ eyebrow, title, maw, action }: HomeStatementProps) {
  return (
    <Stack
      component="section"
      align="center"
      gap="lg"
      py={{ base: "xxxl", md: "7.5rem" }}
      px="lg"
      ta="center"
    >
      <HomeEyebrow>{eyebrow}</HomeEyebrow>
      <HomeHeading maw={maw} ta="center">
        {title}
      </HomeHeading>
      {action && <HomePillLink href={action.href}>{action.label}</HomePillLink>}
    </Stack>
  );
}
