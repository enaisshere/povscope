
/* =====================================
   1. DATA ASLI DARI FILE EXCEL
   SUMBER: BPS - TAHUN 2025
===================================== */

const povertyData = [
    { no: 1, kode: "11", provinsi: "ACEH", tahun: 2025, jumlah: 704.69 },
    { no: 2, kode: "12", provinsi: "SUMATERA UTARA", tahun: 2025, jumlah: 1140.25 },
    { no: 3, kode: "13", provinsi: "SUMATERA BARAT", tahun: 2025, jumlah: 312.35 },
    { no: 4, kode: "14", provinsi: "RIAU", tahun: 2025, jumlah: 460.96 },
    { no: 5, kode: "15", provinsi: "JAMBI", tahun: 2025, jumlah: 270.94 },
    { no: 6, kode: "16", provinsi: "SUMATERA SELATAN", tahun: 2025, jumlah: 919.60 },
    { no: 7, kode: "17", provinsi: "BENGKULU", tahun: 2025, jumlah: 252.97 },
    { no: 8, kode: "18", provinsi: "LAMPUNG", tahun: 2025, jumlah: 887.02 },
    { no: 9, kode: "19", provinsi: "KEPULAUAN BANGKA BELITUNG", tahun: 2025, jumlah: 77.71 },
    { no: 10, kode: "21", provinsi: "KEPULAUAN RIAU", tahun: 2025, jumlah: 117.28 },
    { no: 11, kode: "31", provinsi: "DKI JAKARTA", tahun: 2025, jumlah: 464.87 },
    { no: 12, kode: "32", provinsi: "JAWA BARAT", tahun: 2025, jumlah: 3654.74 },
    { no: 13, kode: "33", provinsi: "JAWA TENGAH", tahun: 2025, jumlah: 3366.69 },
    { no: 14, kode: "34", provinsi: "DI YOGYAKARTA", tahun: 2025, jumlah: 425.82 },
    { no: 15, kode: "35", provinsi: "JAWA TIMUR", tahun: 2025, jumlah: 3875.88 },
    { no: 16, kode: "36", provinsi: "BANTEN", tahun: 2025, jumlah: 772.78 },
    { no: 17, kode: "51", provinsi: "BALI", tahun: 2025, jumlah: 173.24 },
    { no: 18, kode: "52", provinsi: "NUSA TENGGARA BARAT", tahun: 2025, jumlah: 654.57 },
    { no: 19, kode: "53", provinsi: "NUSA TENGGARA TIMUR", tahun: 2025, jumlah: 1088.78 },
    { no: 20, kode: "61", provinsi: "KALIMANTAN BARAT", tahun: 2025, jumlah: 330.95 },
    { no: 21, kode: "62", provinsi: "KALIMANTAN TENGAH", tahun: 2025, jumlah: 147.80 },
    { no: 22, kode: "63", provinsi: "KALIMANTAN SELATAN", tahun: 2025, jumlah: 172.72 },
    { no: 23, kode: "64", provinsi: "KALIMANTAN TIMUR", tahun: 2025, jumlah: 199.71 },
    { no: 24, kode: "65", provinsi: "KALIMANTAN UTARA", tahun: 2025, jumlah: 42.57 },
    { no: 25, kode: "71", provinsi: "SULAWESI UTARA", tahun: 2025, jumlah: 173.84 },
    { no: 26, kode: "72", provinsi: "SULAWESI TENGAH", tahun: 2025, jumlah: 356.19 },
    { no: 27, kode: "73", provinsi: "SULAWESI SELATAN", tahun: 2025, jumlah: 698.13 },
    { no: 28, kode: "74", provinsi: "SULAWESI TENGGARA", tahun: 2025, jumlah: 304.43 },
    { no: 29, kode: "75", provinsi: "GORONTALO", tahun: 2025, jumlah: 162.74 },
    { no: 30, kode: "76", provinsi: "SULAWESI BARAT", tahun: 2025, jumlah: 152.31 },
    { no: 31, kode: "81", provinsi: "MALUKU", tahun: 2025, jumlah: 287.76 },
    { no: 32, kode: "82", provinsi: "MALUKU UTARA", tahun: 2025, jumlah: 77.27 },
    { no: 33, kode: "91", provinsi: "PAPUA BARAT", tahun: 2025, jumlah: 106.90 },
    { no: 34, kode: "92", provinsi: "PAPUA BARAT DAYA", tahun: 2025, jumlah: 103.57 },
    { no: 35, kode: "94", provinsi: "PAPUA", tahun: 2025, jumlah: 171.38 },
    { no: 36, kode: "95", provinsi: "PAPUA SELATAN", tahun: 2025, jumlah: 105.53 },
    { no: 37, kode: "96", provinsi: "PAPUA TENGAH", tahun: 2025, jumlah: 302.31 },
    { no: 38, kode: "97", provinsi: "PAPUA PEGUNUNGAN", tahun: 2025, jumlah: 337.32 }
];


