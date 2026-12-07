export default {
  data() {
    return {
      count: 0,
    };
  },
  template: `
  <nav>
    <a href="index.html">
      <img src="logoImage" alt="" id="logo-img" />
    <a>
    <div id="link-container">
      <a id="nav-link-hjem" href="../index.html">Hjem</a>
      <span id="divider"></span>
      <div id="user-link-container">
        <a id="nav-link-login" href="../LoginPage.html">Login</a>
      </div>
    </div>
  </nav>
  `,
};
