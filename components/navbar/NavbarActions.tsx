import Link from "next/link";
import { Menu, X, LayoutDashboard } from "lucide-react";
import NavbarUserMenu from "./NavbarUserMenu";
import NavbarAuthButtons from "./NavbarAuthButtons";

interface NavbarActionsProps {
  user: { email?: string } | null;
  roleUser: string | null;
  menuOpen: boolean;
  setMenuOpen: (fn: (v: boolean) => boolean) => void;
  userMenuOpen: boolean;
  setUserMenuOpen: (fn: (v: boolean) => boolean) => void;
  name: string | undefined;
  avatar: string | null | undefined;
  getInitials: (name: string) => string;
  handleLogout: () => void;
}

export default function NavbarActions({
  user,
  roleUser,
  menuOpen,
  setMenuOpen,
  userMenuOpen,
  setUserMenuOpen,
  name,
  avatar,
  getInitials,
  handleLogout,
}: NavbarActionsProps) {
  return (
    <div className="flex items-center gap-[6px] flex-shrink-0">
      {user ? (
        <>
          {/* Dashboard pill */}
          <Link
            href={roleUser === "hr" ? "/dashboard/hr" : "/dashboard/candidate"}
            className="
              hidden sm:flex items-center gap-[7px] px-[13px] py-[7px] rounded-[9px]
              text-[0.82rem] font-medium text-reassure no-underline
              border border-transparent
              transition-all duration-200
              hover:text-violet hover:bg-violet/[0.07] hover:border-violet/20
            "
          >
            <LayoutDashboard size={13} />
            Dashboard
          </Link>

          {/* Avatar + dropdown */}
          <NavbarUserMenu
            userMenuOpen={userMenuOpen}
            setUserMenuOpen={setUserMenuOpen}
            name={name}
            avatar={avatar}
            email={user.email}
            getInitials={getInitials}
            handleLogout={handleLogout}
          />
        </>
      ) : (
        <NavbarAuthButtons />
      )}

      {/* Hamburger */}
      <button
        onClick={() => setMenuOpen((v) => !v)}
        aria-label="Toggle menu"
        className={`
          flex md:hidden w-11 h-11 rounded-[12px] items-center justify-center
          border transition-all duration-200 cursor-pointer flex-shrink-0
          ${
            menuOpen
              ? "bg-violet/10 border-rule text-violet"
              : "bg-soft border-rule text-reassure hover:border-violet/30 hover:text-secondary-ink"
          }
        `}
      >
        <span
          className={`transition-all duration-200 ${
            menuOpen ? "rotate-90" : "rotate-0"
          }`}
        >
          {menuOpen ? <X size={15} /> : <Menu size={15} />}
        </span>
      </button>
    </div>
  );
}