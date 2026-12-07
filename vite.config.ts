import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
  preview: { port: 4173, strictPort: true },
  build: {
    // Multi-page: Dashboard (home), Projects, About and local case studies.
    rollupOptions: {
      input: {
        home: 'index.html',
        projects: 'projects/index.html',
        about: 'about/index.html',
        feelie: 'work/feelie/index.html',
        proteams: 'work/proteams/index.html',
        delliAi: 'work/delli-ai/index.html',
        dearX: 'work/dear-x/index.html',
        pocketPod: 'work/pocket-pod/index.html',
      },
    },
  },
});
