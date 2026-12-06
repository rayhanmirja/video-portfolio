// Every line on the site lives here. Facts come from Rayhan's own answers, his Instagram
// insights (2 Dec 2026) and the Edit & Grade Breakdown notes in each project folder.

export const person = {
  first: "Rayhan",
  last: "Mirja",
  full: "Md. Rayhan Mirja",
  city: "Dhaka, Bangladesh",
  email: "rayhanmirja.official@gmail.com",
};

export const mail = `mailto:${person.email}?subject=Project%20enquiry`;

export const socials = [
  { name: "X", handle: "@iamrayhanmirja", href: "https://x.com/iamrayhanmirja", icon: "/icons/x.svg", ink: true },
  { name: "Instagram", handle: "@itsrayhanmirja", href: "https://www.instagram.com/itsrayhanmirja/", icon: "/icons/instagram.svg", ink: true },
  { name: "Facebook", handle: "itsrayhanmirja", href: "https://www.facebook.com/itsrayhanmirja", icon: "/icons/facebook.svg" },
];

export const hero = {
  role: "Motion designer for SaaS and AI launch videos",
  lead: "Motion design that makes complex products easy to understand. I also cut car films and music videos, all finished in DaVinci Resolve.",
  aside: "Based in Dhaka. Editing since 2020, motion design for product launches now.",
  stats: [
    { value: "134K", label: "Views on one Instagram reel" },
    { value: "21K", label: "Likes on that reel" },
    { value: "2020", label: "The year I started editing" },
  ],
};

// The at-a-glance row under the hero, one per category
export const glance = [
  { n: "01", title: "Launch video", sub: "Motion design for Carfinity", href: "#motion", poster: "/media/thumb-carfinity.jpg" },
  { n: "02", title: "Smooth Criminal", sub: "Music video, 134K views", href: "#music", poster: "/media/thumb-reel4.jpg" },
  { n: "03", title: "Japan car reel", sub: "Car film", href: "#cars", poster: "/media/thumb-reel5-16x9.jpg" },
];

export const launch = {
  title: "Launch video for Carfinity",
  meta: "Motion design · 1:08",
  text: "A launch video for Carfinity, a Bangla car channel. Each line of the voiceover gets its own animated scene: the channel page, car cards flying out of the logo, a chat window and the two hosts.",
  src: "/media/carfinity-intro-16x9.mp4",
  poster: "/media/carfinity-intro-16x9.jpg",
  info: [
    "16 scenes, each its own Fusion composition, 341 layers in total.",
    "Every word is a separate Text+ node, keyframed with a blur-in so it lands on the voiceover.",
    "The channel page, chat window and cards tilt in 3D with keyframed corner pins.",
    "Sound in Fairlight: the voiceover, a 122 BPM music bed that dips before the drop, and 28 sound effects placed to the sub-frame.",
    "Delivered at 1920 × 1080, 30 fps.",
  ],
};

export const siteReel = {
  title: "Launch reel for this site",
  meta: "Motion design · 0:24",
  text: "A 24 second launch reel for this portfolio. A button opens into a code editor, the editor becomes a desktop frame, and the real site builds inside it, cut to the beat.",
  src: "/media/site-reel-16x9.mp4",
  poster: "/media/site-reel-16x9.jpg",
  info: [
    "Transitions are morphs and match cuts: the pill grows into a button, the button opens into the code window, the window turns into the desktop frame. Hard cuts are kept for the downbeats.",
    "Cut to the track at about 73 BPM. The click lands on the button press at 2.5 seconds, the big hits bring in the logo, and the drop cuts to the end card.",
    "The site was recorded frame by frame at 1440 × 900, so every animation on the page is frame accurate. Keyframed push-ins follow the cursor through it.",
    "Pixel-block transitions build the page in and hide the long scroll down to the packages.",
    "Red glow on every edge to match the site, blur-in titles and a glitch on the logo hit.",
    "Delivered at 1920 × 1080, 30 fps.",
  ],
};

export const goodMorning = {
  title: "Good morning, Rayhan Mirja",
  meta: "Motion design · UI animation · 0:11",
  text: "An AI chat greeting animated beat by beat. The logo lands, the greeting writes on, a question types out and the answer streams in before it folds into the punchline.",
  src: "/media/reel12-16x9.mp4",
  poster: "/media/reel12-16x9.jpg",
  info: [
    "Built on the Fusion page as five comps, one per beat, so any beat can be re-timed without touching the others.",
    "The UI is drawn on a 3840 × 2160 canvas so the push-ins stay sharp, and one camera Transform does every push, whip and tilt with motion blur on.",
    "The logo comes in as a comet: a hot dot on a curved path with a 360° shutter, its tail stacked from time-delayed copies.",
    "The question types on a stepped curve that copies a real typing rhythm, with the caret riding along.",
    "The answer streams in with an orange glow on the newest characters, then a ripple and a squeeze fold it into the punchline.",
    "No grade. It's UI on black, so the colours are set in the comps.",
    "Delivered at 1920 × 1080, 30 fps.",
  ],
};

