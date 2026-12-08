/* ==========================================================================
   KAVVA ROASTERY — Product Catalog, Brew Recipes, Legal Texts & i18n
   ========================================================================== */

const PRODUCTS = [
  {
    id: 'eth-yirgacheffe',
    name: 'Ethiopia Yirgacheffe Kochere',
    category: 'single-origin',
    roast: 'light',
    roastDots: 2,
    origin: 'Etiyopya • 2.100m',
    process: 'Washed',
    notes: 'Yasemin, Bergamot, Beyaz Şeftali',
    notesEn: 'Jasmine, Bergamot, White Peach',
    description: 'Yüksek rakımlı Kochere bölgesinden çiçeksi aroması ve parlak narenciye asiditesiyle öne çıkan mikro-lot kahve.',
    basePrice: 360,
    rating: 4.9,
    badge: 'Yeni Hasat',
    image: 'assets/images/beans-ethiopia.svg',
    isEquipment: false
  },
  {
    id: 'col-huila',
    name: 'Colombia Huila Pink Bourbon',
    category: 'single-origin',
    roast: 'medium',
    roastDots: 3,
    origin: 'Kolombiya • 1.850m',
    process: 'Natural',
    notes: 'Karamel, Kırmızı Erik, Sütlü Çikolata',
    notesEn: 'Caramel, Red Plum, Milk Chocolate',
    description: 'Güneşte kurutulmuş Pink Bourbon çekirdekleri; dengeli tatlılığı ve kadifemsi gövdesiyle hem filtre hem espressoya uyumludur.',
    basePrice: 390,
    rating: 4.8,
    badge: 'Çok Satan',
    image: 'assets/images/beans-colombia.svg',
    isEquipment: false
  },
  {
    id: 'gua-antigua',
    name: 'Guatemala Antigua Bella Vista',
    category: 'single-origin',
    roast: 'medium',
    roastDots: 3,
    origin: 'Guatemala • 1.700m',
    process: 'Honey',
    notes: 'Bitter Kakao, Kavrulmuş Badem, Bal',
    notesEn: 'Dark Cocoa, Roasted Almond, Honey',
    description: 'Volkanik topraklarda yetişen klasik Bourbon varyetesi. Temiz bitişli, fındıksı ve tatlı bir günlük eşlikçi.',
    basePrice: 345,
    rating: 4.7,
    badge: 'SCA 87.2',
    image: 'assets/images/beans-sage.svg',
    isEquipment: false
  },
  {
    id: 'esp-no4',
    name: 'Kavva Espresso Blend No. 4',
    category: 'espresso',
    roast: 'dark',
    roastDots: 4,
    origin: 'Brezilya & Kolombiya',
    process: 'Pulped Natural',
    notes: 'Fındık Ezmesi, Bitter Çikolata, Baharat',
    notesEn: 'Hazelnut Paste, Dark Chocolate, Spice',
    description: 'Yoğun krema, düşük asidite ve sütlü içeceklerle (Latte, Cortado) kusursuz uyum için özel harmanlandı.',
    basePrice: 320,
    rating: 4.9,
    badge: 'Barista Favorisi',
    image: 'assets/images/beans-colombia.svg',
    isEquipment: false
  },
  {
    id: 'drip-pack',
    name: 'Pratik Drip Filtre Kutusu (10 Adet)',
    category: 'filter',
    roast: 'medium',
    roastDots: 3,
    origin: 'Karışık Seçki',
    process: 'Nitro Paketli',
    notes: 'Meyvemsi & Çikolatalı Seçki',
    notesEn: 'Fruity & Chocolate Selection',
    description: 'Seyahatte, ofiste veya kampta sadece sıcak su ile 2 dakikada nitelikli filtre kahve demleyin.',
    basePrice: 280,
    rating: 4.8,
    badge: 'Pratik',
    image: 'assets/images/espresso-dark.svg',
    isEquipment: true
  },
  {
    id: 'v60-set',
    name: 'Mat Siyah V60 & Kazboyun İbrik Seti',
    category: 'equipment',
    roast: 'medium',
    roastDots: 3,
    origin: 'Paslanmaz Çelik & Seramik',
    process: '2 Kişilik Set',
    notes: 'Hassas Akış Kontrolü • 600ml',
    notesEn: 'Precision Pour Control • 600ml',
    description: 'Evde profesyonel pour-over deneyimi için termometre uyumlu kazboyun kettle, seramik dripper ve cam karaf.',
    basePrice: 1450,
    rating: 5.0,
    badge: 'Ekipman',
    image: 'assets/images/equipment-pourover.svg',
    isEquipment: true
  }
];

