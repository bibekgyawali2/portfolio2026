import Link from "next/link";

export default function NotFound() {
  return (
    <section aria-labelledby="nf-heading">
      <h1 id="nf-heading">Page not found</h1>
      <p className="lede">
        The page you requested does not exist or may have been moved. Go to the{" "}
        <Link href="/">homepage</Link> or the <Link href="/projects">projects page</Link>.
      </p>
    </section>
  );
}
