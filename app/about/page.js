export const revalidate = false; // fully static

export default function AboutPage() {
  console.log("Rendered at BUILD TIME");

  return (
    <main>
      <h1>About Us</h1>
      <p>This page is statically generated at build time.</p>
    </main>
  );
}