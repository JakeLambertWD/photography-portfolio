"use client";

import { SimpleGrid } from "@mantine/core";
import { HOME_GALLERY } from "./Home.constants";
import { HomePhoto } from "./HomePhoto";

/** Six portrait frames: three per row on desktop, two on phones. */
export function HomeGallery() {
  return (
    <SimpleGrid
      component="section"
      aria-label="Selected frames"
      cols={{ base: 2, md: 3 }}
      spacing={{ base: "sm", md: "lg" }}
    >
      {HOME_GALLERY.map((image) => (
        <HomePhoto
          key={image.src}
          image={image}
          ratio={4 / 5}
          sizes="(max-width: 1024px) 50vw, 33vw"
        />
      ))}
    </SimpleGrid>
  );
}
