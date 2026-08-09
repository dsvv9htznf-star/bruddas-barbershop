import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import { BOOKSY_URL } from "../config/site";

const links = [
  { name: "Home", href: "#hero" },
  { name: "Services", href: "#services" },
  { name: "Team", href: "#team" },
  { name: "Gallery", href: "#gallery" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = document.querySelectorAll("section[id]");

      sections.forEach((section) => {
        const top = section.offsetTop - 140;
        const height = section.offsetHeight;

        if (
          window.scrollY >= top &&
          window.scrollY < top + height
        ) {
          setActive(section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 py-3 lg:py-5">
        <Container>

          <div
            className={`flex h-16 items-center justify-between rounded-2xl border px-4 backdrop-blur-xl transition-all duration-300 sm:h-18 sm:px-6 lg:h-20 lg:px-8 ${
              scrolled
                ? "border-white/10 bg-black/80 shadow-2xl"
                : "border-white/10 bg-black/40"
            }`}
          >

            {/* Logo */}

            <a
              href="#hero"
              className="text-lg font-black tracking-[0.25em] sm:text-xl lg:text-2xl lg:tracking-[0.35em]"
            >
              BRUDDAS
            </a>

            {/* Desktop Nav */}

            <nav className="hidden items-center gap-10 lg:flex">

              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`transition ${
                    active === link.href.replace("#", "")
                      ? "text-blue-500"
                      : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {link.name}
                </a>
              ))}

            </nav>

            {/* Right */}

            <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">

              <div className="hidden sm:block">
                <Button href={BOOKSY_URL}>
                  Book Now
                </Button>
              </div>

              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="rounded-xl border border-white/10 p-2.5 transition hover:bg-white/10 lg:hidden"
              >
                {menuOpen ? (
                  <X size={22} />
                ) : (
                  <Menu size={22} />
                )}
              </button>

            </div>

          </div>

        </Container>
      </header>

      {/* Mobile Menu */}

      <div
        className={`fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl transition-all duration-300 lg:hidden ${
          menuOpen
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
      >

        <div className="flex h-full flex-col items-center justify-center gap-10">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`text-3xl font-bold transition ${
                active === link.href.replace("#", "")
                  ? "text-blue-500"
                  : "text-white"
              }`}
            >
              {link.name}
            </a>
          ))}

          <div className="mt-4 w-[85%] max-w-sm">
            <Button href={BOOKSY_URL}>
              Book Now
            </Button>
          </div>

        </div>

      </div>
    </>
  );
}

export default Navbar;