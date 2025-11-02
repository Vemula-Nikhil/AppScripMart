import { FaReact } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoSearchOutline, IoCartOutline } from "react-icons/io5";
import { IoMdHeartEmpty } from "react-icons/io";
import { IoPersonOutline } from "react-icons/io5";

import './Header.css'

const Header = () => {
    const x  = 'hi'

    return(
        <>
            <div className="header-container">
                <div className="left-cart">
                    <GiHamburgerMenu className="h-icon left-icon"/>
                    <FaReact className="h-icon" />
                </div>
                <h1 className="logo">APPSCRIPMART</h1>
                <div className="icons-desktop">
                    <IoSearchOutline className="h-icon" />
                    <IoMdHeartEmpty className="h-icon" />
                    <IoCartOutline className="h-icon" />
                    <IoPersonOutline className="h-icon desktop-icon" />
                    <select className="language-dropdown">
                        <option>ENG</option>
                        <option>TEL</option>
                        <option>HIN</option>
                    </select>
                </div>
            </div>
            <div className="h-mobile">
                <p className="home-text">HOME</p>
                <p className="h-text">|</p>
                <p className="h-text">SHOP</p>
            </div>
            <ul className="desktop-ul">
                <li className="t-list">SHOP</li>
                <li className="t-list">SKILLS</li>
                <li className="t-list">STORIES</li>
                <li className="t-list">ABOUT</li>
                <li className="t-list">CONTACT US</li>
            </ul>
            <hr className="hr-line"/>
        </>
    )
}

export default Header