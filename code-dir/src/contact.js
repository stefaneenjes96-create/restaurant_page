export default function Contact() {
    const contentDiv = document.querySelector("#content");

    contentDiv.innerHTML = "";

    const contactHeader = document.createElement("h1");
    contactHeader.textContent = "Contact";

    contentDiv.append(contactHeader);
}