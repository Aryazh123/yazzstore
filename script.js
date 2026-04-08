// ============================================
// GLOBAL STATE
// ============================================
let orderData = {
    game: '',
    userId: '',
    zoneId: '',
    product: '',
    price: 0,
    paymentMethod: 'gopay'
};

let currentGame = 'home'; // Track current page

// ============================================
// DATA PRODUK GAME (SUPER LENGKAP & SULTAN)
// ============================================
const gameProducts = {
    ml: {
        name: 'Mobile Legends',
        diamonds: [
            { name: '3 DM', price: 1000, icon: 'fas fa-gem' },
            { name: '5 DM', price: 1500, icon: 'fas fa-gem' },
            { name: '12 DM', price: 3500, icon: 'fas fa-gem' },
            { name: '28 DM', price: 8000, icon: 'fas fa-gem' },
            { name: '44 DM', price: 12000, icon: 'fas fa-gem' },
            { name: '59 DM', price: 16000, icon: 'fas fa-gem' },
            { name: '85 DM', price: 23000, icon: 'fas fa-gem' },
            { name: '170 DM', price: 45000, icon: 'fas fa-gem', badge: 'HOT' },
            { name: '240 DM', price: 65000, icon: 'fas fa-gem' },
            { name: '296 DM', price: 79000, icon: 'fas fa-gem', popular: true },
            { name: '408 DM', price: 110000, icon: 'fas fa-gem' },
            { name: '568 DM', price: 150000, icon: 'fas fa-gem' },
            { name: '878 DM', price: 230000, icon: 'fas fa-gem' },
            { name: '2010 DM', price: 500000, icon: 'fas fa-gem', badge: 'SULTAN' },
            { name: '4830 DM', price: 1200000, icon: 'fas fa-gem', badge: 'SULTAN' },
            { name: 'Weekly Diamond Pass', price: 27000, icon: 'fas fa-ticket-alt', badge: 'HOT' },
            { name: 'Twilight Pass', price: 135000, icon: 'fas fa-star' },
            { name: 'Starlight Member', price: 149000, icon: 'fas fa-crown', popular: true }
        ]
    },
    ff: {
        name: 'Free Fire',
        diamonds: [
            { name: '5 DM', price: 1000, icon: 'fas fa-gem' },
            { name: '12 DM', price: 2000, icon: 'fas fa-gem' },
            { name: '50 DM', price: 8000, icon: 'fas fa-gem' },
            { name: '70 DM', price: 10000, icon: 'fas fa-gem' },
            { name: '140 DM', price: 20000, icon: 'fas fa-gem' },
            { name: '355 DM', price: 50000, icon: 'fas fa-gem', badge: 'HOT' },
            { name: '720 DM', price: 100000, icon: 'fas fa-gem', popular: true },
            { name: '1450 DM', price: 200000, icon: 'fas fa-gem' },
            { name: '2180 DM', price: 300000, icon: 'fas fa-gem' },
            { name: '3640 DM', price: 500000, icon: 'fas fa-gem', badge: 'SULTAN' },
            { name: '7290 DM', price: 1000000, icon: 'fas fa-gem', badge: 'SULTAN' },
            { name: 'Member Mingguan', price: 28000, icon: 'fas fa-crown', badge: 'HOT' },
            { name: 'Member Bulanan', price: 85000, icon: 'fas fa-crown' },
            { name: 'Booyah Pass Premium', price: 45000, icon: 'fas fa-star' }
        ]
    },
    pubg: {
        name: 'PUBG Mobile',
        diamonds: [ 
            { name: '30 UC', price: 7000, icon: 'fas fa-coins' },
            { name: '60 UC', price: 14000, icon: 'fas fa-coins' },
            { name: '325 UC', price: 70000, icon: 'fas fa-coins', badge: 'HOT' },
            { name: '660 UC', price: 140000, icon: 'fas fa-coins', popular: true },
            { name: '1800 UC', price: 350000, icon: 'fas fa-coins' },
            { name: '3850 UC', price: 700000, icon: 'fas fa-coins' },
            { name: '8100 UC', price: 1400000, icon: 'fas fa-coins', badge: 'SULTAN' },
            { name: 'Royale Pass Upgrade', price: 150000, icon: 'fas fa-fighter-jet', badge: 'HOT' },
            { name: 'Elite Pass Plus', price: 350000, icon: 'fas fa-fighter-jet', popular: true }
        ]
    },
    genshin: {
        name: 'Genshin Impact',
        diamonds: [
            { name: '60 Crystals', price: 16000, icon: 'fas fa-star' },
            { name: '330 Crystals', price: 79000, icon: 'fas fa-star' },
            { name: '980 Crystals', price: 249000, icon: 'fas fa-star', badge: 'HOT' },
            { name: '1980 Crystals', price: 479000, icon: 'fas fa-star' },
            { name: '3280 Crystals', price: 799000, icon: 'fas fa-star', popular: true },
            { name: '6480 Crystals', price: 1599000, icon: 'fas fa-star', badge: 'SULTAN' },
            { name: 'Welkin Moon', price: 79000, icon: 'fas fa-moon', badge: 'HOT' },
            { name: 'Gnostic Hymn (BP)', price: 159000, icon: 'fas fa-scroll', popular: true }
        ]
    },
    hok: {
        name: 'Honor of Kings',
        diamonds: [
            { name: '16 Tokens', price: 3500, icon: 'fas fa-coins' },
            { name: '80 Tokens', price: 15000, icon: 'fas fa-coins' },
            { name: '240 Tokens', price: 45000, icon: 'fas fa-coins', badge: 'HOT' },
            { name: '400 Tokens', price: 75000, icon: 'fas fa-coins' },
            { name: '560 Tokens', price: 105000, icon: 'fas fa-coins' },
            { name: '800 Tokens', price: 150000, icon: 'fas fa-coins', popular: true },
            { name: '1200 Tokens', price: 225000, icon: 'fas fa-coins' },
            { name: '2400 Tokens', price: 450000, icon: 'fas fa-coins' },
            { name: '4000 Tokens', price: 750000, icon: 'fas fa-coins' },
            { name: '8000 Tokens', price: 1500000, icon: 'fas fa-coins', badge: 'SULTAN' },
            { name: 'Weekly Card', price: 15000, icon: 'fas fa-id-card', badge: 'HOT' },
            { name: 'Weekly Card Plus', price: 45000, icon: 'fas fa-id-badge', popular: true }
        ]
    },
    aov: {
        name: 'Arena of Valor',
        diamonds: [
            { name: '40 Vouchers', price: 10000, icon: 'fas fa-ticket-alt' },
            { name: '90 Vouchers', price: 20000, icon: 'fas fa-ticket-alt' },
            { name: '230 Vouchers', price: 50000, icon: 'fas fa-ticket-alt', badge: 'HOT' },
            { name: '470 Vouchers', price: 100000, icon: 'fas fa-ticket-alt' },
            { name: '950 Vouchers', price: 200000, icon: 'fas fa-ticket-alt', popular: true },
            { name: '1430 Vouchers', price: 300000, icon: 'fas fa-ticket-alt' },
            { name: '2390 Vouchers', price: 500000, icon: 'fas fa-ticket-alt' },
            { name: '4790 Vouchers', price: 1000000, icon: 'fas fa-ticket-alt', badge: 'SULTAN' },
            { name: 'Xeniel Codex', price: 150000, icon: 'fas fa-book-open', badge: 'HOT' }
        ]
    },
    valo: {
        name: 'Valorant',
        diamonds: [
            { name: '125 VP', price: 15000, icon: 'fas fa-vihara' },
            { name: '420 VP', price: 50000, icon: 'fas fa-vihara' },
            { name: '700 VP', price: 80000, icon: 'fas fa-vihara', badge: 'HOT' },
            { name: '1375 VP', price: 150000, icon: 'fas fa-vihara' },
            { name: '2400 VP', price: 250000, icon: 'fas fa-vihara', popular: true },
            { name: '3400 VP', price: 350000, icon: 'fas fa-vihara' },
            { name: '4000 VP', price: 400000, icon: 'fas fa-vihara' },
            { name: '8150 VP', price: 800000, icon: 'fas fa-vihara', badge: 'SULTAN' },
            { name: '9500 VP', price: 950000, icon: 'fas fa-vihara', badge: 'SULTAN' }
        ]
    },
    bs: {
        name: 'Blood Strike',
        diamonds: [
            { name: '100 Gold', price: 15000, icon: 'fas fa-coins' },
            { name: '300 Gold', price: 45000, icon: 'fas fa-coins' },
            { name: '500 Gold', price: 75000, icon: 'fas fa-coins', badge: 'HOT' },
            { name: '1000 Gold', price: 150000, icon: 'fas fa-coins' },
            { name: '2000 Gold', price: 300000, icon: 'fas fa-coins', popular: true },
            { name: '5000 Gold', price: 750000, icon: 'fas fa-coins' },
            { name: '10000 Gold', price: 1500000, icon: 'fas fa-coins', badge: 'SULTAN' },
            { name: 'Strike Pass', price: 75000, icon: 'fas fa-star', badge: 'HOT' },
            { name: 'Strike Pass Elite', price: 150000, icon: 'fas fa-crown' }
        ]
    },
    codm: {
        name: 'Call of Duty Mobile',
        diamonds: [
            { name: '31 CP', price: 5000, icon: 'fas fa-crosshairs' },
            { name: '62 CP', price: 10000, icon: 'fas fa-crosshairs' },
            { name: '316 CP', price: 50000, icon: 'fas fa-crosshairs', badge: 'HOT' },
            { name: '631 CP', price: 100000, icon: 'fas fa-crosshairs' },
            { name: '1373 CP', price: 200000, icon: 'fas fa-crosshairs', popular: true },
            { name: '2059 CP', price: 300000, icon: 'fas fa-crosshairs' },
            { name: '3564 CP', price: 500000, icon: 'fas fa-crosshairs' },
            { name: '5618 CP', price: 800000, icon: 'fas fa-crosshairs', badge: 'SULTAN' },
            { name: '10800 CP', price: 1500000, icon: 'fas fa-crosshairs', badge: 'SULTAN' },
            { name: 'Premium Pass', price: 65000, icon: 'fas fa-shield-alt', badge: 'HOT' }
        ]
    },
    df: {
        name: 'Garena Delta Force',
        diamonds: [
            { name: '100 DF Points', price: 15000, icon: 'fas fa-fighter-jet' },
            { name: '310 DF Points', price: 45000, icon: 'fas fa-fighter-jet' },
            { name: '520 DF Points', price: 75000, icon: 'fas fa-fighter-jet', badge: 'HOT' },
            { name: '1060 DF Points', price: 150000, icon: 'fas fa-fighter-jet' },
            { name: '2180 DF Points', price: 300000, icon: 'fas fa-fighter-jet', popular: true },
            { name: '5600 DF Points', price: 750000, icon: 'fas fa-fighter-jet' },
            { name: '10000 DF Points', price: 1400000, icon: 'fas fa-fighter-jet', badge: 'SULTAN' }
        ]
    },
    hsr: {
        name: 'Honkai Star Rail',
        diamonds: [
            { name: '60 O. Shards', price: 16000, icon: 'fas fa-meteor' },
            { name: '330 O. Shards', price: 79000, icon: 'fas fa-meteor' },
            { name: '980 O. Shards', price: 249000, icon: 'fas fa-meteor', badge: 'HOT' },
            { name: '1980 O. Shards', price: 479000, icon: 'fas fa-meteor' },
            { name: '3280 O. Shards', price: 799000, icon: 'fas fa-meteor', popular: true },
            { name: '6480 O. Shards', price: 1599000, icon: 'fas fa-meteor', badge: 'SULTAN' },
            { name: 'Express Supply Pass', price: 79000, icon: 'fas fa-train', badge: 'HOT' },
            { name: 'Nameless Glory', price: 159000, icon: 'fas fa-scroll', popular: true }
        ]
    },
    fcm: {
        name: 'FC Mobile',
        diamonds: [
            { name: '100 FC Points', price: 15000, icon: 'fas fa-futbol' },
            { name: '500 FC Points', price: 75000, icon: 'fas fa-futbol' },
            { name: '1050 FC Points', price: 150000, icon: 'fas fa-futbol', badge: 'HOT' },
            { name: '2200 FC Points', price: 300000, icon: 'fas fa-futbol' },
            { name: '5750 FC Points', price: 750000, icon: 'fas fa-futbol', popular: true },
            { name: '12000 FC Points', price: 1500000, icon: 'fas fa-futbol', badge: 'SULTAN' },
            { name: 'Star Pass', price: 150000, icon: 'fas fa-trophy', badge: 'HOT' },
            { name: 'Premium Star Pass', price: 300000, icon: 'fas fa-crown' }
        ]
    }
};

