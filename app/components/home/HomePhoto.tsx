"use client";

import { AspectRatio, Center, Paper, Text, useMantineTheme } from "@mantine/core";
import Image from "next/image";
import type { HomeImage } from "./Home.constants";

type HomePhotoProps = {
  image: HomeImage;
  /** Width / height. Omit to fill the parent's height instead. */
  ratio?: number;
  /** Passed to next/image so the browser downloads a sensibly sized file. */
  sizes: string;
  mih?: number;
};

/** A rounded photo card; shows a labelled placeholder until the image has a `src`. */
export function HomePhoto({ image, ratio, sizes, mih }: HomePhotoProps) {
  const theme = useMantineTheme();

  const frame = (
    <Paper
      radius="md"
      pos="relative"
      h="100%"
      mih={mih}
      bg={theme.other!.colors.journalPlaceholder}
      style={{ overflow: "hidden" }}
    >
      {image.src ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          style={{ objectFit: "cover", objectPosition: image.objectPosition }}
        />
      ) : (
        <Center h="100%" mih={mih}>
          <Text fz="sm" c={theme.other!.colors.journalTextMuted}>
            {image.label}
          </Text>
        </Center>
      )}
    </Paper>
  );

  return ratio ? <AspectRatio ratio={ratio}>{frame}</AspectRatio> : frame;
}
