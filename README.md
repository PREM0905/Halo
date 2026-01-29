# HALO (NowCircles)

**Live in the Now.**  
HALO is a hyper-local, ephemeral social experience designed to connect you with the vibe of your immediate surroundings. No history, no pressure—just the raw energy of the moment.

![HALO Banner](public/halo_banner.png) 
*(Note: You might want to add a banner image to `public/` later)*

## 🌟 Features

### 👻 Ghost Mode
Observe the vibes without being seen. Lurk in peace and gauge the energy of the room before you jump in.

### ⏳ Time Travel (Ephemeral Circles)
Circles aren't forever. They expire in a few hours. Be there to experience the moment, or miss it forever. This drives genuine, "now-or-never" interaction.

### ⚡ Vibe Checks
Instant polls and reactions allow you to feel the room's energy in real-time. What's the mood? Hype? Chill? Chaos? Vote and see.

## 🛠️ Tech Stack

Built with a focus on performance, aesthetics, and real-time interaction.

-   **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
-   **Animations:** [Framer Motion](https://www.framer.com/motion/)
-   **Backend/Database:** [Supabase](https://supabase.com/) & [Mongoose](https://mongoosejs.com/)
-   **Icons:** [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

Follow these steps to get HALO running locally on your machine.

### Prerequisites

-   Node.js (v18 or higher)
-   npm or yarn

### Installation

1.  **Clone the repository:**
    ```bash
   [ git clone https://github.com/PREM0905/Halo.
    cd HALO -main
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Environment Setup:**
    Create a `.env.local` file in the root directory and add your environment variables (Supabase keys, MongoDB URI, etc.):
    ```env
    NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
    MONGODB_URI=your_mongodb_uri
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

5.  **Open the app:**
    Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## 🤝 Contributing

We welcome vibes of all kinds! If you have ideas for new features or improvements:

1.  Fork the repo.
2.  Create a fresh branch (`git checkout -b feature/new-vibe`).
3.  Commit your changes.
4.  Push to the branch.
5.  Open a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

*Built with ❤️ for the Hackathon.*
