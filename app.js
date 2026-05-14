const STORAGE_KEY = "operasi-bersih-save-v1";
const MAX_PRESSURE = 6;

const CASES = [
  {
    id: "bos",
    number: 1,
    title: "BOS Dalam Bayangan",
    subtitle: "Dana sekolah yang hilang di balik vendor kosong.",
    setting: "Kantor Dinas Pendidikan Kota Samara",
    sceneAsset: "assets/scene-education.svg",
    modus: "Pengalihan dana bantuan sekolah ke vendor fiktif.",
    culprit: "raka",
    requiredQuestions: ["raka-vendor", "raka-rekening"],
    requiredDakwaan: ["invoice-ganda", "ledger-keluarga", "memo-tender", "foto-gudang"],
    briefing: [
      "Tiga sekolah melapor bahwa bantuan operasional sudah tercatat cair, tetapi buku dan perangkat belajar tidak pernah sampai.",
      "Tim menemukan nama vendor yang sama di banyak dokumen, meskipun gudang perusahaan itu kosong sejak dua bulan lalu.",
      "Berkas harus menunjukkan aliran dana, akses pelaku, dan barang yang tidak pernah diterima sekolah."
    ],
    people: [
      ["Alya Prameswari", "Penyidik KPK Junior"],
      ["Bima Wardana", "Koordinator tim penyidikan"],
      ["Nara", "Informan dari sekolah penerima bantuan"]
    ],
    evidence: [
      {
        id: "invoice-ganda",
        title: "Invoice BOS Berulang",
        short: "Invoice ganda",
        type: "Dokumen",
        clue: "Nomor invoice INV-041 muncul untuk dua sekolah berbeda dengan nilai yang sama.",
        hotspot: { x: 64, y: 71, w: 9, h: 10 }
      },
      {
        id: "stempel-vendor",
        title: "Stempel PT Cendekia Maju",
        short: "Stempel vendor",
        type: "Barang",
        clue: "Stempel vendor ditemukan di meja internal dinas, bukan di kantor vendor.",
        hotspot: { x: 46, y: 66, w: 8, h: 9 }
      },
      {
        id: "memo-tender",
        title: "Memo Tender Kilat",
        short: "Memo tender",
        type: "Catatan",
        clue: "Memo meminta tender dipercepat sebelum verifikasi sekolah selesai.",
        hotspot: { x: 18, y: 33, w: 12, h: 12 }
      },
      {
        id: "foto-gudang",
        title: "Foto Gudang Kosong",
        short: "Foto gudang",
        type: "Foto",
        clue: "Gudang vendor kosong pada hari yang sama dengan klaim pengiriman.",
        hotspot: { x: 78, y: 42, w: 12, h: 10 }
      },
      {
        id: "ledger-keluarga",
        title: "Ledger Rekening Keluarga",
        short: "Ledger rekening",
        type: "Keuangan",
        clue: "Transfer berulang mengarah ke rekening keluarga pejabat pengadaan.",
        hotspot: { x: 62, y: 81, w: 15, h: 9 }
      }
    ],
    boardSlots: [
      {
        id: "flow",
        title: "Aliran Dana",
        prompt: "Buktikan dana keluar dari jalur sekolah.",
        accepts: ["invoice-ganda", "ledger-keluarga"]
      },
      {
        id: "access",
        title: "Akses Pengadaan",
        prompt: "Tunjukkan siapa yang mengendalikan dokumen tender.",
        accepts: ["memo-tender", "stempel-vendor"]
      },
      {
        id: "goods",
        title: "Jejak Barang",
        prompt: "Pastikan barang tidak pernah masuk gudang.",
        accepts: ["foto-gudang"]
      }
    ],
    docPuzzle: {
      title: "Audit Dokumen BOS",
      rows: [
        ["Item", "Berkas Sekolah", "Berkas Dinas"],
        ["INV-041", "SD Kartini, Rp85 juta", "SD Kartini, Rp85 juta"],
        ["INV-041", "Tidak ada salinan", "SMP Bhakti, Rp85 juta"],
        ["Tanggal persetujuan", "14 Mei", "10 Mei"],
        ["Rekening tujuan", "Rekening sekolah", "Rekening PT Cendekia Maju"]
      ],
      options: [
        { id: "dup-invoice", text: "Nomor invoice yang sama dipakai lagi untuk sekolah lain.", correct: true },
        { id: "early-approval", text: "Persetujuan dinas muncul sebelum verifikasi sekolah selesai.", correct: true },
        { id: "font-diff", text: "Jenis huruf pada halaman kedua terlihat sedikit berbeda.", correct: false },
        { id: "account-switch", text: "Rekening tujuan berubah dari sekolah ke vendor.", correct: true }
      ]
    },
    suspects: [
      {
        id: "raka",
        name: "Raka Pramudita",
        initials: "RP",
        role: "Kepala Bidang Pengadaan",
        bio: "Mengendalikan jadwal tender dan daftar vendor pendidikan.",
        questions: [
          {
            id: "raka-vendor",
            text: "Hubungan Anda dengan PT Cendekia Maju?",
            requires: ["stempel-vendor"],
            key: true,
            answer: "Raka mengaku vendor itu hanya ada di berkas. Saat stempel internal ditunjukkan, ia mengubah jawaban dan menyebut stafnya mungkin meminjamkan ruang."
          },
          {
            id: "raka-rekening",
            text: "Mengapa transfer masuk ke rekening keluarga Anda?",
            requires: ["ledger-keluarga"],
            key: true,
            answer: "Ia menyebutnya pembayaran utang pribadi, tetapi ledger menunjukkan transfer masuk tepat setelah pencairan dana BOS."
          },
          {
            id: "raka-gudang",
            text: "Siapa yang mengecek pengiriman buku?",
            requires: ["foto-gudang"],
            key: false,
            answer: "Raka menunjuk petugas gudang, padahal foto gudang kosong diambil pada jam yang sama dengan stempel penerimaan."
          }
        ]
      },
      {
        id: "dina",
        name: "Dina Marwati",
        initials: "DM",
        role: "Bendahara Dinas",
        bio: "Mencairkan dana setelah berkas disetujui bidang pengadaan.",
        questions: [
          {
            id: "dina-invoice",
            text: "Mengapa invoice ganda lolos pencairan?",
            requires: ["invoice-ganda"],
            key: false,
            answer: "Dina mengakui kelalaian verifikasi, tetapi tanda persetujuan akhir berasal dari bidang pengadaan."
          },
          {
            id: "dina-memo",
            text: "Siapa yang meminta pencairan dipercepat?",
            requires: ["memo-tender"],
            key: false,
            answer: "Dina menyebut memo percepatan datang dari Raka dan dibawa langsung oleh staf pengadaan."
          }
        ]
      },
      {
        id: "bayu",
        name: "Bayu Aksara",
        initials: "BA",
        role: "Operator Vendor",
        bio: "Namanya dipakai sebagai kontak PT Cendekia Maju.",
        questions: [
          {
            id: "bayu-stamp",
            text: "Di mana kantor PT Cendekia Maju?",
            requires: ["stempel-vendor"],
            key: false,
            answer: "Bayu mengaku hanya diminta membuat kop surat dan tidak pernah memegang stok barang."
          },
          {
            id: "bayu-gudang",
            text: "Apakah pengiriman benar terjadi?",
            requires: ["foto-gudang"],
            key: false,
            answer: "Bayu mengaku tidak pernah melihat pengiriman, hanya menerima foto lama dari pejabat dinas."
          }
        ]
      }
    ],
    closing: "Berkas menunjukkan dana sekolah dialihkan melalui vendor fiktif dengan persetujuan pengadaan yang dipercepat."
  },
  {
    id: "jalan",
    number: 2,
    title: "Jalan Putus di Tengah",
    subtitle: "Proyek infrastruktur yang selesai di kertas saja.",
    setting: "Dinas PUPR Kota Samara",
    sceneAsset: "assets/scene-road.svg",
    modus: "Mark-up volume pekerjaan dan pengurangan kualitas material jalan.",
    culprit: "mira",
    requiredQuestions: ["mira-volume", "mira-material"],
    requiredDakwaan: ["foto-drone", "sampel-aspal", "kwitansi-material", "rekening-mandor"],
    briefing: [
      "Warga mengeluh jalan baru retak setelah hujan pertama, sementara laporan dinas menyebut proyek selesai seratus persen.",
      "Panjang jalan di laporan tidak cocok dengan pemetaan lapangan. Material yang dipakai juga lebih tipis dari spesifikasi.",
      "Berkas harus memisahkan kelalaian lapangan dari keputusan yang menguntungkan pejabat proyek."
    ],
    people: [
      ["Alya Prameswari", "Penyidik KPK Junior"],
      ["Bima Wardana", "Koordinator tim penyidikan"],
      ["Sari Halim", "Warga pelapor kerusakan jalan"]
    ],
    evidence: [
      {
        id: "sampel-aspal",
        title: "Sampel Aspal Rapuh",
        short: "Sampel aspal",
        type: "Material",
        clue: "Ketebalan aspal jauh di bawah spesifikasi kontrak.",
        hotspot: { x: 57, y: 72, w: 13, h: 11 }
      },
      {
        id: "kwitansi-material",
        title: "Kwitansi Material Premium",
        short: "Kwitansi material",
        type: "Dokumen",
        clue: "Kwitansi mencatat material premium yang tidak ditemukan di lokasi.",
        hotspot: { x: 80, y: 47, w: 14, h: 12 }
      },
      {
        id: "foto-drone",
        title: "Foto Drone Jalan Pendek",
        short: "Foto drone",
        type: "Foto",
        clue: "Panjang jalan di udara hanya sekitar dua pertiga dari kontrak.",
        hotspot: { x: 20, y: 31, w: 13, h: 12 }
      },
      {
        id: "chat-tender",
        title: "Pesan Tender Tertutup",
        short: "Pesan tender",
        type: "Pesan",
        clue: "Pesan internal meminta kontraktor pesaing tidak diundang rapat.",
        hotspot: { x: 47, y: 39, w: 11, h: 10 }
      },
      {
        id: "rekening-mandor",
        title: "Slip Rekening Mandor",
        short: "Slip rekening",
        type: "Keuangan",
        clue: "Mandor menerima transfer tunai lalu menariknya pada hari pencairan proyek.",
        hotspot: { x: 35, y: 85, w: 13, h: 10 }
      }
    ],
    boardSlots: [
      {
        id: "volume",
        title: "Volume Pekerjaan",
        prompt: "Buktikan laporan panjang jalan tidak sesuai lapangan.",
        accepts: ["foto-drone", "chat-tender"]
      },
      {
        id: "quality",
        title: "Kualitas Material",
        prompt: "Cocokkan spesifikasi material dengan bukti fisik.",
        accepts: ["sampel-aspal", "kwitansi-material"]
      },
      {
        id: "kickback",
        title: "Uang Perantara",
        prompt: "Tunjukkan jalur uang setelah proyek cair.",
        accepts: ["rekening-mandor"]
      }
    ],
    docPuzzle: {
      title: "Audit Kontrak Jalan",
      rows: [
        ["Item", "Kontrak", "Temuan Lapangan"],
        ["Panjang jalan", "1.200 meter", "780 meter"],
        ["Ketebalan aspal", "7 cm", "3 cm"],
        ["Material", "Aspal premium", "Campuran rendah mutu"],
        ["Rapat tender", "5 peserta", "2 peserta hadir"]
      ],
      options: [
        { id: "length-gap", text: "Panjang jalan lapangan jauh lebih pendek dari kontrak.", correct: true },
        { id: "thin-asphalt", text: "Ketebalan aspal tidak mencapai spesifikasi.", correct: true },
        { id: "same-color", text: "Warna papan proyek terlihat tidak konsisten.", correct: false },
        { id: "tender-limit", text: "Jumlah peserta rapat tender lebih sedikit dari laporan.", correct: true }
      ]
    },
    suspects: [
      {
        id: "mira",
        name: "Mira Santoso",
        initials: "MS",
        role: "Pejabat Pembuat Komitmen",
        bio: "Menandatangani kontrak, addendum, dan berita acara serah terima.",
        questions: [
          {
            id: "mira-volume",
            text: "Mengapa volume jalan berbeda dari foto drone?",
            requires: ["foto-drone"],
            key: true,
            answer: "Mira menyebut drone keliru membaca patok. Namun pesan tender menunjukkan patok awal sengaja dipindahkan sebelum survei."
          },
          {
            id: "mira-material",
            text: "Siapa menyetujui material pengganti?",
            requires: ["sampel-aspal", "kwitansi-material"],
            key: true,
            answer: "Mira mengaku ada addendum darurat, tetapi tidak ada nomor addendum di arsip. Kwitansi premium tetap dicairkan penuh."
          },
          {
            id: "mira-mandor",
            text: "Mengapa mandor menerima transfer setelah pencairan?",
            requires: ["rekening-mandor"],
            key: false,
            answer: "Mira menyebutnya biaya lembur, meski nominalnya mengikuti persentase nilai proyek."
          }
        ]
      },
      {
        id: "arief",
        name: "Arief Laksana",
        initials: "AL",
        role: "Mandor Lapangan",
        bio: "Mengawasi pekerja harian dan material yang tiba di lokasi.",
        questions: [
          {
            id: "arief-slip",
            text: "Untuk apa transfer besar ke rekening Anda?",
            requires: ["rekening-mandor"],
            key: false,
            answer: "Arief mengaku menarik uang untuk dibagikan kembali ke atasan proyek setelah pekerjaan dipercepat."
          },
          {
            id: "arief-sample",
            text: "Mengapa material lebih tipis dari kontrak?",
            requires: ["sampel-aspal"],
            key: false,
            answer: "Arief menunjukkan instruksi kerja yang menyebut penghematan material atas perintah pejabat proyek."
          }
        ]
      },
      {
        id: "lani",
        name: "Lani Praba",
        initials: "LP",
        role: "Auditor Internal",
        bio: "Mengarsipkan laporan progres, tetapi tidak menandatangani pencairan.",
        questions: [
          {
            id: "lani-contract",
            text: "Mengapa laporan progres tetap seratus persen?",
            requires: ["foto-drone"],
            key: false,
            answer: "Lani menerima foto dan angka dari tim Mira. Ia menolak tanda tangan final setelah warga melapor."
          },
          {
            id: "lani-tender",
            text: "Siapa yang membatasi peserta tender?",
            requires: ["chat-tender"],
            key: false,
            answer: "Lani menyimpan pesan yang mengarah ke kantor PPK, bukan ke auditor internal."
          }
        ]
      }
    ],
    closing: "Berkas membuktikan laporan proyek dimanipulasi agar pembayaran penuh cair untuk pekerjaan yang dikurangi."
  },
  {
    id: "izin",
    number: 3,
    title: "Izin Pelabuhan Senyap",
    subtitle: "Dokumen kontainer bergerak lebih cepat dari aturan.",
    setting: "Kantor Perizinan Pelabuhan Timur",
    sceneAsset: "assets/scene-harbor.svg",
    modus: "Suap percepatan izin bongkar muat dan penghilangan antrean inspeksi.",
    culprit: "seno",
    requiredQuestions: ["seno-call", "seno-envelope"],
    requiredDakwaan: ["amplop-izin", "manifest-kapal", "cctv-lobi", "log-telepon"],
    briefing: [
      "Beberapa kontainer keluar dari pelabuhan sebelum jadwal inspeksi, sementara antrean izin resmi masih menunggu.",
      "Sebuah manifest kapal berubah setelah jam layanan berakhir. Kamera lobi menangkap pertemuan singkat di area arsip.",
      "Berkas harus menghubungkan suap, perubahan manifest, dan wewenang pejabat perizinan."
    ],
    people: [
      ["Alya Prameswari", "Penyidik KPK Junior"],
      ["Bima Wardana", "Koordinator tim penyidikan"],
      ["Rahman", "Petugas pelabuhan yang melapor"]
    ],
    evidence: [
      {
        id: "amplop-izin",
        title: "Amplop Nomor Izin",
        short: "Amplop izin",
        type: "Barang",
        clue: "Amplop berisi catatan nomor izin yang belum masuk sistem publik.",
        hotspot: { x: 47, y: 69, w: 15, h: 12 }
      },
      {
        id: "manifest-kapal",
        title: "Manifest Kapal Diubah",
        short: "Manifest kapal",
        type: "Dokumen",
        clue: "Nomor kontainer prioritas muncul setelah jam layanan selesai.",
        hotspot: { x: 69, y: 40, w: 13, h: 12 }
      },
      {
        id: "cctv-lobi",
        title: "Rekaman CCTV Lobi",
        short: "CCTV lobi",
        type: "Video",
        clue: "Broker terlihat masuk ke ruang arsip tanpa buku tamu.",
        hotspot: { x: 18, y: 31, w: 16, h: 14 }
      },
      {
        id: "log-telepon",
        title: "Log Telepon Malam",
        short: "Log telepon",
        type: "Digital",
        clue: "Panggilan berulang terjadi antara broker dan pejabat izin.",
        hotspot: { x: 84, y: 72, w: 12, h: 12 }
      },
      {
        id: "peta-rute",
        title: "Peta Rute Kontainer",
        short: "Peta rute",
        type: "Peta",
        clue: "Truk bergerak keluar sebelum stempel inspeksi resmi diterbitkan.",
        hotspot: { x: 35, y: 50, w: 15, h: 13 }
      }
    ],
    boardSlots: [
      {
        id: "bribe",
        title: "Suap Izin",
        prompt: "Hubungkan uang dan nomor izin yang belum resmi.",
        accepts: ["amplop-izin", "log-telepon"]
      },
      {
        id: "document",
        title: "Perubahan Dokumen",
        prompt: "Tunjukkan manifest diubah di luar jam layanan.",
        accepts: ["manifest-kapal", "cctv-lobi"]
      },
      {
        id: "movement",
        title: "Gerak Kontainer",
        prompt: "Pastikan barang keluar sebelum inspeksi.",
        accepts: ["peta-rute"]
      }
    ],
    docPuzzle: {
      title: "Audit Manifest Pelabuhan",
      rows: [
        ["Item", "Sistem Antrean", "Manifest Akhir"],
        ["Kontainer A17", "Inspeksi Jumat", "Keluar Kamis malam"],
        ["Nomor izin", "Belum terbit", "Tercatat aktif"],
        ["Operator", "Nadia Kartika", "Seno Wiratama"],
        ["Jam perubahan", "15.20", "22.47"]
      ],
      options: [
        { id: "after-hour", text: "Manifest berubah setelah jam layanan perizinan.", correct: true },
        { id: "early-exit", text: "Kontainer keluar sebelum inspeksi yang terjadwal.", correct: true },
        { id: "wrong-logo", text: "Logo pelabuhan di header kurang tajam.", correct: false },
        { id: "operator-switch", text: "Operator akhir berubah ke pejabat yang punya otorisasi izin.", correct: true }
      ]
    },
    suspects: [
      {
        id: "seno",
        name: "Seno Wiratama",
        initials: "SW",
        role: "Kepala Perizinan",
        bio: "Memiliki otorisasi akhir untuk membuka antrean inspeksi kontainer.",
        questions: [
          {
            id: "seno-call",
            text: "Mengapa ada panggilan malam dengan broker?",
            requires: ["log-telepon"],
            key: true,
            answer: "Seno menyebut panggilan itu urusan keluarga, tetapi nomor broker sama dengan orang yang terekam masuk ke ruang arsip."
          },
          {
            id: "seno-envelope",
            text: "Mengapa nomor izin di amplop belum ada di sistem publik?",
            requires: ["amplop-izin", "manifest-kapal"],
            key: true,
            answer: "Seno mengatakan nomor itu draf internal. Manifest akhir membuktikan nomor tersebut dipakai untuk mengeluarkan kontainer."
          },
          {
            id: "seno-route",
            text: "Siapa membuka gerbang inspeksi lebih awal?",
            requires: ["peta-rute"],
            key: false,
            answer: "Seno menyalahkan operator jaga, tetapi log rute menunjukkan perintah buka gerbang berasal dari akun perizinan pusat."
          }
        ]
      },
      {
        id: "nadia",
        name: "Nadia Kartika",
        initials: "NK",
        role: "Analis Dokumen",
        bio: "Namanya muncul pada antrean awal, tetapi tidak memiliki otorisasi final.",
        questions: [
          {
            id: "nadia-manifest",
            text: "Mengapa nama Anda ada di antrean awal?",
            requires: ["manifest-kapal"],
            key: false,
            answer: "Nadia memeriksa berkas sebelum jam 16.00. Perubahan malam hari memakai akun Seno."
          },
          {
            id: "nadia-cctv",
            text: "Apakah Anda melihat broker masuk arsip?",
            requires: ["cctv-lobi"],
            key: false,
            answer: "Nadia melihat broker menunggu di lobi, tetapi tidak punya akses membuka ruang arsip."
          }
        ]
      },
      {
        id: "togar",
        name: "Togar Halim",
        initials: "TH",
        role: "Broker Ekspedisi",
        bio: "Mengurus percepatan dokumen untuk beberapa perusahaan logistik.",
        questions: [
          {
            id: "togar-cctv",
            text: "Mengapa Anda masuk ruang arsip?",
            requires: ["cctv-lobi"],
            key: false,
            answer: "Togar mengaku mengambil map titipan. Ia menolak menyebut pejabat yang memberi akses sampai log telepon ditunjukkan."
          },
          {
            id: "togar-phone",
            text: "Siapa yang meminta Anda menelepon malam itu?",
            requires: ["log-telepon"],
            key: false,
            answer: "Togar menyebut Seno karena hanya kepala perizinan yang bisa mengaktifkan nomor izin."
          }
        ]
      }
    ],
    closing: "Berkas memperlihatkan izin dipercepat melalui perubahan manifest malam hari dan kontak langsung dengan broker."
  }
];

