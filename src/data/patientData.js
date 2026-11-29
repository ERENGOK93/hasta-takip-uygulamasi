// Onkoloji (Kanser) Hastalarına Özel Veri Modeli

export const patient = {
  name: 'Ahmet Yılmaz',
  age: 54,
  bloodType: '0 Rh+',
  diagnosis: 'Kolorektal Kanser (Evre 2) - Adjuvan Kemoterapi Sürecinde',
  currentHospital: 'Ankara Şehir Hastanesi Onkoloji Hastanesi',
  admissionDate: '12.08.2026',

  physicalMetrics: {
    height: '175 cm',
    weight: '71 kg',
    bsa: '1.86 m² (Vücut Yüzey Alanı - Kemoterapi Dozu İçin)',
    portStatus: 'Subklavyen Kemoterapi Portu Takılı (Aktif)',
  },
  allergies: ['Penisilin', 'Platin Grubu İlaç Hassasiyeti (Hafif)'],
  emergencyContact: {
    name: 'Fatma Yılmaz',
    relation: 'Eşi',
    phone: '0532 999 88 77',
  },

  vitals: [
    {
      id: 'v1',
      label: 'Vücut Ateşi',
      value: '36.7',
      unit: '°C',
      target: '< 38.0 °C',
      status: 'normal', // 38 üstü onkolojide acildir (Febril Nötropeni)
      time: 'Bugün 10:00',
      icon: 'thermometer-outline',
    },
    {
      id: 'v2',
      label: 'Nötrofil (ANC)',
      value: '1.800',
      unit: '/mm³',
      target: '> 1.500',
      status: 'normal',
      time: 'Son Tahlil',
      icon: 'shield-checkmark-outline',
    },
    {
      id: 'v3',
      label: 'Ağrı Skoru',
      value: '2 / 10',
      unit: 'Hafif',
      target: '0 - 3',
      status: 'normal',
      time: 'Bugün 09:00',
      icon: 'pulse-outline',
    },
    {
      id: 'v4',
      label: 'Güncel Kilo',
      value: '71.2',
      unit: 'kg',
      target: 'Korunmalı',
      status: 'warning',
      time: 'Bu Sabah',
      icon: 'scale-outline',
    },
  ],

  // YENİ: Aldığı - Çıkardığı Takibi (AÇT) Başlangıç Kayıtları ve Porsiyon Şablonları
  intakeOutput: {
    intakePresets: [
      { id: 'in1', label: '1 Su Bardağı Su', portion: '1 Porsiyon (Bardak)', amount: 200, type: 'Sıvı' },
      { id: 'in2', label: '1 Kase Çorba', portion: '1 Porsiyon (Kase)', amount: 250, type: 'Besin/Sıvı' },
      { id: 'in3', label: '1 Çay Bardağı Sıvı', portion: '1 Küçük Porsiyon', amount: 100, type: 'Sıvı' },
      { id: 'in4', label: 'Proteinli Mama / Shake', portion: '1 Şişe Porsiyon', amount: 200, type: 'Mama' },
      { id: 'in5', label: 'Ana Öğün Yemek', portion: '1 Porsiyon Tabak', amount: 300, type: 'Katı/Karma' },
    ],
    outputPresets: [
      { id: 'out1', label: 'İdrar Çıkışı (Normal)', portion: '1 Ölçüm (Orta)', amount: 300, type: 'İdrar' },
      { id: 'out2', label: 'İdrar Çıkışı (Az)', portion: '1 Ölçüm (Az)', amount: 150, type: 'İdrar' },
      { id: 'out3', label: 'Stoma Torbası Boşaltımı', portion: '1 Porsiyon (Yarım Torba)', amount: 200, type: 'Stoma' },
      { id: 'out4', label: 'Kusma / İstifra', portion: '1 Kez', amount: 150, type: 'Kusma' },
      { id: 'out5', label: 'İshal / Sıvı Dışkılama', portion: '1 Kez', amount: 200, type: 'Dışkı' },
    ],
    initialLogs: [
      { id: 'log1', category: 'intake', title: '1 Su Bardağı Su', portion: '1 Porsiyon (Bardak)', amount: 200, time: '08:30' },
      { id: 'log2', category: 'intake', title: '1 Kase Çorba', portion: '1 Porsiyon (Kase)', amount: 250, time: '09:15' },
      { id: 'log3', category: 'output', title: 'İdrar Çıkışı (Normal)', portion: '1 Ölçüm (Orta)', amount: 300, time: '10:00' },
      { id: 'log4', category: 'intake', title: '1 Su Bardağı Su', portion: '1 Porsiyon (Bardak)', amount: 200, time: '11:30' },
      { id: 'log5', category: 'output', title: 'Stoma Torbası Boşaltımı', portion: '1 Porsiyon (Yarım Torba)', amount: 200, time: '12:15' },
    ],
  },

  // YENİ: Evde Bakım Eğitimleri ve Video Alanları
  homeCareGuides: [
    {
      id: 'stoma',
      title: 'Stoma (Kolostomi / İleostomi) Bakımı',
      subtitle: 'Torba değişimi, cilt koruma ve sızıntı önleme',
      icon: 'bandage-outline',
      videoDuration: '03:45',
      videoTitle: 'Adım Adım Stoma Torbası Değişimi ve Cilt Temizliği Videosu',
      steps: [
        'Ellerinizi sabunla en az 20 saniye yıkayın ve temiz malzemeleri (yeni adaptör, torba, ılık su, gazlı bez) hazırlayın.',
        'Eski torbayı yukarıdan aşağıya doğru, cildinizi nazikçe diğer elinizle bastırarak yavaşça çıkarın.',
        'Stoma çevresindeki cildi sadece ılık su ve yumuşak gazlı bezle silin; kesinlikle alkol, kolonya veya ıslak mendil kullanmayın.',
        'Stoma çapını ölçüm cetveli ile kontrol edin; adaptörü stomanın etrafında 1-2 mm boşluk kalacak şekilde kesin.',
        'Cildin tamamen kuru olduğundan emin olduktan sonra yeni adaptörü yapıştırıp içeriden dışarıya doğru parmaklarınızla ısıtarak sabitleyin.',
        'Stoma renginin canlı kırmızı/pembe olması normaldir; morarma, siyahlaşma veya aşırı kanama görürseniz hemen hemşirenizi arayın.',
      ],
    },
    {
      id: 'breast',
      title: 'Kendi Kendine Meme ve Lenf Muayenesi',
      subtitle: 'Aylık düzenli kontrol ve lenf bezi takibi',
      icon: 'hand-left-outline',
      videoDuration: '02:30',
      videoTitle: 'Ayna Karşısında ve Yatarak Doğru Meme Muayenesi Videosu',
      steps: [
        'Ayna karşısına geçin, kollarınız iki yanda ve ardından başınızın üzerindeyken memelerde simetri, ciltte çekinti veya kızarıklık var mı kontrol edin.',
        'Sol memeyi muayene etmek için sol kolunuzu başınızın arkasına kaldırın, sağ elinizin orta 3 parmağının iç yüzeyiyle dairesel hareketler yapın.',
        'Köprücük kemiğinden başlayarak tüm meme dokusunu ve mutlaka koltuk altı (lenf) bölgesini hafif, orta ve derin basınçla kontrol edin.',
        'Aynı işlemi sırtüstü uzanarak, incelenen tarafın omzu altına küçük bir yastık koyarak tekrarlayın.',
        'Fark ettiğiniz yeni bir sertlik, kitle veya meme başı akıntısı olursa panik yapmadan onkoloji doktorunuza bildirin.',
      ],
    },
    {
      id: 'port',
      title: 'Kemoterapi Portu ve Kateter Bakımı',
      subtitle: 'Port bölgesi koruma ve enfeksiyon takibi',
      icon: 'medkit-outline',
      videoDuration: '02:15',
      videoTitle: 'Kemoterapi Portu Olan Hastalar İçin Günlük Yaşam ve Bakım Videosu',
      steps: [
        'Port iğnesi takılı değilken ve yara yeri tamamen iyileşmişse normal şekilde duş alabilirsiniz.',
        'Port iğnesi takılıysa (evde infüzyon pompası varsa) bölgeye kesinlikle su değdirmeyin, şeffaf su geçirmez örtü kullanın.',
        'Portun bulunduğu göğüs bölgesine emniyet kemeri veya ağır çanta askısının doğrudan baskı yapmasını önleyin.',
        'Port bölgesinde şişlik, kızarıklık, ısı artışı, akıntı veya boyuna vuran ağrı olursa vakit kaybetmeden hastaneye başvurun.',
      ],
    },
    {
      id: 'mouth',
      title: 'Kemoterapiye Bağlı Ağız Bakımı (Mukozit)',
      subtitle: 'Ağız yaralarını önleme ve karbonatlı gargara yapımı',
      icon: 'happy-outline',
      videoDuration: '01:50',
      videoTitle: 'Evde Karbonatlı Gargara Hazırlama ve Ağız İçi Bakım Videosu',
      steps: [
        'Her yemekten sonra ve yatmadan önce dişlerinizi ekstra yumuşak (bebek) diş fırçası ile nazikçe fırçalayın.',
        '1 su bardağı kaynamış ılımış suya yarım çay kaşığı karbonat ve çeyrek çay kaşığı tuz ekleyerek günde 4-6 kez gargara yapın.',
        'Alkol içeren hazır market gargaralarını kesinlikle kullanmayın (ağız mukozasını kurutur ve tahriş eder).',
        'Ağız içinde beyaz plaklar (pamukçuk) veya yutkunmayı engelleyen yaralar oluşursa doktorunuzdan özel gargara reçetesi isteyin.',
      ],
    },
  ],

  // YENİ: Kemoterapi, İmmünoterapi ve Radyoterapi Rehberi (Öncesi ve Sonrası)
  cancerTreatments: [
    {
      id: 'chemo',
      type: 'Kemoterapi',
      name: '4. Kür Kemoterapi (FOLFOX Protokolü)',
      date: '29.10.2026',
      time: '09:30',
      unit: 'Gündüz Kemoterapi Ünitesi - 2. Kat, Koltuk No: 14',
      doctor: 'Prof. Dr. Elif Demir (Tıbbi Onkoloji)',
      duration: 'Yaklaşık 3.5 - 4 Saat',
      color: '#2563EB',
      icon: 'flask-outline',
      before: [
        'Kemoterapiden 1 gün önce (28.10.2026 sabahı) mutlaka kan tahlilinizi (Hemogram ve Biyokimya) yaptırın; Nötrofil (ANC) değeriniz uygunsa kür onaylanacaktır.',
        'Tedavi sabahı aç gelmeyin! Mideyi yormayan hafif bir kahvaltı (peynir, kızarmış ekmek, ıhlamur) yapın; yağlı ve ağır gıdalardan kaçının.',
        'Doktorunuzun tedavi öncesi için reçete ettiği bulantı önleyici (antiemetik) ilacınız varsa sabah evden çıkmadan için.',
        'Port iğnesi kolay takılabilmesi için yakası geniş veya önden düğmeli rahat kıyafetler giyin.',
        'Tedavi günü ve öncesinde bol su (en az 2-2.5 litre) içmeye başlayın.',
      ],
      after: [
        'İlk 48-72 saat boyunca kemoterapi ilaçları böbreklerden atılacağı için günde en az 2.5 - 3 litre sıvı tüketin ve AÇT (Aldığı-Çıkardığı) tablosunu doldurun.',
        'Tuvaleti kullandıktan sonra ilk 48 saat sifonu kapak kapalıyken 2 kez çekin ve ellerinizi bol sabunla yıkayın.',
        'Oksaliplatin ilacına bağlı soğuk hassasiyeti olabileceği için ilk 5 gün soğuk su içmeyin, buzdolabından çıplak elle bir şey almayın.',
        'Tedaviden sonraki 7. ile 14. günler arası bağışıklığınızın en düşük olduğu (Nadir) dönemdir; kalabalık ortamlara girmeyin ve maske takın.',
        'Ateşiniz 38.0°C ve üzerine çıkarsa, durdurulamayan kusma veya günde 4\'ten fazla ishal olursa beklemeyip Acil Servise başvurun.',
      ],
    },
    {
      id: 'immuno',
      type: 'İmmünoterapi',
      name: 'Hedefe Yönelik Akıllı İlaç & İmmünoterapi',
      date: '05.11.2026',
      time: '11:00',
      unit: 'Onkoloji Kemoterapi & İmmünoterapi Merkezi - B Blok',
      doctor: 'Prof. Dr. Elif Demir (Tıbbi Onkoloji)',
      duration: 'Yaklaşık 60 - 90 Dakika',
      color: '#7C3AED',
      icon: 'shield-half-outline',
      before: [
        'İmmünoterapi öncesi Tiroid (TSH), Karaciğer (ALT/AST) ve Böbrek fonksiyon testlerinizin yapılmış olması gerekir.',
        'Herhangi bir enfeksiyon belirtisi (öksürük, idrarda yanma, uçuk) varsa seans başlamadan önce mutlaka doktorunuza söyleyin.',
        'Doktorunuzun bilgisi dışında kesinlikle kortizon (steroid) veya bitkisel takviye (zerdeçal, ısırgan otu vb.) kullanmayın; immünoterapinin etkisini bozabilir.',
        'Normal sabah kahvaltınızı yaparak tok karnına gelebilirsiniz.',
      ],
      after: [
        'İmmünoterapi bağışıklık sisteminizi aktifleştirdiği için ciltte döküntü, kaşıntı ve kuruluk yapabilir; cildinizi kokusuz kremlerle nemlendirin.',
        'Bağırsak hareketlerinizi takip edin; normalden farklı olarak günde 3-4 kez sulu dışkılama veya karın krampı olursa (immün kolit riski) hemen bildirin.',
        'Yeni başlayan kuru öksürük, nefes darlığı veya aşırı halsizlik (tiroid yavaşlaması belirtisi olabilir) durumunda ekibinize haber verin.',
        'Güneş ışığına karşı hassasiyet artabileceği için dışarı çıkarken yüksek koruyucu (SPF 50+) güneş kremi kullanın.',
      ],
    },
    {
      id: 'radio',
      type: 'Radyoterapi',
      name: 'Bölgesel Radyoterapi (Işın Tedavisi - 12. Seans)',
      date: '30.10.2026',
      time: '14:15',
      unit: 'Radyasyon Onkolojisi Ünitesi - Zemin Kat (LINAC-2)',
      doctor: 'Doç. Dr. Kaan Yıldırım (Radyasyon Onkolojisi)',
      duration: 'Yaklaşık 15 - 20 Dakika',
      color: '#D97706',
      icon: 'radio-outline',
      before: [
        'Işın alacak bölgedeki cildinize seanstan önceki 4 saat içinde kesinlikle hiçbir krem, losyon, deodorant veya parfüm sürmeyin (ciltte yanık etkisini artırır).',
        'Vücudunuza çizilen planlama işaretlerini / kalem çizgilerini silmeyin, keselemeyin.',
        'Pelvik/Karın bölgesi ışınlaması için seanstan 45 dakika önce 2-3 bardak su içerek idrara sıkışık (mesane dolu) şekilde hazır bulunun.',
        'Pamuklu, terletmeyen ve ışın bölgesini sıkmayan bol kıyafetler tercih edin.',
      ],
      after: [
        'Seans bittikten sonra üzerinizde radyasyon kalmaz; hamileler ve çocuklarla aynı ortamda güvenle bulunabilirsiniz.',
        'Işınlanan cilt bölgesini günde 2 kez sadece doktorunuzun önerdiği su bazlı radyoterapi kremi ile (seanstan sonra) nemlendirin.',
        'Işın alan bölgeyi güneşten, sıcak su torbasından ve buz uygulamasından koruyun; ılık suyla yıkayın.',
        'Radyoterapi sürecinde yorgunluk hissi normaldir; gün içinde kısa dinlenme molaları verin ve protein ağırlıklı beslenin.',
      ],
    },
  ],

  doctor: {
    name: 'Prof. Dr. Elif Demir',
    branch: 'Tıbbi Onkoloji Uzmanı',
    phone: '0312 555 12 34',
  },
  nurse: {
    name: 'Onkoloji Hemşiresi Ayşe Kaya',
    phone: '0312 555 12 35',
  },

  hospitalHistory: [
    { hospital: 'Hacettepe Üniversitesi Onkoloji Hastanesi', date: 'Mayıs 2026', reason: 'İlk tanı, biyopsi ve evreleme (PET-BT)' },
    { hospital: 'Ankara Şehir Hastanesi Onkoloji Binası', date: 'Ağustos 2026 - Günümüz', reason: 'Cerrahi sonrası Adjuvan Kemoterapi ve Takip' },
  ],

  pastIllnesses: ['Kolon Polibi Eksizyonu (2023)', 'Demir Eksikliği Anemisi (2024)'],
  chronicIllnesses: ['Kolorektal Adenokarsinom (Evre 2 - Tedavide)', 'Kemoterapiye Bağlı Hafif Nöropati'],
  surgeries: [
    { name: 'Laparoskopik Kolektomi + Geçici Stoma Açılması', date: 'Temmuz 2026' },
    { name: 'Subklavyen Kemoterapi Portu Takılması', date: 'Ağustos 2026' },
  ],

  medications: [
    {
      name: 'Zofran (Ondansetron) 8mg',
      dosage: 'Günde 2 kez (Sabah - Akşam)',
      purpose: 'Kemoterapiye bağlı mide bulantısını önler',
      time: '08:00 / 20:00',
      takenToday: true,
      sideEffects: ['Kabızlık', 'Hafif baş ağrısı'],
    },
    {
      name: 'Kapesitabin (Xeloda) 500mg',
      dosage: 'Sabah 3 tablet, Akşam 3 tablet (Yemekten 30 dk sonra)',
      purpose: 'Ağızdan alınan hedefe yönelik kemoterapi ilacı',
      time: '09:00 / 21:00',
      takenToday: true,
      sideEffects: ['El ve ayak tabanında kızarıklık/soyulma', 'İshal', 'Ağız yarası'],
    },
    {
      name: 'Filgrastim (Akyuvar İğnesi)',
      dosage: 'Kemoterapiden 24 saat sonra 5 gün boyunca günde 1 kez (Cilt altı)',
      purpose: 'Kemik iliğini uyararak bağışıklık hücrelerini (Nötrofil) yükseltir',
      time: '21:30',
      takenToday: false,
      sideEffects: ['Bel ve kemik ağrısı (Parasetamol ile geçer)', 'Hafif halsizlik'],
    },
  ],

  stage: {
    label: 'Kemoterapi Süreci (3 / 6 Kür Tamamlandı)',
    description:
      'Tedavinin yarısı başarıyla tamamlandı. Kan değerleri (Nötrofil) yakından izleniyor. Ateş takibi ve günlük Aldığı-Çıkardığı sıvı dengesi çok önemli.',
    progress: 0.5,
  },

  attentionPoints: [
    'Ateşiniz 38.0°C ve üzerine çıkarsa beklemeyip hemen Acil Servise başvurun (Febril Nötropeni riski)',
    'Greyfurt, nar, ısırgan otu ve bilmediğiniz bitkisel kürleri kesinlikle tüketmeyin (Kemoterapi ilaçlarıyla etkileşir)',
    'Günlük Aldığı - Çıkardığı (AÇT) sıvı takibinizi porsiyon porsiyon uygulamaya kaydedin',
    'Çiğ veya az pişmiş et/yumurta, açıkta satılan yiyecekler ve kabuğu soyulmamış sebze-meyve tüketmeyin (Nötropenik Diyet)',
    'Ağız yaralarını önlemek için her yemekten sonra karbonatlı su ile gargara yapın',
    'El ve ayaklarda uyuşma, karıncalanma veya soyulma artarsa doktorunuza bildirin',
  ],

  upcomingReminders: [
    { title: 'Kemoterapi Öncesi Kan Tahlili (Hemogram)', time: '28.10.2026, 08:30', type: 'measure' },
    { title: '4. Kür Kemoterapi Randevusu', time: '29.10.2026, 09:30', type: 'appointment' },
    { title: 'Karbonatlı Ağız Gargarası & Akşam İlacı', time: 'Bugün, 21:00', type: 'med' },
  ],

  diet: {
    summary: 'Kemoterapi döneminde bağışıklığı destekleyen ve enfeksiyon riskini önleyen Nötropenik Beslenme Planı',
    recommended: [
      'Tam pişmiş (haşlama veya fırında) yağsız et, tavuk, balık ve katı pişmiş yumurta',
      'Pastörize kutu süt, kapalı paket yoğurt ve kefir',
      'Kalın kabuklu, iyice yıkanıp kabuğu soyularak tüketilen meyveler (muz, elma, portakal)',
      'Evde pişirilmiş ılık çorbalar, zeytinyağlı sebze yemekleri',
      'Günde en az 2.5 - 3 litre su, ıhlamur ve komposto suyu',
      'Bulantı olduğunda tuzlu kraker, leblebi, haşlanmış patates ve zencefilli ılık su',
    ],
    avoid: [
      'Greyfurt, nar, böğürtlen (Karaciğer enzimlerini etkileyerek kemoterapi dozunu bozar)',
      'Çiğ sebze/salata, iyi yıkanmamış yeşillikler ve çilek gibi kabuğu soyulmayan meyveler',
      'Az pişmiş et, suşi, çiğ köfte, salam, sosis ve pastörize edilmemiş açık peynirler',
      'Açıkta satılan kuruyemişler, baharatlar ve sokak lezzetleri',
      'Aşırı yağlı kızartmalar, acılı ve yoğun kokulu yemekler (bulantıyı tetikler)',
      'Aktarlardan alınan bitkisel çaylar ve karışımlar',
    ],
  },

  labResults: {
    bloodTest: {
      date: '24.10.2026',
      lab: 'Ankara Şehir Hastanesi Onkoloji Laboratuvarı',
      items: [
        { name: 'Nötrofil (ANC - Bağışıklık)', value: '1.800', unit: '/mm³', range: '1.500 - 7.000', status: 'normal' },
        { name: 'Lökosit (WBC - Beyaz Küre)', value: '3.600', unit: '/mm³', range: '4.000 - 10.000', status: 'high' },
        { name: 'Hemoglobin (HGB)', value: '11.4', unit: 'g/dL', range: '12.5 - 17.0', status: 'high' },
        { name: 'Trombosit (PLT)', value: '165.000', unit: '/mm³', range: '150.000 - 400.000', status: 'normal' },
        { name: 'CEA (Tümör Belirteci)', value: '2.8', unit: 'ng/mL', range: '< 5.0', status: 'normal' },
        { name: 'CA 19-9 (Tümör Belirteci)', value: '19', unit: 'U/mL', range: '< 37', status: 'normal' },
        { name: 'Kreatinin (Böbrek)', value: '0.85', unit: 'mg/dL', range: '0.6 - 1.2', status: 'normal' },
        { name: 'ALT (Karaciğer)', value: '38', unit: 'U/L', range: '0 - 41', status: 'normal' },
      ],
    },
    urineTest: {
      date: '24.10.2026',
      lab: 'Ankara Şehir Hastanesi Onkoloji Laboratuvarı',
      items: [
        { name: 'Yoğunluk (Dansite)', value: '1.015', unit: '', range: '1.005 - 1.030', status: 'normal' },
        { name: 'Protein', value: 'Negatif', unit: '', range: 'Negatif', status: 'normal' },
        { name: 'Lökosit (Enfeksiyon)', value: 'Negatif', unit: '', range: 'Negatif', status: 'normal' },
        { name: 'Eritrosit', value: 'Negatif', unit: '', range: 'Negatif', status: 'normal' },
      ],
    },
  },

  doctorComment: {
    doctor: 'Prof. Dr. Elif Demir',
    date: '24.10.2026',
    text:
      'Ahmet Bey, Nötrofil (ANC) değeriniz 1.800 ile kemoterapi almanız için güvenli sınırın üzerinde. ' +
      'Tümör belirteçleriniz (CEA ve CA 19-9) normal aralığa geriledi, tedaviye yanıtımız çok güzel. ' +
      'Hemoglobin değerinizde hafif bir düşüş var, beslenmenize dikkat edin. 29 Ekim\'deki 4. kür ' +
      'kemoterapiniz onaylandı. Bulantı önleyici ve bağışıklık destekleyici reçetenizi online tanımladım.',
  },

  upcomingSurgery: {
    hasSurgery: true,
    name: 'Stoma Kapatılması (İleostomi Reversiyonu) Ameliyatı',
    reason: 'Kemoterapi kürleri tamamlandıktan sonra geçici stomanın kapatılması operasyonu',
    date: '15.12.2026',
    time: '08:30',
    admissionTime: '06:30',
    hospital: 'Ankara Şehir Hastanesi',
    location: 'Onkoloji Cerrahisi Kat 4, A Blok',
    surgeon: 'Prof. Dr. Murat Sarı (Onkolojik Cerrahi)',
    anesthesiaType: 'Genel Anestezi',
    estimatedDuration: 'Yaklaşık 1.5 - 2 saat',

    fasting: {
      foodCutoff: 'Ameliyattan önceki gece saat 24:00\'ten itibaren hiçbir şey yemeyin.',
      foodHoursBefore: 8,
      waterCutoff: 'Ameliyat saatine 2 saat kalana kadar (06:30\'a kadar) az miktarda berrak su içebilirsiniz, sonrasında su dahil hiçbir şey içmeyin.',
      waterHoursBefore: 2,
      note: 'Bağırsak hazırlığı için doktorunuzun verdiği özel solüsyon haricinde katı gıda kesinlikle almayın.',
    },

    medicationInstructions: [
      {
        medication: 'Kapesitabin (Xeloda)',
        instruction: 'Son kemoterapi küründen sonra cerrahi öncesi en az 2-3 hafta ilaçsız dinlenme süresi bırakılacaktır.',
      },
      {
        medication: 'Kan sulandırıcı iğne / ilaç',
        instruction: 'Cerrahınızın belirttiği gün (genellikle 24-48 saat önce) kesilmelidir.',
      },
    ],

    removeBeforeSurgery: [
      'Yüzük, küpe, kolye, saat gibi tüm metal eşyalar',
      'Oje / jel tırnak (oksijen probu için)',
      'Çıkarılabilir diş protezi ve kontakt lens',
    ],

    whatToWear: [
      'Stoma bölgesini sıkmayan, önden düğmeli pamuklu pijama/eşofman',
      'Kaymaz tabanlı terlik',
    ],

    nightBeforeChecklist: [
      'Akşam klorheksidinli (antiseptik) sünger ile duş alın',
      'Ameliyat sabahı takmak üzere yedek stoma adaptörü ve torbasını çantanıza koyun',
      'Erken saatte dinlendirici uykuya geçin',
    ],

    whatToBring: [
      'Kimlik belgesi, Onkoloji Epikriz Raporu ve son PET-BT / Kolonoskopi sonuçları',
      'Kullandığınız ilaçların güncel listesi',
      'Yedek stoma bakım malzemeleri',
      'Rahat taburculuk kıyafeti',
    ],

    afterSurgeryInfo: [
      'Ameliyat sonrası bağırsak hareketleri başlayana kadar damardan sıvı (serum) verilecektir',
      'Gaz ve dışkı çıkışı başladıktan sonra kademeli olarak su ve berrak çorba diyeti başlayacaktır',
      'Erken yürüyüş bağırsakların çalışmasını hızlandırır; hemşire eşliğinde koridorda yürüyüş yapın',
    ],

    companionInfo: 'Ameliyat ve yatış sürecinde enfeksiyon riskine karşı tek bir refakatçi bulunmalı ve ziyaretçi kabul edilmemelidir.',

    nurseNotes: [
      'Kemoterapi portunuzun olduğunu anestezi ve servis hemşiresine mutlaka hatırlatın',
      'Ateş, öksürük veya stoma çevresinde kızarıklık varsa ameliyat öncesi bildirin',
    ],
  },

  onlinePrescription: {
    code: 'ONK-884920',
    date: '24.10.2026',
    doctor: 'Prof. Dr. Elif Demir',
    status: 'Onaylandı (Raporlu)',
    basedOn: '24.10.2026 tarihli 4. kür öncesi kontrol tahlillerine göre',
    items: [
      {
        name: 'Zofran (Ondansetron) 8mg Tablet',
        instruction: 'Kemoterapi sonrası 5 gün boyunca günde 2 kez (Bulantı için)',
      },
      {
        name: 'Filgrastim 30 MIU Enjektör',
        instruction: 'Kemoterapiden 24 saat sonra başlanarak 5 gün cilt altına 1 adet',
      },
      {
        name: 'Sodyum Bikarbonat Ağız Gargarası',
        instruction: 'Günde 4 kez yemeklerden sonra ağız çalkalama',
      },
    ],
    note:
      'Bu reçete Onkoloji İlaç Raporunuz kapsamında online düzenlenmiştir. ' +
      'Hastaneye gelmenize gerek olmadan e-Reçete kodunuzla nöbetçi veya anlaşmalı eczaneden alabilirsiniz.',
  },
};