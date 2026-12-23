// Cloudflare Access can only answer requests that reach the network; its login returns through /cdn-cgi/access/.
export const networkPaths = [/^\/_serverFn\//u, /^\/sign-in$/u, /^\/cdn-cgi\//u];
