interface TechIconProps {
  name: string;
  size?: number;
}

export const getColouredIconClass = (name: string): string | null => {
  const n = name.toLowerCase().trim();

  if (n === 'c') return 'ci-c-light';
  if (n === 'c#' || n === 'csharp') return 'ci-csharp-light';
  if (n.includes('java') && !n.includes('javascript')) return 'ci-java-light';
  if (n.includes('python')) return 'ci-python-light';
  if (n.includes('javascript') || n === 'js') return 'ci-js-light';
  if (n.includes('typescript') || n === 'ts') return 'ci-typescript-light';
  if (n.includes('mysql')) return 'ci-mysql-light';
  if (n.includes('react')) return 'ci-reactjs-light';
  if (n.includes('flutter')) return 'ci-flutter-light';
  if (n.includes('vite')) return 'ci-vitejs-light';
  if (n.includes('next')) return 'ci-nextjs-light';
  if (n.includes('tailwind')) return 'ci-tailwindcss-light';
  if (n.includes('bootstrap')) return 'ci-bootstrap-light';
  if (n.includes('html')) return 'ci-html-light';
  if (n.includes('css')) return 'ci-css-light';
  if (n.includes('shadcn')) return 'ci-shadcn-light';
  if (n.includes('node')) return 'ci-nodejs-light';
  if (n.includes('express')) return 'ci-expressjs-light';
  if (n.includes('supabase')) return 'ci-supabase-light';
  if (n.includes('postgres')) return 'ci-postgresql-light';
  if (n.includes('mongo')) return 'ci-mongodb-light';
  if (n.includes('firebase')) return 'ci-firebase-light';
  if (n.includes('php')) return 'ci-php-light';
  if (n.includes('sequelize')) return 'ci-sequelize-light';
  if (n.includes('prisma')) return 'ci-prisma-light';
  if (n.includes('github actions')) return 'ci-githubactions-light';
  if (n.includes('github')) return 'ci-github-light';
  if (n.includes('git')) return 'ci-git-light';
  if (n.includes('aws')) return 'ci-aws-light';
  if (n.includes('vs code') || n.includes('vscode')) return 'ci-vscode-light';
  if (n.includes('android studio')) return 'ci-androidstudio-light';
  if (n.includes('android')) return 'ci-android-light';
  if (n.includes('arduino')) return 'ci-arduino-light';
  if (n.includes('nginx')) return 'ci-nginx-light';

  return null;
};

export const hasColouredIcon = (name: string): boolean => getColouredIconClass(name) !== null;

export const TechIcon = ({ name, size = 28 }: TechIconProps) => {
  const ciClass = getColouredIconClass(name);

  if (ciClass) {
    return (
      <i
        className={`ci ${ciClass} inline-block shrink-0`}
        style={{ fontSize: `${size}px`, width: `${size}px`, height: `${size}px` }}
        aria-hidden="true"
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3" />
    </svg>
  );
};
