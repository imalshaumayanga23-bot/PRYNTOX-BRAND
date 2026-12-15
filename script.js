const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("orderForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const colour = document.querySelector('input[name="colour"]:checked')?.value;
  const print = document.querySelector('input[name="print"]:checked')?.value;
  const locations = [...document.querySelectorAll('input[name="location"]:checked')].map(el => el.value);
  if (!locations.length) {
    alert("Please select at least one print location: Front or Back.");
    return;
  }
  const name = document.getElementById("customerName").value.trim();
  const size = document.getElementById("size").value;
  const material = document.getElementById("material").value;
  const quantity = document.getElementById("quantity").value;
  const notes = document.getElementById("notes").value.trim() || "Not specified";
  const message = [
    "Hello PRYNTOX! I would like to place a custom shirt order.",
    "",
    `Name: ${name}`,
    `Shirt colour: ${colour}`,
    `Size: ${size}`,
    `Material: ${material}`,
    `Print size: ${print}`,
    `Print location: ${locations.join(" + ")}`,
    `Quantity: ${quantity}`,
    `Extra details: ${notes}`,
    "",
    "Please let me know the price and availability. Thank you!"
  ].join("\n");
  window.open(`https://wa.me/94788703868?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
