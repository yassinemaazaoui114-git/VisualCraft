// Loads app source modules in Node through Vite, so the checks see the same code the app runs.
// Vite compiles TypeScript and JSX and drops CSS imports when rendering on the server.
import { createServer } from 'vite';

export async function withModules(run) {
  const server = await createServer({
    configFile: false,
    logLevel: 'error',
    appType: 'custom',
    server: { middlewareMode: true, hmr: false, ws: false },
  });
  try {
    return await run((path) => server.ssrLoadModule(path));
  } finally {
    await server.close();
  }
}
