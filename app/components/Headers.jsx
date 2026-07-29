"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CompanyLogo,
  WishList,
  Cart,
  User,
  Search,
} from "../icons";

const Headers = () => {
  const [userOpen, setUserOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative">
      {/* ================= DESKTOP: lg+ ================= */}
      <div className="hidden lg:flex items-center justify-center h-[88px] py-[16px] px-[32px] 2xl:px-[160px] gap-[40px] 2xl:gap-[56.53px]">

        <CompanyLogo />

        {/* Search */}
        <div className="flex items-center">
          <div className="bg-[#F5F5F5] rounded-[8px] w-full p-[16px] 2xl:h-[56px] lg:w-[372px] flex items-center gap-2">
            <Search />

            <input
              type="text"
              placeholder="Search"
              className="bg-transparent outline-none w-full tracking-[-0.44px]"
            />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-[20px] 2xl:gap-[51px] text-[16px] font-[500] leading-[1em] tracking-[0.2px]">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact Us</Link>
          <Link href="/blog">Blog</Link>
        </nav>

        {/* Desktop Actions */}
        <div className="flex items-center gap-4 2xl:gap-[24px]">
          <Link href="/wishlist">
            <WishList />
          </Link>

          <Link href="/cart">
            <Cart />
          </Link>

          <Link href="/user">
            <User />
          </Link>
        </div>
      </div>

      {/* ================= TABLET: md - lg ================= */}
      <div className="hidden md:flex lg:hidden items-center h-[88px] px-[32px] gap-[32px]">

        <CompanyLogo />

        {/* Search */}
        <div className="flex-1">
          <div className="bg-[#F5F5F5] rounded-[8px] h-[56px] px-[16px] flex items-center gap-2">
            <Search />

            <input
              type="text"
              placeholder="Search"
              className="bg-transparent outline-none w-full tracking-[-0.44px]"
            />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-[20px] text-[15px] font-[500] whitespace-nowrap">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact Us</Link>
          <Link href="/blog">Blog</Link>
        </nav>

        {/* User Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setUserOpen(!userOpen)}
            className="flex items-center"
          >
            <User />
          </button>

          {userOpen && (
            <div className="absolute right-0 top-[45px] z-50 w-[180px] rounded-[8px] bg-white p-[8px] shadow-lg border border-[#eee]">

              <Link
                href="/wishlist"
                className="flex items-center gap-3 px-4 py-3 hover:bg-[#F5F5F5] rounded-[6px]"
                onClick={() => setUserOpen(false)}
              >
                <WishList />
                <span>Wishlist</span>
              </Link>

              <Link
                href="/cart"
                className="flex items-center gap-3 px-4 py-3 hover:bg-[#F5F5F5] rounded-[6px]"
                onClick={() => setUserOpen(false)}
              >
                <Cart />
                <span>Cart</span>
              </Link>

            </div>
          )}
        </div>
      </div>

      {/* ================= MOBILE HEADER: < md ================= */}
      <div className="flex md:hidden items-center justify-between h-[88px] md:h-[72px] lg:px-[20px] px-[16px]">

        <CompanyLogo />

        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex flex-col gap-[5px]"
        >
         <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fillRule="evenodd" clipRule="evenodd" d="M32.5 13.75H7.5V11.25H32.5V13.75Z" fill="#080341"/>
<path fillRule="evenodd" clipRule="evenodd" d="M32.5 21.25H7.5V18.75H32.5V21.25Z" fill="#080341"/>
<path fillRule="evenodd" clipRule="evenodd" d="M32.5 28.75H7.5V26.25H32.5V28.75Z" fill="#080341"/>
</svg>

        </button>
      </div>

      {/* ================= MOBILE MENU ================= */}
{/* ================= MOBILE MENU ================= */}

{/* Backdrop */}
<div
  onClick={() => setMenuOpen(false)}
  className={`
    md:hidden fixed inset-0 z-40 bg-black/40
    transition-all duration-500 ease-in-out
    ${
      menuOpen
        ? "visible opacity-100"
        : "invisible opacity-0 pointer-events-none"
    }
  `}
/>

{/* Mobile Drawer */}
<div
  className={`
    md:hidden fixed top-0 right-0 z-50
    h-screen w-[85%] max-w-[400px]
    bg-white shadow-2xl
    overflow-y-auto
    transform transition-transform duration-500 ease-in-out
    ${
      menuOpen
        ? "translate-x-0"
        : "translate-x-full"
    }
  `}
>
  {/* Drawer Header */}
  <div className="flex h-[72px] items-center justify-end px-[20px] border-b border-[#eee]">
    <button
      type="button"
      aria-label="Close menu"
      onClick={() => setMenuOpen(false)}
      className="flex h-[40px] w-[40px] items-center justify-center text-[28px] font-[300]"
    >
      ×
    </button>
  </div>

  {/* Search */}
  <div className="p-[20px]">
    <div className="bg-[#F5F5F5] rounded-[8px] h-[52px] px-[16px] flex items-center gap-2">
      <Search />

      <input
        type="text"
        placeholder="Search"
        className="bg-transparent outline-none w-full text-[14px]"
      />
    </div>
  </div>

  {/* Navigation */}
  <nav className="flex flex-col px-[20px]">

    <Link
      href="/"
      className="py-[16px] border-b border-[#eee] text-[16px] font-[500]"
      onClick={() => setMenuOpen(false)}
    >
      Home
    </Link>

    <Link
      href="/about"
      className="py-[16px] border-b border-[#eee] text-[16px] font-[500]"
      onClick={() => setMenuOpen(false)}
    >
      About
    </Link>

    <Link
      href="/contact"
      className="py-[16px] border-b border-[#eee] text-[16px] font-[500]"
      onClick={() => setMenuOpen(false)}
    >
      Contact Us
    </Link>

    <Link
      href="/blog"
      className="py-[16px] border-b border-[#eee] text-[16px] font-[500]"
      onClick={() => setMenuOpen(false)}
    >
      Blog
    </Link>

  </nav>

  {/* Mobile Actions */}
  <div className="flex flex-col px-[20px] pb-[20px] mt-[8px]">

    <Link
      href="/wishlist"
      className="py-[16px] border-b border-[#eee] text-[16px] font-[500]"
      onClick={() => setMenuOpen(false)}
    >
      Wishlist
    </Link>

    <Link
      href="/cart"
      className="py-[16px] border-b border-[#eee] text-[16px] font-[500]"
      onClick={() => setMenuOpen(false)}
    >
      Cart
    </Link>

    <Link
      href="/user"
      className="py-[16px] text-[16px] font-[500]"
      onClick={() => setMenuOpen(false)}
    >
      Account
    </Link>

  </div>
</div>
    </header>
  );
};

export default Headers;