// ============================================
// PAGE NAVIGATION & DYNAMIC LOAD
// ============================================
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('current-page');
        page.style.display = 'none'; 
    });
    
    let targetPage = document.getElementById(pageId);
    if(targetPage) {
        targetPage.classList.add('current-page');
        targetPage.style.display = 'block'; 
    }
    
    let footer = document.getElementById('mainFooter');
    if (footer) {
        footer.style.display = (pageId === 'homePage') ? 'block' : 'none';
    }
    
    // Sembunyikan tombol lanjut bayar saat pindah halaman
    let btnLanjut = document.getElementById('btnLanjutBayar');
    if(btnLanjut) btnLanjut.style.display = 'none';
    
    window.scrollTo(0, 0);
}

function showHome() {
    currentGame = 'home';
    showPage('homePage');
}

function showGame(gameId) {
    currentGame = gameId;
    orderData.game = gameId;
    showPage('gameDetailPage'); 
    loadGameProducts(gameId);
}

function showCurrentGame() {
    if (currentGame === 'home') {
        showHome();
    } else {
        showGame(currentGame);
    }
}

function showSuccess() {
    showPage('successPage');
}

// ============================================
// LOAD GAME PRODUCTS DYNAMICALLY
// ============================================
function loadGameProducts(gameId) {
    const game = gameProducts[gameId];
    if (!game) return;
    
    document.getElementById('dynamicGameTitle').textContent = game.name;
    
    const label1 = document.getElementById('labelInput1');
    const label2 = document.getElementById('labelInput2');
    const group2 = document.getElementById('groupInput2');
    
    document.getElementById('dynamicInput1').value = '';
    document.getElementById('dynamicInput2').value = '';

    if(gameId === 'ml' || gameId === 'hok') {
        label1.textContent = 'User ID';
        label2.textContent = 'Zone ID';
        group2.style.display = 'block';
    } else if (gameId === 'genshin' || gameId === 'hsr') {
        label1.textContent = 'UID';
        label2.textContent = 'Server (Contoh: Asia)';
        group2.style.display = 'block';
    } else {
        label1.textContent = 'Player ID';
        group2.style.display = 'none'; 
    }

    const primaryGrid = document.getElementById('dynamicPrimaryGrid');
    let primaryProducts = game.diamonds || game.uc || game.crystals || game.vp || game.gold || game.cp || game.points || game.shards;
    
    if (primaryProducts) {
        primaryGrid.innerHTML = primaryProducts.map(product => createProductCard(product, gameId)).join('');
    }

    const wdpSection = document.getElementById('wdpSection');
    const secondaryGrid = document.getElementById('dynamicSecondaryGrid');
    
    if (game.wdp) {
        wdpSection.style.display = 'block';
        secondaryGrid.innerHTML = game.wdp.map(product => createProductCard(product, gameId)).join('');
    } else {
        wdpSection.style.display = 'none';
    }
}

