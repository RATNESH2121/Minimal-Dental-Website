# Lumina Dental Care 🦷✨

![Project Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=flat&logo=react&logoColor=%2361DAFB)
![Tailwind CSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=flat&logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=flat&logo=typescript&logoColor=white)

A premium, high-performance dental clinic website designed for modern healthcare providers. This project features a sophisticated UI/UX, responsive layout, and an integrated virtual assistant interface.

## 🌟 Key Features

*   **Modern & Clean Aesthetic:** Utilizing a soothing color palette (Teal/White) and plenty of whitespace to create a relaxing environment.
*   **Fully Responsive:** Optimized for all devices including desktops, tablets, and mobile phones.
*   **Virtual Receptionist (Lumi):** A simulated chat interface that guides patients, answers FAQs, and assists with booking information.
*   **Interactive UI Elements:** Smooth scroll animations, hover effects, and dynamic component transitions.
*   **Comprehensive Sections:**
    *   **Hero Section:** High-impact visual with call-to-action.
    *   **About Us:** Clinic philosophy and doctor introduction.
    *   **Services:** Detailed breakdown of dental treatments.
    *   **Our Specialists:** Team profiles with social integration.
    *   **Gallery:** Visual tour of the clinic's state-of-the-art facilities.
    *   **Testimonials:** Patient reviews and social proof.
    *   **Contact:** Functional styling for maps, address, and inquiry forms.

## 🛠️ Tech Stack

*   **Frontend Framework:** [React 18](https://reactjs.org/)
*   **Build Tool:** [Vite](https://vitejs.dev/) - for lightning-fast HMR and build performance.
*   **Language:** [TypeScript](https://www.typescriptlang.org/) - ensuring type safety and code maintainability.
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/) - for utility-first, responsive design.
*   **Icons:** [Lucide React](https://lucide.dev/) - clean, consistent SVG icons.

## 🚀 Getting Started

Follow these steps to set up the project locally on your machine.

### Prerequisites

*   Node.js (v16.0.0 or higher)
*   npm (v7.0.0 or higher)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/lumina-dental.git
    cd lumina-dental
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:3000`.

4.  **Build for production:**
    ```bash
    npm run build
    ```

## 📂 Project Structure

```text
lumina-dental/
├── src/
│   ├── components/      # Reusable UI components (Navbar, Hero, Doctors, etc.)
│   ├── services/        # Service logic (if applicable)
│   ├── constants.tsx    # Configuration data (text, links, data arrays)
│   ├── types.ts         # TypeScript definitions
│   ├── App.tsx          # Main application component
│   └── main.tsx         # Entry point
├── public/
│   └── images/          # Static assets (Doctor photos, clinic images)
├── tailwind.config.js   # Tailwind CSS configuration
├── tsconfig.json        # TypeScript configuration
├── package.json         # Project dependencies and scripts
└── README.md            # Project documentation
```

## 🎨 Customization

You can easily customize certain aspects of the site:

*   **Theme Colors:** Modify `tailwind.config.js` to change the `primary` color palette.
*   **Content:** Edit `src/constants.tsx` to update navigation links, service descriptions, and other static text.
*   **Images:** Replace images in `public/images/` and update references in the components.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the project
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">
  <p>Built with ❤️ by [Your Name]</p>
</div>
