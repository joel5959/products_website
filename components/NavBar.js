import Link from "next/link";
import { useRouter } from "next/router";

export default function NavBar({ links }) {
    const router = useRouter();
    const pathname = router?.pathname || "";

    return (
        <nav className="navbar" aria-label="Main Navigation">
            <ul>
                {links.map((link, index) => {
                    // Build href based on provided link text ("Home", "Product", etc.)
                    let href = link === "Home" ? "/" : `/${link.toLowerCase()}`;

                    // Normalize known pages (optional but cleaner)
                    if (link === "Product") href = "/products";

                    // Determine active link
                    const isActive =
                        pathname === href ||
                        // Product page should highlight for /products, /products/anything
                        (link === "Product" && pathname.startsWith("/products"));

                    return (
                        <li key={index} className={isActive ? "active" : ""}>
                            <Link href={href} aria-current={isActive ? "page" : undefined}>
                                {link}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
