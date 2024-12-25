/**
 * @copyright 2024 tushxr05
 * @license Apache-2.0
*/

// imports
import { MenuItem } from "@/types/types"



// type
type MobileMenuProps = {
    navMenu: MenuItem[]
}


const MobileMenu = ({ navMenu }: MobileMenuProps) => {
  return (
    <div>
        <ul>
            {navMenu.map(({href, label, submenu}, index) => (
                <li key={index}>

                </li>
            ))}
        </ul>
    </div>
  )
}

export default MobileMenu