"use client";

import NavbarKeyframes from "./NavbarKeyframes";
import NavbarLogo from "./NavbarLogo";
import NavbarDesktopLinks from "./NavbarDesktopLinks";
import NavbarActions from "./NavbarActions";
import NavbarMobileDrawer from "./NavbarMobileDrawer";
import { useNavbar } from "@/hooks/main/useNavbar";


export default function Navbar() {
  const {
    menuOpen,
    setMenuOpen,
    userMenuOpen,
    setUserMenuOpen,
    scrolled,
    user,
    roleUser,
    isActive,
    handleLogout,
    name,
    avatar,
    getInitials,
  } = useNavbar();

  return (
    <>
      <NavbarKeyframes />

      {/* ── NAVBAR ── */}
      <nav
        className={`
          fixed top-0 left-0 right-0 z-[100] font-sans transition-all duration-300
          ${scrolled ? "shadow-[0_1px_0_var(--c-rule)]" : ""}
        `}
      >
        {/* Backdrop blur layer */}
        <div
          className={`
            absolute inset-0 border-b transition-all duration-500
            [backdrop-filter:blur(20px)_saturate(1.4)]
            ${
              scrolled
                ? "bg-canvas/97 border-rule"
                : "bg-canvas/82 border-soft"
            }
          `}
        />

        {/* Subtle top green line when scrolled */}
        <div
          className={`
            absolute top-0 left-0 right-0 h-px transition-opacity duration-500
            bg-gradient-to-r from-transparent via-violet/40 to-transparent
            ${scrolled ? "opacity-100" : "opacity-0"}
          `}
        />

        {/* Inner */}
        <div className="relative z-10 max-w-[1376px] mx-auto px-4 sm:px-6 lg:px-10 h-[72px] flex items-center justify-between gap-2 sm:gap-6">
          <NavbarLogo />
          <NavbarDesktopLinks isActive={isActive} />
          <NavbarActions
            user={user}
            roleUser={roleUser}
            menuOpen={menuOpen}
            setMenuOpen={setMenuOpen}
            userMenuOpen={userMenuOpen}
            setUserMenuOpen={setUserMenuOpen}
            name={name}
            avatar={avatar}
            getInitials={getInitials}
            handleLogout={handleLogout}
          />
        </div>
      </nav>

      {/* ── MOBILE DRAWER ── */}
      <NavbarMobileDrawer
        menuOpen={menuOpen}
        isActive={isActive}
        user={user}
        name={name}
        avatar={avatar}
        getInitials={getInitials}
        handleLogout={handleLogout}
      />
    </>
  );
}
