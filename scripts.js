const showAllBtn = document.querySelector('.showAll')
const applyDiscountBtn = document.querySelector('.applyDiscount')
const sumAllBtn = document.querySelector('.sumAll')
const filterVeganBtn = document.querySelector('.filterVegan') 

function showAll() {
    
    menuOptions.forEach((item) => {  // Implementation for showing all items
       
    });
    console.log(menuOptions);
}

function applyDiscount() {
    const menuDiscount = menuOptions.map(item => {
        return{...item, price: item.price * 0.9}; // Implementation for applying discount
        
    });
    console.log(menuDiscount);
}

function sumAll() {
    const total = menuOptions.reduce((acc, item) => acc + item.price, 0); //Implementation for summing all prices
    console.log(total);
}

function filterVegan() {
    const veganOptions = menuOptions.filter(item => item.vegan); // Implementation for filtering vegan options
    console.log(veganOptions);
}




showAllBtn.addEventListener('click', showAll)
applyDiscountBtn.addEventListener('click', applyDiscount)
sumAllBtn.addEventListener('click', sumAll)
filterVeganBtn.addEventListener('click', filterVegan)


