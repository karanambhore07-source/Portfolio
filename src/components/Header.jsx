import "./Header.css"
import { useState, useEffect } from "react"
import { FaGithub, FaLinkedin } from "react-icons/fa"

function Header() {

    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true)
            } else {
                setScrolled(false)
            }
        }

        window.addEventListener("scroll", handleScroll)

        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <header className={scrolled ? "header scroll" : "header"}>
            <div className="logo">
                <a href="#hero" aria-label="Go to home">KA<span>.</span></a>
            </div>

            <ul className="links">
                <li><a href="#hero">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#education">Education</a></li>
                <li><a href="#project">Projects</a></li>
                <li><a href="#experience">Experience</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>

            <ul className="icons">
                <li><a href="https://github.com/karanambhore07-source" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a></li>
                <li><a href="https://linkedin.com/in/karan-ambhore07" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a></li>
            </ul>
        </header>
    )
}

export default Header