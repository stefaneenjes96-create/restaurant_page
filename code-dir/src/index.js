import "./style.css";
import Home from "./home.js";
import Menu from "./menu.js";
import Contact from "./contact.js";

console.log("test");

const buttons = Array.from(document.querySelectorAll("button"));

console.log(buttons);

buttons[0].addEventListener("click", () => {
    Home();
});

buttons[1].addEventListener("click", () => {
    Menu();
});

buttons[2].addEventListener("click", () => {
    Contact();
});