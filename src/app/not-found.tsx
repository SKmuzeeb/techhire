import Link from "next/link";
import { HeroParts } from "@/components/home/hero-parts";

export default function NotFound() {
  return (
    <HeroParts className="page-hero not-found-page" scene="missing"><div className="container"><div className="page-hero-text"><p>404 / Page not found</p><h1>The page has moved, or the address is not quite right.</h1><span>Return to the homepage or explore our services and work.</span><div><Link className="button button-primary" href="/">Return home</Link><Link className="button button-secondary" href="/services">Explore services</Link></div></div></div></HeroParts>
  );
}
