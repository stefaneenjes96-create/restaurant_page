export default function Menu() {
    const contentDiv = document.querySelector("#content");

    contentDiv.innerHTML = "";

    const menuHeader = document.createElement("h1");
    menuHeader.textContent = "Menu";
    menuHeader.classList.add("header")

    contentDiv.append(menuHeader);
}