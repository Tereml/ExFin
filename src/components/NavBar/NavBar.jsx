"use client"

import { useState } from "react"
import "./NavBar.css"

export default function NavBar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="nav-container">
        <span className="logo">FreshJuice</span>

        <ul className="nav-links">
          <li><a href="#inicio">Inicio</a></li>
          <li><a href="#jugos">Jugos</a></li>
          <li><a href="#combos">Combos</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>

        <button className="menu-btn" onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>

      <div className={`mobile-menu ${open ? "open" : ""}`}>
        <a href="#inicio" onClick={() => setOpen(false)}>Inicio</a>
        <a href="#jugos" onClick={() => setOpen(false)}>Jugos</a>
        <a href="#combos" onClick={() => setOpen(false)}>Combos</a>
        <a href="#contacto" onClick={() => setOpen(false)}>Contacto</a>
      </div>
    </nav>
  )
}
