"use client";

import { Box, Paper, SimpleGrid, Stack, Text, useMantineTheme } from "@mantine/core";
import { HOME_ABOUT } from "./Home.constants";
import { HomePhoto } from "./HomePhoto";
import { HomeHeading, HomePillLink } from "./HomeTypography";

/** Short intro in a white card on the left, portrait on the right (stacked text-first on mobile). */
export function HomeAbout() {
  const theme = useMantineTheme();

  return (
    <SimpleGrid component="section" cols={{ base: 1, md: 2 }} spacing="lg">
      <Paper radius="md" bg={theme.other!.colors.journalSurface} p={{ base: "xl", md: "5rem" }}>
        <Stack justify="center" gap="xl" h="100%">
          <HomeHeading fz={{ base: "2.25rem", md: "3.25rem" }}>{HOME_ABOUT.title}</HomeHeading>
          <Text fz="md" lh={1.7} maw={480}>
            {HOME_ABOUT.body}
          </Text>
          <Box>
            <HomePillLink href={HOME_ABOUT.action.href}>{HOME_ABOUT.action.label}</HomePillLink>
          </Box>
        </Stack>
      </Paper>

      <HomePhoto image={HOME_ABOUT.image} ratio={1} sizes="(max-width: 1024px) 100vw, 50vw" />
    </SimpleGrid>
  );
}
