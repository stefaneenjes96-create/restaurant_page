export default function Contact() {
    const contentDiv = document.querySelector("#content");

    contentDiv.innerHTML = "";

    const contactDiv = document.createElement("div");
    contactDiv.classList.add("contact-div");

    const contactHeader = document.createElement("h1");
    contactHeader.textContent = "Contact";
    contactHeader.classList.add("header");

    const contactInfo = {
        phoneNumber: {itemName: "Phone Number: ", itemValue: "+1-123-456-7890"},
        address: {itemName: "Address: ", itemValue: "123 Real Place Ave"},
        city: {itemName: "City: ", itemValue: "New York City"},
        zipcode: {itemName: "Zipcode: ", itemValue: "12345"},
    }

    const contactInfoDiv = document.createElement("div");

    Object.keys(contactInfo).forEach((item) => {
        const infoElement = document.createElement("p");
        infoElement.textContent = `${contactInfo[item].itemName} ${contactInfo[item].itemValue}`;

        contactInfoDiv.append(infoElement);
    })

    contactDiv.append(contactHeader, contactInfoDiv);
    contentDiv.append(contactDiv);
}