// Copy and image config for the "Soft journal" home page.
// Text in [brackets] is a placeholder to replace with your own words.
// An image `src` of null renders a labelled placeholder until a photo is added to /public.

export const HOME_BRAND = "lamberts.lens";
export const HOME_INSTAGRAM_URL = "https://www.instagram.com/lamberts.lens/";

export const HOME_HERO = {
  image: {
    // Placeholder stock photo (Benjamin Davies, Unsplash) — swap for your own before launch.
    src: "/benjamin-davies-Oja2ty_9ZLM-unsplash.jpg",
    alt: "Aerial view of London at dusk, with Tower Bridge and the Thames winding towards Canary Wharf",
    // Which part of the photo stays in view when the hero crops it; keeps Tower Bridge visible.
    objectPosition: "center 70%",
  },
  title: "Street photographs from the cities I walk.",
  subtitle:
    "Strangers, train platforms, late light and the small moments in between — collected one street at a time.",
} as const;

export const HOME_STATEMENT = {
  eyebrow: "Streets · People · Architecture",
  title: "Around every corner, beauty unfolds.",
} as const;

// Portrait (4:5) grid of selected frames, shown in this order.
export const HOME_GALLERY = [
  {
    src: "/portfolio/dlr-canary-wharf-night.jpg",
    alt: "A DLR train crossing a viaduct at night towards the lit towers of Canary Wharf, with light trails on the road below",
  },
  {
    src: "/portfolio/spiral-staircase.jpg",
    alt: "Looking down a wooden spiral staircase with glowing glass pendant lights hanging through its centre",
  },
  {
    src: "/portfolio/kings-cross-platform-clock.jpg",
    alt: "A woman in a red coat walking along an empty King's Cross platform beneath the arched roof and a 24-hour clock",
  },
  {
    src: "/portfolio/tower-bridge-night.jpg",
    alt: "Tower Bridge lit up at night with its bascules raised as a paddle steamer passes underneath",
  },
  {
    src: "/portfolio/positano-boat.jpg",
    alt: "A white motorboat moored in blue water in front of Positano's pastel houses, with cloud over the mountains",
  },
  {
    src: "/portfolio/st-pancras-morning.jpg",
    alt: "Morning sun over the Great Northern Hotel and the St Pancras clock tower, seen from above",
  },
] as const;

export const HOME_THEMES = [
  {
    title: "Streets",
    body: "From the back roads of Islington to the busy platforms at King's Cross, I walk the city with a camera and see where it takes me.",
  },
  {
    title: "People",
    body: "Strangers on their way somewhere. I look for the small, unposed moments that would pass by if no one stopped to notice.",
  },
  {
    title: "Architecture",
    body: "Spiral staircases, station clocks and bridges lit up at night. I love the shapes, lines and light that make a city feel like itself.",
  },
] as const;

export const HOME_ABOUT = {
  image: {
    src: "/about/jake-rome-colosseum.jpg",
    alt: "Jake on a balcony at the Colosseum in Rome, holding his camera, with the Arch of Constantine behind him",
    label: "Photo of you, camera in hand",
    // The square crop keeps the upper part of this portrait photo so the face isn't cut off.
    objectPosition: "center 30%",
  },
  title: "Hi, I'm Jake, the eye behind lamberts.lens.",
  body: "I'm based in Islington, London. My passion for photography started on holiday, where I took some amazing photos. Once I got home, I started shooting the streets of London. Now photography is my excuse to keep exploring: finding new corners of London, the city I love, and capturing the beauty in every place I travel.",
  action: { label: "Read more", href: "/about" },
} as const;

export const HOME_PRESETS_BANNER = {
  title: "Edit your streets the way I edit mine.",
  action: { label: "Get the presets", href: "https://www.jakelambert.me/presets" },
  body: "Drag across the photos to compare the original with the finished edit.",
  // Placeholder: each "before" reuses the edited file with a CSS filter that fakes a flat,
  // ungraded look. Swap in real unedited exports and remove `filter` before launch.
  // `ratio` is width / height and matches each photo, so nothing is cropped.
  comparisons: [
    {
      before: {
        src: "/portfolio/tower-bridge-raised.jpg",
        alt: "Tower Bridge raised at night, original ungraded photo",
        label: "Original",
        filter: "saturate(0.4) contrast(0.8) brightness(1.1)",
      },
      after: {
        src: "/portfolio/tower-bridge-raised.jpg",
        alt: "Tower Bridge raised at night, edited with the lamberts.lens preset",
        label: "Edited",
      },
      ratio: 4 / 3,
    },
    {
      before: {
        src: "/portfolio/big-ben-sunset-rickshaws.jpg",
        alt: "Big Ben at sunset behind neon rickshaws on Westminster Bridge, original ungraded photo",
        label: "Original",
        filter: "saturate(0.4) contrast(0.8) brightness(1.1)",
      },
      after: {
        src: "/portfolio/big-ben-sunset-rickshaws.jpg",
        alt: "Big Ben at sunset behind neon rickshaws on Westminster Bridge, edited with the lamberts.lens preset",
        label: "Edited",
      },
      ratio: 3 / 4,
    },
  ],
  // Where each divider starts, as a percentage from the left.
  initialPosition: 50,
} as const;

export const HOME_CALL_TO_ACTION = {
  eyebrow: "Collaborate",
  title: "Got a city, a brand or an idea? Let's shoot it.",
  action: { label: "Get in touch", href: "/collaborate/request" },
} as const;

export const HOME_FOOTER_LOCATION = "Islington, London";

export type HomeImage = {
  src: string | null;
  alt: string;
  label?: string;
  /** CSS object-position: which part of the photo stays in view when it's cropped. */
  objectPosition?: string;
};