export const results = {
  title: "Smooth Criminal on Instagram",
  note: "One reel, measured by Instagram. 88% of the views came from people who don't follow me.",
  numbers: [
    { value: "134,744", label: "Views" },
    { value: "21,819", label: "Likes" },
    { value: "3,730", label: "Saves" },
    { value: "3,009", label: "Shares" },
  ],
  account: "70,806 views across the account in 30 days, 3 November to 2 December 2026.",
};

export const onMyWay = {
  title: "On My Way",
  meta: "Music video · UI motion design · 0:34",
  text: "A lyric edit told through screens. A calendar, a browser with a spinning globe, story bubbles, newspapers, a search page and a street map, with the lyrics typed on the vocal.",
  src: "/media/reel10-1x1.mp4",
  poster: "/media/reel10-1x1.jpg",
  info: [
    "Built in After Effects. Every screen is its own comp, and each shot is a 3D camera on a null rig over the screen, so every move stays keyframed and editable in the graph editor.",
    "The typing is timed to the vocal, word by word.",
    "The screens nest inside each other: the desktop holds the stories row, the stories open onto the newspaper, and the newspaper leads into the search card.",
    "Every photo sits in a fit-to-fill precomp, so a new picture drops in with Replace Footage.",
    "The lens reveal runs off one radius slider that drives both the mask and the rim, so the stroke stays clean at any size.",
    "No grade. The reel is all UI, so the colour is set in the designs.",
    "Delivered at 1080 × 1920, 30 fps.",
  ],
};

export const spiderMan = {
  title: "Spider-Man edit",
  meta: "Fan edit · edit and grade · 0:32",
  text: "Homecoming, Far From Home and No Way Home in 32 seconds. A dialogue montage whips into the title, then the action is cut on the beat, with flash frames on the big hits.",
  src: "/media/reel11-16x9.mp4",
  poster: "/media/reel11-16x9.jpg",
  info: [
    "60 shots, every clip conformed to 29.97 first, so each cut lands on the exact frame of the beat.",
    "Movement carries across the cuts: falls follow falls and swings follow swings.",
    "A whip pan into the title, built in Fusion with keyed transforms, motion blur, a directional smear and a warm flare.",
    "Flash frames on the hits: a warm blow-out, a cyan hit, a yellow push-in and a green flash-in, each its own Fusion comp.",
    "A 15-node grade. Exposure and white balance are matched shot by shot, then skin warmth, teal shadows and suit red run in parallel, with a halation glow on a layer mixer, a vignette and grain.",
    "Subtitles follow the voice, not the picture, set in a serif with a hard drop shadow.",
    "Delivered at 1920 × 1080, 29.97 fps.",
  ],
};

export const music = [
  {
    title: "Smooth Criminal",
    meta: "Music video · motion graphics · 0:10",
    text: "Black and white with red as the only colour. The lyrics sit behind Michael, and red outlines follow his silhouette.",
    src: "/media/reel4-4x3.mp4",
    poster: "/media/reel4-4x3.jpg",
    stat: "134,744 views on Instagram",
    info: [
      "15 shots cut to the snare at about 118 BPM, with kicks in between.",
      "An 11-node grade: black and white with a red duotone, plus a halftone texture track.",
      "A person matte on every frame, used in Fusion so the big lyrics sit behind him.",
      "Red outlines built from that matte and redrawn on twos.",
      "Negative flash frames in Difference composite mode, so the red type stays red.",
    ],
  },
  {
    title: "Basanti",
    meta: "2D animation · 0:20",
    text: "A lyric animation with a hand-drawn look. Fifteen AI-generated illustrations, animated as cut-out puppets.",
    src: "/media/reel7-16x9.mp4",
    poster: "/media/reel7-16x9.jpg",
    info: [
      "The knock, the fall, the push-up and the turn are puppet animation from the drawings.",
      "Line boil on twos, zoom and motion blur, and a fisheye lens on the peephole shot.",
      "Each lyric is a nested timeline with one Text+ node per word, composited in Add mode.",
      "An 8-node grade with one adjustment per named node: exposure, paper white, wall red, ink contrast, saturation, bloom, vignette and grain.",
    ],
  },
  {
    title: "Lyric reel",
    meta: "Music video · 0:15",
    text: "Ten car shots cut on the sung phrases, with captions that build word by word.",
    src: "/media/reel2-16x9.mp4",
    poster: "/media/reel2-16x9.jpg",
    info: [
      "Holds of 1.5 to 2.5 seconds, each cut on a lyric phrase.",
      "A Fusion Transform push-in on every shot, with punch zooms and motion blur on the accents.",
      "120 fps footage conformed to 30 fps for real-frame 4× slow motion.",
      "A 12-node serial teal and orange grade with glow, grain and a vignette.",
      "45 Text+ captions in a nested timeline.",
    ],
  },
];