const WEIGHT_OPTIONS = [
  { id: '250g', label: '250g', multiplier: 1 },
  { id: '500g', label: '500g', multiplier: 1.88 },
  { id: '1kg', label: '1kg', multiplier: 3.55 }
];

const GRIND_OPTIONS = [
  'Çekirdek (Öğütülmemiş)',
  'V60 / Pour Over',
  'Filtre Kahve Makinesi',
  'Espresso',
  'French Press',
  'Moka Pot'
];

const BREW_METHODS = {
  v60: {
    name: 'V60 Pour Over',
    ratio: 16.6,
    cupMl: 250,
    temp: 93,
    grind: 'Orta-İnce',
    seconds: 165,
    tip: 'İlk 45 saniyede kahve gramajının 2 katı su ile çiçeklenme (blooming) yapın; gaz çıkışını bekleyin.',
    cues: [
      { at: 0, text: '00:00 — Çiçeklenme: Kahvenin 2 katı suyu dairesel dökün ve 45 sn bekleyin.' },
      { at: 45, text: '00:45 — İlk Döküş: Toplam suyun %60’ına ulaşana kadar yavaşça merkezden dışa dökün.' },
      { at: 105, text: '01:45 — Son Döküş: Kalan suyu ekleyin ve yatağın düzleşmesi için hafifçe çalkalayın.' },
      { at: 165, text: '02:45 — Demleme tamamlandı! Afiyetle yudumlayın.' }
    ]
  },
  espresso: {
    name: 'Espresso',
    ratio: 2.0,
    cupMl: 36,
    temp: 93,
    grind: 'Çok İnce',
    seconds: 28,
    tip: '18g kahveden 28 saniyede yaklaşık 36ml (1:2 oran) yoğun kremalı çıktı almayı hedefleyin.',
    cues: [
      { at: 0, text: '00:00 — Ön Demleme (Pre-infusion): İlk damlalar 6-8. saniyede görünmeli.' },
      { at: 10, text: '00:10 — Akış: Bal kıvamında, fındık rengi kaplan çizgili akışı izleyin.' },
      { at: 28, text: '00:28 — Ekstraksiyon tamamlandı! Hemen servis edin.' }
    ]
  },
  'french-press': {
    name: 'French Press',
    ratio: 15.0,
    cupMl: 250,
    temp: 94,
    grind: 'Kalın (Deniz Tuzu)',
    seconds: 240,
    tip: 'Pistonu bastırmadan önce üstte oluşan kahve kabuğunu kaşıkla nazikçe kırın; tortu dibe çöksün.',
    cues: [
      { at: 0, text: '00:00 — Tüm suyu kahvenin üzerine dökün ve karıştırın.' },
      { at: 120, text: '02:00 — Üstte biriken köpüğü kaşıkla sıyırın.' },
      { at: 240, text: '04:00 — Pistonu yavaşça aşağı itin ve bardağa aktarın.' }
    ]
  },
  chemex: {
    name: 'Chemex',
    ratio: 16.0,
    cupMl: 300,
    temp: 94,
    grind: 'Orta-Kalın',
    seconds: 240,
    tip: 'Kalın Chemex filtresini demleme öncesi sıcak suyla mutlaka iyice ıslatıp kağıt tadını arındırın.',
    cues: [
      { at: 0, text: '00:00 — 45 saniye çiçeklenme için az miktarda su ekleyin.' },
      { at: 45, text: '00:45 — Sabit hızla spiral çizerek suyu eklemeye devam edin.' },
      { at: 240, text: '04:00 — Filtreyi kaldırın ve berrak fincanın tadını çıkarın.' }
    ]
  },
  aeropress: {
    name: 'AeroPress',
    ratio: 14.5,
    cupMl: 220,
    temp: 90,
    grind: 'Orta-İnce',
    seconds: 120,
    tip: 'Ters (Inverted) yöntem kullanıyorsanız 1. dakikada 10 saniye boyunca nazikçe karıştırın.',
    cues: [
      { at: 0, text: '00:00 — Suyu ekleyin ve 10 saniye karıştırın.' },
      { at: 60, text: '01:00 — Kapağı kapatıp kupanın üzerine yerleştirin.' },
      { at: 90, text: '01:30 — 30 saniye boyunca sabit basınçla aşağı bastırın.' }
    ]
  },
  moka: {
    name: 'Moka Pot',
    ratio: 10.0,
    cupMl: 150,
    temp: 85,
    grind: 'İnce-Orta',
    seconds: 210,
    tip: 'Alt hazneye önceden ısıtılmış su koymak kahvenin ocakta yanmasını önler ve tatlılığı artırır.',
    cues: [
      { at: 0, text: '00:00 — Kısık ateşte kapağı açık şekilde bekleyin.' },
      { at: 120, text: '02:00 — Kahve yükselmeye başladığında ateşi en kısığa alın.' },
      { at: 210, text: '03:30 — Fokurdama sesi gelmeden ocaktan alın.' }
    ]
  }
};

