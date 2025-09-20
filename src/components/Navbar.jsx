export default function Navbar() {
  return (
    <nav className="flex flex-row justify-between m-2">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
        alt="logo"
        width={200}
      />
      <ul className="flex flex-row items-center">
        <li className="mx-2">Home</li>
        <li className="mx-2">Products</li>
        <li className="mx-2">Cart</li>
        <li className="mx-2">
          <button className="bg-blue-600 text-white px-2 py-1 rounded">
            Logout
          </button>
        </li>
      </ul>
    </nav>
  );
}
