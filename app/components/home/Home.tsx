"use client";

import { Stack, useMantineTheme } from "@mantine/core";
import { HOME_CALL_TO_ACTION, HOME_STATEMENT } from "./Home.constants";
import { HomeAbout } from "./HomeAbout";
import { HomeFooter } from "./HomeFooter";
import { HomeHeader } from "./HomeHeader";
import { HomeHero } from "./HomeHero";
import { HomeGallery } from "./HomeGallery";
import { HomePresetsBanner } from "./HomePresetsBanner";
import { HomeStatement } from "./HomeStatement";
import { HomeThemes } from "./HomeThemes";

/** The "Soft journal" home page: warm neutrals, rounded photo cards, white panels. */
export function Home() {
  const theme = useMantineTheme();
  const { journalBackground, journalText } = theme.other!.colors;

  return (
    <Stack
      component="main"
      gap="lg"
      mih="100dvh"
      // pt={0} overrides the 2rem padding globals.css gives every <main>.
      pt={0}
      px={{ base: "sm", md: "xl" }}
      pb={{ base: "sm", md: "xl" }}
      bg={journalBackground}
      c={journalText}
      ff={theme.other!.fonts.grotesk}
    >
      {/* First screen: header + hero fill exactly the visible viewport on any device.
          dvh tracks mobile browser toolbars; mih stops the hero collapsing on very short screens. */}
      <Stack gap="lg" h="100dvh" mih={560} pb={{ base: "sm", md: "xl" }}>
        <HomeHeader />
        <HomeHero />
      </Stack>
      <HomeAbout />
      <HomeStatement eyebrow={HOME_STATEMENT.eyebrow} title={HOME_STATEMENT.title} maw={880} />
      <HomeGallery />
      <HomeThemes />
      <HomePresetsBanner />
      <HomeStatement
        eyebrow={HOME_CALL_TO_ACTION.eyebrow}
        title={HOME_CALL_TO_ACTION.title}
        maw={720}
        action={HOME_CALL_TO_ACTION.action}
      />
      <HomeFooter />
    </Stack>
  );
}
