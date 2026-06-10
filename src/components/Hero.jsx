import { Dot } from "lucide-react";
import wajah from "../assets/wajah.JPG";

export default function Hero() {
  return (
    <section className="flex flex-col justify-center items-center gap-3 mt-10 px-100 w-full h-screen text-center">
      <div className="shadow shadow-amber-300 mb-2 p-3 border-2 border-amber-400/40 rounded-tr-[100px] rounded-bl-[100px]">
        <img
          src={wajah}
          alt="gambar fawwaz"
          className="rounded-tr-[100px] rounded-bl-[100px] size-50 object-cover"
        />
      </div>
      <h1 className="font-bold text-5xl">Fawwaz Romzi Nagib</h1>
      <div className="flex justify-center items-center bg-gray-700/50 px-3 border border-gray-700 rounded-full text-[12px]">
        <Dot size={35} color="rgb(251, 191, 36)" />
        <p className="font-semibold text-white">
          Full-Stack Web Developer &{" "}
          <span className="text-amber-400">Technical Educator</span>
        </p>
      </div>
      <p className="my-3 text-zinc-400">
        Specializing in building robust web applications using the MERN stack
        and Laravel. Passionate about crafting clean code, mentoring the next
        generation of developers, and bridging the gap between education and
        modern technology.
      </p>
      <div className="flex gap-5">
        <button className="bg-amber-400 px-5 py-3 rounded-xl font-bold text-black hover:rotate-12 transition-all duration-300 cursor-pointer">
          Get In Touch
        </button>
        <button className="bg-gray-700 px-5 py-3 rounded-xl font-semibold hover:rotate-12 transition-all duration-300 cursor-pointer">
          View Project
        </button>
      </div>
    </section>
  );
}
