pages.home = [
    // 1. HERO — pembuka yang bicara tentang ekosistem, bukan personal branding
    {
        section: 'hero',
        title: 'Beberapa sistem yang lahir dari kebutuhan yang __nyata__, bukan sekadar rencana bisnis.',
        tagline: 'Cerita di balik ekosistem Sismadi',
        description: 'Ekosistem ini dibangun bertahap, dimulai dari proyek kecil, dan tumbuh karena dipakai sungguh-sungguh di lapangan — bukan dirancang di atas kertas terlebih dahulu. Prosesnya melibatkan latar belakang akademik sekaligus pengalaman praktik langsung.',
        badges: [
            'Dimulai dari satu proyek kecil, tahun 2019'
        ],
        cta: {
            text: 'Lihat Produk',
            link: 'about/produk'
        },
        imgClass: 'di-sismadi'
    },

    // 2. TIMELINE + LEDGER — fakta apa adanya, tanpa bumbu berlebihan
    {
        section: 'article',
        rightCol: {
            subtitle: 'Perjalanan yang membentuk ekosistem ini',
            lines: [
                '### 2019 — Ktupad',
                'HKI EC00201952487 · PHP',
                'Proyek pertama yang jadi titik awal — sederhana, masih banyak yang perlu diperbaiki, tapi jadi dasar untuk belajar lebih jauh.',
                '---',
                '### 2023 — BayamJS',
                'HKI EC00202367008',
                'Hasil belajar dari proyek sebelumnya — arsitekturnya dirapikan, pendekatannya lebih ringan.',
                '---',
                '### 2024 — DonatJS',
                'HKI EC00202414144',
                'Versi yang dipakai sampai sekarang, jadi dasar untuk produk-produk lain di ekosistem ini.'
            ]
        },
        leftCol: {
            subtitle: 'Sekadar catatan, bukan pencapaian — bisa diperiksa langsung',
            lines: [
                '**7 tahun** — proses yang berjalan sejak 2019, masih terus berlanjut',
                '**7 HKI** — karya cipta yang sudah didaftarkan secara resmi',
                '**1 paten** — masih dalam tahap pemeriksaan substantif di DJKI',
                '**SINTA** — sebagian hasil kerja dipublikasikan sebagai tulisan akademik',
                '**3 sertifikasi BNSP** — asesor kompetensi, berlaku sampai 2027'
            ]
        }
    },

    // 3. EMPAT PRODUK — deskripsi disederhanakan, tanpa perbandingan/klaim berlebihan
    {
        section: 'titleHero',
        title: 'Dari proses ini, ada empat sistem yang sedang berjalan',
        description: 'Silakan lihat yang paling relevan dengan kebutuhan Anda'
    },
    {
        section: 'features',
        items: [
            {
                icon: 'di-edu',
                title: 'Untuk Institusi Pendidikan — Sismadi SIS',
                content: 'Sistem akademik yang disusun dengan memperhatikan bagaimana kampus sebenarnya bekerja sehari-hari. Prosesnya berangkat dari riset yang didanai hibah PDP dan sempat dipublikasikan secara akademik (SINTA), serta melibatkan orang-orang yang memang berada di lingkungan pendidikan tinggi.',
                linkText: 'Lihat Sismadi SIS &raquo;',
                linkTarget: 'https://sis.sismadi.co.id'
            },
            {
                icon: 'di-code',
                title: 'Untuk Belajar Mandiri — Piawai',
                content: 'Materi belajar yang disusun berdasarkan pengalaman mengerjakan proyek sungguhan, bukan simulasi semata. Sebagian materi dilengkapi sertifikat kompetensi BNSP bagi yang menyelesaikannya.',
                linkText: 'Mulai Belajar Gratis &raquo;',
                linkTarget: 'https://piawai.id'
            },
            {
                icon: 'di-cart',
                title: 'Untuk UMKM & Ritel — Stokbarang',
                content: 'Bantu mengelola stok, kasir, dan laporan toko dari satu tempat. Dipakai untuk kebutuhan sehari-hari toko dan gudang kecil-menengah, termasuk kondisi ketika koneksi internet sedang tidak stabil.',
                linkText: 'Coba Gratis Sekarang &raquo;',
                linkTarget: 'https://stokbarang.id'
            },
            {
                icon: 'di-chart',
                title: 'Untuk Instansi & Korporat — Sismadi ERP',
                content: 'Sistem yang dikembangkan dengan mempertimbangkan kebutuhan tata kelola dan audit di lingkungan instansi/korporat. Pernah digunakan dalam proyek bersama Kementerian dan korporat.',
                linkText: 'Ajukan Proposal &raquo;',
                linkTarget: 'https://erp.sismadi.co.id'
            }
        ]
    },


    // 4. FOOTER — info organisasi, personal branding dialihkan ke wawan.sismadi.com
    {
        section: 'titleHero',
        title: 'Ekosistem ini dikembangkan bertahap, dengan latar belakang akademik dan pengalaman praktik lapangan.',
        description: 'Profil dan cerita personal di balik ekosistem ini ada di <a href="https://wawan.sismadi.com" target="_blank">wawan.sismadi.com</a>. Untuk kebutuhan resmi &amp; legalitas, kunjungi <a href="https://sismadi.co.id" target="_blank">sismadi.co.id</a>.'
    }
];
