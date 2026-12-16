"use client";

import { SimpleGrid, Stack, Text } from "@mantine/core";
import { HOME_THEMES } from "./Home.constants";
import { HomeHeading } from "./HomeTypography";

/** Three short columns describing what the photography is about. */
export function HomeThemes() {
  return (
    <SimpleGrid
      component="section"
      cols={{ base: 1, md: 3 }}
      spacing="xxl"
      pt={{ base: "xxxl", md: "6rem" }}
      pb={{ base: "xl", md: "xxxl" }}
      px="xxs"
    >
      {HOME_THEMES.map((item) => (
        <Stack key={item.title} gap="sm">
          <HomeHeading order={3} fz={{ base: "2rem", md: "2.5rem" }}>
            {item.title}
          </HomeHeading>
          <Text fz="md" lh={1.65} maw={400}>
            {item.body}
          </Text>
        </Stack>
      ))}
    </SimpleGrid>
  );
}
