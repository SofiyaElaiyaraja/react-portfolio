import profilePic from '../assets/sofi.jpeg';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo-container">
  <img
    src={profilePic}
    alt="Sofiya"
    className="profile-logo"
  />
  <span className="logo">Sofi</span>
</div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}