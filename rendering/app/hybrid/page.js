export const revalidate = 10; // page regenerates every 10 seconds

export default async function HybridPage() {
  const data = await fetch("https://dummyjson.com/products/1").then(res =>
    res.json()
  );

  return (
    <div>
      <h1>Hybrid Page (ISR)</h1>
      <p>Product Name: {data.title}</p>
      <p>Regenerates every 10 sec</p>
      <p>Time: {new Date().toLocaleTimeString()}</p>
    </div>
  );
}
