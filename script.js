function loadBooks () {
    let xhr= new XMLHttpRequest ();
    xhr.open ("GET", "books.xml", true);
    xhr.onload = function () {
        if  (xhr.status == 200) {
            displayBooks(xhr.responseXML);
        }
    };
    xhr.send ();
}
function displayBooks(xml) {
    let bookList = document.getElementById("bookList");
    let books = xml.getElementsByTagName("book");

    bookList.innerHTML = "";
    for (let i = 0; i< books.length; i++){
        let title = books[i].getElementsByTagName("title")[0].textContent;
        let author = books[i].getElementsByTagName("author")[0].textContent;
        let price = books[i].getElementsByTagName("price")[0].textContent;
        let bookId = books[i].getAttribute("id");


        let row = document.createElement("tr");
        row.innerHTML = `
            <td>${title}</td>
            <td>${author}</td>
            <td>$${price}</td>
            <td><button onclick="addToCart('${bookId}', '${title}', '${price}')">Add to Cart</button></td>
        `;

        bookList.appendChild(row);
    }
}

    

function filterBooks() {
    let searchQuery = 
    document.getElementById("searchInput").value.toLowerCase();
    let bookRows = document.querySelectorAll("#bookList tr");

    for (let row of bookRows) {
        let text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchQuery) ? "" : "none";
    }
}
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart (id, title, price) {
    cart.push({id, title, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart ();
}

function displayCart() {
    let cartList = document.getElementById("cartList");
    cartList.innerHTML = "";
    cart.forEach((item, index) => {
        let li = document.createElement("li");
        li.innerHTML = `${item.title} - $${item.price} <button onclick="removeFromCart(${index})">❌</button>`;
        cartList.appendChild(li);
    });
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}


window.onload = function() {
    loadBooks();
    displayCart();
};
