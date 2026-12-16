"use client";

import { AspectRatio, Box, Center, Paper, Text, useMantineTheme } from "@mantine/core";
import { IconArrowsHorizontal } from "@tabler/icons-react";
import Image from "next/image";
import { useState, type KeyboardEvent, type PointerEvent } from "react";

type ComparisonImage = {
  src: string;
  alt: string;
  label: string;
  /** Optional CSS filter, used only while the "before" frame is a stand-in. */
  filter?: string;
};

type HomeBeforeAfterProps = {
  before: ComparisonImage;
  after: ComparisonImage;
  initialPosition: number;
  /** CSS object-position for both frames, to keep the subject in view when cropped. */
  objectPosition?: string;
  /** Width / height of the frame. */
  ratio: number;
  sizes: string;
};

const KEYBOARD_STEP = 5;

const clamp = (value: number) => Math.min(100, Math.max(0, value));

/** Drag (or use the arrow keys) across the frame to reveal the original under the edit. */
export function HomeBeforeAfter({
  before,
  after,
  initialPosition,
  objectPosition,
  ratio,
  sizes,
}: HomeBeforeAfterProps) {
  const theme = useMantineTheme();
  const { ink, paper } = theme.other!.colors;
  const [position, setPosition] = useState(initialPosition);

  const moveTo = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setPosition(clamp(((event.clientX - bounds.left) / bounds.width) * 100));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    moveTo(event);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) moveTo(event);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keyMoves: Record<string, (current: number) => number> = {
      ArrowLeft: (current) => current - KEYBOARD_STEP,
      ArrowDown: (current) => current - KEYBOARD_STEP,
      ArrowRight: (current) => current + KEYBOARD_STEP,
      ArrowUp: (current) => current + KEYBOARD_STEP,
      Home: () => 0,
      End: () => 100,
    };
    const move = keyMoves[event.key];
    if (!move) return;
    event.preventDefault();
    setPosition((current) => clamp(move(current)));
  };

  const labelProps = {
    pos: "absolute",
    top: theme.spacing.md,
    fz: "xs",
    fw: 500,
    lts: "0.2em",
    tt: "uppercase",
    c: paper,
    bg: "rgba(30,27,20,0.55)",
    px: "sm",
    py: "xxs",
    style: { borderRadius: theme.radius.xl, pointerEvents: "none" },
  } as const;

  return (
    <AspectRatio ratio={ratio}>
      <Paper
        radius="md"
        pos="relative"
        bg={ink}
        role="slider"
        tabIndex={0}
        aria-label={`${before.label} and ${after.label} comparison`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)}% ${before.label.toLowerCase()}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onKeyDown={handleKeyDown}
        // pan-y keeps vertical page scrolling on touch screens while horizontal drags move the divider.
        style={{
          overflow: "hidden",
          cursor: "ew-resize",
          touchAction: "pan-y",
          userSelect: "none",
        }}
      >
        <Image
          src={after.src}
          alt={after.alt}
          fill
          sizes={sizes}
          draggable={false}
          style={{ objectFit: "cover", objectPosition }}
        />
        <Box pos="absolute" inset={0} style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <Image
            src={before.src}
            alt={before.alt}
            fill
            sizes={sizes}
            draggable={false}
            style={{ objectFit: "cover", objectPosition, filter: before.filter }}
          />
        </Box>

        <Text {...labelProps} left={theme.spacing.md}>
          {before.label}
        </Text>
        <Text {...labelProps} right={theme.spacing.md}>
          {after.label}
        </Text>

        {/* Divider line with a round grip in the middle. */}
        <Box
          aria-hidden
          pos="absolute"
          top={0}
          bottom={0}
          left={`${position}%`}
          w={2}
          bg={paper}
          style={{ transform: "translateX(-50%)", pointerEvents: "none" }}
        >
          <Center
            pos="absolute"
            top="50%"
            left="50%"
            w={44}
            h={44}
            bg={paper}
            c={ink}
            style={{
              borderRadius: "50%",
              transform: "translate(-50%, -50%)",
              boxShadow: "0 4px 16px rgba(30,27,20,0.35)",
            }}
          >
            <IconArrowsHorizontal size={20} stroke={1.8} />
          </Center>
        </Box>
      </Paper>
    </AspectRatio>
  );
}
