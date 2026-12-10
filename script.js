const itemForm = document.querySelector(".item-form");
const itemInput = document.querySelector("#item-input");
const itemCount = document.querySelector(".item-count");
const shoppingList = document.querySelector(".shopping-list");
const clearButton = document.querySelector(".clear-button");

function updateCount() {
    const total = shoppingList.querySelectorAll("li").length;
    const texte = total > 1 ? "articles" : "article";
    itemCount.textContent = `${total} ${texte}`;
}

itemForm.addEventListener("submit", (event) => {
    event.preventDefault();
    console.log(itemInput.value);
    if (itemInput.value === "") {
        return;
    }
    const li = document.createElement("li");
    li.textContent = itemInput.value;
    shoppingList.appendChild(li);
    itemInput.value = "";
    updateCount();
});

clearButton.addEventListener("click", function() {
    shoppingList.textContent = "";
    updateCount();
});