const CASE_MAP = Object.fromEntries(CASES.map((item) => [item.id, item]));

const DEFAULT_STATE = {
  screen: "menu",
  currentCaseId: null,
  cases: {},
  completed: [],
  result: null,
  settings: {
    contrast: false,
    reduceMotion: false,
    sound: false,
    bgm: false
  }
};

const app = document.getElementById("app");
const toastEl = document.getElementById("toast");
let toastTimer = null;
let storageAvailable = true;
let musicContext = null;
let musicNodes = [];
let musicTimer = null;

if (new URLSearchParams(window.location.search).has("fresh")) {
  clearStoredState();
}

let state = loadState();
let ui = {
  selectedEvidence: null,
  selectedSuspect: null,
  accusationSuspect: null,
  prosecutionEvidence: new Set(),
  lastTranscript: null
};

function loadState() {
  try {
    const parsed = JSON.parse(readStoredState());
    if (!parsed || typeof parsed !== "object") return structuredClone(DEFAULT_STATE);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) },
      cases: parsed.cases || {},
      completed: parsed.completed || []
    };
  } catch (error) {
    return structuredClone(DEFAULT_STATE);
  }
}

function readStoredState() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    storageAvailable = false;
    return null;
  }
}

function clearStoredState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    storageAvailable = false;
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    storageAvailable = true;
  } catch (error) {
    storageAvailable = false;
  }
}

