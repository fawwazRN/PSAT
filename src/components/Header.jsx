export default function Header() {
  const menu = [
    { nama: "home", link: "#" },
    { nama: "about", link: "#" },
    { nama: "project", link: "#" },
  ];
  return (
    <header className="z-999 fixed flex justify-between items-center bg-black px-20 py-5 w-full">
      <h1 className="font-extrabold text-2xl">
        Fawwaz<span className="text-amber-400">.</span>RN
      </h1>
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
    </header>
  );
}
