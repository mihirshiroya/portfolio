import Section from "./section"
import SwarmRebuild from "./swarm-rebuild"
import { DottedText } from './Ui/dotted-text'
import ThemeSwitcher from './ThemeSwitcher'
import { Button } from './Ui/Button'
import { Github } from 'lucide-react'
import { MobileNav } from './mobile-nav'
import { DesktopNav } from './desktop-nav'
import { Link } from 'react-router-dom'


export type NavItem = {
  title: string;
  href: string;
};

const MAIN_NAV: NavItem[] = [
  {
    title: "Blog",
    href: "/blog",
  },
  {
    title: "Components",
    href: "/components",
  },
];

const Navbar = () => {
  return (
    // <nav className="text-white border border-white w-full bg-background [--pattern-fg:var(--color-gray-950)]/5 dark:[--pattern-fg:var(--color-black)]/10 overflow-hidden">
    //   <div className="mx-auto flex w-full max-w-6xl h-12 px-2 items-center justify-between">

    //     {/* Left side (Logo + Desktop Nav) */}
    //     <div className="flex items-center gap-6">
    //       <DottedText />
    //       <div className="hidden sm:block">
    //         <DesktopNav items={MAIN_NAV} />
    //       </div>
    //     </div>

    //     {/* Right side (Actions) */}
    //     <div className="flex items-center gap-3">
    //       <Button variant="outline" size="icon" asChild>
    //         <a href="https://test.com" target="_blank" rel="noopener noreferrer">
    //           <Github className="w-5 h-5" />
    //           <span className="sr-only">GitHub</span>
    //         </a>
    //       </Button>
    //       <ThemeSwitcher />
    //       <MobileNav className="sm:hidden" items={MAIN_NAV} />
    //     </div>
    //   </div>
    // </nav>
    <Section>
      <div className=" flex w-full max-w-4xl flex-col bg-background mx-auto">
        <div className="mx-auto flex w-full max-w-4xl h-11 px-2 py-2 items-center justify-between">

          {/* Left side (Logo + Desktop Nav) */}
          <div className="flex items-center min-w-0 mr-2">
            <Link to="/" className="cursor-pointer min-w-0 **:max-w-full">
              <DottedText text="MIHIR SHIROYA" dotSize={1.5} dotGap={1} />
            </Link>
          </div>

          {/* Right side (Actions) */}
          <div className="flex items-center shrink-0 gap-1 sm:gap-2">
            <div className="hidden sm:block">
              <DesktopNav items={MAIN_NAV} />
            </div>
            <SwarmRebuild />
            <Button variant="outline" size="icon" asChild>
              <a href="https://github.com/mihirshiroya/" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5" />
                <span className="sr-only">GitHub</span>
              </a>
            </Button>
            <ThemeSwitcher />
            <MobileNav className="sm:hidden" items={MAIN_NAV} />
          </div>
        </div>
      </div>
    </Section>
  )
}

export default Navbar
