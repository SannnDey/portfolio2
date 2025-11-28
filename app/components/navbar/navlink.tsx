import Link from "next/link";

type NavlinkProps = {
  onClick?: () => void;
  itemClass?: string;
};

export default function Navlink({ onClick, itemClass }: NavlinkProps) {
  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/project", label: "Project" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      {links.map((item) => (
        <li
          key={item.href}
          className={`${itemClass} w-full cursor-pointer`}
          onClick={onClick} // menutup menu mobile
        >
          <Link
            href={item.href}
            className="block w-full h-full px-2 py-2" // seluruh area klikable
          >
            {item.label}
          </Link>
        </li>
      ))}
    </>
  );
}
