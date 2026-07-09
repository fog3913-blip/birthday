/**
 * All editable copy, photos, and playlist data for the site.
 * Update the values below — no other code needs to change.
 */
const SiteData = {
  content: {
    recipientName: 'My Love',
    loadingText: 'Something beautiful is waiting...',
    loadingSubtext: 'for you',
    heroTitle: 'Happy Birthday',
    heroSubtitle:
      'Today the whole world celebrates the day it got a little brighter — the day you were born.',
    heroCta: 'Open Your Surprise',
    letter: {
      greeting: 'My Dearest Love,',
      body:
        "On a day as beautiful as you, I wanted to build you something as unforgettable as every moment we've shared. Every year with you feels like a page from a story I never want to end — full of quiet mornings, loud laughter, and a thousand small reasons to love you more than the day before.\n\nYou make ordinary days feel like celebrations, so today, of all days, deserves a little magic. This is just a small piece of how I see you: radiant, wonderful, and endlessly loved.\n\nHere's to another year of adventures, inside jokes, and falling for you all over again.",
      signature: 'Always yours',
    },
    gallery: {
      heading: "Moments We've Made",
      subheading: 'A little collection of us',
    },
    cake: {
      heading: 'Make a Wish',
      subheading: 'Blow out the candles and let the magic begin',
      afterWish: 'Your wish is already coming true — because you have me ❤️',
    },
    game: {
      heading: 'Catch a Little Love',
      subheading: 'Catch 15 hearts before time runs out',
      instructions: 'Tap or click the floating hearts',
      winMessage: 'You unlocked your birthday surprise ❤️',
      loseMessage: 'So close! Every heart is still yours — try again',
    },
    gift: {
      heading: 'One More Surprise',
      subheading: 'A gift, just for you',
      revealType: 'message', // 'message' | 'image' | 'video' | 'qrcode'
      message:
        'No matter where life takes us, you are my favorite person to come home to. Happy Birthday, my love — this is only the beginning of all the beautiful things still coming your way.',
      imageUrl: '',
      videoUrl: '',
      qrValue: '',
    },
    final: {
      line1: 'You deserve all the happiness in the world.',
      line2: 'I Love You',
    },
  },

  photos: [
    {
      id: 'photo-1',
      src: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&q=80',
      caption: 'The day it all began',
      size: 'tall',
    },
    {
      id: 'photo-2',
      src: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=800&q=80',
      caption: 'Golden hour, always',
      size: 'wide',
    },
    {
      id: 'photo-3',
      src: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=800&q=80',
      caption: 'That laugh I love',
      size: 'square',
    },
    {
      id: 'photo-4',
      src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80',
      caption: 'Our little escape',
      size: 'tall',
    },
    {
      id: 'photo-5',
      src: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&q=80',
      caption: 'Forever my favorite view',
      size: 'square',
    },
    {
      id: 'photo-6',
      src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80',
      caption: 'Made for slow dances',
      size: 'wide',
    },
  ],

  playlist: [
    {
      id: 'track-1',
      title: 'Our Song',
      artist: 'Add your favorite',
      src: 'audio/track-1.mp3',
    },
    {
      id: 'track-2',
      title: 'Soft Ambient Piano',
      artist: 'Background music',
      src: 'audio/track-2.mp3',
    },
  ],
};
