// Every line on the site lives here. Facts come from Rayhan's CV answers and the
// Edit & Grade Breakdown notes in each project folder; nothing is invented.

export const person = {
  first: "Rayhan",
  last: "Mirja",
  full: "Md. Rayhan Mirja",
  role: "Video editor",
  city: "Dhaka, Bangladesh",
  email: "rayhanmirja.official@gmail.com",
  youtube: "https://www.youtube.com/@carfinityco",
};

export const mail = `mailto:${person.email}?subject=Video%20editing`;

export const hero = {
  lead: "I edit car films, music reels and YouTube videos in DaVinci Resolve, and I do the grade and the sound mix myself.",
  aside: "I edit every video on Carfinity, my car channel.",
  stats: [
    { value: "2020", label: "Started editing, as a hobby" },
    { value: "11K", label: "Views on one Carfinity video on Facebook" },
    { value: "9", label: "Edits you can play on this page" },
  ],
};

// type: "wide" 16:9, "four" 4:3
export const projects = [
  {
    n: "01",
    title: "Japan car reel",
    meta: "Car reel · 0:16",
    text: "Every cut sits on a drum hit, and the city names take over a 5×3 grid one tile per frame.",
    src: "/media/reel5-16x9.mp4",
    poster: "/media/reel5-16x9.jpg",
    type: "wide",
  },
  {
    n: "02",
    title: "Engine-sound reel",
    meta: "Car reel · 0:30",
    text: "The shots follow the engine recording. The tach needle drops on each gear shift, and the screen holds black through the silence before the drop.",
    src: "/media/reel3-16x9.mp4",
    poster: "/media/reel3-16x9.jpg",
    type: "wide",
  },
  {
    n: "03",
    title: "Lyric reel",
    meta: "Music reel · 0:15",
    text: "Ten shots, each cut on a sung phrase. The grade is a 12-node teal and orange, and the 45 captions are timed to the frame.",
    src: "/media/reel2-16x9.mp4",
    poster: "/media/reel2-16x9.jpg",
    type: "wide",
  },
  {
    n: "04",
    title: "Smooth Criminal",
    meta: "Motion graphics · 0:10",
    text: "Graded black and white, with red as the only colour. The lyrics sit behind Michael, who is cut out with a person matte on every frame.",
    src: "/media/reel4-4x3.mp4",
    poster: "/media/reel4-4x3.jpg",
    type: "four",
  },
  {
    n: "05",
    title: "Basanti",
    meta: "2D animation · 0:20",
    text: "Fifteen AI-generated illustrations turned into cut-out puppet animation, with each lyric set word by word in Fusion.",
    src: "/media/reel7-16x9.mp4",
    poster: "/media/reel7-16x9.jpg",
    type: "wide",
  },
  {
    n: "06",
    title: "Carfinity channel intro",
    meta: "Animated intro · 1:08",
    text: "The animated opener for my channel, with every word timed to the voiceover over cards, chat bubbles and our own thumbnails.",
    src: "/media/carfinity-intro-16x9.mp4",
    poster: "/media/carfinity-intro-16x9.jpg",
    type: "wide",
  },
];

export const verticals = [
  { title: "Car film, 9:16", src: "/media/car-9x16.mp4", poster: "/media/car-9x16.jpg" },
  { title: "Car film, behind the edit", src: "/media/bts-9x16.mp4", poster: "/media/bts-9x16.jpg" },
  { title: "Japan reel, behind the edit", src: "/media/reel5-bts-9x16.mp4", poster: "/media/reel5-bts-9x16.jpg" },
];

export const youtube = [
  { id: "wqrpCkIse68", title: "The 27-year-old Land Cruiser", meta: "11K views on Facebook, 2.1K on YouTube" },
  { id: "zYyH6baYFW4", title: "Formula 1 in under 5 minutes", meta: "Explainer" },
  { id: "6P6TnDfctDc", title: "Toyota Fortuner buyer's review", meta: "First generation, in Bangla" },
];

export const education = [
  { title: "B.Sc. in Software Engineering", place: "Daffodil International University", year: "2026 to 2029" },
  { title: "HSC, GPA 4.17", place: "BAF Shaheen College Kurmitola", year: "2025" },
  { title: "SSC, GPA 5.00", place: "Adamjee Cantonment Public School", year: "2023" },
];

export const skills = [
  "DaVinci Resolve", "Fusion", "Fairlight", "Colour grading", "Sound design",
  "Motion graphics", "Captions", "Premiere Pro", "Photoshop", "Claude",
];

export const process = [
  { n: "01", title: "Brief", text: "The reference, the song and the footage, before I open a timeline." },
  { n: "02", title: "Cut", text: "A rough cut on the beat, then each shot trimmed to the hit it lands on." },
  { n: "03", title: "Grade", text: "One adjustment per named node, so any change is easy to find later." },
  { n: "04", title: "Sound", text: "Music, effects and the final mix in Fairlight." },
  { n: "05", title: "Deliver", text: "Exported for YouTube in 16:9, with a 9:16 cut when it is going to Reels or Shorts." },
];

// Rayhan's own words from the brief
export const quote = "I make car reels from the love and passion I have for cars.";
