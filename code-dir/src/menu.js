export default function Menu() {
    const contentDiv = document.querySelector("#content");

    contentDiv.innerHTML = "";

    const menuHeader = document.createElement("h1");
    menuHeader.textContent = "Menu";
    menuHeader.classList.add("header");

    const menuDiv = document.createElement("div");
    menuDiv.classList.add("menu-div");

    const menuItem = (itemName, itemDecription) => {
        const div = document.createElement("div");
        const itemNameElement = document.createElement("h3");
        itemNameElement.innerText = itemName;

        const itemDecriptionElement = document.createElement("p");
        itemDecriptionElement.innerText = itemDecription;

        div.append(itemNameElement, itemDecriptionElement);

        return div;
    };

    const itemNames = ["Angus Beef", "Chicken Wings", "Hamburger", "Chicken Sandwich", "Shoarma", "Broodje Frikandel"];
    const itemDiscriptions = ["Premium Angus beef, expertly grilled to enhance its natural marbling, delivering exceptional tenderness and rich, full-bodied flavor.",
                            "Crispy, golden chicken wings, perfectly seasoned and tossed in your choice of signature sauces for a bold and satisfying taste.",
                            "A succulent grilled beef patty served in a freshly toasted bun, topped with crisp lettuce, ripe tomato, and our house-made signature sauce.",
                            "Tender chicken fillet, grilled or delicately crispy, layered on a toasted bun with fresh garden toppings and a creamy house sauce.",
                            "Finely sliced, aromatic spiced meat slow-roasted on a vertical rotisserie, served in warm bread with fresh vegetables and our signature garlic sauce.",
                            "A classic Dutch street-food favorite: a perfectly fried frikandel sausage served in a soft roll, topped with creamy mayonnaise, curry sauce, and fresh onions."
    ]
    const itemDiv = document.createElement("div");
    itemDiv.classList.add("items")

    for (let i = 0; i < itemNames.length; i++) {
        itemDiv.append(menuItem(itemNames[i], itemDiscriptions[i]))
    }

    menuDiv.append(menuHeader, itemDiv);
    contentDiv.append(menuDiv);
}