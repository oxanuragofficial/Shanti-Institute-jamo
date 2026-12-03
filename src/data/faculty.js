// Faculty section (order here = order on the site; Managing Director sits in the centre).
// Photos: drop a square .png/.jpg named after the id into
// src/assets/faculty/ (afsar-sir.png, neha-khatoon.png, priti-miss.png); it replaces the placeholder.
// Names/roles are as supplied by the owner. Earlier sample biographies were removed.
// Add qualifications, subjects or experience only after each person confirms them.
export const faculty = [
  {
    id: 'afsar-sir',
    name: 'Mr. Gulam Afsar Hussain',
    nickname: 'Afsar Sir',
    role: 'Principal & Educator',
    bio: ['Principal and educator, and the contact person listed for the Jamo branch.'],
  },
  {
    id: 'neha-khatoon',
    name: 'Neha Khatoon',
    nickname: '',
    role: 'Lab Teacher',
    featured: true,
    bio: ['Lab Teacher at the Jamo Bazar branch.'],
  },
  {
    id: 'priti-miss',
    name: 'Priti Kumari',
    nickname: '',
    role: 'Class Teacher',
    bio: ['Class Teacher at the Jamo Bazar branch.'],
  },
]