function createProductCard(product, gameId) {
    let badgeHTML = '';
    if (product.badge) {
        badgeHTML = `<span class="product-badge badge-hot">${product.badge}</span>`;
    } else if (product.popular) {
        badgeHTML = `<span class="product-badge badge-popular">POPULAR</span>`;
    }

    return `
        <div class="product-card" data-product="${product.name}" data-price="${product.price}" onclick="pilihProduk('${product.name}', ${product.price}, this)">
            <i class="fas fa-check-circle check-icon"></i>
            ${badgeHTML}
            <div class="product-icon">
                <i class="${product.icon}"></i>
            </div>
            <div class="product-details">
                <div class="product-name">${product.name}</div>
                <div class="product-price">Rp ${product.price.toLocaleString('id-ID')}</div>
            </div>
        </div>
    `;
}

// ==========================================
// FITUR PEMBAYARAN & CHECKOUT
// ==========================================
window.pilihProduk = function(namaProduk, harga, elemenCard) {
    orderData.product = namaProduk;
    orderData.price = harga;

    // 1. Bersihkan semua kartu dari efek "terpilih"
    let semuaKartu = document.querySelectorAll('.product-card');
    semuaKartu.forEach(kartu => {
        kartu.classList.remove('selected'); // Menghapus class animasi
        // Hapus style bawaan (berjaga-jaga jika ada sisa kode lama)
        kartu.style.border = ''; 
        kartu.style.background = '';
    });

    // 2. Tambahkan class animasi ke kartu yang baru saja diklik
    if(elemenCard) {
        elemenCard.classList.add('selected'); // Ini akan memicu centang memantul & kartu menyala!
    }

    tampilkanTombolLanjut();
};

