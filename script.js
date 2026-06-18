const form = document.getElementById("feedbackForm");
const success = document.getElementById("success");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    // ตรวจสอบว่ามีการให้คะแนนหรือยัง
    const foodScore = document.querySelector(
        'input[name="food"]:checked'
    );

    if (!foodScore) {
        alert("⚠️ กรุณาให้คะแนนคุณภาพอาหารก่อนส่งแบบประเมิน");
        return;
    }

    // เก็บข้อมูลจากแบบฟอร์ม
    const feedback = {
        date: new Date().toLocaleString("th-TH"),
        score: foodScore.value + " ดาว",
        cleanliness: form.clean.value,
        service: form.service.value,
        price: form.price.value,
        comment: form.comment.value.trim()
    };

    // แสดงข้อมูลสำหรับทดสอบ
    console.clear();
    console.log("🍽️ CANTEEN FEEDBACK");
    console.table(feedback);


    // แสดงข้อความขอบคุณ
    success.style.display = "block";
    success.innerHTML = "❤️ ส่งแบบประเมินเรียบร้อย ขอบคุณสำหรับความคิดเห็น";


    // ทำให้ฟอร์มจางลงเล็กน้อย
    form.style.opacity = "0.8";


    // ล้างข้อมูลหลังจาก 2 วินาที
    setTimeout(() => {

        form.reset();

        // คืนค่าหน้าฟอร์ม
        form.style.opacity = "1";

        // ซ่อนข้อความสำเร็จ
        success.style.display = "none";

    }, 2500);

});