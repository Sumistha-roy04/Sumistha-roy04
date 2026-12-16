<div align="center">

# Sumistha Roy

**Full-stack developer · CS student at KIIT, Bhubaneswar**

I build real-time web apps end to end, from the React screen to the API, the database and the pipeline that ships it.

<a href="mailto:sumistharoy45@gmail.com"><img src="https://img.shields.io/badge/Email-sumistharoy45%40gmail.com-D14836?style=flat-square&logo=gmail&logoColor=white" alt="Email" /></a>
<img src="https://img.shields.io/badge/Open_to-internships_%26_hackathons-2ea44f?style=flat-square" alt="Open to internships and hackathons" />
<img src="https://img.shields.io/badge/Based_in-Bhubaneswar%2C_India-0e75b6?style=flat-square" alt="Based in Bhubaneswar, India" />

</div>

<p align="center"><img src="assets/player-card.svg" alt="Player card: Sumistha Roy, full-stack developer, with frontend, backend and DevOps skill bars and unlocked achievements" width="100%" /></p>

```ts
const sumistha = {
  studying:  "Computer Science @ KIIT",
  builds:    ["video calls", "live collaboration", "marketplaces"],
  favourite: "making things work across real networks, not just localhost",
  rule:      "if it isn't tested and deployed, it isn't done",
};
```

---

## 🎮 Quest log: pick a level and play it live

Each quest is a real project you can open and use in seconds. Every flagship project keeps its **frontend**, **backend** and **DevOps** in separate folders, so each layer can be run, tested and deployed on its own.

| Quest | 🎨 Frontend | 🧩 Backend | 🚢 DevOps & testing | Play |
|---|---|---|---|---|
| **Level 1** · [**MeetX**](https://github.com/Sumistha-roy04/MeetX)<br/><sub>Browser video meetings with screen share, chat and whiteboard</sub> | React · TypeScript · Socket.IO client | Express · Socket.IO signalling · TURN/STUN API · MongoDB · JWT + Google sign-in | Docker + docker-compose · GitHub Actions · Node test runner · Render | [![CI](https://github.com/Sumistha-roy04/MeetX/actions/workflows/ci.yml/badge.svg)](https://github.com/Sumistha-roy04/MeetX/actions/workflows/ci.yml)<br/>[▶ Play](https://meetx-frontend.onrender.com) |
| **Level 2** · [**Marketplace_2026**](https://github.com/Sumistha-roy04/Marketplace_2026)<br/><sub>E-commerce marketplace with smart search, chat, seller and admin dashboards</sub> | React · Vite · Tailwind | Express · Mongoose · Zod · Socket.IO chat · Cloudinary · Razorpay (test) | GitHub Actions (tests, lint, build, `npm audit`) · Playwright e2e · Render | [![CI](https://github.com/Sumistha-roy04/Marketplace_2026/actions/workflows/ci.yml/badge.svg)](https://github.com/Sumistha-roy04/Marketplace_2026/actions/workflows/ci.yml)<br/>[▶ Play](https://marketplace-frontend-i4em.onrender.com) |
| **Level 3** · [**To_Do_Collab**](https://github.com/Sumistha-roy04/To_Do_Collab)<br/><sub>Real-time team task board with workspaces and invite codes</sub> | React · TypeScript · React Router | Express · Mongoose · Socket.IO · JWT · Multer uploads | Vercel | [▶ Play](https://to-do-collab.vercel.app) |
| **Bonus** · [**Consent-System**](https://github.com/Sumistha-roy04/Consent-System)<br/><sub>Digital medical consent for patients and doctors (CAHO hackathon)</sub> | HTML · CSS · JavaScript | Browser storage | GitHub Pages | |
| **Bonus** · [**Expense Tracker**](https://github.com/Sumistha-roy04/expense-tracker-app)<br/><sub>Installable offline expense tracker</sub> | HTML · CSS · JavaScript (PWA) | Service worker + local storage | GitHub Pages | [▶ Play](https://sumistha-roy04.github.io/expense-tracker-app/) |

---

## 🐉 Boss fights

The hardest bugs and designs I beat, and how.

<details>
<summary><b>Boss 1 · MeetX: calls that died across networks</b></summary>
<br/>

```mermaid
flowchart LR
    A["👩 Browser A<br/>React + TS"] <-->|"Socket.IO: join, offer, answer"| S["🧩 Express + Socket.IO<br/>signalling server"]
    B["👨 Browser B<br/>React + TS"] <-->|"Socket.IO"| S
    S -->|"GET /api/ice-servers"| T["🛰️ TURN / STUN<br/>credentials"]
    S --- D[("🍃 MongoDB<br/>users, meetings")]
    A <==>|"WebRTC media, peer to peer or via TURN"| B
```

The hard part was calls failing between different networks. The old public TURN servers were dead, so calls only worked on the same Wi-Fi. I moved TURN credentials to a backend endpoint fed by environment variables, so calls now relay when a direct peer connection isn't possible.

</details>

<details>
<summary><b>Boss 2 · Marketplace_2026: turning plain English into search filters</b></summary>
<br/>

```mermaid
flowchart LR
    U["🛍️ Shopper<br/>“red iphone under 40k”"] --> F["🎨 React + Tailwind"]
    F --> P["🧠 Smart search<br/>rule-based query parser"]
    P -->|"category, brand, colour, max price"| API["🧩 Express API<br/>Zod-validated filters"]
    API --> M[("🍃 MongoDB<br/>text index + pagination")]
    API -.-> C["☁️ Cloudinary images"]
    F <-->|"Socket.IO"| CH["💬 Buyer-seller chat"]
```

Plain-English searches are turned into structured filters with no paid API needed, and an LLM can be plugged in as an optional upgrade. Each feature shipped as its own pull request with tests.

</details>

---

## 📜 Patch notes

| When | What I shipped |
|---|---|
| Dec 2026 | **Marketplace_2026**: server-side pagination, synced cart, seller dashboard, admin panel, live chat, Razorpay test checkout, smart search, Playwright e2e and a new design system |
| Nov 2026 | **MeetX**: fixed cross-network calls (TURN), Google sign-in, redesigned dashboard and meeting room, CI with backend tests, Docker setup |
| 2025 | **Consent-System** for the CAHO hackathon and an offline **Expense Tracker** PWA |

---

## 🎒 Inventory

**Frontend gear** &nbsp;
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)

**Backend gear** &nbsp;
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=flat-square&logo=socketdotio&logoColor=white)
![WebRTC](https://img.shields.io/badge/WebRTC-333333?style=flat-square&logo=webrtc&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3E67B1?style=flat-square&logo=zod&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![C](https://img.shields.io/badge/C-A8B9CC?style=flat-square&logo=c&logoColor=black)

**DevOps & testing gear** &nbsp;
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat-square&logo=playwright&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?style=flat-square&logo=render&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)
![Postman](https://img.shields.io/badge/Postman-FF6C37?style=flat-square&logo=postman&logoColor=white)

---

## 🌿 Daily grind

<p align="center">
  <img src="https://github-readme-activity-graph.vercel.app/graph?username=Sumistha-roy04&theme=react-dark&hide_border=true&area=true" alt="Contribution activity graph" />
</p>

---

<div align="center">

**🕹️ Player 2 wanted:** internships, hackathon teams and open-source collaborations.<br/>
Write to me at [sumistharoy45@gmail.com](mailto:sumistharoy45@gmail.com).

</div>
