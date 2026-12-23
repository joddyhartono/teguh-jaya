import useCategories from "@/hooks/use-categories";
import { ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

const Navbar = () => {
  const { categories } = useCategories();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const openDropdown = () => {
    setIsDropdownOpen(true);
  };

  const closeDropdown = () => {
    setIsDropdownOpen(false);
  };

  return (
    <nav className="flex justify-between items-center w-full p-4 bg-primary text-secondary">
      <Link to="/">
        <img src="/logo.png" alt="logo" className="h-12 w-auto" />
      </Link>
      <ul className="flex items-center gap-8">
        <li>
          <Link to="/">Beranda</Link>
        </li>
        <li
          onMouseEnter={openDropdown}
          onMouseLeave={closeDropdown}
          className="relative cursor-pointer"
        >
          Kategori
          {isDropdownOpen && (
            <ul className="absolute p-2 top-full right-0 w-32 bg-background text-foreground flex flex-col gap-2 items-center">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/categories/${category.id}`}
                    onClick={closeDropdown}
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </li>
        <li>
          <a href="https://shopee.co.id/teguh_jaya1">
            <ShoppingBag />
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