/* =====================================
   2. FORMAT ANGKA
===================================== */

function formatNumber(value) {
    return new Intl.NumberFormat("id-ID", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(value);
}


/* =====================================
   3. RINGKASAN STATISTIK
===================================== */

function updateStatistics() {

   const total = 23854.56;

    const highest = [...povertyData].sort(
        (a, b) => b.jumlah - a.jumlah
    )[0];

    const lowest = [...povertyData].sort(
        (a, b) => a.jumlah - b.jumlah
    )[0];

    document.getElementById("totalMiskin").textContent =
        formatNumber(total);

    document.getElementById("totalProvinsi").textContent =
        povertyData.length;

    document.getElementById("tertinggi").textContent =
        formatNumber(highest.jumlah);

    document.getElementById("namaTertinggi").textContent =
        highest.provinsi;

    document.getElementById("terendah").textContent =
        formatNumber(lowest.jumlah);

    document.getElementById("namaTerendah").textContent =
        lowest.provinsi;

}


/* =====================================
   4. TABEL DATA PROVINSI
===================================== */

const tableBody = document.getElementById("tableBody");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const tableInfo = document.getElementById("tableInfo");

function renderTable(data) {

    tableBody.innerHTML = "";

    if (data.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="4" style="text-align:center;padding:30px;">
                    Data provinsi tidak ditemukan.
                </td>
            </tr>
        `;

        tableInfo.textContent = "Tidak ada data ditemukan";
        return;
    }

    data.forEach((item, index) => {

        const row = document.createElement("tr");

        const values = [
            index + 1,
            item.provinsi,
            item.tahun,
            formatNumber(item.jumlah)
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        tableBody.appendChild(row);
    });

    tableInfo.textContent =
        `Menampilkan ${data.length} dari ${povertyData.length} provinsi`;
}


/* =====================================
   5. PENCARIAN DAN PENGURUTAN
===================================== */

function updateTable() {

    let filteredData = [...povertyData];

    const keyword = searchInput.value.toLowerCase().trim();

    filteredData = filteredData.filter(item =>
        item.provinsi.toLowerCase().includes(keyword)
    );

    const sortType = sortSelect.value;

    if (sortType === "highest") {
        filteredData.sort((a, b) => b.jumlah - a.jumlah);
    }

    else if (sortType === "lowest") {
        filteredData.sort((a, b) => a.jumlah - b.jumlah);
    }

    else if (sortType === "az") {
        filteredData.sort((a, b) =>
            a.provinsi.localeCompare(b.provinsi)
        );
    }

    else {
        filteredData.sort((a, b) => a.no - b.no);
    }

    renderTable(filteredData);
}

if (searchInput) {
    searchInput.addEventListener("input", updateTable);
}

if (sortSelect) {
    sortSelect.addEventListener("change", updateTable);
}

const resetButton = document.getElementById("resetTable");

if (resetButton) {
    resetButton.addEventListener("click", () => {
        if (searchInput) searchInput.value = "";
        if (sortSelect) sortSelect.value = "default";
        updateTable();
    });
}

// DOWNLOAD DATA PROVINSI DALAM FORMAT CSV


 // DOWNLOAD DATA PROVINSI DALAM FORMAT CSV

const downloadButton = document.getElementById("downloadCSV");

if (downloadButton) {
    downloadButton.addEventListener("click", function () {

    let csvData = [...povertyData];

    const keyword = searchInput.value.toLowerCase().trim();

    csvData = csvData.filter(item =>
        item.provinsi.toLowerCase().includes(keyword)
    );

    const sortType = sortSelect.value;

    if (sortType === "highest") {
        csvData.sort((a, b) => b.jumlah - a.jumlah);
    } else if (sortType === "lowest") {
        csvData.sort((a, b) => a.jumlah - b.jumlah);
    } else if (sortType === "az") {
        csvData.sort((a, b) =>
            a.provinsi.localeCompare(b.provinsi)
        );
    } else {
        csvData.sort((a, b) => a.no - b.no);
    }

    const rows = [
        ["No", "Provinsi", "Tahun", "Jumlah Penduduk Miskin (Ribu Jiwa)"],
        ...csvData.map((item, index) => [
            index + 1,
            item.provinsi,
            item.tahun,
            item.jumlah
        ])
    ];

    const csvContent = "\uFEFF" + rows
        .map(row => row.map(value =>
            `"${String(value).replace(/"/g, '""')}"`
        ).join(";"))
        .join("\r\n");

    const blob = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Data_Kemiskinan_Indonesia_2025.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);

    });
}