function tampilkanTombolLanjut() {
    let btn = document.getElementById('btnLanjutBayar');
    
    if (!btn) {
        btn = document.createElement('button');
        btn.id = 'btnLanjutBayar';
        btn.innerHTML = 'Lanjut Pembayaran <i class="fas fa-arrow-right"></i>';
        
        btn.style.cssText = `
            position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%);
            background: #6C5CE7; color: white; padding: 15px 30px;
            border: none; border-radius: 30px; font-size: 16px; font-weight: bold;
            cursor: pointer; box-shadow: 0 10px 20px rgba(108, 92, 231, 0.4);
            z-index: 9999; transition: 0.3s;
        `;
        
        btn.onclick = prosesKeHalamanPembayaran;
        document.body.appendChild(btn);
    }
    
    btn.style.display = 'block'; 
}

window.prosesKeHalamanPembayaran = function() {
    let input1 = document.getElementById('dynamicInput1');
    let input2 = document.getElementById('dynamicInput2');

    if (input1) orderData.userId = input1.value;
    if (input2) orderData.zoneId = input2.value;

    if (!orderData.userId || orderData.userId.trim() === "") {
        Swal.fire('Oops!', 'Silakan isi User ID atau Data Akun Anda terlebih dahulu!', 'warning');
        return;
    }

    document.querySelectorAll('.page, .game-page').forEach(page => {
        page.style.display = 'none';
        page.classList.remove('current-page');
    });

    document.getElementById('paymentPage').style.display = 'block';
    document.getElementById('paymentPage').classList.add('current-page');

    let btnLanjut = document.getElementById('btnLanjutBayar');
    if(btnLanjut) btnLanjut.style.display = 'none';

    let namaGameAsli = gameProducts[currentGame] ? gameProducts[currentGame].name : currentGame.toUpperCase();
    document.getElementById('paymentGame').innerText = namaGameAsli;
    document.getElementById('paymentUserId').innerText = orderData.userId;
    document.getElementById('paymentZoneId').innerText = orderData.zoneId || '-';
    document.getElementById('paymentProduct').innerText = orderData.product;
    document.getElementById('paymentTotal').innerText = 'Rp ' + orderData.price.toLocaleString('id-ID');
    
    // Set default payment
    orderData.paymentMethod = 'gopay';
    let gopayRadio = document.querySelector('input[name="payment"][value="gopay"]');
    if(gopayRadio) gopayRadio.checked = true;
    updatePaymentInstructions('gopay');
};

