const inputName = document.getElementById("item-name");
const inputCategory = document.getElementById("item-category");
const botao = document.getElementById("button-add");
const lista = document.getElementById("item-list");


botao.addEventListener("click", () => {
    const item_name = inputName.value.trim();
    const item_category = inputCategory.value.trim();


    if (item_name === "") {
        inputName.focus();
        return;
    } 
    else if (item_category === "") {
        inputCategory.focus();
        return;
    }

    const li = document.createElement("li");
    const p = document.createElement("p");
    p.textContent = item_category;
    li.textContent = item_name;
    li.classList.add("item");
    p.classList.add("item-p");
    lista.append(li);
    li.appendChild(p)

    inputName.value = "";
    inputCategory.value = "";
    inputName.focus();

    li.addEventListener("click", () => {
        li.remove();
    });

});
