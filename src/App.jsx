import React, { useState } from 'react';
import {
  ArrowUpRight, Menu, X, ShieldCheck, Package, Settings, HardHat,
  CheckCircle2, Clock3, Handshake, Target, Eye, Phone, Mail, MapPin,
  MessageCircle, ArrowRight, ChevronDown, Zap, Building2, Boxes, Cable,
  Shirt, Sparkles
} from 'lucide-react';

const phone = '6285169613703';
const waLink = `https://wa.me/${phone}?text=${encodeURIComponent('Halo PT Bintang Mitra Safindo, saya ingin mendapatkan informasi mengenai produk dan layanan.')}`;

const services = [
  { icon: ShieldCheck, no: '01', title: 'Safety Equipment & APD', desc: 'Penyediaan perlengkapan keselamatan kerja dan alat pelindung diri untuk mendukung lingkungan kerja yang lebih aman.' },
  { icon: Package, no: '02', title: 'Packaging Solutions', desc: 'Solusi material pengemasan untuk membantu kebutuhan penyimpanan, perlindungan, dan distribusi produk.' },
  { icon: Settings, no: '03', title: 'Mechanical, Electrical & Plumbing', desc: 'Dukungan kebutuhan mekanikal, elektrikal, dan plumbing untuk berbagai kebutuhan operasional dan proyek.' },
  { icon: HardHat, no: '04', title: 'Civil Materials', desc: 'Pasokan material sipil untuk mendukung pekerjaan konstruksi dan kebutuhan pembangunan.' },
];

const brandGroups = [
  {
    title: 'Safety, PPE & Workwear',
    brands: [
      ['3M', '3m.svg'], ['MSA', 'msa.svg'], ['PORTWEST', 'portwest.svg'], ['DUPONT', 'dupont.svg'],
      ['DELTAPLUS', 'deltaplus.svg'], ['JSP', 'jsp.svg'], ['Dräger', 'drager.svg'], ['Ansell', 'ansell.svg'],
      ['uvex', 'uvex.svg'], ['MICROGARD', 'microgard.svg'], ['BAYMRO', 'baymro.svg'], ['Lakeland', 'lakeland.svg'],
      ['New Pig', 'new-pig.svg'], ['WELDAS', 'weldas.svg'], ['Honeywell', 'honeywell.svg'],
      ['BLUE EAGLE', 'blue-eagle.svg'], ['BW Technologies', 'bw-technologies.svg'], ['BRADY', 'brady.svg'],
      ['AMMEX', 'ammex.svg'], ['Bullard', 'bullard.svg'], ['Kimberly-Clark', 'kimberly-clark.svg'],
      ['MOLDEX', 'moldex.svg'], ['Master Lock', 'master-lock.svg'], ['Medicom', 'medicom.svg'], ['Spasciani', 'spasciani.svg']
    ]
  },
  {
    title: 'Electrical, Cable & Automation',
    brands: [
      ['Kabelmetal Indonesia', 'kabelmetal-indonesia.svg'], ['Kabelindo', 'kabelindo.svg'], ['SUPREME', 'supreme.svg'], ['JEMBO', 'jembo.svg'],
      ['Schneider Electric', 'schneider-electric.svg'], ['ABB', 'abb.svg'], ['Legrand', 'legrand.svg'],
      ['SIEMENS', 'siemens.svg'], ['PHILIPS', 'philips.svg'], ['OSRAM', 'osram.svg'],
      ['Panasonic', 'panasonic.svg'], ['EATON', 'eaton.svg'], ['HAVELLS', 'havells.svg'],
      ['Mitsubishi Electric', 'mitsubishi-electric.svg'], ['DELTA', 'delta.svg'],
      ['PRYSMIAN', 'prysmian.svg'], ['Nexans', 'nexans.svg'], ['TRIDONIC', 'tridonic.svg'], ['BOSCH', 'bosch.svg'],
      ['APC', 'apc.svg'], ['ide', 'ide.svg'], ['MikroTik', 'mikrotik.svg'],
      ['Autonics', 'autonics.svg'], ['Weidmüller', 'weidmuller.svg']
    ]
  }
];