const paymentInstructions = {
    gopay: { title: 'Cara Bayar via GoPay', steps: ['Buka aplikasi Gojek/GoPay di smartphone Anda', 'Pastikan saldo GoPay Anda mencukupi', 'Pindai QR code yang muncul di layar', 'Konfirmasi pembayaran dengan PIN Gojek', 'Transaksi berhasil! Simpan bukti pembayaran'] },
    ovo: { title: 'Cara Bayar via OVO', steps: ['Buka aplikasi OVO di smartphone Anda','Pastikan saldo OVO Cash mencukupi','Pindai QR code yang muncul di layar','Konfirmasi pembayaran dengan PIN OVO','Transaksi berhasil! Simpan bukti pembayaran'] },
    dana: { title: 'Cara Bayar via DANA', steps: ['Buka aplikasi DANA di smartphone Anda','Pastikan saldo DANA Anda mencukupi','Pindai QR code yang muncul di layar','Masukkan PIN DANA Anda','Transaksi berhasil! Simpan bukti pembayaran'] },
    qris: { title: 'Cara Bayar via QRIS', steps: ['Pastikan Anda sudah install aplikasi e-wallet (GoPay, OVO, DANA, ShopeePay, dll)','Pindai QR code QRIS yang muncul di layar','Pilih metode e-wallet yang ingin digunakan','Konfirmasi pembayaran','Transaksi berhasil! Simpan bukti pembayaran'] },
    bca: { title: 'Cara Bayar via BCA Virtual Account', steps: ['Masuk ke aplikasi BCA Mobile atau KlikBCA','Pilih menu "Transfer" > "Virtual Account Billing"','Masukkan nomor Virtual Account: 1234567890','Masukkan jumlah pembayaran sesuai nominal pesanan','Konfirmasi dengan PIN BCA','Transaksi berhasil! Simpan bukti pembayaran'] },
    mandiri: { title: 'Cara Bayar via Mandiri Virtual Account', steps: ['Masuk ke aplikasi Mandiri Online','Pilih menu "Pembayaran" > "Virtual Account"','Masukkan nomor Virtual Account: 1234567890123','Masukkan jumlah pembayaran sesuai nominal pesanan','Konfirmasi dengan PIN Mandiri','Transaksi berhasil! Simpan bukti pembayaran'] },
    bni: { title: 'Cara Bayar via BNI Virtual Account', steps: ['Masuk ke aplikasi BNI Mobile Banking','Pilih menu "Transfer" > "Virtual Account"','Masukkan nomor Virtual Account: 1234567890','Masukkan jumlah pembayaran sesuai nominal pesanan','Konfirmasi dengan PIN BNI','Transaksi berhasil! Simpan bukti pembayaran'] },
    bri: { title: 'Cara Bayar via BRI Virtual Account', steps: ['Masuk ke aplikasi BRImo','Pilih menu "Transfer" > "Virtual Account"','Masukkan nomor Virtual Account: 1234567890123','Masukkan jumlah pembayaran sesuai nominal pesanan','Konfirmasi dengan PIN BRI','Transaksi berhasil! Simpan bukti pembayaran'] },
    alfamart: { title: 'Cara Bayar via Alfamart', steps: ['Kunjungi Alfamart terdekat','Sampaikan kepada kasir ingin melakukan pembayaran online','Berikan kode pembayaran: YAZZ123456','Kasir akan menginput kode dan jumlah pembayaran','Lakukan pembayaran sesuai nominal','Simpan struk sebagai bukti pembayaran'] },
    indomaret: { title: 'Cara Bayar via Indomaret', steps: ['Kunjungi Indomaret terdekat','Sampaikan kepada kasir ingin melakukan pembayaran store code','Berikan kode pembayaran: YAZZ123456','Kasir akan menginput kode dan jumlah pembayaran','Lakukan pembayaran sesuai nominal','Simpan struk sebagai bukti pembayaran'] }
};

