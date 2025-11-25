install:
npx create-next-app@14 aawiz-front-tas

npm i

npm run dev

my-next-app/
├── app/
│ ├── layout.tsx # Root layout with providers
│ ├── page.tsx # Home page with form
│ ├── dashboard/
│ │ └── page.tsx # Dashboard page
│ └── globals.css
├── components/
│ ├── ui/
│ │ ├── Button.tsx
│ │ ├── Input.tsx
│ │ └── Card.tsx
│ └── ThemeToggle.tsx
├── lib/
│ ├── utils.ts
│ └── validators.ts
└── contexts/
. └── ThemeContext.tsx
