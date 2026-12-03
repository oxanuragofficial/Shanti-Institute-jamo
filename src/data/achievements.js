// Achievements. Each category has its own page (/achievements/<id>).
// Publish only items the institute can support. Items are text cards; photographs come from
// src/assets/achievements/<id>/ (.jpg/.webp files).
// "Certificates" and "Student Projects" were removed because they held only sample text and
// illustrations. Add them back once real items and photographs exist (and remove their
// redirects in vercel.json).
export const achievements = [
  {
    id: 'events',
    title: 'Events',
    intro: 'Photographs from events held at the institute.',
    items: [],
  },
  {
    id: 'recognition',
    title: 'Recognition',
    intro: 'Prize and award presentations, and feedback on Google.',
    items: [
      { title: 'Rated 4.8 on Google', description: 'Rated 4.8 out of 5 from 23 ratings on Google Maps, as supplied by the institute. Check Google Maps for the current rating.', link: 'google' },
    ],
  },
]
export const getAchievement = (id) => achievements.find((a) => a.id === id)
