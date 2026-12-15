import { identity } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="site-footer muted">
      <p>
        Contact: <a href={`mailto:${identity.email}`}>{identity.email}</a> · {identity.location}
      </p>
    </footer>
  );
}
