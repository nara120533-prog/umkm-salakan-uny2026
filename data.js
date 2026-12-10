// DATA UMKM — cukup edit file ini.
// wa     : nomor pemilik, contoh "08xxxxxxxxxx" (kosong = tombol nonaktif)
// maps   : tautan "Bagikan" dari Google Maps (diutamakan)
// alamat : dipakai mencari di Maps bila maps kosong
const UMKM = [
 // Alamat no.1 dibaca dari papan nama di foto desain: mohon verifikasi.
 ["Mangut Mbah Pono","Makanan","Mangut Lele"],
 ["Bakso Pak Min Malang","Makanan","Bakso Malang"],
 ["Wan’s Cake & Bakery","Makanan","Kue"],
 ["Manis Juice","Minuman",""],
 ["Buah Haus","Minuman",""],
 ["Seblak Maestro","Makanan",""],
 ["UMKM Salakan 07","Makanan","Sambal rumahan","Sambal cabai untuk pelengkap hidangan."],
 ["UMKM Salakan 08","Minuman","Teh serai","Seduhan serai dengan aroma segar."],
 ["UMKM Salakan 09","Kerajinan","Gerabah","Perlengkapan rumah dari tanah liat, seperti mangkuk dan cangkir kecil."],
 ["UMKM Salakan 10","Makanan","Kacang sangrai","Kacang yang disangrai sebagai camilan gurih."],
 ["UMKM Salakan 11","Minuman","Sirup rempah","Sirup beraroma rempah untuk dicampur dengan air dingin atau hangat."],
 ["UMKM Salakan 12","Kerajinan","Aksesori rajut","Aksesori kecil dari benang rajut untuk sehari-hari."],
 ["UMKM Salakan 13","Makanan","Roti rumahan","Roti lembut untuk sarapan atau teman minum teh."],
 ["UMKM Salakan 14","Minuman","Minuman kunyit","Minuman berbahan kunyit yang terinspirasi dari jamu rumahan."],
 ["UMKM Salakan 15","Kerajinan","Dekorasi kayu","Ornamen kayu kecil untuk meja atau rak."]
].map(([nama,kategori,produk,deskripsi=""],i)=>({
 id:i+1, nama, kategori, produk, deskripsi,
 foto:`assets/umkm-${String(i+1).padStart(2,"0")}.jpg`,
 wa:"", maps:"", alamat:""
}));
UMKM[0].alamat="Jl. Potorono No 1, Potorono, Banguntapan, Bantul";
