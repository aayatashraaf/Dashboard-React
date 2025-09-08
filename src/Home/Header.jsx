function Header() {
  return (
    <header className="header">
      <div className="top-header">
        <div className="top-left-header">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input type="text" className="search-bar" />
        </div>

        <div className="top-right-header">
          <i className="fa-solid fa-bell"></i>
          <img src="./8b78fa65d485d953aac2135b0b8a7bed.jpg" className="riley" alt="User avatar" />
          <h2>Morgan Oakley</h2>
        </div>
      </div>

      <div className="bottom-header">
        <div className="bottom-left-header">
          <img src="./8b78fa65d485d953aac2135b0b8a7bed.jpg" className="riley" alt="User avatar" />
          <div>
            <div className="hi">Hi there,</div>
            <div className="name">Morgan Oakley (@morgan)</div>
          </div>
        </div>

        <div className="buttons">
          <button className="btn">New</button>
          <button className="btn">Upload</button>
          <button className="btn">Share</button>
        </div>
      </div>
    </header>
  );
}
export default Header;
