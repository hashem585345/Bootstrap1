// Hero Button
const heroBtn = document.getElementById('heroBtn');
heroBtn.addEventListener('click', () => {
    alert('Willkommen! Dies ist ein interaktives Bootstrap-Beispiel!');
});

// Feature Buttons
const featureBtns = document.querySelectorAll('.feature-btn');
featureBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Weitere Informationen folgen bald!');
    });
});

// Contact Section
const sendBtn = document.getElementById('sendMessage');
const userMessage = document.getElementById('userMessage');
const userEmail = document.getElementById('userEmail');
const messageInfo = document.getElementById('messageInfo');
const successIcon = document.getElementById('successIcon');

// البريد الذي سيتم إرسال الرسائل إليه
const myEmail = "hashemfihan56@gmail.com";

// دالة التحقق من البريد
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

sendBtn.addEventListener('click', () => {
    const email = userEmail.value.trim();
    const text = userMessage.value.trim();

    if(!isValidEmail(email)) {
        alert("Bitte geben Sie eine gültige E-Mail-Adresse ein!");
        return;
    }
    if(text === "") {
        alert("Bitte schreiben Sie eine Nachricht!");
        return;
    }

    // إنشاء رابط mailto
    const subject = encodeURIComponent("Neue Nachricht von Ihrer Website");
    const body = encodeURIComponent(`Von: ${email}\n\nNachricht:\n${text}`);
    const mailtoLink = `mailto:${myEmail}?subject=${subject}&body=${body}`;

    // فتح البريد الإلكتروني تلقائيًا
    window.location.href = mailtoLink;

    // عرض رسالة تأكيد على الموقع
    messageInfo.textContent = `Ihre Nachricht wird jetzt an ${myEmail} gesendet.`;
    successIcon.style.display = "flex";

    // إخفاء الأيقونة بعد 3 ثوانٍ
    setTimeout(() => {
        successIcon.style.display = "none";
    }, 3000);

    // تفريغ الحقول
    userEmail.value = "";
    userMessage.value = "";
});
