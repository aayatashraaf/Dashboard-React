function RightSidebar() {
  return (
<div className="right-sidebar">
  <div className="sidebar-card-1">
    <h1>Announcements</h1>
    <div className="sidebar-container-1">
      <div className="announcement">
        <h3>Site Maintenance</h3>
        <p>Vestibulum condimentum tellus lacus, in accumsan elit maximus ac. Donec hendrerit sodales congue...</p>
      </div>
      <div className="announcement">
        <h3>Community Share Day</h3>
        <p>Nam vel lectus tincidunt, rutrum nulla eu, ornare libero. Aliquam dictum accumsan porttitor...</p>
      </div>
      <div className="announcement">
        <h3>Updated Privacy Policy</h3>
        <p>Phasellus efficitur nisi eget elit consectetur, eget condimentum ante auctor. Cras fringilla sagittis sem in mattis...</p>
      </div>
    </div>
  </div>

  <div className="sidebar-card-2">
    <h1>Trending</h1>
    <div className="sidebar-container-2">
      <div className="user">
        <img className="user-pic" src="./f91af484f780e6348fafca551c38c254.jpg" alt="tegan"/>
        <div>
          <p className="username">@tegan</p>
          <p className="describ">World Peace Builder</p>
        </div>
      </div>

      <div className="user">
        <img className="user-pic" src="./8b78fa65d485d953aac2135b0b8a7bed.jpg" alt="morgan"/>
        <div>
          <p className="username">@morgan</p>
          <p className="describ">Super Cool Project</p>
        </div>
      </div>

      <div className="user">
        <img className="user-pic" src="./ae32174fa92f5f2b47adf30d6041b1c3.jpg" alt="kendall"/>
        <div>
          <p className="username">@kendall</p>
          <p className="describ">Life Changing App</p>
        </div>
      </div>

      <div className="user">
        <img className="user-pic" src="./420908263c1063031a4b371d30e35f6a.jpg" alt="alex"/>
        <div>
          <p className="username">@alex</p>
          <p className="describ">No Traffic Maker</p>
        </div>
      </div>
    </div>
  </div>
</div>
  );
}
export default RightSidebar;
