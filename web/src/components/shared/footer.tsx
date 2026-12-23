import { Link } from "react-router";

const socials = [
  {
    name: "WhatsApp",
    icon: "/whatsapp.svg",
    href: "https://wa.me/6281389549011",
  },
  {
    name: "Shopee",
    icon: "/shopee.svg",
    href: "https://shopee.co.id/teguh_jaya1",
  },
];

type NavigationLink =
  | { label: string; to: string; href?: string }
  | { label: string; href: string; to?: string };

type NavigationGroup = {
  title: string;
  links: NavigationLink[];
};

const navigations: NavigationGroup[] = [
  {
    title: "CUSTOMER SERVICE",
    links: [
      { label: "Hubungi Kami", href: "https://wa.me/6281389549011" },
      {
        label: "Kunjungi Kami",
        href: "https://maps.app.goo.gl/FFKXWRFoCWAWRXhJ9",
      },
    ],
  },
  {
    title: "NAVIGASI",
    links: [
      { label: "Beranda", to: "/" },
      { label: "Kategori", to: "/categories" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="flex flex-col gap-8 p-8 bg-primary text-secondary">
      <div className="flex flex-col gap-8 lg:flex-row justify-between items-start lg:items-center w-full">
        <div className="flex items-center gap-4">
          {socials.map(({ name, icon, href }) => (
            <a key={name} href={href}>
              <img src={icon} alt={name} className="w-8 h-8" />
            </a>
          ))}
        </div>
        <div className="flex items-start gap-8">
          {navigations.map(({ title, links }) => (
            <nav key={title}>
              <h2 className="mb-4 font-semibold">{title}</h2>
              <ul className="flex flex-col gap-2">
                {links.map(({ label, href, to }) => (
                  <li key={label}>
                    {to !== undefined ? (
                      <Link to={to}>{label}</Link>
                    ) : (
                      <a href={href}>{label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <p className="text-sm lg:text-center text-sm">
        © {new Date().getFullYear()} Teguh Jaya. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
