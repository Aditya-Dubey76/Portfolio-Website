# Portfolio Website

A responsive, single-page portfolio built with React and Three.js. The site opens with an animated 3D scene and brings together a work timeline, skills, project cards, testimonials, and a contact form.

<img width="1400" height="757" alt="image" src="https://github.com/user-attachments/assets/ef848655-0b28-47e4-a631-30076e7fa9ff" />

## Tech stack

| Area | Tools |
| --- | --- |
| Interface and styling | React 18, Tailwind CSS |
| 3D graphics | Three.js, React Three Fiber, Drei |
| Transitions and card effects | Framer Motion, React Tilt |
| Contact form | EmailJS |
| Development and build | Vite 6, ESLint |
| Hosting | Vercel |

## Run locally

Use Git, Node.js, and npm. [package.json](./package.json) specifies Node.js `>=18.18.0`. Node.js 24 LTS is recommended for a new installation.

```bash
git clone https://github.com/Aditya-Dubey76/Portfolio-Website.git
cd Portfolio-Website
npm install
npm run dev
```

### Contact form configuration

The site runs without a `.env` file. The EmailJS settings are in [Contact.jsx](./src/components/Contact.jsx). To route messages to a different inbox, update `CONTACT_EMAIL`, `to_name`, and the service ID, template ID, and public key passed to `emailjs.send()`.
