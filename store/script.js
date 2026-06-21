const products = [
    { id: 1, name: "صابون العسل الملكي", category: "face", price: "450 دج", inStock: true, description: "يرطب البشرة الجافة بعمق ومصنوع من عسل النحل الطبيعي 100%.", img: "https://via.placeholder.com/200" },
    { id: 2, name: "صابون مقشر القهوة", category: "body", price: "500 دج", inStock: true, description: "يساعد على تقشير خلايا الجلد الميتة وتنشيط الدورة الدموية.", img: "https://via.placeholder.com/200" },
    { id: 3, name: "صابون الطين الوردي", category: "face", price: "550 دج", inStock: false, description: "ينظف المسامات بعمق ويتحكم في إفراز دهون البشرة المختلطة.", img: "https://via.placeholder.com/200" },
    { id: 4, name: "صابون الخزامى (اللافندر)", category: "body", price: "480 دج", inStock: true, description: "مثالي للاستحمام الليلي، يهدئ الأعصاب ويمنح الجسم رائحة زكية.", img: "https://via.placeholder.com/200" }
];

let currentProduct = "";

function displayProducts(productsList) {
    const grid = document.getElementById("products-grid");
    grid.innerHTML = "";
    productsList.forEach(product => {
        grid.innerHTML += `
            <div class="product-card" onclick="openModal(${product.id})" style="cursor: pointer;">
                <div class="product-img" style="background-image: url('${product.img}')"></div>
                <h3>${product.name}</h3>
                <span class="price">${product.price}</span>
            </div>`;
    });
}

function filterProducts(category) {
    const buttons = document.querySelectorAll(".btn");
    buttons.forEach(btn => btn.classList.remove("active"));
    if (event) event.target.classList.add("active");
    
    if (category === "all") {
        displayProducts(products);
    } else {
        displayProducts(products.filter(p => p.category === category));
    }
}

function openModal(id) {
    const p = products.find(prod => prod.id === id);
    currentProduct = p.name;
    document.getElementById("modal-name").innerText = p.name;
    document.getElementById("modal-desc").innerText = p.description;
    document.getElementById("modal-price").innerText = p.price;
    document.getElementById("modal-img").style.backgroundImage = `url('${p.img}')`;
    document.getElementById("product-modal").style.display = "block";
}

function closeModal() { 
    document.getElementById("product-modal").style.display = "none"; 
}

document.getElementById("order-form").addEventListener("submit", function(e) {
    e.preventDefault(); 

    // 1. جمع المعلومات
    const name = document.getElementById("cust-name").value;
    const phone = document.getElementById("cust-phone").value;
    const address = document.getElementById("cust-address").value;
    
    // 2. تجهيز الرسالة
    const textMessage = `طلب جديد! 📦\nالمنتج: ${currentProduct}\nالاسم: ${name}\nالهاتف: ${phone}\nالعنوان: ${address}`;

    // 3. معلومات تيليغرام الخاصة بك (بدل هادو)
    const botToken = "8657845927:AAGqcXSt759dXK877sSGEAj8Q7mif5lWcxU"; // مثال: "123456789:ABCdefGhIJKlmNoPQRsTuvWxyZ"
    const chatId = 7105749495;   // مثال: "987654321"
    
    const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;

    // تغيير  الزر باش الزبون يعرف بلي الطلب قيد الإرسال
    const btn = document.querySelector(".order-btn");
    const originalBtnText = btn.innerText;
    btn.innerText = "جاري الإرسال...";

    // 4. إرسال الطلب في الخفاء (بدون خروج الزبون من الموقع)
    fetch(telegramUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            chat_id: chatId,
            text: textMessage
        })
    })
    .then(response => {
        if(response.ok) {
            // واش يصرا كي ينجح الطلب
            alert("تم استلام طلبك بنجاح! سنتصل بك قريباً.");
            document.getElementById("order-form").reset(); // تفريغ الخانات
            closeModal(); // غلق النافذة
        } else {
            alert("حدث خطأ في الإرسال، يرجى المحاولة مرة أخرى.");
        }
    })
    .catch(error => {
        alert("يرجى التأكد من اتصالك بالإنترنت.");
    })
    .finally(() => {
        // إرجاع الزر لحالته الطبيعية
        btn.innerText = originalBtnText;
    });

});
function searchProducts() {
    // 1. نجيبو الكلمة اللي كتبها الزبون
    const input = document.getElementById('search-input').value.toLowerCase();
    
    // 2. نجيبو كل كروت المنتجات
    const productCards = document.getElementsByClassName('product-card'); // افترضت أن كلاس الكرت هو product-card
    
    // 3. ندورو على كل منتج ونشوفو إذا الاسم تاعو يطابق البحث
    for (let i = 0; i < productCards.length; i++) {
        let title = productCards[i].getElementsByTagName("h3")[0].innerText.toLowerCase();
        
        if (title.includes(input)) {
            productCards[i].style.display = ""; // يظهر المنتج إذا لقى تطابق
        } else {
            productCards[i].style.display = "none"; // يخفي المنتج إذا ما كاينش تطابق
        }
    }
}
function toggleDarkMode() {
    const body = document.body;
    body.classList.toggle("dark-mode");
    //حقظ الوضع في ذاكرة المتصفح
    if (body.classList.contains("dark-mode")){
        localStorage.setItem("theme", "dark");
    }else{
        localStorage.setItem("theme", "light");
    }

}
//باش يبقى الوضع الييلي مفعل حتى لو الزبون دار refresh للصفحة
window.onload = function() {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");

    }
};
    displayProducts(products);