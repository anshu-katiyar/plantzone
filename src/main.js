import "./style.css";

import Navbar from "./components/navbar";

import { loadPage } from "./router";

document.querySelector("#app").innerHTML = `

${Navbar()}

<div id="page-content"></div>

`;

loadPage("home");

document.querySelectorAll("[data-page]").forEach((link) => {

link.addEventListener("click", (e) => {

e.preventDefault();

const page = e.target.dataset.page;

loadPage(page);

});

});