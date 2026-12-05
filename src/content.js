// ✏️ EDIT EVERYTHING HERE. Keep the quotes and commas. Save, and the site updates.
export default {
  // Spotify: open "Coming Up Roses" on Spotify > Share > Copy Song Link.
  // The link looks like open.spotify.com/track/XXXXXXXX?si=... Paste only the XXXXXXXX part below.
  spotifyTrackId: "",

  tagline: "Some people make ordinary days feel a little more special.",

  compliments: [
    { title: "Your warmth", text: "You make people feel comfortable just by being you." },
    { title: "Your laugh", text: "It has a way of making a whole room feel lighter." },
    { title: "Your kindness", text: "You notice the small things, and it shows." },
    { title: "Your presence", text: "Some people are simply easy to feel good around. You're one of them." },
    { title: "Your spark", text: "There's a brightness in you that doesn't need to try." },
    { title: "Just you", text: "Not a single thing about you needs to be improved." },
  ],

  things: [
    { icon: "🎵", title: "Favourite song", fact: "Write her favourite song here." },
    { icon: "🍓", title: "Favourite treat", fact: "Write her favourite snack or dessert here." },
    { icon: "🌸", title: "Favourite flower", fact: "Write it here. (Is it a daisy? A sunflower?)" },
    { icon: "🎬", title: "Favourite film", fact: "Write her favourite film or show here." },
    { icon: "✨", title: "Fun fact", fact: "Write something fun only you would notice about her." },
    { icon: "☁️", title: "A perfect day", fact: "Write what her perfect day looks like." },
  ],

  thisOrThat: [
    ["Sunrise", "Sunset"], ["Tea", "Coffee"], ["Beach", "Mountains"],
    ["Movie night", "A long walk"], ["Sweet", "Salty"], ["Stars", "Flowers"],
  ],

  quiz: {
    questions: [
      { q: "Your ideal evening is…", a: ["Stargazing somewhere quiet", "A garden full of flowers", "Dancing under city lights"] },
      { q: "Pick a colour mood:", a: ["Deep midnight blue", "Sunshine yellow", "Soft sky blue"] },
      { q: "Your friends would say you're…", a: ["The calm one", "The warm one", "The spark"] },
    ],
    results: [
      { name: "The Star ⭐", text: "Calm, bright and quietly unforgettable." },
      { name: "The Flower 🌼", text: "Warm, gentle, and makes everything around her bloom." },
      { name: "The Spark ✨", text: "Lively, bold, and impossible to ignore in the best way." },
    ],
  },

  songs: [
    // answer = position of the correct option, starting from 0
    { clue: "Replace with a clue about a song (no lyrics, just a hint!)", options: ["Song A", "Song B", "Song C"], answer: 0 },
    { clue: "Replace with another clue.", options: ["Song D", "Song E", "Song F"], answer: 1 },
  ],

  letters: [
    { title: "Open when you need a smile", text: "Write a short, light message here." },
    { title: "Open when you're having a long day", text: "Write something comforting here." },
    { title: "Open when you want to know something true", text: "Write something sincere here." },
    { title: "Open last", text: "Write a gentle closing message here." },
  ],

  // Text-only memories. Dates and descriptions are yours to write.
  memories: [
    { date: "Add a date", title: "A moment I remember", text: "Describe it here." },
    { date: "Add a date", title: "Something that made me smile", text: "Describe it here." },
    { date: "Add a date", title: "A little thing you probably forgot", text: "Describe it here." },
  ],

  surprise: "Write your hidden surprise message here. Something small, sweet and honest.",

  finalLetter: [
    "Ainsley,",
    "You already know how I feel, so I won't make this heavy. I just wanted to make something that says thank you for being you.",
    "Whatever you answer below, this little world stays yours, and nothing about it changes.",
  ],
  question: "Would you like to go on a date with me sometime?",
  yesReply: "That made my whole day. No rush, no pressure. We'll figure out something lovely together. 🌼",
  noReply: "Thank you for being honest. That's completely okay, and I appreciate you. I'm glad you're in my world, whichever way. 💙",
}