export const cars = [
  {
    title: "Car film",
    meta: "Car film · 0:47",
    text: "A moody car edit cut to the music, with sound effects under every move.",
    src: "/media/car-16x9.mp4",
    poster: "/media/car-poster.jpg",
    info: [
      "A filmic grade inside a 2.39:1 letterbox.",
      "Adjustment clips and sound effects stacked on their own tracks above the footage.",
      "Delivered in 16:9 and as a 9:16 vertical cut.",
    ],
  },
  {
    title: "Japan car reel",
    meta: "Car reel · 0:16",
    text: "A Skyline, Tokyo and Kyoto, cut tight to a 110 BPM track.",
    src: "/media/reel5-16x9.mp4",
    poster: "/media/reel5-16x9.jpg",
    info: [
      "25 graded shots, every cut on a kick, snare or hi-hat hit.",
      "Transitions built in Resolve: 2-frame white flashes, a match dissolve, exposure burns to white, whips and passing-car wipes.",
      "JAPAN flashed in five languages for two frames each, then a 5 × 3 grid where each new city takes one tile per frame.",
      "A film look with soft contrast, highlight roll-off, bloom, halation and grain.",
    ],
  },
];

export const youtube = [
  { id: "wqrpCkIse68", title: "The 27-year-old Land Cruiser", meta: "11K views on Facebook" },
  { id: "zYyH6baYFW4", title: "Formula 1 in under 5 minutes", meta: "Explainer" },
  { id: "6P6TnDfctDc", title: "Toyota Fortuner buyer's review", meta: "In Bangla" },
];

export const bts = [
  { title: "Car film, behind the edit", src: "/media/bts-16x9.mp4", poster: "/media/bts-16x9.jpg", type: "wide" },
  { title: "On My Way, behind the edit in After Effects, 9:16", src: "/media/reel10-bts-9x16.mp4", poster: "/media/reel10-bts-9x16.jpg", type: "tall" },
  { title: "Car film, behind the edit, 9:16", src: "/media/bts-9x16.mp4", poster: "/media/bts-9x16.jpg", type: "tall" },
  { title: "Japan reel, behind the edit, 9:16", src: "/media/reel5-bts-9x16.mp4", poster: "/media/reel5-bts-9x16.jpg", type: "tall" },
];

export const packages = [
  {
    name: "Social reel",
    for: "One 15 to 30 second reel for Instagram, TikTok or Shorts.",
    items: ["Edit and sound design", "Colour grade", "Animated captions", "9:16 and 16:9 exports"],
  },
  {
    name: "Launch video",
    featured: true,
    for: "A 30 to 90 second motion video for a product, app or channel launch.",
    items: ["Scenes planned from your script or voiceover", "Motion design and kinetic type", "Music and sound design", "Exports for X, LinkedIn, YouTube and your site"],
  },
  {
    name: "Monthly content",
    for: "Reels and edits every month for brands that post every week.",
    items: ["A set number of reels a month", "One look across every video", "Planned with you each month"],
  },
];

export const education = [
  { title: "B.Sc. in Software Engineering", place: "Daffodil International University", year: "2026 to 2029" },
  { title: "HSC, GPA 4.17", place: "BAF Shaheen College Kurmitola", year: "2025" },
  { title: "SSC, GPA 5.00", place: "Adamjee Cantonment Public School", year: "2023" },
];

export const skills = [
  "Motion design", "Kinetic type", "Fusion compositing", "Keyframe animation", "Colour grading",
  "Sound design", "Fairlight mixing", "Beat-synced editing", "Captions", "Vertical cuts",
];

export const process = [
  { n: "01", title: "Brief", text: "The product, the script or voiceover, and a few references you like." },
  { n: "02", title: "Scenes", text: "Every line of the script gets a scene before anything moves." },
  { n: "03", title: "Animate", text: "Fusion comps, keyframed so each word lands on the voice." },
  { n: "04", title: "Sound", text: "Music, effects and the final mix in Fairlight." },
  { n: "05", title: "Deliver", text: "Exports in the size each platform wants." },
];

export const quote = "If a viewer has to work to understand the product, the video isn't finished yet.";
