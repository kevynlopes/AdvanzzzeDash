import "./style.css";
import javascriptLogo from "../assets/images/new_logo_blue_black.svg";

document.querySelector("#app").innerHTML = `
  <div class="container">
    <header class="header">
      <div>
        <h1 class="advanzzze-title">Dashboard</h1>
      </div>

      <div class="header-search-container">
        <div class="search-header">
          <img src="../assets/images/icons/search.png" />
          <input placeholder="Search in dashboard" type="text" />
        </div>
        <div id="menuButton">
          <img class="menu-icon" src="../assets/images/icons/menu-icon.png" />
        </div>
      </div>
    </header>

    <div class="menu">
      <div class="logo-title">
        <img class="logo" src="${javascriptLogo}" />
        <div class="advanzzze-title">Advanzzze</div>
      </div>
      <nav class="nav-container">
        <ul class="list-container">
          <li>
            <a href="#" class="menu-options">
              <img src="../assets/images/icons/home.png" />
              Home
            </a>
          </li>
          <li>
            <a href="#" class="menu-options">
            <img src="../assets/images/icons/settings-icon.png" />
            Settings
            </a>
          </li>
          <li>
            <a href="#" class="menu-options">
              <img src="../assets/images/icons/menu-icon.png" />
              Home
            </a>
          </li>
          <li>
            <a href="#" class="menu-options">
            <img src="../assets/images/icons/settings-icon.png" />
            Settings
            </a>
          </li>
        </ul>
      </nav>
    </div>

    <main class="main">
      <div class="main-container">
        <div class="item1">
        item1
        </div>

        <div class="item2">
        item2
        </div>

        <div class="item3">
        item3
        </div>

        <div class="item4">
        item4
        </div>

        <div class="item5">item5</div>
        <div class="item6">item6</div>
        <div class="item7">item7</div>
      </div>
    </main>
  </div>
`;

var menuButton = document.getElementById("menuButton");
var getMenu = document.querySelector(".menu");
var header = document.querySelector(".header");
var itemUm = document.querySelector(".item1");

menuButton.addEventListener("click", () => {
  if (getMenu.style.height == 0 && getMenu.style.paddingTop == 0) {
    menuButton.innerHTML = `<img class="menu-icon" src="../assets/images/icons/close.png" />`;
    getMenu.style.height = "auto";
    getMenu.style.paddingTop = "auto";
    getMenu.style.top = "100px";
    getMenu.style.left = "0";
    getMenu.style.bottom = "0";
    getMenu.style.right = "0";
    getMenu.style.position = "fixed";
    header.style.position = "fixed";
    header.style.width = "100vw";
    itemUm.style.marginTop = "100px";
  } else {
    menuButton.innerHTML = `<img class="menu-icon" src="../assets/images/icons/menu-icon.png" />`;
    getMenu.style.height = "";
    getMenu.style.paddingTop = "";
    getMenu.style.top = "";
    getMenu.style.left = "";
    getMenu.style.bottom = "";
    getMenu.style.right = "";
    getMenu.style.position = "";
    itemUm.style.marginTop = "";
    header.style.position = "";
    header.style.width = "";
  }
});
