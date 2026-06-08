// --- WhatsApp Settings ---
// ضع رقم هاتف الواتساب الخاص بشريكك هنا (الرمز الدولي بدون أصفار ولا علامة زائد، مثلاً للإمارات 9715...)
const WHATSAPP_NUMBER = "971500000000";

// --- Render Products ---
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    storeProducts.forEach(p => {
        const card = document.createElement('div');
        card.className = 'card';
        card.style.position = 'relative';

        const isAvailable = p.stockStatus === 'available';
        const badgeColor = isAvailable ? '#28a745' : '#dc3545';
        const badgeText = isAvailable ? 'متوفر الآن ✅' : 'نفدت الكمية ❌';
        
        card.innerHTML = `
            <div style="position: absolute; top: 10px; right: 10px; background: ${badgeColor}; color: white; padding: 5px 10px; border-radius: 5px; font-weight: bold; font-size: 0.85rem; z-index: 10;">
                ${badgeText}
            </div>
            <img src="${p.image}" alt="${p.name}" class="card-img" style="${!isAvailable ? 'filter: grayscale(100%);' : ''}">
            <div class="card-body">
                <div class="card-brand">${p.brand} | ${p.type}</div>
                <h3 class="card-title">${p.name}</h3>
                <p class="card-notes"><i class="fa-solid fa-leaf"></i> المكونات: ${p.notes}</p>
                <p class="card-desc">${p.description}</p>
                <div class="card-price">${p.price}</div>
                <button class="btn-primary" style="width: 100%; border-radius: 8px; ${!isAvailable ? 'opacity: 0.5; cursor: not-allowed; background: #555;' : ''}" ${!isAvailable ? 'disabled' : `onclick="openOrderModal(${p.id}, '${p.name}')"`}>
                    ${isAvailable ? 'شراء الآن 🛍️' : 'غير متاح للطلب'}
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// --- Modal Logic ---
function openOrderModal(id, name) {
    document.getElementById('productId').value = id;
    document.getElementById('modalProductName').innerText = name;
    document.getElementById('orderModal').classList.remove('hidden');
}

function closeOrderModal() {
    document.getElementById('orderModal').classList.add('hidden');
}

function closeSuccessModal() {
    document.getElementById('successModal').classList.add('hidden');
}

// --- WhatsApp Checkout ---
function submitOrder() {
    const name = document.getElementById('clientName').value;
    const phone = document.getElementById('clientPhone').value;
    const address = document.getElementById('address').value;
    const productName = document.getElementById('modalProductName').innerText;

    if(!name || !phone || !address) {
        alert('الرجاء إكمال جميع البيانات لضمان سرعة التوصيل');
        return;
    }

    // Format WhatsApp Message
    const message = `مرحباً رويال للعطور 👑
أريد تأكيد طلب شراء جديد:

📦 *المنتج:* ${productName}
👤 *الاسم:* ${name}
📞 *رقم الهاتف:* ${phone}
📍 *العنوان:* ${address}

الرجاء التواصل معي لتأكيد التوصيل، شكراً.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');

    // Show success message locally
    closeOrderModal();
    document.getElementById('successModal').classList.remove('hidden');
    
    // Clear form
    document.getElementById('clientName').value = '';
    document.getElementById('clientPhone').value = '';
    document.getElementById('address').value = '';
}

// Init
renderProducts();
