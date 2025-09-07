// Inside a Sidebar or Navbar component
import { Link } from 'react-router-dom';

function Sidebar() {
  return (
    <nav>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/upload">Data Upload</Link></li>
        <li> <Link to="/clean">Data Cleaning</Link></li>

      </ul>
    </nav>
  );
}

export default Sidebar;
