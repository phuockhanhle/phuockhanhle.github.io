"use client";

// This site is a static export for GitHub Pages: there is no server to check passwords, and
// switched-off routes are simply not built. So the guard only renders the page.
interface RouteGuardProps {
  children: React.ReactNode;
}

const RouteGuard: React.FC<RouteGuardProps> = ({ children }) => <>{children}</>;

export { RouteGuard };