function createCaseState() {
  return {
    evidence: [],
    board: {},
    docs: [],
    docSolved: false,
    asked: [],
    pressure: MAX_PRESSURE,
    completed: false
  };
}

function getCaseState(caseId) {
  if (!state.cases[caseId]) {
    state.cases[caseId] = createCaseState();
  }
  return state.cases[caseId];
}

function getCurrentCase() {
  return CASE_MAP[state.currentCaseId] || null;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  }[char]));
}

function applySettings() {
  document.body.classList.toggle("contrast", state.settings.contrast);
  document.body.classList.toggle("reduce-motion", state.settings.reduceMotion);
  if (!state.settings.bgm) stopBgm();
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove("show"), 2800);
}

function startBgm() {
  if (!state.settings.bgm || musicContext) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    const context = new AudioContextClass();
    const master = context.createGain();
    master.gain.value = 0.035;
    master.connect(context.destination);
    const notes = [110, 146.83, 164.81, 196, 220, 246.94];
    let step = 0;
    [110, 165, 220].forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = index === 0 ? "triangle" : "sine";
      oscillator.frequency.value = frequency;
      gain.gain.value = index === 0 ? 0.55 : 0.22;
      oscillator.connect(gain);
      gain.connect(master);
      oscillator.start();
      musicNodes.push(oscillator);
    });
    musicTimer = window.setInterval(() => {
      step = (step + 1) % notes.length;
      musicNodes.forEach((node, index) => {
        node.frequency.setTargetAtTime(notes[(step + index * 2) % notes.length], context.currentTime, 0.08);
      });
    }, 900);
    musicContext = context;
  } catch (error) {
    state.settings.bgm = false;
  }
}

