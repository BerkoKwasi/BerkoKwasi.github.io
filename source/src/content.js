// Everything the site says is in this file. Change it here, then run: npm run build

export const profile = {
  name: 'Kwasi Berko',
  location: 'Maryland, US',
  intro:
    'Designer and computer science teacher. I make interfaces, 3D homes and everyday objects. My current question: how can a house in a hot climate cool itself?',
  about:
    'I studied graphic design and information systems in Ghana, then completed an MFA in digital development at Goucher College. I work in Figma, HTML, CSS, JavaScript, Cinema 4D, V‑Ray and Corona.',
  resume: '', // put resume.pdf in a folder named "public", then write './resume.pdf' here
  updated: 'Dec 31, 2026',
}

// When a project is ready, change the title and add its link.
// "model" is the small 3D model that appears beside the row: chair, app, web, home, kettle or logo.
export const work = [
  { year: 2027, title: 'Coming soon', tag: '/3d-renders', link: '', model: 'chair' },
  { year: 2027, title: 'Coming soon', tag: '/apps', link: '', model: 'app' },
  { year: 2027, title: 'Coming soon', tag: '/web', link: '', model: 'web' },
  { year: 2027, title: 'Coming soon', tag: '/archviz', link: '', model: 'home' },
  { year: 2027, title: 'Coming soon', tag: '/3d-concepts', link: '', model: 'kettle' },
  { year: 2027, title: 'Coming soon', tag: '/graphics', link: '', model: 'logo' },
]

// Leave a line blank and the site says "coming soon" there.
export const contact = {
  linkedin: { label: '', link: '' }, // for example { label: '@yourname', link: 'https://www.linkedin.com/in/yourname' }
  email: '', // for example 'you@example.com'
}
