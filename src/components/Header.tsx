/**
 * @copyright 2024 tushxr05
 * @license Apache-2.0
 */

// imports components
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import IconLogo from "./IconLogo";

// assets
import { Menu } from "lucide-react";
import MobileMenu from "./MobileMenu";


// constants
import { navMenu } from "@/constants";


const Header = () => {
  return (
    <header className="h-16 grid grid-cols-1 items-center md:h-20 lg:h-24">
      <div className="container flex justify-between">
        <IconLogo variant="icon" />

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden ">
              <Menu />
            </Button>
          </PopoverTrigger>

          <PopoverContent>
            <MobileMenu navMenu={navMenu} />
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
};

export default Header;