const LEGAL_TEXTS = {
  kvkk: {
    title: 'KVKK Aydınlatma Metni',
    html: `
      <p><strong>Veri Sorumlusu:</strong> Kavva Roastery Gıda ve Kahve San. Tic. A.Ş. ("Kavva Roastery")</p>
      <h3>1. Kişisel Verilerin İşlenme Amacı</h3>
      <p>6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca; ad, soyad, e-posta, telefon ve teslimat adresi verileriniz yalnızca sipariş süreçlerinin yürütülmesi, faturalandırma, kargo teslimatı ve açık rızanız halinde kampanya bilgilendirmesi amacıyla işlenmektedir.</p>
      <h3>2. Veri Güvenliği ve Saklama</h3>
      <p>Ödeme işlemleriniz 256-Bit SSL şifreleme ile korunur; kart bilgileriniz sunucularımızda saklanmaz. Verileriniz yasal saklama süreleri boyunca güvenli sunucularda muhafaza edilir.</p>
      <h3>3. Haklarınız</h3>
      <p>KVKK'nın 11. maddesi uyarınca verilerinize erişme, düzeltme, silme ve itiraz etme haklarınızı <em>merhaba@kavvaroastery.example</em> adresine başvurarak kullanabilirsiniz.</p>
    `
  },
  distance: {
    title: 'Mesafeli Satış Sözleşmesi (Ön Bilgilendirme)',
    html: `
      <p><strong>Satıcı:</strong> Kavva Roastery • Moda Caddesi No: 42, Kadıköy / İstanbul</p>
      <h3>1. Konu</h3>
      <p>İşbu sözleşme, Alıcı'nın elektronik ortamda siparişini verdiği nitelikli kahve ve ekipman ürünlerinin satışı ve teslimine ilişkin 6502 sayılı Tüketicinin Korunması Hakkında Kanun hükümleri gereğince tarafların hak ve yükümlülüklerini düzenler.</p>
      <h3>2. Teslimat</h3>
      <p>Saat 14:00'e kadar verilen siparişler aynı iş günü, sonraki siparişler takip eden iş günü kargoya teslim edilir. 750 ₺ üzeri siparişlerde kargo ücretsizdir.</p>
      <h3>3. Cayma Hakkı İstisnası</h3>
      <p>Alıcının isteği doğrultusunda özel olarak öğütülen kahve paketleri, niteliği gereği tek kullanımlık/çabuk bozulabilir gıda ürünü kapsamında olduğundan ambalajı açıldığı takdirde cayma hakkı kapsamı dışındadır.</p>
    `
  },
  refund: {
    title: 'İptal ve İade Koşulları',
    html: `
      <h3>1. Sipariş İptali</h3>
      <p>Siparişiniz kavrum ve paketleme aşamasına geçmeden önce müşteri hizmetlerimize ulaşarak koşulsuz iptal ve ücret iadesi talep edebilirsiniz.</p>
      <h3>2. Ekipman İadeleri</h3>
      <p>Kahve demleme ekipmanlarında (V60, kettle, karaf vb.) teslimattan itibaren 14 gün içinde kullanılmamış ve orijinal ambalajı bozulmamış ürünlerde ücretsiz iade hakkınız bulunmaktadır.</p>
      <h3>3. Hasarlı Kargo</h3>
      <p>Taşıma sırasında hasar gören paketler için teslimat anında tutanak tutturarak fotoğrafını bizimle paylaşmanız halinde yeni ürün ücretsiz olarak gönderilir.</p>
    `
  }
};

