# Migration Roadmap — Nasution Boy

- [x] Import public Instagram photo posts and album images as local WebP media
- [x] Add a compact photo gallery with enlarged album viewing and verify phone/desktop

- [x] Optimize local media with responsive WebP sizes, lazy loading, async decoding, and stable image dimensions

- [x] Bundle all site content and media locally, add Vercel build configuration, and verify every route uses local media without CDN requests
- [x] Remove the additional-review button and keep all filtered reviews accessible in a horizontal list
- [x] Remove jenis kerja sama, jumlah orang, and ide konsep fields from the collaboration form and format the copied DM neatly
- [x] Match category image frames to the square artwork and verify mobile/desktop
- [x] Bring the additional-review button closer and ensure clicking reveals the newly added Reels
- [x] Give category and Reel image frames gently curved corners

- [x] Import all 416 publicly accessible Reels (402 new), preserve existing reviews, compress covers to WebP, prevent duplicates, and verify incremental loading/filters/layout
- [x] Import every additional publicly accessible Reel from @nasutionboy, deduplicate existing entries, compress covers to WebP, and verify filters/layout (14 total; Instagram exposes the latest 12 while logged out)

- [x] Add polished, lightweight homepage motion: staged hero entrance, staggered scroll reveals, card interactions, and reduced-motion support

- [x] Refine the recommendation section with professional copy and no AI/example wording
- [x] Tighten spacing between homepage sections across screens
- [x] Refine the coverage area section into a compact, polished layout
- [x] Preserve the original green and alternate tinted/green sections with light sections, rather than replacing the green
- [x] Refine all section headings and add subtle entrance animations

- [x] Keep Reel covers uncropped and make the "Yang saya review" images and typography more compact across screens

- [x] Import six identifiable additional reviews directly from @nasutionboy's publicly accessible Reels, compress covers, and verify category/region filters (13 total at that step)

