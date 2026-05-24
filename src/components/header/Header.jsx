import DesktopHeader from "./DesktopHeader";
import MobileHeader from "./MobileHeader";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-white z-50 shadow-sm">
      {/* Desktop */}
      <div className="hidden md:block">
        <DesktopHeader />
      </div>

      {/* Mobile */}
      <div className="md:hidden">
        <MobileHeader />
      </div>
    </header>
  );
}