const brandLogoPath = (fileName) => `/images/brands/${fileName}`;

function BrandTile({ name, fileName }) {
  const [logoFailed, setLogoFailed] = useState(false);
  return <div className="brand-tile" title={name}>
    <div className={`brand-logo-box${logoFailed ? ' wordmark-mode' : ''}`}>
      {!logoFailed
        ? <img src={brandLogoPath(fileName)} alt={`Logo ${name}`} loading="lazy" onError={() => setLogoFailed(true)} />
        : <span className="brand-wordmark" aria-label={`Logo ${name} belum tersedia`}>{name}</span>}
    </div>
    <span className="brand-tile-name">{name}</span>
  </div>;
}

const portfolio = [
  { title: 'Polo Sport Custom', category: 'Apparel & Custom', img: 'photo-1521572163474-6864f9cf17ab', tag: 'Custom apparel' },
  { title: 'Jersey & Seragam Olahraga', category: 'Apparel & Custom', img: 'photo-1517445312882-bc9910d016b7', tag: 'Team uniform' },
  { title: 'Safety Vest', category: 'Safety Wear', img: 'photo-1504307651254-35680f356dfd', tag: 'Safety equipment' },
  { title: 'Wearpack Safety', category: 'Safety Wear', img: 'photo-1581092160562-40aa08e78837', tag: 'Workwear' },
];

