import React, { useState } from 'react';
import { Target, Database, Layers, KeyRound, Network } from 'lucide-react';

interface TechLogoProps {
  name: string;
  className?: string;
}

const deviconMap: Record<string, string> = {
  python: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
  fastapi: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg',
  cpp: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg',
  numpy: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg',
  scikitlearn: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg',
  tensorflow: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg',
  opencv: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg',
  streamlit: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/streamlit/streamlit-original.svg',
  postgresql: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg',
  mongodb: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg',
  react: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  html: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
  css: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
  javascript: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
  typescript: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
  git: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
  docker: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg',
  postman: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg',
  vscode: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg',
  jupyternotebook: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jupyter/jupyter-original.svg',
  aws: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg',
  azure: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg',
};

export default function TechLogo({ name, className = 'w-5 h-5 object-contain' }: TechLogoProps) {
  const [hasError, setHasError] = useState(false);
  const normalized = name.toLowerCase().replace(/[^a-z0-9]/g, '');

  // Monochrome icons rendered with currentColor for automatic light/dark visibility
  if (normalized === 'github') {
    return (
      <svg className={`${className} text-ink`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    );
  }

  if (normalized === 'flask') {
    return (
      <svg className={`${className} text-ink`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 3h6" />
        <path d="M10 3v5.2L5.4 17.4A2 2 0 0 0 7.2 20h9.6a2 2 0 0 0 1.8-2.6L14 8.2V3" />
        <path d="M7.5 14.5h9" />
      </svg>
    );
  }

  if (normalized === 'pandas') {
    return (
      <svg className={`${className} text-ink`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <rect x="6" y="3" width="2.8" height="7" rx="0.6" />
        <rect x="6" y="13" width="2.8" height="8" rx="0.6" />
        <rect x="10.6" y="6" width="2.8" height="12" rx="0.6" fill="#E70488" />
        <rect x="15.2" y="3" width="2.8" height="8" rx="0.6" />
        <rect x="15.2" y="14" width="2.8" height="7" rx="0.6" />
      </svg>
    );
  }

  if (normalized === 'yolov8' || normalized === 'yolo') {
    return <Target className={`${className} text-accent`} aria-hidden="true" />;
  }
  if (normalized === 'sql') {
    return <Database className={`${className} text-accent`} aria-hidden="true" />;
  }
  if (normalized === 'mernstack' || normalized === 'mern') {
    return <Layers className={`${className} text-[#47A248]`} aria-hidden="true" />;
  }
  if (normalized === 'jwt') {
    return <KeyRound className={`${className} text-[#8B5CF6]`} aria-hidden="true" />;
  }
  if (normalized === 'restapis' || normalized === 'restapi' || normalized === 'api') {
    return <Network className={`${className} text-accent`} aria-hidden="true" />;
  }

  if (normalized === 'matplotlib') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect width="24" height="24" rx="5" fill="#11557C" />
        <path d="M12 12L18.5 6.5A9.2 9.2 0 0 0 12 2.5v9.5z" fill="#E15759" />
        <path d="M12 12l5 5A8 8 0 0 0 20 12h-8z" fill="#76B7B2" />
        <path d="M5.5 12a6.5 6.5 0 0 1 6.5-6.5V12H5.5z" fill="#61DAFB" opacity="0.9" />
      </svg>
    );
  }

  if (normalized === 'c') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#659AD2" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5c-2.5 0-4.5-2-4.5-4.5s2-4.5 4.5-4.5c1.4 0 2.6.6 3.4 1.6l-1.4 1.2c-.5-.6-1.2-1-2-1-1.4 0-2.5 1.1-2.5 2.7s1.1 2.7 2.5 2.7c.8 0 1.5-.4 2-1l1.4 1.2c-.8 1-2 1.6-3.4 1.6z" />
      </svg>
    );
  }

  if (normalized === 'seaborn') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#4C72B0" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
        <path d="M3 12c3-6 6-6 9 0s6 6 9 0" />
        <path d="M3 17c3-6 6-6 9 0s6 6 9 0" strokeOpacity="0.45" />
      </svg>
    );
  }

  if (normalized === 'aws') {
    return (
      <svg className={`${className} text-ink`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6.5 14.5c3.2 2.4 7.8 2.4 11 0"
          stroke="#9a5a2a"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M15.8 14.2l2.1.2-.5 2"
          stroke="#9a5a2a"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="12"
          y="10.5"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="sans-serif"
          fontWeight="700"
          fontSize="7.5"
        >
          aws
        </text>
      </svg>
    );
  }

  const iconUrl = deviconMap[normalized];
  if (!iconUrl || hasError) {
    return <Database className={`${className} text-accent`} aria-hidden="true" />;
  }

  return (
    <img
      src={iconUrl}
      alt=""
      aria-hidden="true"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}
