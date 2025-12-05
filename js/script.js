/// Initial welcome message prompt
welcomeMessage();

/// Function to display welcome message
function welcomeMessage() {
    /// Prompt user for their name
    let userResponse = prompt("Welcome to Our MyWebsite! Input your name:");

    /// If user cancels or inputs empty string, default to "Guest"
    if (userResponse === null || userResponse.trim() === "") {
        userResponse = "Guest";
    }

    /// Display personalized welcome message on the webpage
    document.getElementById("welcome-speech").innerHTML = "Hello " + userResponse +", Welcome To Our Website";
}

/// Form validation function (currently empty)
function validateForm() { }

// Selector utama
    const namaInput = document.getElementById("nama");
    const tglLahirInput = document.getElementById("tglLahir");
    const pesanInput = document.getElementById("pesan");
    const kirimBtn = document.getElementById("kirimBtn");
    const messageList = document.getElementById("messageList");
    const charCount = document.querySelector(".char-count");

    pesanInput.addEventListener("input", () => {
        charCount.textContent = `${pesanInput.value.length}/250`;
    });

    function getInitials(name) {
        const parts = name.trim().split(" ");
        if (parts.length === 1) return parts[0][0].toUpperCase();
        return (parts[0][0] + parts[1][0]).toUpperCase();
    }

    function formatTanggal(tgl) {
        const bulan = [
            "Januari", "Februari", "Maret", "April", "Mei", "Juni",
            "Juli", "Agustus", "September", "Oktober", "November", "Desember"
        ];
        const date = new Date(tgl);
        return `${date.getDate()} ${bulan[date.getMonth()]} ${date.getFullYear()}`;
    }

    kirimBtn.addEventListener("click", function () {
        const nama = namaInput.value.trim();
        const tglLahir = tglLahirInput.value;
        const gender = document.querySelector("input[name='gender']:checked");
        const pesan = pesanInput.value.trim();

        if (!nama || !tglLahir || !gender || !pesan) {
            alert("Harap isi semua field sebelum mengirim!");
            return;
        }

        const initials = getInitials(nama);
        const tanggalFormatted = formatTanggal(tglLahir);

        // Buat element kartu pesan
        const newCard = document.createElement("div");
        newCard.classList.add("message-card", "fade-in"); // <-- animasi fade in

        newCard.innerHTML = `
            <div class="msg-icon">${initials}</div>
            <div class="msg-content">
                <h4>${nama}</h4>
                <p class="msg-meta">${tanggalFormatted} • ${gender.value}</p>
                <p class="msg-text">${pesan}</p>
            </div>
        `;

        // Tambahkan ke daftar pesan
        messageList.appendChild(newCard);

        // Reset form
        namaInput.value = "";
        tglLahirInput.value = "";
        pesanInput.value = "";
        charCount.textContent = "0/250";
        gender.checked = false;
    });

// Toggle Humbergur menu
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

// Toggle menu
hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

// Auto close jika menu diklik
document.querySelectorAll("#navMenu a").forEach(item => {
    item.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});