function Logo() {
  return <a className="brand" href="#home" aria-label="PT Bintang Mitra Safindo">
    <img className="brand-logo" src="/images/brands/bintang-mitra-safindo.png" alt="Logo resmi PT Bintang Mitra Safindo" />
    <span className="brand-copy"><b>PT BINTANG MITRA</b><strong>SAFINDO</strong><small>JASA & DAGANG</small></span>
  </a>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('Semua');
  const filters = ['Semua', 'Apparel & Custom', 'Safety Wear'];
  const visiblePortfolio = portfolio.filter(p => activeFilter === 'Semua' || p.category === activeFilter);
  const closeMenu = () => setMenuOpen(false);

  return <div>
    <div className="topline"><div className="container topline-inner"><span>Industrial Supply & Engineering Solutions</span><span>Partner kebutuhan industri dan konstruksi Anda</span></div></div>
    <header className="header">
      <div className="container nav-wrap">
        <Logo />
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Buka navigasi">{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          {[['Beranda','#home'],['Tentang Kami','#about'],['Layanan','#services'],['Produk','#products'],['Mitra Brand','#brands'],['Kontak','#contact']].map(([label,href]) =>
            <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href={waLink} target="_blank" rel="noreferrer">Hubungi Kami <ArrowUpRight size={16}/></a>
        </nav>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-bg"></div><div className="hero-grid"></div>
        <div className="container hero-content">
          <div className="hero-text">
            <div className="eyebrow light"><span></span> PT BINTANG MITRA SAFINDO</div>
            <h1>Mitra Terpercaya<br/>untuk <em>Kebutuhan</em><br/>Industri Anda.</h1>
            <p>Solusi terintegrasi untuk kebutuhan industrial supply, safety equipment, MEP, packaging, dan material konstruksi.</p>
            <div className="hero-actions"><a className="btn btn-yellow" href="#services">Jelajahi Layanan <ArrowUpRight size={18}/></a><a className="btn btn-outline" href={waLink} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Konsultasi Sekarang</a></div>
            <div className="hero-note"><span className="note-line"></span><span>Your Trusted Partner in Industrial Supply & Engineering Solutions</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-image"></div>
            <div className="floating-card"><span className="floating-icon"><ShieldCheck size={22}/></span><div><b>Solusi Terintegrasi</b><small>Supply · Engineering · Construction</small></div></div>
            <div className="hero-stamp"><span>TRUSTED</span><b>PARTNER</b><small>INDUSTRIAL SOLUTIONS</small></div>
          </div>
        </div>
        <div className="hero-bottom"><div className="container hero-bottom-inner"><span>SAFETY</span><i></i><span>MECHANICAL & ELECTRICAL</span><i></i><span>PACKAGING</span><i></i><span>CIVIL MATERIALS</span></div></div>
      </section>

      <section className="intro section" id="about">
        <div className="container intro-grid">
          <div className="intro-visual">
            <div className="intro-photo"></div>
            <div className="photo-caption"><span>01 / ABOUT US</span><b>Building trusted<br/>industrial partnerships.</b></div>
            <div className="yellow-block"></div>
          </div>
          <div className="intro-copy">
            <div className="eyebrow"><span></span> TENTANG PERUSAHAAN</div>
            <h2>Partner strategis untuk<br/><em>operasional yang lebih baik.</em></h2>
            <p className="lead">PT Bintang Mitra Safindo hadir sebagai solusi terintegrasi untuk memenuhi berbagai kebutuhan industri modern.</p>
            <p>Kami merupakan perusahaan penyedia barang dan jasa (supplier & contractor) yang bergerak di multi-sektor industrial. Kami melayani pengadaan perlengkapan keselamatan kerja, sistem mekanikal-elektrikal-plumbing, material pengemasan, hingga pengerjaan proyek sipil.</p>
            <p>Dengan mengutamakan ketepatan waktu, standar keselamatan tinggi, dan kepuasan pelanggan, kami siap menjadi mitra strategis yang mendukung kelancaran operasional bisnis Anda.</p>
            <a className="text-link" href="#contact">Kenali perusahaan kami <ArrowRight size={17}/></a>
          </div>
        </div>
      </section>

      <section className="vision section">
        <div className="container">
          <div className="section-heading centered"><div className="eyebrow light"><span></span> ARAH & KOMITMEN KAMI</div><h2>Visi & <em>Misi</em></h2><p>Landasan kami dalam memberikan solusi dan membangun kemitraan jangka panjang.</p></div>
          <div className="vision-grid">
            <article className="vision-card vision-main"><div className="vision-icon"><Eye/></div><span className="card-kicker">VISI KAMI</span><h3>Menjadi perusahaan penyedia solusi industri dan konstruksi terdepan di Indonesia.</h3><p>Terpercaya, inovatif, dan mengutamakan keselamatan serta mutu kerja.</p><div className="card-number">01</div></article>
            <div className="mission-list">
              {[
                ['01','Kualitas produk','Menyediakan produk safety, MEP, packaging, dan material sipil dengan standar kualitas terbaik.'],
                ['02','Pelayanan solutif','Memberikan pelayanan penjualan yang responsif, transparan, dan solutif bagi setiap klien.'],
                ['03','Ketepatan waktu','Menjamin ketepatan waktu pengiriman barang demi menjaga kelancaran operasional mitra kami.'],
                ['04','Kemitraan jangka panjang','Membangun hubungan kemitraan jangka panjang berbasis kepercayaan dan nilai tambah bersama.']
              ].map(([n,t,d])=><article className="mission-item" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><CheckCircle2 size={19}/></article>)}
            </div>
          </div>
        </div>
      </section>

      <section className="services section" id="services">
        <div className="container">
          <div className="section-heading split"><div><div className="eyebrow"><span></span> APA YANG KAMI KERJAKAN</div><h2>Layanan untuk<br/><em>setiap kebutuhan.</em></h2></div><p>Empat bidang layanan utama yang dirancang untuk mendukung kebutuhan industri dan proyek Anda.</p></div>
          <div className="service-grid">
            {services.map(({icon:Icon,no,title,desc})=><article className="service-card" key={no}><div className="service-top"><span>{no}</span><div className="service-icon"><Icon size={27}/></div></div><h3>{title}</h3><p>{desc}</p><a href="#contact" aria-label={`Tanyakan tentang ${title}`}><ArrowUpRight size={19}/></a></article>)}
          </div>
        </div>
      </section>

      <section className="product-section section" id="products">
        <div className="container">
          <div className="section-heading split product-heading"><div><div className="eyebrow light"><span></span> PRODUK & PORTOFOLIO</div><h2>Produk yang mendukung<br/><em>aktivitas Anda.</em></h2></div><p>Contoh portofolio produk yang ditampilkan dalam company profile. Hubungi tim kami untuk informasi pilihan dan spesifikasi.</p></div>
          <div className="filter-row">{filters.map(f=><button className={activeFilter===f?'filter active':'filter'} onClick={()=>setActiveFilter(f)} key={f}>{f}</button>)}</div>
          <div className="portfolio-grid">
            {visiblePortfolio.map((p,i)=><article className="portfolio-card" key={p.title}><div className="portfolio-image" style={{backgroundImage:`url(https://images.unsplash.com/${p.img}?auto=format&fit=crop&w=900&q=85)`}}><span>{p.tag}</span></div><div className="portfolio-info"><div><small>PORTOFOLIO / 0{i+1}</small><h3>{p.title}</h3></div><a href={waLink} target="_blank" rel="noreferrer" aria-label={`Tanya tentang ${p.title}`}><ArrowUpRight/></a></div></article>)}
          </div>
          <div className="product-disclaimer"><Sparkles size={17}/> Portofolio pada dokumen mencakup contoh desain jersey, seragam olahraga, rompi safety, dan wearpack safety.</div>
        </div>
      </section>

      <section className="brands section" id="brands">
        <div className="container">
          <div className="section-heading centered"><div className="eyebrow"><span></span> BRAND DALAM COMPANY PROFILE</div><h2>Nama-nama brand <em>pilihan.</em></h2><p>Brand yang tercantum dalam company profile, dikelompokkan berdasarkan bidang produk agar lebih mudah dikenali.</p></div>
          {brandGroups.map(group => <div className="brand-group" key={group.title}>
            <div className="brand-group-heading"><span></span><h3>{group.title}</h3><small>{group.brands.length} brand</small></div>
            <div className="brand-cloud">{group.brands.map(([name, fileName]) => <BrandTile key={name} name={name} fileName={fileName} />)}</div>
          </div>)}
          <p className="brand-note">Nama dan logo ditampilkan sebagai identifikasi merek yang tercantum dalam materi company profile. Penampilannya bukan klaim status distributor resmi, afiliasi, atau kemitraan eksklusif. Jika file logo suatu brand belum tersedia di folder aset lokal, nama brand ditampilkan sebagai fallback hingga file logonya ditambahkan.</p>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="container contact-wrap">
          <div className="contact-copy"><div className="eyebrow light"><span></span> MULAI KOLABORASI</div><h2>Butuh solusi untuk<br/><em>kebutuhan industri?</em></h2><p>Ceritakan kebutuhan produk atau proyek Anda kepada kami. Tim PT Bintang Mitra Safindo siap membantu memberikan informasi lebih lanjut.</p><a className="btn btn-yellow" href={waLink} target="_blank" rel="noreferrer">Hubungi via WhatsApp <ArrowUpRight size={18}/></a></div>
          <div className="contact-details">
            <div className="contact-detail"><span><Phone/></span><div><small>TELEPON / WHATSAPP</small><a href="tel:+6285169613703">0851-6961-3703</a></div></div>
            <div className="contact-detail"><span><Mail/></span><div><small>EMAIL</small><a href="mailto:bintangmitrasafindo@gmail.com">bintangmitrasafindo@gmail.com</a></div></div>
            <div className="contact-detail"><span><MapPin/></span><div><small>ALAMAT KANTOR</small><p>HB House Blok B1, Jl. Jabon, RT/RW 005/002, Kel. Bedahan, Kec. Sawangan, Kota Depok, Provinsi Jawa Barat</p></div></div>
            <a className="map-link" href="https://www.google.com/maps/search/?api=1&query=HB+House+Blok+B1+Jl+Jabon+Bedahan+Sawangan+Depok" target="_blank" rel="noreferrer">Lihat lokasi di Google Maps <ArrowUpRight size={16}/></a>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer"><div className="container footer-top"><Logo/><p>Your Trusted Partner in Industrial Supply & Engineering Solutions</p><a href="#home" className="back-top">Kembali ke atas ↑</a></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} PT Bintang Mitra Safindo. Seluruh hak cipta dilindungi.</span><span>Industrial Supply · Engineering · Construction</span></div></footer>
    <a className="wa-float" href={waLink} target="_blank" rel="noreferrer" aria-label="Chat WhatsApp"><MessageCircle size={23}/><span>Chat WhatsApp</span></a>
  </div>;
}

export default App;