/* =====================================
   6. GRAFIK TOP 10 PROVINSI
   Menggunakan Canvas bawaan browser
===================================== */

const canvas = document.getElementById("dashboardPovertyChart");
const ctx = canvas ? canvas.getContext("2d") : null;

const visualCanvas = document.getElementById("povertyChart");
const visualCtx = visualCanvas ? visualCanvas.getContext("2d") : null;

let chartData = [];
let chartBars = [];



function drawChart() {
    drawChartOn(canvas, ctx, true);
    drawChartOn(visualCanvas, visualCtx, false);
}

function drawChartOn(targetCanvas, targetCtx, isDashboard) {

    if (!targetCanvas || !targetCtx) return;

    const rect = targetCanvas.getBoundingClientRect();

    if (!rect.width || !rect.height) return;

    const dpr = window.devicePixelRatio || 1;

    targetCanvas.width = rect.width * dpr;
    targetCanvas.height = rect.height * dpr;

    targetCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const width = rect.width;
    const height = rect.height;

    targetCtx.clearRect(0, 0, width, height);

   
const data = [...povertyData]
    .sort((a, b) => b.jumlah - a.jumlah);


    const mobile = width < 500;

    const left = mobile ? 145 : 220;
    const right = mobile ? 65 : 90;
    const top = 22;
    const bottom = 22;

    const chartWidth = width - left - right;
    const chartHeight = height - top - bottom;

    const maxValue =
        Math.max(...data.map(item => item.jumlah)) * 1.18;

    const gap = mobile ? 10 : 12;
const barHeight = Math.max(
    8,
    (chartHeight - gap * (data.length - 1)) / data.length
);

    const bars = [];

    // GARIS PANDUAN GRAFIK
    for (let i = 0; i <= 4; i++) {

        const x = left + (chartWidth / 4) * i;

        targetCtx.beginPath();
        targetCtx.moveTo(x, top - 8);
        targetCtx.lineTo(x, height - bottom + 5);

        targetCtx.strokeStyle = "#e5ece5";
        targetCtx.lineWidth = 1;
        targetCtx.setLineDash([3, 5]);
        targetCtx.stroke();

        targetCtx.setLineDash([]);
    }

    // BATANG GRAFIK
    data.forEach((item, index) => {

        const y = top + index * (barHeight + gap);
        const barWidth = (item.jumlah / maxValue) * chartWidth;
        const centerY = y + barHeight / 2;

        // NOMOR PERINGKAT
        targetCtx.fillStyle =
            index < 3 ? "#315f49" : "#94a397";

        targetCtx.font = "bold 11px Arial";
        targetCtx.textAlign = "left";
        targetCtx.textBaseline = "middle";

        targetCtx.fillText(
            String(index + 1).padStart(2, "0"),
            4,
            centerY
        );

        // NAMA PROVINSI
        targetCtx.fillStyle = "#40564a";
        targetCtx.font = mobile ? "10px Arial" : "12px Arial";
        targetCtx.textAlign = "right";

        targetCtx.fillText(
            item.provinsi,
            left - 12,
            centerY
        );

        // LATAR BATANG
        targetCtx.fillStyle = "#edf2ed";

        targetCtx.beginPath();
        targetCtx.roundRect(left, y, chartWidth, barHeight, 7);
        targetCtx.fill();

        // GRADASI WARNA BATANG
        const gradient = targetCtx.createLinearGradient(
            left,
            y,
            left + barWidth,
            y
        );

        if (index === 0) {
            gradient.addColorStop(0, "#173f32");
            gradient.addColorStop(1, "#6d9f78");
        } else if (index < 3) {
            gradient.addColorStop(0, "#477557");
            gradient.addColorStop(1, "#94b99a");
        } else {
            gradient.addColorStop(0, "#789b83");
            gradient.addColorStop(1, "#c0d5c1");
        }

        targetCtx.fillStyle = gradient;

        targetCtx.beginPath();
        targetCtx.roundRect(left, y, barWidth, barHeight, 7);
        targetCtx.fill();

        // NILAI DATA
        targetCtx.fillStyle = "#315f49";
        targetCtx.font = "bold 10px Arial";
        targetCtx.textAlign = "left";

        const labelX = Math.min(
            left + barWidth + 7,
            width - right + 3
        );

        targetCtx.fillText(
            formatNumber(item.jumlah),
            labelX,
            centerY
        );

        // SIMPAN POSISI BATANG
        bars.push({
            x: left,
            y: y,
            width: barWidth,
            height: barHeight,
            item: item
        });

    });

    // SIMPAN DATA GRAFIK DASHBOARD
    if (isDashboard) {
        chartData = data;
        chartBars = bars;
    }
}





