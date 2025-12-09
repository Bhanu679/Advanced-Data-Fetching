export const revalidate = false; // static page

export default function StaticPage() {
  return (
    <div>
      <h1>Static Page (SSG)</h1>
      <p>This page is pre-rendered at build time.</p>
      <p>Time: {new Date().toLocaleTimeString()}</p>
    </div>
  );
}
