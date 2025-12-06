const textConfig = {
  landing: {
    title: "Hey Esha! 💕",
    subtitle: "I Wanted to do something special for you, so I made something special just for you...",
    lastLine: "Click below to see what it is! ✨",
    button: "Open My Heart 💖",
    footer: "Made with love, only for you 💕",
  },

  letter: {
    headerTitle: "A Love Letter 💌",
    headerSubtitle: "From my heart to yours",
    letterHeaderTitle: "My Love",

    // FIXED LINE BREAKS
    letterMessage: `

Esha, 
Every moment with you feels like a beautiful dream that I never want to wake up from.
I want you to know that you are the most precious person in my life. Every day with you is a gift, and I'm grateful for every second we share together. You don't just make my life better — you complete parts of me I didn't even know were missing.
Thank you for being you — for your kindness, your laughter, and your support. I promise to cherish and love you always, through every up and down that life may bring our way.
`,

    letterSignature: "With all my love, Always yours 💕",
    envelopeClickHint: "Click to open the envelope",
    specialDeliveryText: "Special Delivery 💌",
    continueButton: "Continue To See More ✨"
  },

  chillZone: {
    heading: "A Playlist For You Showing Our Journey",
    subheading: "I Hope You'll Like It",
    chooseTrackHint: "Choose a track to start vibing ✨",
    continueButton: "Continue to Next ✨",
    tracks: [
      { id: 1, title: "Ek Ajnabee Haseena Se", caption: "You own this heart — dedicated to you 💞" },
      { id: 2, title: "Dil ka Jo Haal hai", caption: "Tu Kaare Dil Bekarar 💞" },
      { id: 3, title: "Meri Banogi Kya", caption: "Meri Banogi Kya Meri Rahogi Kya Puchhe Dil Mera Tumse Yahi💝" },
      { id: 4, title: "Perfect", caption: "You're perfect just the way you are for me 💕" },
      { id: 5, title: "I Love You", caption: "In Chand Taro se Kubsurat Tu -  I Love You 💝" },
      { id: 6, title: "Chaar Kadam", caption: "Char Kadam Kya Sari Umar Chal Dunga Sath Tere 💝" }
    ]
  },

  cards: {
    heading: "Some Special Cards For You",
    subheading: "Click each card to reveal a special message!",
    tapLabel: "✨ Tap!",
    progress: {
      start: "Start by tapping any card above ✨",
      discovered: (n, total) => `${n} of ${total} messages discovered! Keep exploring 💕`,
      complete: "Amazing! You've discovered all the messages! 🎉"
    },
    popup: {
      title: "All Messages Unlocked!",
      message: "Each message is a piece of my heart that belongs to you forever. ✨",
      openFinal: "Open the Final Letter 💌",
      stay: "Stay here a bit longer"
    },
    cardMessages: [
      "Tum meri favorite memory ho — wo jo bina wajah smile karwa de. 💖",
      "Tumhe kabhi kuch karne ki jarurat nahi, tum agar muskura bhi do to sab kuch khubsurat lagne lagta hai. ✨",
      "Tumhari har choti baat — expressions, smile, mujhse baat karne ka tarika — sab mere favourite ho gaye hai. 🌸"
    ]
  },

  finalLetter: {
    title: "Final Love Letter",
    sealingText: "Sealing your letter...",
    sealButton: "Seal this Letter 💌",
    restartButton: "Restart",
    sealedTitle: "Letter Sealed with Love",
    sealedSubtitle: "I Love You Always",
    typedDefault: "Always Yours 💕",
    experienceAgain: "Experience Again ✨",
    sendKissButton: "Send a Virtual Hugs 🤗",
    dateLocale: "en-US",
    letterGreeting: "Baby,",
    letterParagraphs: [
      "You're the calm I reach for and the laugh that brightens my day.",
      "I hope this tiny world made you smile — and whispered how much you mean to me.",
      "I'll keep making memories, big and small, always with you.",
      "Forever yours, in every little universe."
    ],
    sealingNote: "Sealing will finish the experience."
  },

  common: {
    continue: "Continue to Next ✨",
    close: "Close",
    ok: "OK"
  }
};

export default textConfig;
