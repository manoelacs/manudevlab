import Link from "next/link";

export function Nav() {
  return (
    <header className="nav-wrap">
      <nav aria-label="Main" className="container nav">
        <Link href="/" className="logo">
          Manudev Lab
        </Link>
        <div className="nav-links">
          <Link href="/services">Services</Link>
          <Link href="/products">Products</Link>
          <Link href="/hire" className="nav-hire">
            How to hire
          </Link>
          <Link href="/hire#request" className="btn btn-sm">
            Request a quote
          </Link>
        </div>
      </nav>
    </header>
  );
}