/* =====================================
   7. INTERAKSI GRAFIK
===================================== */

if (canvas) {
    canvas.addEventListener("mousemove", event => {

    const rect = canvas.getBoundingClientRect();

    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    const hovered = chartBars.find(bar =>
        mouseX >= bar.x &&
        mouseX <= bar.x + bar.width &&
        mouseY >= bar.y &&
        mouseY <= bar.y + bar.height
    );

    canvas.title = hovered
        ? `${hovered.item.provinsi}: ${formatNumber(hovered.item.jumlah)} ribu jiwa`
        : "Grafik 10 provinsi dengan jumlah penduduk miskin tertinggi";

    });
}


/* =====================================
   8. MENU MOBILE
===================================== */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show");
});

navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("show");
    });
});


/* =====================================
   9. NAVBAR AKTIF
===================================== */

const navLinks = document.querySelectorAll(".navbar nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item =>
            item.classList.remove("active")
        );

        link.classList.add("active");

    });

});


/* =====================================
   10. JALANKAN SEMUA FITUR
===================================== */

function initializeWebsite() {

    updateStatistics();

    renderTable(povertyData);

    drawChart();

    console.log("POVSCOPE berhasil dijalankan!");
    console.log("Jumlah provinsi:", povertyData.length);
    console.log("Sumber data: BPS 2025");

}

initializeWebsite();


// Menyesuaikan grafik ketika ukuran layar berubah
let resizeTimer;

window.addEventListener("resize", () => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {
        drawChart();
    }, 150);

});


// GRAFIK ANALISIS: 5 PROVINSI DENGAN PENDUDUK MISKIN TERTINGGI

const highestFive = [...povertyData]
    .sort((a, b) => b.jumlah - a.jumlah)
    .slice(0, 5);

const analysisCanvas = document.getElementById("analysisHighestChart");

if (analysisCanvas) {
    new Chart(analysisCanvas, {
        type: "bar",
        data: {
            labels: highestFive.map(item => item.provinsi),
            datasets: [{
                label: "Penduduk Miskin (Ribu Jiwa)",
                data: highestFive.map(item => item.jumlah),
                backgroundColor: [
                    "#234d3c",
                    "#315f49",
                    "#63866d",
                    "#88a48d",
                    "#b0c5ad"
                ],
                borderRadius: 7,
                barThickness: 32
            }]
        },
        options: {
            indexAxis: "y",
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    grid: {
                        color: "#edf1ed"
                    }
                },
                y: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}
