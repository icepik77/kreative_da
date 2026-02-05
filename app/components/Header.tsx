"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-[#F9FAF4] border-b border-gray-200">
      <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-4">
        {/* ЛОГО */}
        <Link href="/" className="text-2xl font-semibold">
          KreativDa
        </Link>

        {/* БУРГЕР */}
        <button
          onClick={() => setOpen(!open)}
          className="flex flex-col justify-between w-7 h-5 md:hidden"
        >
          <span className="w-full h-[2px] bg-black"></span>
          <span className="w-full h-[2px] bg-black"></span>
          <span className="w-full h-[2px] bg-black"></span>
        </button>

        {/* ДЕСКТОП МЕНЮ */}
        <nav className="hidden md:flex gap-10 text-lg">
          <Link href="/about">О проекте</Link>
          <Link href="/price">Стоимость и доставка</Link>
          <Link href="/blog">Блог</Link>
          <Link href="/contacts">Контакты</Link>
        </nav>
      </div>

      {/* МОБИЛЬНОЕ МЕНЮ */}
      {open && (
        <nav className="md:hidden bg-[#F9FAF4] border-t border-gray-200 pb-6">
          <ul className="flex flex-col items-center gap-6 text-xl pt-6">
            <li>
              <Link href="/about" onClick={() => setOpen(false)}>
                О проекте
              </Link>
            </li>
            <li>
              <Link href="/price" onClick={() => setOpen(false)}>
                Стоимость и доставка
              </Link>
            </li>
            <li>
              <Link href="/blog" onClick={() => setOpen(false)}>
                Блог
              </Link>
            </li>
            <li>
              <Link href="/contacts" onClick={() => setOpen(false)}>
                Контакты
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