function stopBgm() {
  window.clearInterval(musicTimer);
  musicTimer = null;
  musicNodes.forEach((node) => node.stop());
  musicNodes = [];
  if (musicContext) musicContext.close();
  musicContext = null;
}

function playTone(kind) {
  if (!state.settings.sound) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = kind === "bad" ? 180 : kind === "done" ? 620 : 440;
    gain.gain.setValueAtTime(0.001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.09, context.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.18);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.2);
    window.setTimeout(() => context.close(), 260);
  } catch (error) {
    state.settings.sound = false;
  }
}

function go(screen, caseId = state.currentCaseId) {
  if (caseId && state.currentCaseId !== caseId) {
    ui = {
      selectedEvidence: null,
      selectedSuspect: null,
      accusationSuspect: null,
      prosecutionEvidence: new Set(),
      lastTranscript: null
    };
  }
  state.currentCaseId = caseId || null;
  state.screen = screen;
  if (screen !== "result") state.result = null;
  saveState();
  render();
}

function render() {
  applySettings();
  const screen = state.screen || "menu";
  if (screen === "menu") return renderMenu();
  if (screen === "caseSelect") return renderCaseSelect();
  if (screen === "settings") return renderSettings();
  if (screen === "result") return renderResult();

  const current = getCurrentCase();
  if (!current) return renderCaseSelect();

  if (screen === "briefing") return renderBriefing(current);
  if (screen === "scene") return renderScene(current);
  if (screen === "board") return renderBoard(current);
  if (screen === "documents") return renderDocuments(current);
  if (screen === "interrogation") return renderInterrogation(current);
  if (screen === "prosecution") return renderProsecution(current);
  renderCaseSelect();
}

function shell(content, withTopbar = true) {
  app.innerHTML = `
    <div class="game-shell">
      ${withTopbar ? renderTopbar() : ""}
      <main>${content}</main>
    </div>
  `;
}

function renderTopbar() {
  const current = getCurrentCase();
  if (!current || state.screen === "caseSelect" || state.screen === "settings") {
    return `
      <header class="topbar">
        <button class="brand-button" data-action="go-menu" type="button">
          <span class="brand-mark">OB</span>
          <span>Operasi Bersih</span>
        </button>
        <div class="topbar-progress">
          <button class="mini-button" data-action="case-select" type="button">Pilih Kasus</button>
          <button class="mini-button" data-action="settings" type="button">Pengaturan</button>
        </div>
      </header>
    `;
  }

  const caseState = getCaseState(current.id);
  const readiness = getReadiness(current, caseState);
  const collected = caseState.evidence.length;
  return `
    <header class="topbar">
      <button class="brand-button" data-action="case-select" type="button">
        <span class="brand-mark">OB</span>
        <span>Kembali ke Kasus</span>
      </button>
      <div class="topbar-case">
        <strong>${escapeHtml(current.title)}</strong>
        <span>${escapeHtml(current.setting)}</span>
      </div>
      <div class="topbar-progress">
        <span class="status-pill">Bukti ${collected}/${current.evidence.length}</span>
        <span class="status-pill">Berkas ${readiness.total}%</span>
        <span class="status-pill">Kredibilitas ${caseState.pressure}/${MAX_PRESSURE}</span>
      </div>
    </header>
  `;
}

function renderPhaseNav(current) {
  const phases = [
    ["briefing", "Briefing"],
    ["scene", "Bukti"],
    ["board", "Papan"],
    ["documents", "Dokumen"],
    ["interrogation", "Interogasi"],
    ["prosecution", "Dakwaan"]
  ];
  return `
    <nav class="phase-tabs" aria-label="Fase kasus">
      ${phases.map(([screen, label]) => {
        const open = canOpenPhase(current, screen);
        const active = state.screen === screen;
        return `
          <button
            class="phase-tab ${active ? "active" : ""} ${open ? "" : "locked"}"
            data-action="phase"
            data-screen="${screen}"
            type="button">
            ${escapeHtml(label)}
          </button>
        `;
      }).join("")}
    </nav>
  `;
}

