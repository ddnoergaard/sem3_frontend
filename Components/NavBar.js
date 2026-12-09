export default {
  data() {
    return {
      count: 0,
    };
  },
  template: `
  <nav>
    <div id="link-container">
      <a id="nav-link-hjem" href="./index.html">Hjem</a>
      <a href="./index.html"><img src="logo.png" alt="ZpotOn logo" id="logo-img" /></a>
      <div id="user-link-container">
        <a id="nav-link-login" href="./stats.html">Statistik</a>
      </div>
    </div>
  </nav>
  `,
};
