export default function Home () {
    const contentDiv = document.querySelector("#content");

    contentDiv.innerHTML = "";

    const textDiv = document.createElement("div");
    textDiv.classList.add("home-div");

    const homeHeader = document.createElement("h1");
    homeHeader.textContent = "Home";
    homeHeader.classList.add("header");

    const aboutUs = document.createElement("p");
    aboutUs.textContent = `Welcome to Special Angus, where great food and great company come together. At Special Angus, we are passionate about serving
                            high-quality Angus beef, cooked to perfection and full of flavor. 
                            From juicy steaks to handcrafted burgers, every dish is prepared with care using fresh ingredients and time-honored recipes.
                            Our goal is simple — to create a warm, inviting place where friends and families can gather to enjoy delicious meals and 
                            memorable moments. Whether you're joining us for a casual lunch, a special celebration, or a perfectly grilled steak dinner, 
                            we’re committed to giving you an exceptional dining experience every time.
                            At Special Angus, it’s not just a meal — it’s a taste of quality you can trust.`;
    aboutUs.classList.add("about-us");

    textDiv.append(homeHeader, aboutUs);

    contentDiv.append(textDiv);
}