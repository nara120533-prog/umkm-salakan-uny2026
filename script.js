const app=document.getElementById("app");
const AREA="Padukuhan Salakan, Potorono, Banguntapan, Bantul";
const mapUrl=q=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q);
const ext='target="_blank" rel="noopener"';
let cat="Semua", q="";

const card=u=>`<a class="card" href="#/umkm/${u.id}"><img src="${u.foto}" alt="${u.nama}" loading="lazy"><div>
<span class="tag">${u.kategori}</span><h3>${u.nama}</h3><p>${u.produk}</p><span class="go">Lihat detail <span>↗</span></span></div></a>`;
const head=(s,t,p)=>`<section class="cream"><div class="wrap"><small>${s}</small><h1>${t}</h1><p>${p}</p></div></section>`;

const home=()=>`<section class="cream"><div class="wrap two"><div><small>⌖ PADUKUHAN SALAKAN, POTORONO</small>
<h1>Satu Padukuhan,<br>Banyak Potensi</h1><p>Kenali usaha lokal dari Salakan. Temukan produk dan dukung usaha mereka!</p>
<a class="btn" href="#/umkm">Jelajahi Direktori →</a></div>
<div><img src="assets/hero.jpg" alt="Ilustrasi warga mengemas keripik pisang"><div class="row"><small>Karya dari dekat, untuk semua.</small><small>FOTO ILUSTRASI</small></div></div></div></section>
<div class="wrap stats"><div><b>${UMKM.length}</b>Usaha lokal</div><div><b>${new Set(UMKM.map(u=>u.kategori)).size}</b>Kategori usaha</div><div><b>1</b>Padukuhan</div></div>
<section class="soft home"><div class="wrap"><div class="row"><div><small>PILIHAN KATALOG</small><h2>UMKM</h2><p>Kenali tiga usaha pilihan.</p></div><a class="btn line" href="#/umkm">Lihat semua UMKM →</a></div>
<div class="grid">${UMKM.slice(0,3).map(card).join("")}</div></div></section>
<section><div class="wrap box cream row"><div><h2>Belanja dekat, dukung tetangga.</h2><p>Temukan produk lokal yang cocok untuk kebutuhanmu.</p></div><a class="btn" href="#/umkm">Lihat Direktori →</a></div></section>`;

const dir=()=>head("KATALOG USAHA LOKAL","Direktori UMKM",`Temukan ${UMKM.length} usaha dari Padukuhan Salakan berdasarkan nama, produk, atau kategori.`)+
`<section><div class="wrap"><div class="tools"><input id="cari" type="search" placeholder="Cari nama UMKM atau produk…" aria-label="Cari UMKM">
<div>${["Semua",...new Set(UMKM.map(u=>u.kategori))].map(c=>`<button class="tag" data-c="${c}">${c}</button>`).join(" ")}</div></div>
<b id="jumlah" aria-live="polite"></b><div class="grid" id="list"></div></div></section>`;

function filter(){
 const r=UMKM.filter(u=>(cat==="Semua"||u.kategori===cat)&&`${u.nama} ${u.produk} ${u.kategori}`.toLowerCase().includes(q.trim().toLowerCase()));
 document.getElementById("list").innerHTML=r.map(card).join("")||"<p>Tidak ditemukan. Coba kata kunci atau kategori lain.</p>";
 document.getElementById("jumlah").textContent=r.length+" UMKM ditampilkan";
 app.querySelectorAll("[data-c]").forEach(b=>b.classList.toggle("on",b.dataset.c===cat));
}

function detail(u){
 let n=u.wa.replace(/\D/g,"").replace(/^0/,"62");
 const wa=n?`<a class="btn" href="https://wa.me/${n}" ${ext}>WhatsApp</a>`:`<button class="btn off" disabled>WhatsApp belum tersedia</button>`;
 const map=u.maps||mapUrl(u.alamat?`${u.nama}, ${u.alamat}`:AREA);
 return `<section><div class="wrap"><p><a href="#/umkm">← Kembali ke Direktori</a></p><br><div class="two">
<img src="${u.foto}" alt="${u.nama}"><div><small>PROFIL USAHA</small><br><span class="tag">${u.kategori}</span><h1>${u.nama}</h1><h3>${u.produk}</h3>
<p>${u.deskripsi||"Deskripsi usaha belum tersedia."}</p><hr><b>⌖ ${u.alamat||"Padukuhan Salakan, Potorono"}</b><br>
${wa}<a class="btn line" href="${map}" ${ext}>Google Maps ↗</a>
${u.maps||u.alamat?"":'<p><small>Maps menampilkan wilayah, bukan alamat usaha.</small></p>'}</div></div></div></section>`;
}

const about=()=>head("MENGENAL KAMI","Tentang UMKM Salakan","Katalog bersama untuk membantu warga menemukan usaha lokal di Padukuhan Salakan, Potorono.")+
`<section><div class="wrap two"><img src="assets/tentang.jpg" alt="Ilustrasi perajin anyaman"><div><small>PROFIL KATALOG</small><h2>Mendekatkan warga dengan usaha sekitar.</h2>
<p>UMKM SALAKAN memperkenalkan makanan, minuman, dan kerajinan dari pelaku usaha di Padukuhan Salakan. Katalog ini menyatukan profil usaha agar produk lokal lebih mudah ditemukan dan dikenal.</p><a class="btn" href="#/umkm">Jelajahi Direktori →</a></div></div></section>
<section class="soft"><div class="wrap"><small>YANG INGIN KAMI CAPAI</small><h2>Tujuan katalog</h2><div class="grid">${[
["Mempermudah pencarian","Menemukan usaha berdasarkan nama, produk, dan kategori."],["Mengenalkan produk lokal","Memberi ruang bagi usaha rumahan untuk menampilkan produknya."],["Mendukung warga","Membantu warga terhubung dengan pelaku usaha di sekitarnya."]
].map(([t,p])=>`<div class="card"><div><h3>${t}</h3><p>${p}</p></div></div>`).join("")}</div></div></section>`;

const contact=()=>head("INFORMASI PENGELOLA","Kontak","Informasi pengelola katalog dan lokasi umum Padukuhan Salakan.")+
`<section><div class="wrap two"><div class="box"><small>PENGELOLA KATALOG</small><h2>Pengelola UMKM SALAKAN</h2><p>Nama pengelola dan kanal kontak resmi belum dipublikasikan.</p><button class="btn off" disabled>WhatsApp belum tersedia</button></div>
<div class="box cream"><small>LOKASI</small><h2>Padukuhan Salakan, Potorono</h2><p>Tautan peta menunjukkan lokasi umum padukuhan.</p><a class="btn" href="${mapUrl(AREA)}" ${ext}>Buka Google Maps ↗</a></div></div></section>`;

function render(){
 const [page="",id]=location.hash.slice(2).split("/");
 const u=UMKM.find(x=>x.id==id);
 app.innerHTML=page==="umkm"?(u?detail(u):dir()):page==="tentang"?about():page==="kontak"?contact():home();
 document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.hash==="#/"+page));
 const input=document.getElementById("cari");
 if(input){
  input.value=q; input.oninput=()=>{q=input.value;filter()};
  app.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{cat=b.dataset.c;filter()});
  filter();
 }
 scrollTo(0,0);
}
addEventListener("hashchange",render);render();
