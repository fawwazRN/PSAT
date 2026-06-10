export default function Footer() {
  const menu = [
    { nama: "github", link: "#" },
    { nama: "linkedin", link: "#" },
    { nama: "twitter", link: "#" },
  ];
  return (
    <footer className="flex justify-between items-center px-20 py-5 w-full text-zinc-400 text-sm">
      <p>&copy; 2026 Fawwaz Romzi Nagib</p>
      <ul className="flex gap-5 text-sm">
        {menu.map((item) => (
          <li key={item.nama}>
            <a
              href={item.link}
              className="hover:font-semibold transition-all duration-300">
              {item.nama}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
