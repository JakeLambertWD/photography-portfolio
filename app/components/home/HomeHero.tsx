"use client";

import { Box, Flex, Paper, Stack, Text, useMantineTheme } from "@mantine/core";
import Image from "next/image";
import { HOME_HERO } from "./Home.constants";
import { HomeHeading } from "./HomeTypography";

export function HomeHero() {
  const theme = useMantineTheme();

  return (
    <Paper
      component="section"
      radius="md"
      pos="relative"
      bg={theme.other!.colors.ink}
      // flex: 1 takes whatever height the header leaves in the first screen.
      style={{ flex: 1, minHeight: 0, overflow: "hidden", display: "flex" }}
    >
      <Image
        src={HOME_HERO.image.src}
        alt={HOME_HERO.image.alt}
        fill
        preload
        sizes="100vw"
        style={{ objectFit: "cover", objectPosition: HOME_HERO.image.objectPosition }}
      />
      {/* Desktop: darkens the lower half, where the copy sits, so the white text stays readable. */}
      <Box
        aria-hidden
        pos="absolute"
        inset={0}
        visibleFrom="md"
        style={{
          background: "linear-gradient(180deg, rgba(30,27,20,0) 40%, rgba(30,27,20,0.72) 100%)",
        }}
      />
      {/* Mobile: the copy is centred, so darken the middle band behind it instead. */}
      <Box
        aria-hidden
        pos="absolute"
        inset={0}
        hiddenFrom="md"
        style={{
          background:
            "linear-gradient(180deg, rgba(30,27,20,0.15) 0%, rgba(30,27,20,0.6) 50%, rgba(30,27,20,0.15) 100%)",
        }}
      />

      {/* Copy is centred in the hero on mobile and sits bottom-left on desktop. */}
      <Flex
        pos="relative"
        flex={1}
        align={{ base: "center", md: "flex-end" }}
        justify={{ base: "center", md: "flex-start" }}
      >
        <Stack
          gap="lg"
          maw={760}
          px={{ base: "lg", md: "4.5rem" }}
          py={{ base: "xl", md: 0 }}
          pb={{ md: "xxxl" }}
          ta={{ base: "center", md: "left" }}
          c={theme.other!.colors.paper}
        >
          <HomeHeading order={1} fz={{ base: "2.5rem", md: "4rem" }}>
            {HOME_HERO.title}
          </HomeHeading>
          <Text fz="lg" lh={1.6} maw={560} mx={{ base: "auto", md: 0 }}>
            {HOME_HERO.subtitle}
          </Text>
        </Stack>
      </Flex>
    </Paper>
  );
}