const I18N = {
  tr: {
    skip: 'İçeriğe Atla',
    nav_collection: 'Koleksiyon',
    nav_brew: 'Demleme Asistanı',
    nav_sub: 'Abonelik',
    nav_story: 'Hikayemiz',
    nav_contact: 'İletişim',
    cart: 'Sepet',
    hero_eyebrow: 'Haftalık Mikro-Lot Kavrum • 86+ SCA Puanı',
    hero_title: 'Sabah Ritüelinizi <em>Taze Kavrumla</em> Dönüştürün.',
    hero_desc: "Etiyopya'nın yüksek rakımlı bahçelerinden Kolombiya'nın volkanik yamaçlarına; her çekirdeği siparişinizden sonraki 24 saat içinde küçük partiler halinde kavuruyor, demleme yönteminize özel öğütüyoruz.",
    hero_cta_primary: 'Çekirdekleri Keşfet',
    hero_cta_secondary: 'Demleme Asistanı',
    stat_roast_label: 'Kavrum Süresi',
    stat_roast_val: '24 Saat',
    stat_trace_label: 'İzlenebilirlik',
    stat_score_label: 'SCA Tadım Skoru',
    roast_live: 'Bugün Kavruldu',
    roast_notes: 'Yasemin • Bergamot • Beyaz Şeftali',
    col_kicker: 'SEÇKİ',
    col_title: 'Kavrum Koleksiyonu',
    brew_kicker: 'İNTERAKTİF REHBER',
    brew_title: 'Akıllı Demleme Asistanı',
    sub_kicker: '%15 AVANTAJLI',
    sub_title: 'Kişisel Kahve Aboneliği',
    story_kicker: 'ŞEFFAF TEDARİK',
    story_title: 'Tarladan Fincana İzlenebilirlik',
    cart_title: 'Sepetiniz',
    checkout_btn: 'Siparişi Tamamla'
  },
  en: {
    skip: 'Skip to Content',
    nav_collection: 'Collection',
    nav_brew: 'Brew Assistant',
    nav_sub: 'Subscription',
    nav_story: 'Our Story',
    nav_contact: 'Contact',
    cart: 'Cart',
    hero_eyebrow: 'Weekly Micro-Lot Roasting • 86+ SCA Score',
    hero_title: 'Elevate Your Morning With <em>Fresh Roasts</em>.',
    hero_desc: 'From high-altitude Ethiopian farms to volcanic Colombian slopes; every bean is roasted in small batches within 24 hours of your order and ground for your brewer.',
    hero_cta_primary: 'Explore Beans',
    hero_cta_secondary: 'Brew Assistant',
    stat_roast_label: 'Roast Window',
    stat_roast_val: '24 Hours',
    stat_trace_label: 'Traceability',
    stat_score_label: 'SCA Cup Score',
    roast_live: 'Roasted Today',
    roast_notes: 'Jasmine • Bergamot • White Peach',
    col_kicker: 'SELECTION',
    col_title: 'Roastery Collection',
    brew_kicker: 'INTERACTIVE GUIDE',
    brew_title: 'Smart Brew Assistant',
    sub_kicker: 'SAVE 15%',
    sub_title: 'Personal Coffee Subscription',
    story_kicker: 'TRANSPARENT SOURCING',
    story_title: 'Farm to Cup Traceability',
    cart_title: 'Your Cart',
    checkout_btn: 'Proceed to Checkout'
  }
};
