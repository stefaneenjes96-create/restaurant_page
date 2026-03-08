import "./style.css";
import Home from "./home.js";
import Menu from "./menu.js";
import Contact from "./contact.js";

Home();

const buttons = Array.from(document.querySelectorAll("button"));

buttons[0].addEventListener("click", () => {
    Home();
    setAvtiveButton(buttons[0]);
});

buttons[1].addEventListener("click", () => {
    Menu();
    setAvtiveButton(buttons[1]);
});

buttons[2].addEventListener("click", () => {
    Contact();
    setAvtiveButton(buttons[2]);
});

function setAvtiveButton(button) {
    buttons.forEach((button) => {
        if (button.classList.contains("active")) {
            button.classList.remove("active");
        }
    });
    button.classList.add("active");
}