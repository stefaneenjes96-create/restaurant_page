export default function Contact() {
    const contentDiv = document.querySelector("#content");

    contentDiv.innerHTML = "";

    const contactHeader = document.createElement("h1");
    contactHeader.textContent = "Contact";
    contactHeader.classList.add("header")

    contentDiv.append(contactHeader);
}