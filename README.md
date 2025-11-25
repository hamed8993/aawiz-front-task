Aawiz Frontend Task 🚀
A modern Next.js project with beautiful design and advanced features

https://img.shields.io/badge/Next.js-14.2.17-000000?logo=nextdotjs&logoColor=white
https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react&logoColor=white
https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript&logoColor=white
https://img.shields.io/badge/Tailwind_CSS-3.4.1-06B6D4?logo=tailwindcss&logoColor=white
https://img.shields.io/badge/Node.js-20.19.0-339933?logo=nodedotjs&logoColor=white

✨ Features
⚡ Next.js 14 with App Router

🎨 Tailwind CSS for styling

🌙 Dark/Light Mode with dynamic theme

📝 Form Validation with React Hook Form & Zod

🎯 TypeScript for type safety

🔔 SweetAlert2 for beautiful notifications

🏗️ Clean Architecture with standard structure

🚀 Quick Start
Prerequisites
Node.js 18.18 or higher

npm, yarn, or pnpm

Installation & Setup
bash

# Clone the repository

git clone https://github.com/your-username/aawiz-front-task.git
cd aawiz-front-task

# Install dependencies

npm install

# Start development server

npm run dev

Open your browser and navigate to http://localhost:3000

📁 Project Structure
aawiz-front-task/
├── 📁 app/ # Next.js App Router
│ ├── layout.tsx # Root layout
│ ├── page.tsx # Home page
│ ├── 📁 dashboard/ # Dashboard page
│ │ └── page.tsx
│ └── globals.css # Global styles
├── 📁 components/ # Reusable components
│ ├── 📁 ui/ # UI components
│ │ ├── 📁 button/
│ │ │ ├── button.tsx
│ │ │ └── theme-toggle.tsx
│ │ ├── 📁 input/
│ │ │ ├── input.tsx
│ │ │ └── text-area.tsx
│ │ └── 📁 card/
│ │ └── card.tsx
│ └── 📁 form/ # Form components
│ └── contact-form.tsx
├── 📁 hooks/ # Custom React hooks
│ └── use-contact-form.ts
├── 📁 lib/ # Utility libraries
│ └── sweet-alert-service.ts
├── 📁 contexts/ # React contexts
│ └── theme-context.tsx
└── 📁 public/ # Static assets

🛠 Technologies
Core Framework
https://img.shields.io/badge/Next.js-14.2.17-000000?logo=nextdotjs&logoColor=white
https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react&logoColor=white
https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript&logoColor=white

Styling & UI
https://img.shields.io/badge/Tailwind_CSS-3.4.1-06B6D4?logo=tailwindcss&logoColor=white

Form Handling
https://img.shields.io/badge/React_Hook_Form-7.66.1-EC5990?logo=reacthookform&logoColor=white
https://img.shields.io/badge/Zod-4.1.13-3E67B1?logo=zod&logoColor=white

Notifications
https://img.shields.io/badge/SweetAlert2-11.26.3-EE8F32?logo=sweetalert2&logoColor=white

Development
https://img.shields.io/badge/Node.js-20.19.0-339933?logo=nodedotjs&logoColor=white
https://img.shields.io/badge/npm-9.0+-CB3837?logo=npm&logoColor=white

📦 Scripts
npm run dev # Start development server
npm run build # Build for production
npm run start # Start production server
npm run lint # Run ESLint

🎨 Components
UI Components
Button - Reusable button with loading state

Input - Input field with validation

TextArea - Multi-line text field

Card - Card for content display

ThemeToggle - Theme switch component

Form Components
ContactForm - Contact form with advanced validation

Custom Hooks
useContactForm - Contact form management hook

🔧 Configuration
Tailwind CSS
Configured with Dark Mode support and custom colors.

TypeScript
Strict configuration for safe development.

🌙 Dark Mode
The project supports Dark Mode and theme state is stored in localStorage.

📝 Contact Form
The contact form includes:

Real-time validation with Zod

Elegant error display

Loading state during submission

Success/error notifications with SweetAlert2

🚀 Deployment
Vercel (Recommended)
bash
npm run build
Then deploy on Vercel.

Other Platforms
Netlify

Railway

AWS Amplify

🤝 Contributing
Fork the project

Create your feature branch (git checkout -b feature/AmazingFeature)

Commit your changes (git commit -m 'Add some AmazingFeature')

Push to the branch (git push origin feature/AmazingFeature)

Open a Pull Request

📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

👥 Developers
Your Name - GitHub Profile