function updatePaymentInstructions(method) {
    const instructionData = paymentInstructions[method];
    const instructionContent = document.getElementById('instructionContent');
    if(!instructionContent || !instructionData) return;
    
    const stepsHTML = instructionData.steps.map(step => `<li>${step}</li>`).join('');
    
    instructionContent.innerHTML = `
        <h4><i class="fas fa-credit-card"></i> ${instructionData.title}</h4>
        <ol>${stepsHTML}</ol>
        <div class="payment-note">
            <i class="fas fa-clock"></i>
            Pembayaran diproses 1-5 menit setelah konfirmasi
        </div>
    `;
}

document.addEventListener('change', function(e) {
    if (e.target.matches('input[name="payment"]')) {
        orderData.paymentMethod = e.target.value;
        updatePaymentInstructions(e.target.value);
    }
});

window.confirmPayment = function() {
    let selectedPayment = document.querySelector('input[name="payment"]:checked');
    if (!selectedPayment) {
        Swal.fire('Oops', 'Pilih metode pembayaran terlebih dahulu!', 'warning');
        return;
    }
    orderData.paymentMethod = selectedPayment.value;

    Swal.fire({
        title: 'Memproses Pembayaran...',
        text: 'Mohon tunggu sebentar...',
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading();
        }
    });

    setTimeout(() => {
        Swal.close(); 
        
        document.getElementById('paymentPage').style.display = 'none';
        document.getElementById('successPage').style.display = 'block';

        let acakINV = Math.floor(Math.random() * 1000000); 
        let namaGameAsli = gameProducts[currentGame] ? gameProducts[currentGame].name : currentGame.toUpperCase();
        let invoiceId = 'INV-YZ' + acakINV;

        document.getElementById('orderNumber').innerText = invoiceId;
        document.getElementById('successGame').innerText = namaGameAsli;
        document.getElementById('successProduct').innerText = orderData.product;
        document.getElementById('successTotal').innerText = 'Rp ' + orderData.price.toLocaleString('id-ID');
        
        const methodNames = {
            gopay: 'GoPay', ovo: 'OVO', dana: 'DANA', qris: 'QRIS',
            bca: 'BCA VA', mandiri: 'Mandiri VA', bni: 'BNI VA', bri: 'BRI VA',
            alfamart: 'Alfamart', indomaret: 'Indomaret'
        };
        let namaMetode = methodNames[orderData.paymentMethod] || orderData.paymentMethod.toUpperCase();
        document.getElementById('successPayment').innerText = namaMetode;

        // --- MULAI KODE SIMPAN RIWAYAT ---
        let tanggal = new Date().toLocaleString('id-ID');
        let riwayat = JSON.parse(localStorage.getItem('riwayatPesanan')) || [];
        riwayat.push({
            orderId: invoiceId,
            tanggal: tanggal,
            game: namaGameAsli,
            item: orderData.product,
            total: orderData.price,
            metode: namaMetode
        });
        localStorage.setItem('riwayatPesanan', JSON.stringify(riwayat));
        // --- SELESAI KODE SIMPAN RIWAYAT ---
        
    }, 1500); 
};

