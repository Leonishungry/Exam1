document.getElementById('orderForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const burgerQty = parseInt(document.getElementById('burgerQTY').value, 10);
    const friesQty = parseInt(document.getElementById('friesQTY').value, 10)

    const burgerP = 4.00;
    const friesP = 2.50;


    const subtotal = (burgerQty * burgerP) + (friesQty * friesP);
    const vat = subtotal * 0.05;
    const total = subtotal + vat;

    

    document.getElementById('subtotalText').innerText = `Subtotal: $${subtotal.toFixed(2)}`;
    document.getElementById('vatText').innerText = `VAT (5%): $${vat.toFixed(2)}`;
    document.getElementById('totalText').innerText = `Total: $${total.toFixed(2)}`;

    document.getElementById('resultCard').classList.remove('d-none');
});