# Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS. Features smooth animations, dark theme, and a clean design showcasing projects, skills, and experience.

## Getting Started

First, clone the repository and install dependencies:

```bash
git clone <your-repo-url>
cd portfolio
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── education/         # Education & certifications
│   ├── projects/          # Projects showcase
│   ├── skills/            # Skills & resume
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── ui/               # UI components (shadcn/ui)
│   └── ...               # Custom components
├── public/               # Static assets
│   └── images/           # Project screenshots, profile images
└── lib/                  # Utilities
```

## Customization Guide

### Personal Information

**Home Page (`app/page.tsx`):**
- Change your name, title, and description in the hero section
- Update social media links (GitHub, LinkedIn, email)
- Replace profile image in `public/images/DSC_6473-removebg-preview.png`

**About Page (`app/about/page.tsx`):**
- Edit the professional summary text
- Modify key strengths array
- The MagicBento component displays skills overview

### Projects

**Projects Page (`app/projects/page.tsx`):**
Edit the `projects` array to add/remove projects:

```typescript
const projects = [
  {
    id: 1,
    title: "Your Project Name",
    description: "Project description",
    technologies: ["Tech1", "Tech2", "Tech3"],
    liveLink: "https://yourproject.com", // or null
    githubLink: "https://github.com/username/repo", // or null
    image: "/path/to/screenshot.png",
  },
  // Add more projects...
]
```

- Add project screenshots to `public/images/`
- Update image paths in the projects array

### Skills & Experience

**Skills Page (`app/skills/page.tsx`):**
- Update `resumeData` object with your information
- Modify `skillCategories` array to change skill groups
- Edit `education`, `certifications`, and `achievements` arrays

**Education Page (`app/education/page.tsx`):**
- Update the `education` array with your academic background
- Modify `certifications` array for professional certifications

### Contact Information

**Contact API (`app/api/contact/route.ts`):**
- Configure email service for contact form
- Update contact details in relevant components

### Styling & Theme

- Colors and themes are defined in `tailwind.config.ts`
- Global styles in `app/globals.css`
- Component styles use Tailwind CSS classes

### Adding New Sections

1. Create a new page in `app/` directory (e.g., `app/experience/page.tsx`)
2. Add navigation link in `components/navigation.tsx`
3. Update routing as needed

### Images & Assets

- Place images in `public/images/`
- Use Next.js `Image` component for optimization
- Update image paths in component files

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on every push

### Other Platforms

The app can be deployed to any platform supporting Next.js:
- Netlify
- Railway
- Render
- Self-hosted with Docker

## Technologies Used

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** Geist (Google Fonts)

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Quality

- Uses ESLint for code linting
- TypeScript for type safety
- Follows Next.js best practices

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
