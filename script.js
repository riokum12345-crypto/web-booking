// Menu Data
const menuData = [
    // Appetizers
    {
        id: 1,
        name: 'Gỏi Cuốn Tôm',
        category: 'appetizers',
        description: 'Cuốn tươi nhân tôm, thịt heo với rau thơm',
        price: 45000,
        emoji: '🥒'
    },
    {
        id: 2,
        name: 'Nước Mắm Chua',
        category: 'appetizers',
        description: 'Nước mắm chua ngon lạ miệng với ớt cay',
        price: 35000,
        emoji: '🌶️'
    },
    {
        id: 3,
        name: 'Nem Rán',
        category: 'appetizers',
        description: 'Nem rán giòn, được chiên vàng đến phẩy',
        price: 55000,
        emoji: '🍟'
    },

    // Main Courses
    {
        id: 4,
        name: 'Cơm Tấm Sườn Nước Mắm',
        category: 'main',
        description: 'Cơm tấm nóng với sườn nướng thơm, trứng ốp, kèm nước mắm chua',
        price: 85000,
        emoji: '🍚'
    },
    {
        id: 5,
        name: 'Mỳ Xào Hải Sản',
        category: 'main',
        description: 'Mỳ xào với tôm, mực, sò huyết và rau cải',
        price: 95000,
        emoji: '🍜'
    },
    {
        id: 6,
        name: 'Bún Chả Cua',
        category: 'main',
        description: 'Bún tươi kèm cua nướng, thịt nướng và canh',
        price: 75000,
        emoji: '🍛'
    },
    {
        id: 7,
        name: 'Lẩu Thái Cay',
        category: 'main',
        description: 'Lẩu Thái nước dùng cay đậm đà với hải sản tươi',
        price: 250000,
        emoji: '🍲'
    },
    {
        id: 8,
        name: 'Cá Nướng Muối Ớt',
        category: 'main',
        description: 'Cá tươi nướng với muối ớt thơm ngon',
        price: 120000,
        emoji: '🐟'
    },

    // Desserts
    {
        id: 9,
        name: 'Chè Ba Màu',
        category: 'desserts',
        description: 'Chè đậu xanh, đậu đỏ và dừa tươi mát lạnh',
        price: 25000,
        emoji: '🍮'
    },
    {
        id: 10,
        name: 'Bánh Flan',
        category: 'desserts',
        description: 'Bánh flan mềm mịn với vị caramel đặc trưng',
        price: 30000,
        emoji: '🍰'
    },
    {
        id: 11,
        name: 'Kem Sầu Riêng',
        category: 'desserts',
        description: 'Kem sầu riêng thơm ngon từ sầu riêng tươi',
        price: 40000,
        emoji: '🍦'
    },
    {
        id: 12,
        name: 'Chè Trôi Nước',
        category: 'desserts',
        description: 'Chè trôi nước với chè xanh, dừa tươi',
        price: 20000,
        emoji: '🍯'
    },

    // Drinks
    {
        id: 13,
        name: 'Nước Chanh Tươi',
        category: 'drinks',
        description: 'Nước chanh tươi nguyên chất với mật ong',
        price: 15000,
        emoji: '🍋'
    },
    {
        id: 14,
        name: 'Nước Dâu Tây',
        category: 'drinks',
        description: 'Nước dâu tây tươi với sữa đặc',
        price: 18000,
        emoji: '🍓'
    },
    {
        id: 15,
        name: 'Cà Phê Đen Đá',
        category: 'drinks',
        description: 'Cà phê đen đá thơm đậm ngon lạ',
        price: 12000,
        emoji: '☕'
    },
    {
        id: 16,
        name: 'Nước Cam Tươi',
        category: 'drinks',
        description: 'Nước cam tươi vắt từ cam ngon',
        price: 16000,
        emoji: '🍊'
    }
];

let currentFilter = 'all';

// Initialize Menu
document.addEventListener('DOMContentLoaded', function () {
    loadMenu('all');

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', function () {
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            navMenu.classList.remove('active');
        });
    });

    // Set minimum date to today
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
});

// Load Menu Items
function loadMenu(category) {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = '';

    let filteredItems;
    if (category === 'all') {
        filteredItems = menuData;
    } else {
        filteredItems = menuData.filter(item => item.category === category);
    }

    filteredItems.forEach(item => {
        const menuItem = createMenuElement(item);
        menuGrid.appendChild(menuItem);
    });
}

// Create Menu Element
function createMenuElement(item) {
    const div = document.createElement('div');
    div.className = 'menu-item';
    div.innerHTML = `
        <div class="menu-item-image">${item.emoji}</div>
        <div class="menu-item-content">
            <div class="menu-item-category">${getCategoryName(item.category)}</div>
            <h3 class="menu-item-name">${item.name}</h3>
            <p class="menu-item-description">${item.description}</p>
            <div class="menu-item-price">₫ ${formatPrice(item.price)}</div>
        </div>
    `;
    return div;
}

// Get Category Name
function getCategoryName(category) {
    const names = {
        'appetizers': 'Khai Vị',
        'main': 'Món Chính',
        'desserts': 'Tráng Miệng',
        'drinks': 'Đồ Uống'
    };
    return names[category] || category;
}

// Format Price
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// Filter Menu
function filterMenu(category) {
    currentFilter = category;
    loadMenu(category);

    // Update active button
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// Scroll to Section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Submit Booking Form
function submitBooking(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const guests = document.getElementById('guests').value;
    const table = document.getElementById('table').value;
    const message = document.getElementById('message').value;

    // Validate phone
    if (!/^[0-9\s\-\+\(\)]{10,}$/.test(phone)) {
        showMessage('Vui lòng nhập số điện thoại hợp lệ!', 'error');
        return;
    }

    // Create booking object
    const booking = {
        name: name,
        phone: phone,
        date: date,
        time: time,
        guests: guests,
        table: table,
        message: message,
        bookingTime: new Date().toLocaleString('vi-VN')
    };

    // Save to localStorage
    let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));

    // Show success message
    showMessage(
        `✓ Cảm ơn ${name}! Đặt bàn của bạn đã được xác nhận cho ngày ${formatDate(date)} lúc ${time}. Chúng tôi sẽ liên hệ bạn sớm.`,
        'success'
    );

    // Reset form
    document.querySelector('.booking-form').reset();

    // Log booking
    console.log('Booking:', booking);
}

// Show Message
function showMessage(text, type) {
    const messageDiv = document.getElementById('bookingMessage');
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;

    // Auto hide after 5 seconds
    setTimeout(() => {
        messageDiv.className = 'message';
    }, 5000);
}

// Format Date
function formatDate(dateString) {
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('vi-VN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe menu items and other elements
setTimeout(() => {
    document.querySelectorAll('.menu-item, .feature-item, .contact-item').forEach(el => {
        observer.observe(el);
    });
}, 500);
