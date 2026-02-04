// --- BÀI TẬP 1: TÌM KIẾM SẢN PHẨM ---
const products = [
    { name: "iPhone 15 Pro", price: "28.000.000đ" },
    { name: "Samsung Galaxy S24", price: "25.500.000đ" },
    { name: "Macbook M3", price: "35.000.000đ" },
    { name: "Sony WH-1000XM5", price: "8.200.000đ" },
    { name: "iPad Air 5", price: "15.000.000đ" }
];

function filterProducts() {
    const input = document.getElementById('search-input');
    const container = document.getElementById('product-list');
    const error = document.getElementById('error-msg');
    
    // Logic: Xử lý input người dùng (trim khoảng trắng, viết thường)
    const keyword = input.value.trim().toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(keyword));

    container.innerHTML = filtered.map(p => `
        <div class="product-card">
            <h3>${p.name}</h3>
            <p>Giá: ${p.price}</p>
        </div>
    `).join('');

    error.style.display = filtered.length === 0 ? 'block' : 'none';
}

// --- BÀI TẬP 2: VALIDATE FORM ---
function handleRegister(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const pass = document.getElementById('pass').value;
    const agree = document.getElementById('agree').checked;
    
    // Regex: ít nhất 8 ký tự, 1 hoa, 1 thường, 1 số
    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!passRegex.test(pass)) {
        alert("Mật khẩu phải từ 8 ký tự, có chữ hoa, thường và số!");
        return;
    }
    if (!agree) {
        alert("Vui lòng đồng ý với điều khoản!");
        return;
    }

    // Lưu LocalStorage (Dữ liệu cục bộ)
    localStorage.setItem('userData', JSON.stringify({ email }));
    alert("Đăng ký thành công! Dữ liệu đã lưu vào LocalStorage.");
}

// --- BÀI TẬP 3: COUNTDOWN TIMER ---
function startTimer() {
    let duration = 600; // 10 phút tính bằng giây
    const timerDisplay = document.getElementById('timer');
    
    const interval = setInterval(() => {
        let minutes = Math.floor(duration / 60);
        let seconds = duration % 60;

        timerDisplay.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

        if (duration < 60) timerDisplay.classList.add('warning');
        
        if (--duration < 0) {
            clearInterval(interval); // Tránh Memory Leak
            alert("Hết thời gian!");
        }
    }, 1000);
}