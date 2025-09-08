function Menu() {
return (
    <div className="menu">
    <div
        style={{display: "flex",alignItems: "center",gap: 8,color: "white",}}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
        <path
            d="M4 13h6a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1zm-1 7a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v4zm10 0a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-7a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v7zm1-10h6a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1z"
            fill="currentColor"/>
        </svg>
        <h2 style={{ margin: 0 }}>Dashboard</h2>
      </div>
      <br />
      <br />

      <ul>
        <li>
          <a href="#Home">
            <i className="fa-solid fa-home"></i>
            <p>Home</p>
          </a>
        </li>

        <li>
          <a href="#Profile">
            <i className="fa-solid fa-address-card"></i>
            <p>Profile</p>
          </a>
        </li>

        <li>
          <a href="#Messages">
            <i className="fa-solid fa-message"></i>
            <p>Messages</p>
          </a>
        </li>

        <li>
          <a href="#History">
            <i className="fa-solid fa-clock"></i>
            <p>History</p>
          </a>
        </li>

        <li>
          <a href="#Tasks">
            <i className="fa-solid fa-file"></i>
            <p>Tasks</p>
          </a>
        </li>

        <li>
          <a href="#Communities">
            <i className="fa-solid fa-users"></i>
            <p>Communities</p>
          </a>
        </li>

        <br />
        <br />
        <br />

        <li>
          <a href="#Settings">
            <i className="fa-solid fa-gear"></i>
            <p>Settings</p>
          </a>
        </li>

        <li>
          <a href="#Support">
            <i className="fa-solid fa-circle-question"></i>
            <p>Support</p>
          </a>
        </li>

        <li>
          <a href="#Privacy">
            <i className="fa-solid fa-circle-check"></i>
            <p>Privacy</p>
          </a>
        </li>
      </ul>
    </div>
  );
}
export default Menu;
