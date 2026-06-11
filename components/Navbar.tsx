"use client";

import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

import { profile } from "@/data/profile";
import { useAppStore } from "@/store/appStore";

const links = [
  {
    name: "About",
    id: "about",
  },
  {
    name: "Tech",
    id: "tech",
  },
  {
    name: "Experience",
    id: "experience",
  },
  {
    name: "Projects",
    id: "projects",
  },
  {
    name: "Education",
    id: "education",
  },
  {
    name: "Hobbies",
    id: "hobbies",
  },
  {
    name: "Contact",
    id: "contact",
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] =
    useState(false);

  const activeSection =
    useAppStore(
      (state) => state.activeSection
    );

  return (
    <>
      <nav
        className="
        fixed
        top-0
        left-0
        right-0
        z-50
        backdrop-blur-xl
        bg-black/40
        border-b
        border-white/10
        "
      >
        <div
          className="
          max-w-7xl
          mx-auto
          px-6
          py-4
          flex
          justify-between
          items-center
          "
        >
          <a
            href="#hero"
            className="
            font-bold
            text-xl
            text-cyan-400
            hover:text-cyan-300
            transition
            "
          >
            {profile.name}
          </a>

          {/* Desktop Navigation */}

          <div
            className="
            hidden
            md:flex
            items-center
            gap-8
            "
          >
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`
                transition-all
                duration-300
                ${
                  activeSection ===
                  link.id
                    ? "text-cyan-400"
                    : "text-white hover:text-cyan-400"
                }
                `}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}

          <button
            className="
            md:hidden
            text-3xl
            text-cyan-400
            "
            onClick={() =>
              setMenuOpen(!menuOpen)
            }
          >
            {menuOpen ? (
              <HiX />
            ) : (
              <HiMenu />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}

      <div
        className={`
        fixed
        top-0
        right-0
        h-screen
        w-72
        bg-[#0A0F1E]
        border-l
        border-white/10
        backdrop-blur-xl
        z-40
        transform
        transition-transform
        duration-300
        md:hidden

        ${
          menuOpen
            ? "translate-x-0"
            : "translate-x-full"
        }
        `}
      >
        <div
          className="
          pt-24
          px-8
          flex
          flex-col
          gap-6
          "
        >
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() =>
                setMenuOpen(false)
              }
              className={`
              text-lg
              transition-all

              ${
                activeSection ===
                link.id
                  ? "text-cyan-400"
                  : "text-white"
              }
              `}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}