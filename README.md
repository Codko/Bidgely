# Bidgely Website Concept

A modern, responsive website concept for **Bidgely**, an energy intelligence company powered by AI. This project demonstrates a high-fidelity user interface featuring a dynamic AI Assistant chat experience, responsive hero section, and interactive elements.

## ⚡ About Bidgely

Bidgely is an AI-powered SaaS company accelerating the clean energy transition by enabling utilities and consumers to make data-driven energy decisions.

**Key capabilities include:**

- **UtilityAI™ Platform:** Patented data science technology that disaggregates smart meter data to provide appliance-level insights without hardware sensors.
- **Personalized Energy Profiles:** Creates unique customer profiles (similar to Netflix or Google) to drive engagement and energy efficiency.
- **Grid Intelligence:** Helps utilities manage the grid of the future with insights into EVs, solar, and load shifting.

## 🚀 Key Features of This Project

### 1. Modern Hero Section

- **Responsive Design:** Fully adaptive layout that works seamlessly on desktop (`md:flex-row`) and mobile (`flex-col`).
- **Immersive Visuals:** Full-screen background with overlay content and call-to-action buttons.
- **Navigation:** Clean, accessible header with navigation links and action buttons ("Contact Us", "See Demo").

### 2. Interactive AI Assistant (Chatroom)

- **Floating Action Button:** A "Chatbot Toggle" that sits unobtrusively at the bottom-right.
- **Smooth Animations:** Custom entry/exit animations (fade, scale, translate) for a polished user experience.
- **Dynamic Messaging:**
  - **Smart Suggestions:** "Dummy" prompt chips (e.g., "Show me my energy usage") that trigger automated workflows.
  - **Simulated Conversation:** Instant user feedback and simulated AI responses with delay.
  - **Visual Distinction:** Distinct styles for User (Client 'C' icon) and Bot (AI icon) messages using flexbox layouts.
- **Visual Guide Integration:** Seamless transition to a detailed "Visual Guide" view upon interaction.

### 3. Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (React)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) for utility-first styling and animations.
- **Language:** [TypeScript](https://www.typescriptlang.org/) for type safety.
- **Icons:** [Lucide React](https://lucide.dev/) for consistent, lightweight iconography.

## 🛠️ Getting Started

Follow these steps to run the project locally:

1.  **Install Dependencies:**

    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

2.  **Run Development Server:**

    ```bash
    npm run dev
    # or
    yarn dev
    # or
    pnpm dev
    ```

3.  **Open the App:**
    Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 📱 Mobile Responsiveness

The application is built with a mobile-first approach in mind. Resize your browser window to see the layout adapt:

- **Desktop:** Expanded hero content, horizontal navigation, side-by-side layout.
- **Mobile:** Stacked layout, optimized typography, full-width chat interface for better touch usability.

---

_This project is a conceptual implementation inspired by Bidgely's mission to empower smart energy decisions._
