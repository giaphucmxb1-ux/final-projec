// Chỉ cần thêm log để biết web đã chạy ổn, hoặc sau này anh chèn hiệu ứng click ảnh vào đây
console.log("Web của anh guột đã load xong, chuẩn bài rồi đó :v");

// Ví dụ: Hiệu ứng đơn giản khi hover vào ảnh
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('mouseover', () => {
        img.style.filter = "grayscale(0%)";
    });
    img.addEventListener('mouseout', () => {
        img.style.filter = "grayscale(50%)";
    });
});
