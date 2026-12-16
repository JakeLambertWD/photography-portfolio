"use client";

import { Box, Flex, Paper, Stack, Text, useMantineTheme } from "@mantine/core";
import { HOME_PRESETS_BANNER } from "./Home.constants";
import { HomeBeforeAfter } from "./HomeBeforeAfter";
import { HomeHeading, HomePillLink } from "./HomeTypography";

/** Full-width presets promo: centred copy above original-vs-edited comparisons. */
export function HomePresetsBanner() {
  const theme = useMantineTheme();
  const { comparisons, initialPosition } = HOME_PRESETS_BANNER;

  return (
    <Paper
      component="section"
      radius="md"
      bg={theme.other!.colors.ink}
      c={theme.other!.colors.paper}
      p={{ base: "sm", md: "lg" }}
    >
      <Stack gap="lg">
        <Stack align="center" gap="md" pt={{ base: "lg", md: "xl" }} px="md" ta="center">
          <HomeHeading maw={900} ta="center" fz={{ base: "2rem", md: "3rem" }}>
            {HOME_PRESETS_BANNER.title}
          </HomeHeading>
          <Text fz="md" lh={1.5} maw={640}>
            {HOME_PRESETS_BANNER.body}
          </Text>
          <HomePillLink href={HOME_PRESETS_BANNER.action.href} tone="cream">
            {HOME_PRESETS_BANNER.action.label}
          </HomePillLink>
        </Stack>
        {/* flex-grow follows each photo's ratio, so every frame ends up the same height
            side by side on desktop; on phones they stack at full width. */}
        <Flex direction={{ base: "column", md: "row" }} gap="lg">
          {comparisons.map((comparison) => (
            <Box key={comparison.after.src} flex={comparison.ratio} miw={0}>
              <HomeBeforeAfter
                before={comparison.before}
                after={comparison.after}
                initialPosition={initialPosition}
                ratio={comparison.ratio}
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
            </Box>
          ))}
        </Flex>
      </Stack>
    </Paper>
  );
}
