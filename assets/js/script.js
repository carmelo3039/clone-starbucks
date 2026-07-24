document.addEventListener('DOMContentLoaded', () => {

    // ---------- Toast de feedback ----------
    const toastEl = document.getElementById('feedbackToast');
    const toastBody = document.getElementById('feedbackToastBody');
    const toast = new bootstrap.Toast(toastEl, { delay: 2000 });

    const showFeedback = (message) => {
        toastBody.textContent = message;
        toast.show();
    };

    // ---------- Carrinho (Minha Sacola) ----------
    let cart = [];
    const cartList = document.getElementById('cartList');
    const emptyCartMsg = document.getElementById('emptyCartMsg');
    const cartBadge = document.getElementById('cartBadge');

    const renderCart = () => {
        cartList.innerHTML = '';

        if (cart.length === 0) {
            cartList.appendChild(emptyCartMsg);
            cartBadge.classList.add('d-none');
            cartBadge.textContent = '0';
            return;
        }

        cart.forEach((item, index) => {
            const li = document.createElement('li');
            li.className = 'list-group-item d-flex justify-content-between align-items-center';

            const span = document.createElement('span');
            span.textContent = item;
            li.appendChild(span);

            const removeBtn = document.createElement('button');
            removeBtn.type = 'button';
            removeBtn.className = 'btn btn-sm btn-outline-danger';
            removeBtn.innerHTML = '<i class="bi bi-x-lg"></i>';
            removeBtn.setAttribute('aria-label', 'Remover ' + item);
            removeBtn.addEventListener('click', () => {
                cart.splice(index, 1);
                renderCart();
            });
            li.appendChild(removeBtn);

            cartList.appendChild(li);
        });

        cartBadge.classList.remove('d-none');
        cartBadge.textContent = cart.length;
    };

    document.querySelectorAll('.add-to-cart').forEach((btn) => {
        btn.addEventListener('click', () => {
            const itemName = btn.getAttribute('data-item') || 'Item';
            cart.push(itemName);
            renderCart();
            showFeedback('"' + itemName + '" adicionado à sacola!');
        });
    });

    const clearCartBtn = document.getElementById('clearCartBtn');
    clearCartBtn.addEventListener('click', () => {
        cart = [];
        renderCart();
        showFeedback('Sacola esvaziada.');
    });

    renderCart();

    // ---------- Botão "Saiba mais" ----------
    document.querySelectorAll('.btn-sbux').forEach((btn) => {
        if (btn.textContent.indexOf('Saiba mais') !== -1) {
            btn.addEventListener('click', () => {
                showFeedback('Abrindo histórias e notícias Starbucks...');
            });
        }
    });

});
