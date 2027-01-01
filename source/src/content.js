// Everything the site says is in this file. Change it here, then run: npm run build

export const profile = {
  name: 'Kwasi Berko',
  location: 'Maryland, US',
  intro:
    'Creative and product designer. From buildings to objects to screens, I research, rethink and solve problems, making things work better for the people who use them.',
  about:
    'I studied graphic design and information systems, then completed an MFA in Digital Arts at Goucher College. I also bring a grounding in cybersecurity. I work in Figma, HTML, CSS, JavaScript, React, Cinema 4D, V‑Ray and Corona.',
  resume: '', // put resume.pdf in a folder named "public", then write './resume.pdf' here
  updated: 'Dec 31, 2026',
}

// When a project is ready, change the title and add its link.
// "model" is the small 3D model that appears beside the row: app, web, home, kettle or logo.
// "shortYear" is what phones show.
export const work = [
  { year: '2025–present', shortYear: '2025–now', title: 'Coming soon', tag: '/tech', link: '', model: 'app' },
  { year: '2019–2025', shortYear: '2019–25', title: 'Coming soon', tag: '/web-and-apps', link: '', model: 'web' },
  { year: 2027, title: 'Coming soon', tag: '/3d-concepts', link: '', model: 'kettle' },
  { year: 2027, title: 'Coming soon', tag: '/archviz', link: '', model: 'home' },
  { year: 2027, title: 'Coming soon', tag: '/graphics', link: '', model: 'logo' },
]

// These run across the page in one line, in this order.
export const skills = [
  'Problem solving',
  'Design thinking',
  'Conceptual design',
  'Product design',
  'UI/UX design',
  'UI/UX research',
  '3D modeling',
  'Archviz',
  'Computer science teaching',
  'Figma',
  'Cinema 4D',
  'V‑Ray',
  'Illustrator',
  'Photoshop',
  'HTML',
  'CSS',
  'JavaScript',
  'React',
]

// Leave a line blank and the site says "coming soon" there.
export const contact = {
  linkedin: { label: '', link: '' }, // for example { label: '@yourname', link: 'https://www.linkedin.com/in/yourname' }
  email: '', // for example 'you@example.com'
}
