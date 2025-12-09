export const dynamic = "force-dynamic";

export default async function DynamicPage() {
  const data = await fetch("https://api.adviceslip.com/advice", {
    cache: "no-store",
  }).then(res => res.json());

  return (
    <div>
      <h1>Dynamic Page (SSR)</h1>
      <p>{data.slip.advice}</p>
      <p>Time: {new Date().toLocaleTimeString()}</p>
    </div>
  );
}
