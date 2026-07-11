const showAllBtn = document.querySelector('.showAll')
const applyDiscountBtn = document.querySelector('.applyDiscount')
const sumAllBtn = document.querySelector('.sumAll')
const filterVeganBtn = document.querySelector('.filterVegan') 

const list = document.querySelector('.burger-list')



function showAll(productsArray) {
    let myLi = ''; // Clear the list before adding items
    productsArray.forEach((item) => {  // Implementation for showing all items
        myLi +=
            `<li>
                <img src="${item.src}" alt="${item.name}" width="100">
                <p>${item.name}</p>
                <p>R$ ${item.price.toFixed(2)}</p>            
                </li>`;
    });
    list.innerHTML = myLi;
}

function applyDiscount() {
    myLi = ''; // Clear the list before adding items
    const menuDiscount = menuOptions.map(item => {
        return{...item, price: item.price * 0.9}; // Implementation for applying discount
    });

    showAll(menuDiscount); // Call showAll with the discounted menu options

}

function sumAll() {
    myLi = ''; // Clear the list before adding items
    const total = menuOptions.reduce((acc, item) => acc + item.price, 0);     //Implementation for summing all prices
     myLi +=
         `<li>                
                <p>Total do cardápio</p>
                <p>R$ ${total.toFixed(2)}</p>            
                </li>`;
    
    
    list.innerHTML = myLi;
}

function filterVegan() {
    myLi = ''; // Clear the list before adding items
    const veganOptions = menuOptions.filter(item => item.vegan); // Implementation for filtering vegan options
    
    showAll(veganOptions); // Call showAll with the filtered vegan options
}




showAllBtn.addEventListener('click', () => showAll(menuOptions))
applyDiscountBtn.addEventListener('click', applyDiscount)
sumAllBtn.addEventListener('click', sumAll)
filterVeganBtn.addEventListener('click', filterVegan)
