// Pre-built colour themes, one per scene (in scene order). Edit here to restyle a page.
// "dark" pages use white text; "light" pages use dark text, so keep that contrast if you change them.
export const SCENE_THEMES = [
  { name: 'Welcome',      tone: 'dark',  bg: 'linear-gradient(160deg,#12103a,#4b2f8f 58%,#8a4fb0)' },
  { name: 'Birthday',     tone: 'light', bg: 'linear-gradient(160deg,#ff9a8b,#ffd29d 52%,#a8e6cf)' },
  { name: 'Poem',         tone: 'dark',  bg: 'linear-gradient(160deg,#10213f,#2a4d8f 60%,#5a7fd0)' },
  { name: 'Games',        tone: 'light', bg: 'linear-gradient(160deg,#7be0ff,#b3a1ff 55%,#ffb3d9)' },
  { name: 'Appreciation', tone: 'dark',  bg: 'linear-gradient(160deg,#2f1747,#74355f 58%,#a35560)' },
  { name: 'Meet-up',      tone: 'light', bg: 'linear-gradient(160deg,#ffd6a5,#ffc6c7 55%,#c9b6ff)' },
  { name: 'Final',        tone: 'dark',  bg: 'linear-gradient(160deg,#080616,#16113a 60%,#241a52)' },
] as const
