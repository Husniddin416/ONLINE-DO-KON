document.addEventListener('DOMContentLoaded', () => {
    const authForm = document.getElementById('auth-form');

    // 1. Agar foydalanuvchi allaqachon ro'yxatdan o'tgan bo'lsa, uni to'g'ridan-to'g'ri kafe.html sahifasiga yuboramiz
    const savedUser = localStorage.getItem('food_app_user');
    if (savedUser) {
        window.location.href = 'kafe.html';
        return;
    }

    // 2. Forma yuborilishi (submit) hodisasini ushlash
    if (authForm) {
        authForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Sahifa qayta yuklanishining oldini oladi

            const firstname = document.getElementById('firstname').value.trim();
            const lastname = document.getElementById('lastname').value.trim();
            const phone = document.getElementById('phone').value.trim();

            if (firstname && lastname && phone) {
                const currentUser = {
                    firstname: firstname,
                    lastname: lastname,
                    phone: phone
                };

                // Ma'lumotlarni brauzer xotirasiga saqlash
                localStorage.setItem('food_app_user', JSON.stringify(currentUser));

                // Ovqatlar sahifasiga o'tish
                window.location.href = 'kafe.html';
            } else {
                alert("Iltimos, barcha maydonlarni to'liq kiriting!");
            }
        });
    }
});