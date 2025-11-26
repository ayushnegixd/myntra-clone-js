let bagItems ;
onLoad();

function onLoad() {
   let bagItemsStr = localStorage.getItem('bagItems');
   bagItems = bagItemsStr ? JSON.parse(bagItemsStr) : [];
DisplayItemsOnHomePage();
displaybagicon();

}


function AddToBag(itemId) {
    bagItems.push(itemId);
    displaybagicon();
    localStorage.setItem('bagItems', JSON.stringify(bagItems))
}

function displaybagicon() {
    let bagitemcountelement = document.querySelector('.bag-item-count');
    if (bagItems.length > 0) {
        bagitemcountelement.style.visibility = 'visible';
    bagitemcountelement.innerText = bagItems.length;
} else {
    bagitemcountelement.style.visibility = 'hidden';
}

}

function DisplayItemsOnHomePage() {
    let itemscontainerelement = document.querySelector ('.items-container');
    if (!itemscontainerelement) {
        return;
    }
innerHTML = '';
items.forEach(item => {

    innerHTML += ` 
        <div class="item-container">
        <img class="item-image" src="${item.image}" alt="item image">
        <div class="rating">  ${item.rating.stars}⭐ | ${item.rating.count} </div>
            <div class="company-name">${item.company}</div>
            <div class="item-name">${item.item_name}</div>
            <div class="price">
                <span class="current-price">Rs. ${item.current_price}</span>
                <span class="original-price">Rs. ${item.original_price}</span>
                <span class="discount">(${item.discount_percentage}% OFF)</span>
            </div>
            <button class="btn-add-bag" onclick="AddToBag(${item.id})">Add to Bag</button>
        </div>`
});
itemscontainerelement.innerHTML = innerHTML;
}