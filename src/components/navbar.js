function Navbar() {
  return (
    <div className="main">
      <div className="container__one">
        <h1>HEROS</h1>
      </div>

      <div className="container__two">
        <input type="search" placeholder="Search..." />
        <i className="fa-solid fa-magnifying-glass" style={{ color: "rgb(177, 151, 252)" }}></i>
      </div>

      <div className="container__three">
        <h4>
          <a href="#home">Home</a>
        </h4>
        <h4>
          <a href="#favourite">Favourite</a>
        </h4>
      </div>
    </div>
  );
}

export default Navbar;