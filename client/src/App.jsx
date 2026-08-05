function App() {
  const savedUser = JSON.parse(
    localStorage.getItem("cinetrack-user")
  );

  function logout() {
    localStorage.removeItem("cinetrack-token");
    localStorage.removeItem("cinetrack-user");
    window.location.href = "/";
  }

  return (
    <div className="app">
      <header className="navbar">
        <h1>CineTrack</h1>

        <nav>
          <Link to="/">Home</Link>

          {savedUser ? (
            <>
              <span>Hi, {savedUser.username}</span>
              <button type="button" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/register">Register</Link>
              <Link to="/login">Login</Link>
            </>
          )}
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}