// ============================================
// HOME PAGE & GENERAL LISTENERS
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.game-card[data-game]').forEach(card => {
        card.addEventListener('click', function() {
            const gameId = this.dataset.game;
            showGame(gameId);
        });
    });
    
    showHome();
    initCommonListeners();
});

function initCommonListeners() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    if (mobileMenuBtn) {
        mobileMenuBtn.onclick = function() {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        };
    }
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.onclick = function(e) {
            e.preventDefault();
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        };
    });
    
    document.querySelectorAll('.form-group input').forEach(input => {
        input.onfocus = () => input.parentElement.classList.add('focused');
        input.onblur = () => input.parentElement.classList.remove('focused');
    });
    
    window.contactCS = function() {
        window.open('https://wa.me/6285223892873?text=Halo YazzStore, saya butuh bantuan.', '_blank');
    };
}

// ============================================
// FITUR PENCARIAN GAME
// ============================================
window.cariGame = function() {
    let input = document.getElementById('searchGame').value.toLowerCase();
    let gameCards = document.querySelectorAll('.game-card');

    gameCards.forEach(card => {
        let gameName = card.querySelector('h3').innerText.toLowerCase();
        if (gameName.includes(input)) {
            card.style.display = "flex"; 
        } else {
            card.style.display = "none";
        }
    });
};

