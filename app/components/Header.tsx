"use client";

import { useState } from "react";
import Link from "next/link";
import homepage from "@/data/homepage.json";
import { CompanyLogo, Search, User } from "../icons";
import { getIcon, type IconName } from "@/lib/icons";
import Paragraph from "./ui/Paragraph";

const { header, ui } = homepage;

export default function Header() {
  const [userOpen, setUserOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const actionIcon = (name: string) => {
    const Icon = getIcon(name as IconName);
    return Icon ? <Icon /> : null;
  };

  return (
    <header className="relative">
      <div className="hidden h-[88px] items-center justify-center gap-[40px] px-[32px] py-[16px] lg:flex 2xl:gap-[56.53px] 2xl:px-[160px]">
        <CompanyLogo />

        <div className="flex items-center">
          <div className="flex w-full items-center gap-2 rounded-[8px] bg-surface p-[16px] lg:w-[372px] 2xl:h-[56px]">
            <Search />
            <input
              type="text"
              placeholder={header.searchPlaceholder}
              className="w-full bg-transparent tracking-[-0.44px] outline-none"
            />
          </div>
        </div>

        <nav className="flex items-center gap-[20px] 2xl:gap-[51px]">
          {header.navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <Paragraph as="span" variant="nav">
                {link.label}
              </Paragraph>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 2xl:gap-[24px]">
          {header.actionLinks.map((link) => (
            <Link key={link.href} href={link.href} aria-label={link.label}>
              {actionIcon(link.icon)}
            </Link>
          ))}
        </div>
      </div>

      <div className="hidden h-[88px] items-center gap-[32px] px-[32px] md:flex lg:hidden">
        <CompanyLogo />

        <div className="flex-1">
          <div className="flex h-[56px] items-center gap-2 rounded-[8px] bg-surface px-[16px]">
            <Search />
            <input
              type="text"
              placeholder={header.searchPlaceholder}
              className="w-full bg-transparent tracking-[-0.44px] outline-none"
            />
          </div>
        </div>

        <nav className="flex items-center gap-[20px] whitespace-nowrap text-[15px] font-[500]">
          {header.navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="relative">
          <button type="button" onClick={() => setUserOpen(!userOpen)} className="flex items-center">
            <User />
          </button>

          {userOpen ? (
            <div className="absolute top-[45px] right-0 z-50 w-[180px] rounded-[8px] border border-border-light bg-secondary p-[8px] shadow-lg">
              {header.actionLinks
                .filter((link) => link.icon !== "user")
                .map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-3 rounded-[6px] px-4 py-3 hover:bg-surface"
                    onClick={() => setUserOpen(false)}
                  >
                    {actionIcon(link.icon)}
                    <span>{link.label}</span>
                  </Link>
                ))}
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex h-[88px] items-center justify-between px-[16px] md:hidden lg:px-[20px]">
        <CompanyLogo />
        <button
          type="button"
          aria-label={ui.openMenu}
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex flex-col gap-[5px]"
        >
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-hamburger">
            <path fillRule="evenodd" clipRule="evenodd" d="M32.5 13.75H7.5V11.25H32.5V13.75Z" fill="currentColor" />
            <path fillRule="evenodd" clipRule="evenodd" d="M32.5 21.25H7.5V18.75H32.5V21.25Z" fill="currentColor" />
            <path fillRule="evenodd" clipRule="evenodd" d="M32.5 28.75H7.5V26.25H32.5V28.75Z" fill="currentColor" />
          </svg>
        </button>
      </div>

      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 transition-all duration-500 ease-in-out md:hidden ${
          menuOpen ? "visible opacity-100" : "pointer-events-none invisible opacity-0"
        }`}
      />

      <div
        className={`fixed top-0 right-0 z-50 h-screen w-[85%] max-w-[400px] transform overflow-y-auto bg-secondary shadow-2xl transition-transform duration-500 ease-in-out md:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-[72px] items-center justify-end border-b border-border-light px-[20px]">
          <button
            type="button"
            aria-label={ui.closeMenu}
            onClick={() => setMenuOpen(false)}
            className="flex h-[40px] w-[40px] items-center justify-center text-[28px] font-[300]"
          >
            ×
          </button>
        </div>

        <div className="p-[20px]">
          <div className="flex h-[52px] items-center gap-2 rounded-[8px] bg-surface px-[16px]">
            <Search />
            <input
              type="text"
              placeholder={header.searchPlaceholder}
              className="w-full bg-transparent text-[14px] outline-none"
            />
          </div>
        </div>

        <nav className="flex flex-col px-[20px]">
          {header.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="border-b border-border-light py-[16px] text-[16px] font-[500]"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-[8px] flex flex-col px-[20px] pb-[20px]">
          {header.actionLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className={`py-[16px] text-[16px] font-[500] ${
                index < header.actionLinks.length - 1 ? "border-b border-border-light" : ""
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
