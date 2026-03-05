export default function Home () {
    const contentDiv = document.querySelector("#content");

    contentDiv.innerHTML = "";

    const restaurantName = document.createElement("h1");
    restaurantName.textContent = "Home";

    contentDiv.append(restaurantName);
}