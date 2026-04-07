let items = JSON.parse(localStorage.getItem("shoppingList")) || [];

const list = document.getElementById("shoppingList");
const totalDisplay = document.getElementById("total");

// Saving data//
const save = () => {
  localStorage.setItem("shoppingList", JSON.stringify(items));
};

// Rendering list//
const render = () => {
  list.innerHTML = "";
  let total = 0;

  items.forEach((item, i) => {
    const li = document.createElement("li");

    if (item.purchased) {
      li.classList.add("purchased");
    }

    total += item.price;

    li.innerHTML = `
      <span>${item.name} - ksh${item.price}</span>
      <div>
        <button onclick="toggle(${i})">✔</button>
        <button onclick="edit(${i})">Edit</button>
        <button onclick="removeItem(${i})">X</button>
      </div>
    `;

    // When clicking text//
    li.querySelector("span").onclick = () => toggle(i);

    list.appendChild(li);
  });

  totalDisplay.textContent = total;
};

// Adding items//
document.getElementById("addBtn").onclick = () => {
  const name = document.getElementById("itemInput").value;
  const price = +document.getElementById("priceInput").value;

  if (!name || !price) return alert("Enter valid data");

  items.push({ name, price, purchased: false });

  save();
  render();

  document.getElementById("itemInput").value = "";
  document.getElementById("priceInput").value = "";
};

// When clicking on purchased item//
const toggle = (i) => {
  items[i].purchased = !items[i].purchased;
  save();
  render();
};

// Delete items//
const removeItem = (i) => {
  items.splice(i, 1);
  save();
  render();
};

// Edit items//
const edit = (i) => {
  const name = prompt("New name:", items[i].name);
  const price = +prompt("New price:", items[i].price);

  if (name && price) {
    items[i] = { ...items[i], name, price };
    save();
    render();
  }
};

// Clear list//
document.getElementById("clearBtn").onclick = () => {
  items = [];
  save();
  render();
};
