import "./NavBar.css";

export default function NavBar({ children }) {

  return (
    <aside className="navbar-container">
      <nav>
        {children}
      </nav>
    </aside>
  )
}