// ============================================
// SISTEM LOGIN & REGISTRASI (LOCALSTORAGE)
// ============================================
window.openLoginModal = function() {
    document.getElementById('loginModal').style.display = 'flex';
};

window.openRegisterModal = function() {
    document.getElementById('registerModal').style.display = 'flex';
};

window.closeModal = function(modalId) {
    document.getElementById(modalId).style.display = 'none';
};

window.switchModal = function(closeId, openId) {
    window.closeModal(closeId);
    if(openId === 'loginModal') window.openLoginModal();
    if(openId === 'registerModal') window.openRegisterModal();
};

window.handleRegister = function(e) {
    e.preventDefault(); 
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;

    let users = JSON.parse(localStorage.getItem('yazzStoreUsers')) || [];
    let userExists = users.find(u => u.email === email);
    
    if(userExists) {
        alert("Email ini sudah terdaftar! Silakan langsung Masuk.");
        return;
    }

    users.push({ name: name, email: email, password: password });
    localStorage.setItem('yazzStoreUsers', JSON.stringify(users));

    alert("Pendaftaran berhasil! Silakan Masuk menggunakan akun Anda.");
    document.getElementById('registerForm').reset();
    window.switchModal('registerModal', 'loginModal');
};

window.handleLogin = function(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    let users = JSON.parse(localStorage.getItem('yazzStoreUsers')) || [];
    let validUser = users.find(u => u.email === email && u.password === password);

    if(validUser) {
        Swal.fire({
            title: `Selamat datang, ${validUser.name}!`,
            icon: 'success',
            timer: 1500,
            showConfirmButton: false
        });
        localStorage.setItem('loggedInUser', JSON.stringify(validUser));
        window.closeModal('loginModal');
        updateHeaderUI(validUser);
    } else {
        Swal.fire('Error', "Email atau password salah! Coba lagi.", 'error');
    }
};

window.handleLogout = function() {
    Swal.fire({
        title: 'Yakin ingin keluar?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ff4757',
        cancelButtonColor: '#6C5CE7',
        confirmButtonText: 'Ya, Keluar!'
    }).then((result) => {
        if (result.isConfirmed) {
            localStorage.removeItem('loggedInUser');
            location.reload(); 
        }
    })
};

function updateHeaderUI(user) {
    const headerActions = document.querySelector('.header-actions');
    if(headerActions) {
        headerActions.innerHTML = `
            <div style="display: flex; align-items: center; gap: 15px; color: white; font-weight: bold;">
                <span><i class="fas fa-user-circle"></i> Halo, ${user.name}</span>
                <button onclick="handleLogout()" style="background: #ff4757; color: white; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer;">Keluar</button>
            </div>
        `;
    }
}

window.addEventListener('DOMContentLoaded', () => {
    let currentUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if(currentUser) updateHeaderUI(currentUser);
});


// === FUNGSI 3: LIHAT RIWAYAT DARI MENU BAWAH ===
window.lihatRiwayat = function() {
    let riwayat = JSON.parse(localStorage.getItem('riwayatPesanan')) || [];
    if (riwayat.length === 0) {
        Swal.fire('Kosong', 'Belum ada transaksi.', 'info');
        return;
    }
    let terakhir = riwayat[riwayat.length - 1];
    Swal.fire({
        title: 'Transaksi Terakhir',
        html: `<div style="text-align:left; font-size:14px; padding:10px; background:#f8f9fa; border-radius:8px; border: 1px dashed #6C5CE7;">
                <p><strong>No:</strong> ${terakhir.orderId}</p>
                <p><strong>Tanggal:</strong> ${terakhir.tanggal}</p>
                <p><strong>Game:</strong> ${terakhir.game.toUpperCase()}</p>
                <p><strong>Item:</strong> ${terakhir.item}</p>
                <p><strong>Total:</strong> Rp ${terakhir.total.toLocaleString('id-ID')}</p>
               </div>`,
        icon: 'success'
    });
};