function canOpenPhase(current, screen) {
  const caseState = getCaseState(current.id);
  if (screen === "briefing" || screen === "scene") return true;
  if (screen === "board") return true;
  if (screen === "documents") return getBoardProgress(current, caseState).correct >= 4 || caseState.docSolved;
  if (screen === "interrogation") return caseState.docSolved || caseState.evidence.length === current.evidence.length;
  if (screen === "prosecution") return caseState.evidence.length === current.evidence.length;
  return false;
}

function renderMenu() {
  const hasProgress = Object.values(state.cases).some((caseState) => caseState.evidence.length || caseState.completed);
  shell(`
    <section class="screen menu-screen">
      <div class="menu-copy">
        <p class="eyebrow">Detective Puzzle Mystery</p>
        <h1>Operasi Bersih</h1>
        <p class="lead">Jadilah penyidik muda yang menutup tiga perkara korupsi fiktif melalui bukti lapangan, analisis dokumen, interogasi, dan dakwaan yang kuat.</p>
        <div class="menu-actions">
          <button class="primary-button" data-action="case-select" type="button">Mulai Operasi</button>
          <button class="ghost-button" data-action="continue" type="button" ${hasProgress ? "" : "disabled"}>Lanjutkan</button>
          <button class="ghost-button" data-action="settings" type="button">Pengaturan</button>
          <button class="ghost-button" data-action="reset-all" type="button">Reset Data</button>
        </div>
      </div>
      <div class="casefile-art" aria-hidden="true">
        <div class="magnifier"></div>
      </div>
    </section>
  `, false);
}

function renderCaseSelect() {
  shell(`
    <section class="screen">
      <div class="section-title">
        <div>
          <p class="eyebrow">Peta Kasus</p>
          <h1>Pilih Operasi</h1>
        </div>
        <button class="ghost-button" data-action="go-menu" type="button">Menu Utama</button>
      </div>
      <div class="case-grid">
        ${CASES.map((item, index) => {
          const caseState = getCaseState(item.id);
          const completed = state.completed.includes(item.id) || caseState.completed;
          const locked = index > 0 && !state.completed.includes(CASES[index - 1].id);
          return `
            <article class="case-card ${locked ? "locked" : ""}">
              <div>
                <span class="case-number">${item.number}</span>
                <h2>${escapeHtml(item.title)}</h2>
                <p>${escapeHtml(item.subtitle)}</p>
                <div class="case-meta">
                  <span class="tag teal">${escapeHtml(item.setting)}</span>
                  <span class="tag red">${completed ? "Ditutup" : locked ? "Terkunci" : "Aktif"}</span>
                </div>
                <p>${escapeHtml(item.modus)}</p>
              </div>
              <button class="${completed ? "ghost-button" : "primary-button"}" data-action="${completed ? "replay-case" : "open-case"}" data-case="${item.id}" type="button" ${locked ? "disabled" : ""}>
                ${completed ? "Main Ulang" : "Buka Berkas"}
              </button>
            </article>
          `;
        }).join("")}
      </div>
    </section>
  `);
}

function renderBriefing(current) {
  shell(`
    <section class="screen">
      ${renderPhaseNav(current)}
      <div class="phase-header">
        <div>
          <p class="eyebrow">Fase 1</p>
          <h1>Briefing</h1>
          <p>${escapeHtml(current.subtitle)}</p>
        </div>
        <button class="primary-button" data-action="phase" data-screen="scene" type="button">Ke Lokasi</button>
      </div>
      <div class="briefing-grid">
        <section class="panel">
          <h2>Ringkasan Kasus</h2>
          <div class="dossier-list">
            <div class="dossier-item"><span>Setting</span><strong>${escapeHtml(current.setting)}</strong></div>
            <div class="dossier-item"><span>Modus</span><strong>${escapeHtml(current.modus)}</strong></div>
            <div class="dossier-item"><span>Target Berkas</span><strong>Aliran dana, akses pelaku, dan bukti pendukung yang saling cocok.</strong></div>
          </div>
          ${current.briefing.map((line) => `<p>${escapeHtml(line)}</p>`).join("")}
        </section>
        <aside class="panel">
          <h2>Tim Operasi</h2>
          <div class="people-list">
            ${current.people.map(([name, role]) => `
              <div class="person-row">
                <span class="avatar">${initials(name)}</span>
                <div><strong>${escapeHtml(name)}</strong><small>${escapeHtml(role)}</small></div>
              </div>
            `).join("")}
          </div>
        </aside>
      </div>
    </section>
  `);
}