- [x] Re-upload all 14 active media assets (illustrations, logo, Reel cover, 5 storyline pages, PDF, favicon) to this project's CDN
- [x] Migrate design system tokens, fonts, and homepage (`/`)
- [x] Migrate Storyline Callum page (`/storyline-callum`)
- [x] Inspect GitHub repository (`remix-of-remix-of-remix-of-remix-of-nasution-boy-reviews-4`) and record capability ledger
- [x] Install `html-to-image` and `jspdf`, migrate Invoice 3Second page (`/invoice-3second`) and export logic
- [x] Run tests (`vitest`) and verify all 3 routes (`/`, `/storyline-callum`, `/invoice-3second`) in browser
- [x] Update ledger status to verified and commit changes
- [x] Compress all 12 images to WebP, update pointers, and remove old unoptimized asset pointers
- [x] Remove excessive decorative numbers across the homepage
- [x] Add "Jumlah orang bisa request" (request how many people come along) to the brand collaboration section
- [x] Verify build, tests, visual screenshots, and commit updates
- [x] Redesign brand collaboration section to be compact and dynamic on mobile
- [x] Build "ajukan kerja sama" form: copy the filled text to the clipboard and open Instagram DM @nasutionboy
- [x] Add Kuliner & Kafe example review reel (https://www.instagram.com/reel/DJd0Yucyv4g/) to the review section
- [x] Add Hotel & Penginapan example review reel (https://www.instagram.com/reel/DJBUZp4y4qY/) to the review section
- [x] Add Tempat Wisata example review reel (https://www.instagram.com/reel/DHspO7gSEUx/) to the review section
- [x] Fix duplicated play button on reel covers (Instagram og:image already has one baked in)- [x] Show "Yang saya review" categories as a 2x2 grid instead of a slider
- [x] Remove "Cerita kolaborasi" section from the homepage
- [x] Add review reel "Kafe Vintage Garut" (https://www.instagram.com/reel/C5vPk95xBVy/) to the review section
- [x] Add review reel "Ngopi di Kafe Garut" (https://www.instagram.com/reel/C53DIg-xg5H/) to the review section
- [x] Add review reel "Sandal Callum 3Second" (https://www.instagram.com/reel/DgU1MpTvmaH/) to the review section
- [x] Split reviews by category (kuliner, penginapan, lifestyle, etc.); category filter as a compact dropdown, region as chips
- [x] Add in-app AI suggestion: paste reel caption/transcript, model suggests category + region + reason via AI Gateway
- [x] Correct review regions: Depok entries become Yogyakarta, Sandal Callum becomes Garut
- [x] Limit the photo gallery to photos that feature the creator himself (27 posts, 49 photos)
- [x] Make each gallery frame follow its photo's shape (no empty bands, no cropping)
- [x] Cinematic noodle-spill video (from a real noodle photo) as the homepage hero banner
- [x] Fit the hero banner to the video's 16:9 shape; remove the "Cerita dari Jawa Barat" line
- [x] Recolor the site to an elegant black and brown palette (per uploaded reference)
- [x] Mention the 150+ team members who can help businesses in the Tentang section
- [x] Split the homepage into app-like pages (Beranda, Review, Galeri, Kerja sama, Kurasi) with a mobile bottom tab bar
- [x] Pindah halaman selalu mulai dari atas
- [x] Perbagus menu tombol di bawah layar HP biar bagus dan menarik
- [x] Tulisan "Nasution Boy" di banner utama diberi animasi warna yang keren
- [x] Tambahkan tautan lompat ke konten utama yang terlihat saat mendapat fokus keyboard
- [x] Rapikan dan presisikan seluruh halaman pada tablet serta semua ukuran layar
- [x] Tanam semua konten (gambar, video, teks) di dalam web agar tidak hilang saat diremix
- [x] Tata ulang "Tentang saya" di tablet (foto + teks sejajar, kartu angka penuh di bawah)
- [x] Campaign "Review bareng Tion": bonus link bio keren untuk usaha (Beranda + Kerja sama)
- [x] Percantik bagian campaign agar menarik bagi pemilik usaha
- [x] Halaman baru campaign: tombol "Ikut campaign" membuka halaman dengan contoh link bio keren (seperti Linktree)
- [x] Contoh link bio jadi halaman sungguhan dengan fitur lengkap (menu berfoto, promo, reservasi, galeri, ulasan, tanya jawab)
- [x] Animasi kopi buatan AI di bagian atas contoh link bio (referensi Pinterest)
- [x] Latar link bio cokelat muda dengan ilustrasi biji kopi
- [x] Hapus rating dari contoh link bio
- [x] Foto profil contoh link bio memakai logo
- [x] Galeri contoh link bio sejajar dengan isi kartu (tidak mepet kiri)
- [x] Video biji kopi dipindah ke banner promo contoh link bio
- [x] Banner atas contoh link bio: animasi sinematik biji kopi berubah jadi minuman di cup berlogo Kopi Karsa
- [x] Biji kopi di banner promo tetap bergerak terus
- [x] Tingkatkan keamanan situs (permintaan: jangan bisa diinspeksi orang)
- [x] Hapus fitur saran AI dari halaman Kurasi (pemilik: tidak usah ada)
- [x] Tonjolkan program link bio di banner utama Beranda
- [x] Halaman Campaign: hapus tulisan di bawah gambar HP, ganti tombol di HP
- [x] Halaman Campaign: bagian Ketentuan link bio (subdomain, domain sendiri berbayar, request tema, foto/menu bebas, gratis 1 tahun)
- [x] Ketentuan link bio: jatah revisi 2 kali per bulan selama masa gratis
- [x] Ketentuan link bio: perpanjangan setelah 1 tahun tanpa nominal harga, arahkan tanya admin
- [x] Jaga web tetap cepat (video banner ringan di HP, gambar kategori dimuat saat perlu)
- [x] Buku menu digital: contoh brand sushi (Sushi Nami), halaman tersusun ke bawah
- [x] Buku menu: setiap menu punya foto sendiri (sinematik, tanpa latar) dengan deskripsi dan harga
- [x] Buku menu: sumpit hanya di foto menu sushi; minuman, ramen, dan lainnya tanpa sumpit
- [x] Buku menu: foto ramen dibuat bagus (bagian ramen ikut tampil menarik)
- [x] Buku menu: menu yang isinya banyak (sushi, roll, gyoza, paket) difoto tersaji di piring sushi
- [x] Buku menu: tambah bab menu promo dan bab menu bundling, tiap menu berfoto
- [x] Contoh link bio: tulisannya diberi animasi warna
- [x] Cuplikan buku menu digital di halaman Campaign (seperti cuplikan link bio) dan di Beranda
- [x] Beranda: jelaskan tiga paket review (Basic, Super, Excellent) dan bonusnya
- [x] Beranda: gambar preview HP langsung di kartu paket review (cuplikan buku menu terpisah dihapus dari Beranda)
- [x] Beranda: bentuk HP buku menu dan menu PDF disamakan dengan HP link bio
- [x] Beranda: kartu cuplikan buku menu dikembalikan seperti sebelumnya
- [x] Beranda: gambar HP dihapus dari kartu paket; hanya cuplikan setengah HP yang dipertahankan
- [x] Beranda: penjelasan paket dulu, lalu kartu link bio dan buku menu jadi satu slider bergantian
- [x] Beranda: slider bergambar HP diletakkan di atas, penjelasan paket di bawahnya
- [x] Beranda: paket review jadi slider kotak rapi seperti kotak harga Hostinger
- [x] Beranda: warna berbeda per paket review dan lampu yang berjalan mengelilingi kartu
- [x] Beranda: slider paket review berjalan otomatis dan dinamis di HP
- [x] Perpindahan antar kartu/menu harus halus, tidak terbata-bata (slider paket, slider cuplikan, tab buku menu)
- [x] Foto jangan terlalu besar: semua WebP berukuran wajar agar cepat muncul
- [x] Contoh buku menu PDF masakan Sunda (meniru gaya gambar IMG_5316), dipakai sebagai contoh bonus Review Basic
- [x] Lanjutkan contoh buku menu PDF: periksa seluruh halaman dan pastikan contoh bisa dibuka serta diunduh dari Review Basic
- [x] Bedakan nama ketiga bonus: Menu Digital, Menu PDF, dan Link Bio
- [x] Ganti unduhan Menu PDF dengan halaman cuplikan, tambahkan cuplikan setengah HP ke slider beranda, dan periksa di HP/desktop
- [x] Kartu paket: hapus tautan "Lihat contoh", tulisan bonusnya sendiri yang bisa diklik

- [x] Tampilkan harga empat pilihan review, video tanpa/dengan voice over, bonus collab Excellent, dan tambahan collab media; verifikasi kartu di HP/desktop.

- [x] Package cards show "Gratis 1 tahun" for Link Bio and Menu Digital, each linking to its own rules page

- [x] Susun ulang nama keempat paket review jadi set yang lebih bagus
- [x] Sesuaikan bentuk favicon NB mengikuti sudut membulat nempogarut.com dan periksa semua ukuran ikon.
- [x] Sesuaikan judul halaman Kerja Sama agar diawali Nasution Boy, bukan Kerja Sama.
- [x] Ganti banner mie dengan animasi pria berambut keriting sedang review makanan mengikuti foto pemilik; simpan video lokal, versi HP, dan poster WebP.
- [x] Perjelas sudut melengkung favicon dan perbesar proporsi logo NB mengikuti contoh Nempo.

- [x] Wajah animasi banner stabil: tidak berubah gaya dari frame pertama sampai terakhir, lalu pasang versi barunya

- [x] Ubah wajah banner menjadi kartun lucu berambut keriting yang konsisten, lalu periksa di HP dan komputer.

- [x] Pertahankan kemiripan bentuk wajah dengan foto pemilik dalam versi kartun lucu.

- [x] Perbaiki mata kartun agar natural dan konsisten saat menyuap; pasang video komputer, versi HP, dan poster yang sudah diperiksa.

- [x] Rapikan tampilan di semua ukuran layar (halaman contoh Menu Digital bergeser 2-3px di HP kecil)
- [x] Pastikan semua konten tertanam lokal dan siap deploy di Vercel
- [x] Cari dan perbaiki penyebab konten muncul lama / terasa berat
- [x] Perbagus halaman Kerja Sama dan samakan dengan layanan (paket review) di beranda
