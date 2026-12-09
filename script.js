const itemForm = document.querySelector(".item-form");
console.log(itemForm);

const itemInput = document.querySelector("#item-input");
console.log(itemInput);

const itemCount = document.querySelector(".item-count");
console.log(itemCount);

const shoppingList = document.querySelector(".shopping-list");
console.log(shoppingLists);

const clearButton = document.querySelector(".clear-button")
console.log(clearButton);

itemForm.addEventListener ("submit", (event) => {
    event.preventDefault(); 

    console.log(itemInput.value)
    if (input.value === "") {
        return;
    }
const li = document.createElement ("li");
li.textContent = itemInput.value;
shoppingList.appendChild(li);


itemInput.value = "";

updateCount();
});

function updateCount() {
   const count = shoppingList.querySelectorAll("li").length;
   const label = count 
}