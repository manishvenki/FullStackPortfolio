# Manish — Full Stack Developer Portfolio

> **A modern, SaaS-engineered portfolio web application built with React.js, JavaScript, Node.js, Express.js, and MongoDB, demonstrating end-to-end full stack web architecture, REST APIs, database handling, and containerized deployment workflows.**

[![React](https://img.shields.io/badge/React-19.2-blue?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.2-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Backend-5FA04E?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-REST_APIs-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Docker](https://img.shields.io/badge/Docker-Containerization-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 📸 Application Preview

![Full Stack Developer Hero Section](docs/screenshots/01-hero-home.png)

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Visual Hierarchy & Positioning](#-visual-hierarchy--positioning)
- [Key Features](#-key-features)
- [Real Application Screenshots](#-real-application-screenshots)
- [Technology Stack](#-technology-stack)
- [System Architecture & Lifecycle](#-system-architecture--lifecycle)
- [Repository Structure](#-repository-structure)
- [Installation & Setup Guide](#-installation--setup-guide)
- [Customization Guide](#-customization-guide)
- [License & Author](#-license--author)

---

## 🚀 Overview

This repository contains the complete production-grade source code for **Manish's Personal Portfolio Website**. Designed with a corporate, minimal, and modern SaaS aesthetic, the website highlights Manish's core identity as a **FULL STACK DEVELOPER**.

The platform is designed to give technical recruiters, engineering managers, and clients an immediate understanding of Manish's ability to build end-to-end web applications—from designing responsive React.js interfaces and integrating RESTful APIs to engineering Node.js/Express.js services and managing MongoDB data schemas.

---

## 🎯 Visual Hierarchy & Positioning

The website strictly adheres to a software engineering visual hierarchy:

```text
FULL STACK DEVELOPMENT
        ↓
FRONTEND + BACKEND + DATABASE
        ↓
APPLICATION ARCHITECTURE
        ↓
DEVOPS / CLOUD
        ↓
SECURITY & AI PROJECTS
```

- **Primary Role**: Full Stack Developer
- **Core Technology Stack**: React.js • Node.js • Express.js • MongoDB
- **Supporting Stack**: REST APIs, JWT Authentication, CRUD Operations, Docker, Git, CI/CD, Azure

---

## ✨ Key Features

- ⚡ **SaaS-Grade Modern UI**: Built with React 19, Vite, and Tailwind CSS v4 featuring clean typography (Inter), smooth scrolling, and corporate styling.
- 🏗️ **Full Stack Architecture Visual**: Live hero component depicting the full web stack (`FRONTEND` $\rightarrow$ `BACKEND` $\rightarrow$ `DATABASE` $\rightarrow$ `DEVOPS`).
- 🛠️ **"How I Build" Engineering Cards**: 4 structured cards emphasizing Frontend, Backend, Database, and Workflow capabilities.
- 💡 **Interactive Architecture Flow**: "From Interface to Infrastructure" interactive 8-step lifecycle diagram detailing request paths from user browsers to Azure cloud hosting.
- 📂 **Featured Projects Showcase**: Highlights **DevFlow** (Full Stack Platform), **InfraPilot** (DevOps Platform), and **Intelligent DarkTrace Replica** (Real-Time AI Platform).
- 🔍 **Architecture Detail Modals**: Interactive pop-ups for inspecting deep engineering highlights, system architecture flow, and source code.
- 📊 **Categorized Skill Filters**: Text-first skill pill system organized by Frontend, Backend, Databases, Languages, DevOps & Cloud, and Tools.
- 📱 **100% Responsive Design**: Seamless experience across mobile (320px+), tablet, desktop, and ultra-wide displays with hamburger navigation.
- 📄 **Integrated Resume Download**: Native download and preview support for `/public/Manish-Resume.pdf`.

---

## 🖼️ Real Application Screenshots

### 1. Hero & Full Stack Architecture Diagram
> Demonstrates the primary Full Stack Developer headline, open status badge, social links, location, and end-to-end stack visual diagram.

![Hero Section](docs/screenshots/01-hero-home.png)

---

### 2. About Me & Core Development Competencies
> Highlighting full-stack background, core development competencies checklist, and technical capability cards.

![About Section](docs/screenshots/02-about-skills.png)

---

### 3. "How I Build" Engineering Methodology
> 4 structured cards emphasizing Frontend (01), Backend (02), Database (03), and Development Workflow (04).

![How I Build Section](docs/screenshots/03-how-i-build.png)

---

### 4. Featured Full Stack Projects
> Highlighting DevFlow as the primary featured full-stack project alongside InfraPilot and Intelligent DarkTrace Replica.

![Featured Projects](docs/screenshots/04-featured-projects.png)

---

### 5. Interactive Project Architecture Modal
> Pop-up modal detailing system architecture flows, engineering accomplishments, and technology stacks.

![Project Architecture Modal](docs/screenshots/05-project-architecture-modal.png)

---

### 6. "From Interface to Infrastructure" Architecture Lifecycle
> Interactive 8-step request life cycle from User Browser $\rightarrow$ React.js $\rightarrow$ REST API $\rightarrow$ Node.js/Express.js $\rightarrow$ MongoDB $\rightarrow$ Docker $\rightarrow$ CI/CD $\rightarrow$ Azure.

![Architecture Lifecycle](docs/screenshots/06-architecture-lifecycle.png)

---

### 7. Work Experience, Education & Certifications
> Internship timeline showcasing Frontend to Full Stack progression, M.Sc. CS & BCA degree qualifications, and AWS/Azure/OCI cloud certifications.

![Experience and Education](docs/screenshots/07-experience-education.png)

---

### 8. Contact Section & Footer
> Centered corporate contact card featuring Email, Phone, Location details, action buttons, and footer branding.

![Contact and Footer](docs/screenshots/08-contact-footer.png)

---

### 9. Mobile Responsive View (375px Viewport)
> Responsive mobile drawer navigation and mobile-optimized stacked visual cards.

![Mobile View](docs/screenshots/09-mobile-view.png)

---

## 💻 Technology Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend UI** | React 19, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS v4 |
| **Icons & Visuals** | Lucide React, Custom SVG Components |
| **Backend & APIs** | Node.js, Express.js, REST APIs, WebSockets, JWT Authentication |
| **Databases** | MongoDB, MongoDB Atlas, SQL Server, InfluxDB |
| **DevOps & Cloud** | Docker, Docker Compose, Git, GitHub Actions, Azure, Nginx |
| **Build & Tooling** | Vite 8, Postman, VS Code, npm, ESLint |

---

## 📐 System Architecture & Lifecycle

The application demonstrates the request flow across an end-to-end full stack architecture:

```text
[ 01. USER ] 
     │ (Browser & Mobile UI)
     ▼
[ 02. REACT.JS ] 
     │ (Client State & Component Architecture)
     ▼
[ 03. REST API ] 
     │ (JSON & Payload Transport)
     ▼
[ 04. NODE.JS / EXPRESS.JS ] 
     │ (Middleware, Authentication & Controllers)
     ▼
[ 05. MONGODB ] 
     │ (Document Persistence & Schema Management)
     ▼
[ 06. DOCKER ] 
     │ (Containerized Service Isolation)
     ▼
[ 07. CI/CD ] 
     │ (GitHub Actions Build & Test Pipeline)
     ▼
[ 08. AZURE ] 
     │ (Cloud Service Hosting)
```

---

## 📁 Repository Structure

```text
full-stack-portfolio/
├── docs/
│   └── screenshots/
│       ├── 01-hero-home.png
│       ├── 02-about-skills.png
│       ├── 03-how-i-build.png
│       ├── 04-featured-projects.png
│       ├── 05-project-architecture-modal.png
│       ├── 06-architecture-lifecycle.png
│       ├── 07-experience-education.png
│       ├── 08-contact-footer.png
│       └── 09-mobile-view.png
│
├── public/
│   ├── favicon.svg
│   └── Manish-Resume.pdf
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── ArchitectureDiagram.jsx
│   │   ├── Contact.jsx
│   │   ├── EducationCertifications.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── HowIBuild.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectModal.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   └── SocialIcons.jsx
│   │
│   ├── data/
│   │   └── portfolio.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

---

## 🛠️ Installation & Setup Guide

### Prerequisites
Make sure you have Node.js (v18 or higher) and npm installed on your machine.

- Node.js: `node -v`
- npm: `npm -v`

### 1. Clone the Repository
```bash
git clone https://github.com/manishvenki07/full-stack-portfolio.git
cd full-stack-portfolio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173/`.

### 4. Build for Production
```bash
npm run build
```

### 5. Preview Production Build Locally
```bash
npm run preview
```

---

## ⚙️ Customization Guide

All portfolio content is decoupled and configured inside a single data store:

```text
src/data/portfolio.js
```

To customize profile details, projects, skills, or links:
1. Open `src/data/portfolio.js`.
2. Modify the `profile`, `links`, `projects`, `skills`, `experience`, `education`, or `certifications` objects.
3. Replace `public/Manish-Resume.pdf` with your updated resume PDF.

---

## 📜 License & Author

- **Author**: [Manish](https://github.com/manishvenki07)
- **Primary Role**: Full Stack Developer
- **Location**: Bengaluru, Karnataka, India
- **License**: This project is open-source under the [MIT License](LICENSE).