function renderScene(current) {
  const caseState = getCaseState(current.id);
  const allFound = current.evidence.every((item) => caseState.evidence.includes(item.id));
  shell(`
    <section class="screen">
      ${renderPhaseNav(current)}
      <div class="phase-header">
        <div>
          <p class="eyebrow">Fase 2</p>
          <h1>Pengumpulan Bukti</h1>
          <p>${escapeHtml(current.setting)}</p>
        </div>
        <button class="primary-button" data-action="phase" data-screen="board" type="button">Papan Investigasi</button>
      </div>
      <div class="scene-layout">
        <div class="scene-stage">
          <img src="${current.sceneAsset}" alt="${escapeHtml(current.setting)}">
          ${current.evidence.map((item) => {
            const found = caseState.evidence.includes(item.id);
            return `
              <button
                class="hotspot ${found ? "found" : ""}"
                style="--x:${item.hotspot.x};--y:${item.hotspot.y};--w:${item.hotspot.w};--h:${item.hotspot.h};"
                data-action="collect-evidence"
                data-evidence="${item.id}"
                type="button"
                aria-label="${escapeHtml(item.title)}">
                <span>${escapeHtml(item.short)}</span>
              </button>
            `;
          }).join("")}
        </div>
        <aside class="evidence-panel">
          <h2>Target Bukti</h2>
          <div class="evidence-list">
            ${current.evidence.map((item) => {
              const found = caseState.evidence.includes(item.id);
              return `
                <div class="evidence-row ${found ? "found" : ""}">
                  <span class="check-dot" aria-hidden="true"></span>
                  <div>
                    <strong>${escapeHtml(item.short)}</strong>
                    <small>${found ? escapeHtml(item.clue) : escapeHtml(item.type)}</small>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
          <div class="menu-actions">
            <button class="primary-button" data-action="phase" data-screen="board" type="button" ${caseState.evidence.length > 0 || allFound ? "" : "disabled"}>Susun Bukti</button>
          </div>
        </aside>
      </div>
    </section>
  `);
}

function renderBoard(current) {
  const caseState = getCaseState(current.id);
  const progress = getBoardProgress(current, caseState);
  const collected = current.evidence.filter((item) => caseState.evidence.includes(item.id));
  shell(`
    <section class="screen">
      ${renderPhaseNav(current)}
      <div class="phase-header">
        <div>
          <p class="eyebrow">Fase 3</p>
          <h1>Papan Investigasi</h1>
          <p>Kaitan bukti: ${progress.correct}/${progress.total}</p>
        </div>
        <button class="primary-button" data-action="phase" data-screen="documents" type="button" ${progress.correct >= 4 ? "" : "disabled"}>Analisis Dokumen</button>
      </div>
      <div class="tool-grid">
        <aside class="tool-panel">
          <h2>Bukti Terkumpul</h2>
          <div class="evidence-bank">
            ${collected.length === 0 ? `
              <p>Belum ada bukti di berkas. Lokasi investigasi tetap bisa dibuka dari fase Bukti.</p>
              <button class="primary-button" data-action="phase" data-screen="scene" type="button">Ke Lokasi</button>
            ` : collected.map((item) => {
              const assigned = caseState.board[item.id];
              return `
                <button
                  class="evidence-token ${ui.selectedEvidence === item.id ? "selected" : ""} ${assigned ? "assigned" : ""}"
                  draggable="true"
                  data-action="select-evidence"
                  data-evidence="${item.id}"
                  type="button">
                  <strong>${escapeHtml(item.short)}</strong>
                  <small>${escapeHtml(assigned ? `Terpasang di ${slotTitle(current, assigned)}` : item.clue)}</small>
                </button>
              `;
            }).join("")}
          </div>
        </aside>
        <section class="tool-panel">
          <h2>Relasi Fakta</h2>
          <div class="board-grid">
            ${current.boardSlots.map((slot) => {
              const pinned = Object.entries(caseState.board)
                .filter(([, slotId]) => slotId === slot.id)
                .map(([evidenceId]) => findEvidence(current, evidenceId))
                .filter(Boolean);
              return `
                <button class="board-slot" data-action="assign-slot" data-slot="${slot.id}" type="button">
                  <h3>${escapeHtml(slot.title)}</h3>
                  <p>${escapeHtml(slot.prompt)}</p>
                  <div class="pin-list">
                    ${pinned.map((item) => `<span class="pin">${escapeHtml(item.short)}</span>`).join("")}
                  </div>
                </button>
              `;
            }).join("")}
          </div>
        </section>
      </div>
    </section>
  `);
  bindDragAndDrop(current);
}

function renderDocuments(current) {
  const caseState = getCaseState(current.id);
  const puzzle = current.docPuzzle;
  shell(`
    <section class="screen">
      ${renderPhaseNav(current)}
      <div class="phase-header">
        <div>
          <p class="eyebrow">Fase 3</p>
          <h1>Analisis Dokumen</h1>
          <p>${escapeHtml(puzzle.title)}</p>
        </div>
        <button class="primary-button" data-action="phase" data-screen="interrogation" type="button" ${caseState.docSolved ? "" : "disabled"}>Interogasi</button>
      </div>
      <div class="tool-grid">
        <section class="tool-panel">
          <h2>Perbandingan Berkas</h2>
          <div class="ledger-grid">
            ${puzzle.rows.map((row, index) => `
              <div class="ledger-row ${index === 0 ? "header" : ""}">
                ${row.map((cell) => `<span>${escapeHtml(cell)}</span>`).join("")}
              </div>
            `).join("")}
          </div>
        </section>
        <aside class="tool-panel">
          <h2>Temuan Audit</h2>
          <div class="option-grid">
            ${puzzle.options.map((option) => {
              const selected = caseState.docs.includes(option.id);
              return `
                <button class="option-button ${selected ? "selected" : ""}" data-action="toggle-doc" data-option="${option.id}" type="button">
                  ${escapeHtml(option.text)}
                </button>
              `;
            }).join("")}
          </div>
          <div class="menu-actions">
            <button class="primary-button" data-action="solve-docs" type="button">${caseState.docSolved ? "Audit Valid" : "Kunci Temuan"}</button>
          </div>
        </aside>
      </div>
    </section>
  `);
}

function renderInterrogation(current) {
  const caseState = getCaseState(current.id);
  const selected = current.suspects.find((suspect) => suspect.id === ui.selectedSuspect) || current.suspects[0];
  ui.selectedSuspect = selected.id;
  shell(`
    <section class="screen">
      ${renderPhaseNav(current)}
      <div class="phase-header">
        <div>
          <p class="eyebrow">Fase 3</p>
          <h1>Interogasi</h1>
          <p>Kontradiksi kunci: ${getAskedKeyCount(current, caseState)}/${current.requiredQuestions.length}</p>
        </div>
        <button class="primary-button" data-action="phase" data-screen="prosecution" type="button" ${canOpenPhase(current, "prosecution") ? "" : "disabled"}>Dakwaan</button>
      </div>
      <div class="interrogation-layout">
        <aside class="dialog-panel">
          <h2>Saksi dan Tersangka</h2>
          <div class="suspect-list">
            ${current.suspects.map((suspect) => `
              <button class="suspect-button ${suspect.id === selected.id ? "selected" : ""}" data-action="select-suspect" data-suspect="${suspect.id}" type="button">
                <span class="avatar">${escapeHtml(suspect.initials)}</span>
                <span><strong>${escapeHtml(suspect.name)}</strong><small>${escapeHtml(suspect.role)}</small></span>
              </button>
            `).join("")}
          </div>
        </aside>
        <section class="dialog-panel">
          <h2>${escapeHtml(selected.name)}</h2>
          <p>${escapeHtml(selected.bio)}</p>
          <div class="question-list">
            ${selected.questions.map((question) => {
              const asked = caseState.asked.includes(question.id);
              const ready = question.requires.every((id) => caseState.evidence.includes(id));
              const needed = question.requires.map((id) => findEvidence(current, id)?.short).filter(Boolean).join(", ");
              return `
                <button class="question-button ${asked ? "asked" : ""}" data-action="ask-question" data-suspect="${selected.id}" data-question="${question.id}" type="button" ${ready ? "" : "disabled"}>
                  <strong>${escapeHtml(question.text)}</strong>
                  <small>${asked ? "Masuk catatan interogasi" : ready ? "Siap diajukan" : `Perlu bukti: ${needed}`}</small>
                </button>
              `;
            }).join("")}
          </div>
          <div class="transcript">
            <strong>Catatan</strong>
            <p>${escapeHtml(ui.lastTranscript || "Pilih pertanyaan yang sudah didukung bukti.")}</p>
          </div>
        </section>
      </div>
    </section>
  `);
}

function renderProsecution(current) {
  const caseState = getCaseState(current.id);
  const readiness = getReadiness(current, caseState);
  const collected = current.evidence.filter((item) => caseState.evidence.includes(item.id));
  shell(`
    <section class="screen">
      ${renderPhaseNav(current)}
      <div class="phase-header">
        <div>
          <p class="eyebrow">Fase 4</p>
          <h1>Penuntutan</h1>
          <p>Susun dakwaan dengan pelaku utama dan bukti yang saling mendukung.</p>
        </div>
        <button class="danger-button" data-action="submit-accusation" type="button">Ajukan Dakwaan</button>
      </div>
      <div class="prosecution-layout">
        <section class="tool-panel">
          <h2>Kesiapan Berkas</h2>
          <div class="readiness">
            ${[
              ["Bukti", readiness.evidence],
              ["Papan", readiness.board],
              ["Dokumen", readiness.docs],
              ["Interogasi", readiness.interrogation]
            ].map(([label, value]) => `
              <div class="readiness-row">
                <strong>${label}</strong>
                <span class="bar"><span style="--value:${value}"></span></span>
                <span>${value}%</span>
              </div>
            `).join("")}
          </div>
          <h2>Pilih Pelaku</h2>
          <div class="prosecution-grid">
            ${current.suspects.map((suspect) => `
              <button class="accuse-button ${ui.accusationSuspect === suspect.id ? "selected" : ""}" data-action="select-accused" data-suspect="${suspect.id}" type="button">
                <strong>${escapeHtml(suspect.name)}</strong>
                <small>${escapeHtml(suspect.role)}</small>
              </button>
            `).join("")}
          </div>
        </section>
        <aside class="tool-panel">
          <h2>Lampiran Bukti</h2>
          <div class="prosecution-grid">
            ${collected.map((item) => {
              const selected = ui.prosecutionEvidence.has(item.id);
              return `
                <button class="chip-button ${selected ? "selected" : ""}" data-action="toggle-prosecution-evidence" data-evidence="${item.id}" type="button">
                  <strong>${escapeHtml(item.short)}</strong>
                  <small>${escapeHtml(item.clue)}</small>
                </button>
              `;
            }).join("")}
          </div>
        </aside>
      </div>
    </section>
  `);
}

function renderResult() {
  const result = state.result;
  const current = CASE_MAP[result?.caseId] || getCurrentCase() || CASES[0];
  const caseState = getCaseState(current.id);
  const success = result?.type === "success";
  const pressureFail = result?.type === "pressure";
  const wrongSuspect = current.suspects.find((suspect) => suspect.id === result?.suspectId);
  const readiness = getReadiness(current, caseState);
  const nextCase = CASES.find((item, index) => index > current.number - 1 && !state.completed.includes(item.id));
  shell(`
    <section class="screen">
      <div class="result-panel">
        <p class="eyebrow">${success ? "Kasus Ditutup" : "Dakwaan Ditolak"}</p>
        <h1>${success ? escapeHtml(current.title) : pressureFail ? "Berkas Kehilangan Kredibilitas" : "Berkas Belum Menang"}</h1>
        <p>${success ? escapeHtml(current.closing) : pressureFail ? "Terlalu banyak temuan lemah membuat supervisi meminta kasus diulang dari awal." : `Dakwaan terhadap ${escapeHtml(wrongSuspect?.name || "tersangka")} belum bisa dipertahankan.`}</p>
        <div class="result-score">
          <div class="score-box"><span>Bukti</span><strong>${caseState.evidence.length}/${current.evidence.length}</strong></div>
          <div class="score-box"><span>Berkas</span><strong>${readiness.total}%</strong></div>
          <div class="score-box"><span>Kredibilitas</span><strong>${caseState.pressure}/${MAX_PRESSURE}</strong></div>
          <div class="score-box"><span>Status</span><strong>${success ? "Tutup" : "Ulang"}</strong></div>
        </div>
        <div class="menu-actions">
          ${success && nextCase ? `<button class="primary-button" data-action="open-case" data-case="${nextCase.id}" type="button">Kasus Berikutnya</button>` : ""}
          ${success && !nextCase ? `<button class="primary-button" data-action="case-select" type="button">Lihat Semua Kasus</button>` : ""}
          ${!success && !pressureFail ? `<button class="primary-button" data-action="phase" data-screen="prosecution" type="button">Perbaiki Dakwaan</button>` : ""}
          ${!success ? `<button class="ghost-button" data-action="reset-case" data-case="${current.id}" type="button">Ulang Kasus</button>` : ""}
          <button class="ghost-button" data-action="case-select" type="button">Peta Kasus</button>
        </div>
      </div>
    </section>
  `);
}

function renderSettings() {
  shell(`
    <section class="screen">
      <div class="section-title">
        <div>
          <p class="eyebrow">Pengaturan</p>
          <h1>Preferensi</h1>
        </div>
        <button class="ghost-button" data-action="case-select" type="button">Kembali</button>
      </div>
      <div class="settings-list">
        ${settingRow("contrast", "Kontras tinggi", "Membuat garis dan warna status lebih tegas.")}
        ${settingRow("reduceMotion", "Kurangi animasi", "Mematikan transisi kecil pada tombol dan panel.")}
        ${settingRow("sound", "Suara sistem", "Mengaktifkan nada pendek saat bukti atau temuan berhasil.")}
        ${settingRow("bgm", "BGM investigasi", "Musik latar orisinal dari synth browser, bebas copyright dan pelan.")}
      </div>
    </section>
  `);
}

function settingRow(key, title, description) {
  const active = Boolean(state.settings[key]);
  return `
    <div class="setting-row">
      <div>
        <h2>${escapeHtml(title)}</h2>
        <p>${escapeHtml(description)}</p>
      </div>
      <button class="toggle ${active ? "on" : ""}" data-action="toggle-setting" data-setting="${key}" type="button" aria-pressed="${active}"></button>
    </div>
  `;
}

function initials(name) {
  return name.split(/\s+/).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
}

function findEvidence(current, evidenceId) {
  return current.evidence.find((item) => item.id === evidenceId);
}

function slotTitle(current, slotId) {
  return current.boardSlots.find((slot) => slot.id === slotId)?.title || "papan";
}

function getBoardProgress(current, caseState) {
  const total = current.boardSlots.reduce((sum, slot) => sum + slot.accepts.length, 0);
  const correct = Object.entries(caseState.board).filter(([evidenceId, slotId]) => {
    const slot = current.boardSlots.find((item) => item.id === slotId);
    return slot && slot.accepts.includes(evidenceId);
  }).length;
  return { correct, total };
}

function getAskedKeyCount(current, caseState) {
  return current.requiredQuestions.filter((id) => caseState.asked.includes(id)).length;
}

function getReadiness(current, caseState) {
  const evidence = Math.round((current.requiredDakwaan.filter((id) => caseState.evidence.includes(id)).length / current.requiredDakwaan.length) * 100);
  const boardProgress = getBoardProgress(current, caseState);
  const board = Math.round((boardProgress.correct / boardProgress.total) * 100);
  const docs = caseState.docSolved ? 100 : 0;
  const interrogation = Math.round((getAskedKeyCount(current, caseState) / current.requiredQuestions.length) * 100);
  const total = Math.round((evidence + board + docs + interrogation) / 4);
  return { evidence, board, docs, interrogation, total };
}

function collectEvidence(current, evidenceId) {
  const caseState = getCaseState(current.id);
  const evidence = findEvidence(current, evidenceId);
  if (!evidence) return;
  if (caseState.evidence.includes(evidenceId)) {
    showToast(`${evidence.short} sudah masuk papan.`);
    return;
  }
  caseState.evidence.push(evidenceId);
  saveState();
  playTone("good");
  showToast(`${evidence.short} ditemukan.`);
  render();
}

function assignEvidence(current, slotId, evidenceId) {
  const caseState = getCaseState(current.id);
  const slot = current.boardSlots.find((item) => item.id === slotId);
  const evidence = findEvidence(current, evidenceId);
  if (!slot || !evidence) return;
  if (!caseState.evidence.includes(evidenceId)) {
    showToast("Bukti itu belum terkumpul.");
    return;
  }
  if (slot.accepts.includes(evidenceId)) {
    caseState.board[evidenceId] = slotId;
    ui.selectedEvidence = null;
    saveState();
    playTone("good");
    showToast(`${evidence.short} cocok dengan ${slot.title}.`);
    render();
    return;
  }
  losePressure(current, `${evidence.short} tidak menguatkan ${slot.title}.`);
}

function solveDocs(current) {
  const caseState = getCaseState(current.id);
  const correct = current.docPuzzle.options.filter((item) => item.correct).map((item) => item.id).sort().join("|");
  const selected = [...caseState.docs].sort().join("|");
  if (selected === correct) {
    caseState.docSolved = true;
    saveState();
    playTone("done");
    showToast("Temuan audit valid.");
    render();
    return;
  }
  losePressure(current, "Temuan audit belum konsisten.");
}

function askQuestion(current, suspectId, questionId) {
  const caseState = getCaseState(current.id);
  const suspect = current.suspects.find((item) => item.id === suspectId);
  const question = suspect?.questions.find((item) => item.id === questionId);
  if (!question) return;
  const ready = question.requires.every((id) => caseState.evidence.includes(id));
  if (!ready) {
    showToast("Bukti pendukung belum cukup.");
    return;
  }
  if (!caseState.asked.includes(questionId)) {
    caseState.asked.push(questionId);
  }
  ui.lastTranscript = question.answer;
  saveState();
  playTone(question.key ? "done" : "good");
  render();
}

function submitAccusation(current) {
  const caseState = getCaseState(current.id);
  if (!ui.accusationSuspect) {
    showToast("Pilih pelaku utama.");
    return;
  }
  const readiness = getReadiness(current, caseState);
  const requiredSelected = current.requiredDakwaan.every((id) => ui.prosecutionEvidence.has(id));
  const ready = readiness.total === 100 && requiredSelected;
  if (ui.accusationSuspect !== current.culprit) {
    caseState.pressure = Math.max(0, caseState.pressure - 1);
    state.result = { type: caseState.pressure === 0 ? "pressure" : "wrong", caseId: current.id, suspectId: ui.accusationSuspect };
    state.screen = "result";
    saveState();
    playTone("bad");
    render();
    return;
  }
  if (!ready) {
    state.result = { type: "insufficient", caseId: current.id, suspectId: ui.accusationSuspect };
    state.screen = "result";
    saveState();
    playTone("bad");
    render();
    return;
  }
  caseState.completed = true;
  if (!state.completed.includes(current.id)) state.completed.push(current.id);
  state.result = { type: "success", caseId: current.id };
  state.screen = "result";
  saveState();
  playTone("done");
  render();
}

function losePressure(current, message) {
  const caseState = getCaseState(current.id);
  caseState.pressure = Math.max(0, caseState.pressure - 1);
  if (caseState.pressure === 0) {
    state.result = { type: "pressure", caseId: current.id };
    state.screen = "result";
  }
  saveState();
  playTone("bad");
  render();
  showToast(message);
}

function resetCase(caseId) {
  delete state.cases[caseId];
  state.completed = state.completed.filter((id) => id !== caseId);
  const caseIndex = CASES.findIndex((item) => item.id === caseId);
  state.completed = state.completed.filter((id) => CASES.findIndex((item) => item.id === id) < caseIndex);
  ui = {
    selectedEvidence: null,
    selectedSuspect: null,
    accusationSuspect: null,
    prosecutionEvidence: new Set(),
    lastTranscript: null
  };
  saveState();
  go("briefing", caseId);
}

function bindDragAndDrop(current) {
  app.querySelectorAll(".evidence-token").forEach((token) => {
    token.addEventListener("dragstart", (event) => {
      event.dataTransfer.setData("text/plain", token.dataset.evidence);
    });
  });
  app.querySelectorAll(".board-slot").forEach((slot) => {
    slot.addEventListener("dragover", (event) => {
      event.preventDefault();
      slot.classList.add("drag-over");
    });
    slot.addEventListener("dragleave", () => slot.classList.remove("drag-over"));
    slot.addEventListener("drop", (event) => {
      event.preventDefault();
      slot.classList.remove("drag-over");
      const evidenceId = event.dataTransfer.getData("text/plain");
      assignEvidence(current, slot.dataset.slot, evidenceId);
    });
  });
}

app.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;
  const current = getCurrentCase();
  if (action !== "toggle-setting") startBgm();

  if (action === "go-menu") return go("menu", null);
  if (action === "case-select" || action === "continue") return go("caseSelect", state.currentCaseId);
  if (action === "settings") return go("settings", state.currentCaseId);

  if (action === "reset-all") {
    const confirmed = window.confirm("Reset semua progres Operasi Bersih?");
    if (!confirmed) return;
    state = structuredClone(DEFAULT_STATE);
    ui.prosecutionEvidence = new Set();
    saveState();
    return render();
  }

  if (action === "toggle-setting") {
    const key = target.dataset.setting;
    state.settings[key] = !state.settings[key];
    if (key === "bgm") state.settings.bgm ? startBgm() : stopBgm();
    saveState();
    return render();
  }

  if (action === "open-case" || action === "replay-case") {
    const caseId = target.dataset.case;
    if (action === "replay-case") {
      state.cases[caseId] = createCaseState();
    }
    getCaseState(caseId);
    return go("briefing", caseId);
  }

  if (action === "reset-case") {
    return resetCase(target.dataset.case);
  }

  if (action === "phase" && current) {
    const screen = target.dataset.screen;
    if (!canOpenPhase(current, screen)) {
      showToast("Fase ini perlu bukti tambahan.");
      return;
    }
    return go(screen, current.id);
  }

  if (!current) return;

  if (action === "collect-evidence") {
    return collectEvidence(current, target.dataset.evidence);
  }

  if (action === "select-evidence") {
    ui.selectedEvidence = target.dataset.evidence;
    return render();
  }

  if (action === "assign-slot") {
    if (!ui.selectedEvidence) {
      showToast("Pilih bukti dari daftar.");
      return;
    }
    return assignEvidence(current, target.dataset.slot, ui.selectedEvidence);
  }

  if (action === "toggle-doc") {
    const caseState = getCaseState(current.id);
    const optionId = target.dataset.option;
    caseState.docs = caseState.docs.includes(optionId)
      ? caseState.docs.filter((id) => id !== optionId)
      : [...caseState.docs, optionId];
    caseState.docSolved = false;
    saveState();
    return render();
  }

  if (action === "solve-docs") {
    return solveDocs(current);
  }

  if (action === "select-suspect") {
    ui.selectedSuspect = target.dataset.suspect;
    ui.lastTranscript = null;
    return render();
  }

  if (action === "ask-question") {
    return askQuestion(current, target.dataset.suspect, target.dataset.question);
  }

  if (action === "select-accused") {
    ui.accusationSuspect = target.dataset.suspect;
    return render();
  }

  if (action === "toggle-prosecution-evidence") {
    const id = target.dataset.evidence;
    if (ui.prosecutionEvidence.has(id)) ui.prosecutionEvidence.delete(id);
    else ui.prosecutionEvidence.add(id);
    return render();
  }

  if (action === "submit-accusation") {
    return submitAccusation(current);
  }
});

render();
