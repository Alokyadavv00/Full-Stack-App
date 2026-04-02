# Full Stack application

This is a Full Stack application built to demonstrate dynamic React capability alongside secure backend API processing. It features a two-column layout: an interactive configuration form on the left, and a beautiful, live-updating cinematic preview card on the right.

## What I Have Done

* **Built a React (Vite) Frontend**: Developed a deeply responsive and branded interface featuring modern styling techniques including glassmorphism, gradient accents, and fluid animations.
* **Integrated Rich Text Editing**: Replaced standard text areas with `react-quill` to allow paragraphs to be formatted with standard rich-text features (bolding, lists, headers).
* **Developed a Node.js/Express Backend**: Designed a REST API capable of capturing rigorous client data and returning structurally standardized JSON payloads.
* **Implemented Dual-Layer Security & Validation**: 
  * **Client-Side:** The React frontend rigidly checks against empty fields, incorrect HEX codes, and badly formatted URLs before it bothers the server.
  * **Server-Side:** The Node.js backend completely re-verifies the payloads. It even uses Axios to actively ping the submitted background image URL on the internet to guarantee the image actually exists before accepting the submission.

## Tech Stack

* **Frontend:** React 19, Vite, Tailwind CSS v4, React-Quill
* **Backend:** Node.js, Express, Axios

---

## How To Run This Project Locally

Because this is a decoupled Full-Stack application, it requires both the frontend client and the backend server to be running simultaneously. 

### 1. Start the Backend Server
Open your terminal inside the main project folder and run the following commands:
```bash
cd backend
npm install
node server.js
```
*The server will initialize and begin listening safely at `http://localhost:5000`.*

### 2. Start the Frontend Client
Open a **brand new, completely separate terminal window** (do not close the backend output) and run:
```bash
cd frontend
npm install
npm run dev
```
*Vite will compile the interface and supply a local url (e.g., `http://localhost:5173/`). Hold `Ctrl` (or `Cmd` on Mac) and click that link to view the live project in your browser!*
