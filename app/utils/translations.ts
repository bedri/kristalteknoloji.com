export const translations: Record<string, any> = {
  tr: {
    nav: {
      home: 'Giriş',
      about: 'Biz Kimiz?',
      ecosystem: 'Ekosistem',
      lab: 'Laboratuvar',
      contact: 'İletişim',
      menu: 'Kristal Menü',
      close: 'Kapat',
      lang: 'Dil'
    },
    common: {
      docs: 'Dokümantasyonu İncele',
      visit: 'Ziyaret Et',
      downloadWallet: 'Cüzdanı İndir',
      explorer: 'Blok Gezgini',
      github: 'GitHub'
    },
    home: {
      tagline: 'Kooperatif Konsensüs ve Akıllı Sözleşmeler',
      title: 'Güvenli ve Huzurlu Merkeziyetsiz Altyapı',
      description: 'Ultra hızlı kooperatif konsensüs, Boneh-Lynn-Shacham (BLS) eşik çekilişleri ve gaz ücreti bulunmayan görsel akıllı sözleşmeler sunan yeni nesil blokzincir mimarisi.',
      exploreBtn: 'Özellikleri İncele',
      masternodes: 'Aktif Doğrulayıcı Komitesi',
      masternodeCollateral: '4.200 KRISTA MN • 250 / 0 KRISTA (150 Cap) ADAM',
      circulatingSupply: 'Maksimum Arz (0 Premine)',
      hardcap: '210M KRISTA • %93 Net Ödül Havuzu',
      tps: 'Ağ Kesinlik Süresi',
      blockSpacing: '30sn Blok • Model D (%45/%35/%20)',
      coreTechTitle: 'Çekirdek Teknolojiler',
      coreTechSubtitle: 'KristaTech Core v2.3.1.0 (Proto 71009) ağına güç veren yenilikçi mühendislik çalışmaları.',
      viewTechBtn: 'Ayrıntıları İncele',
      adam: {
        title: 'ADAM Konsensüsü (KTIP-0016 5+5)',
        desc: 'Doğrulanabilir rastgele işlevler (VRF) ve döngüsel tohum (rolling-seed) mekanizması kullanan konsensüs modeli. KTIP-0016 ile tam rol ayrımı uygular: MN’ler madencilik dışında tutulur, 10 KRISTA PoW-Lock emeklidir; 5+5 yapılı 10-koltuklu ADAM komitesi (5 × 250 KRISTA Coin-Lock + 5 × 0 KRISTA Ücretsiz Katılım [150 madenci kapasitesi, 240 blok kira]) ile %100 MN tabanlı ADAM_MN_COORD_V6 koordinatörü seçer; 17 tek geçişli algoritma ve 4.080 3’lü permütasyon VRF yapısını kullanır (X11KVS yalnızca PoW Kaydı içindir).'
      },
      pobls: {
        title: 'Proof of BLS (PoBLS)',
        desc: 'supranational/blst kütüphanesi, KTDIP3 (wallet.dat mnmeta) deterministik operatör anahtarları ve BIP324 şifreli P2P v2 ile güçlendirilmiş kesinlik katmanı. UPGRADE_MODELD (Mainnet #200) sonrası 4/5’ten 11/15’e dinamik 2/3+1 BFT BLS12-381 LLMQ kesinlik quorumu (O(1) 99B Kompakt BLS, 1 blok gecikmeli "KTLQ" %35’e kadar aktif imzacı ödülü [M < 25 iken M/25 kademeli geçiş], -5/+5 PoSe) devreye girer.'
      },
      mescal: {
        title: 'MESCAL Sözleşmeleri',
        desc: 'Öngörülebilir dijital anlaşmalar için gaz açık artırması olmayan deterministik MESCAL v2 Taproot (kt1p... Bech32m, BIP-342 OP_CHECKSIGADD), Native SegWit v0 (kt1q...) ve CScript (CMescal) akıllı sözleşme motoru. Cüzdan içi JSON/YAML görsel tasarımcısı ve BIP174 PSBT desteğiyle 250 KRISTA Coin-Lock, 0 KRISTA Ücretsiz Katılım (Free Entry), M-of-N çoklu imza, zaman kilidi, vesting (CSV) ve HTLC atomik takaslarını doğrudan destekler.'
      },
      heroBadge: 'Yarınları Şekillendiriyoruz',
      heroTitleStart: 'Geleceğin Teknolojik',
      heroTitleSpan: 'Kristallerini',
      heroTitleEnd: 'İnşa Ediyoruz',
      heroDesc: 'Merkeziyetsiz finans, gelişmiş köprü protokolleri ve akıllı sözleşme dilleriyle yarının internetini bugünden tasarlıyoruz.',
      exploreProjectsBtn: 'Projelerimizi Keşfet',
      sandboxLabBtn: 'Sandbox Laboratuvarı',
      teaserTagline: 'Bölümlerimiz',
      teaserTitle: 'Kristal Dünyasını Keşfedin',
      teaserSubtitle: 'Yenilikçi teknolojilerimizi, geliştirici araçlarımızı ve kurumsal vizyonumuzu incelemek için ilgili bölümlere göz atın.',
      teaserAboutTitle: 'Biz Kimiz?',
      teaserAboutDesc: 'Fikirleri ve dijital varlıkları en berrak, dayanıklı ve ölçeklenebilir yapılara dönüştürüyoruz. Şeffaf, güvenli ve insan odaklı ekosistemimiz hakkında bilgi edinin.',
      teaserAboutBtn: 'Hakkımızda Detaylı Bilgi',
      teaserProjectsTitle: 'Projelerimiz',
      teaserProjectsDesc: 'Katman-1 hibrit blokzincirimiz KristaTech (KRISTA), SPV/Electrum 1.4 çoklu cüzdan ekosistemi, Block Explorer v2.3.1 (OpenAPI & SSE), FastChange Exchange ve yaratıcı Web3 girişimlerimizin yer aldığı geniş teknoloji ekosistemini keşfedin.',
      teaserProjectsBtn: 'Ekosistemi Keşfet',
      teaserLabTitle: 'Kristal Laboratuvarı',
      teaserLabDesc: '3D Kristal Tasarımcısını kişiselleştirin veya PoBLS mutabakat loterisi simülatörünü test ederek blokzincir teknolojimizi interaktif olarak deneyimleyin.',
      teaserLabBtn: 'Laboratuvara Giriş Yap',
      teaserContactTitle: 'İletişim',
      teaserContactDesc: 'Projelerimiz hakkında bilgi almak, ekosisteme katılmak ya da merkeziyetsiz fikirler üzerine konuşmak için bizimle iletişime geçin.',
      teaserContactBtn: 'İletişim Formuna Git'
    },
    about: {
      tagline: 'Vizyonumuz ve Ekibimiz',
      title: 'Geleceği Kristalize Ediyoruz',
      desc: 'Kristal Teknoloji, fikirleri ve dijital varlıkları en dayanıklı, ölçeklenebilir ve berrak yapılara dönüştürmek amacıyla kurulmuş bir teknoloji laboratuvarıdır. Soğuk, yabancı ve erişilmez bir mühendislik yerine; samimi, minimalist ve insan odaklı bir ekosistem kurguluyoruz.',
      visionTitle: 'Vizyonumuz',
      visionDesc: 'Herkes için adil, şeffaf ve manipüle edilemeyen bir merkeziyetsiz ekonomi yaratmak.',
      missionTitle: 'Misyonumuz',
      missionDesc: 'Yüksek performanslı, enerji dostu ve sıfır gaz ücretli akıllı sözleşme dilleri ve konsensüs protokolleri geliştirmek.',
      teamTitle: 'Çekirdek Ekibimiz',
      teamSubtitle: 'Kriptografi, dağıtık sistemler ve yazılım mimarisi alanında uzman kadromuz.',
      pillar1Title: 'Yüksek Berraklık',
      pillar1Desc: 'Tasarım ve kodlama süreçlerimizde şeffaflığı ve sadeliği ön planda tutuyor, karmaşık yapıları anlaşılır kılmak için çalışıyoruz.',
      pillar2Title: 'Kırılmaz Güvenlik',
      pillar2Desc: 'Konsensüs protokollerimiz ve akıllı sözleşme mimarilerimiz, kriptografik loteriler ve formal doğrulamalarla en zorlu koşullara hazırdır.',
      pillar3Title: 'Samimi İşbirlikleri',
      pillar3Desc: 'Topluluklarımız, madencilerimiz, stakerlarımız ve düğüm operatörlerimizle adil ödül bölüşümü ve açık diyalog temelli bağlar kuruyoruz.',
      philosophyTitle: 'Vizyonumuz & Felsefemiz',
      philosophyP1: 'Teknolojinin sadece soğuk algoritmalar ve rakamlardan ibaret olmadığına inanıyoruz. Kristal yapısı, doğadaki en mükemmel geometrik düzenlerden biridir. Karmaşık atom bağları, dışarıdan son derece sade ve kusursuz bir kristal formu oluşturur.',
      philosophyP2: 'Bizim yazılım ve blokzincir mimarilerine bakış açımız da tam olarak budur: Arkasındaki karmaşık kriptografiyi ve matematiksel altyapıyı, kullanıcının hayatını kolaylaştıracak, berrak ve anlaşılır ürünlere dönüştürmek.',
      philosophyP3: 'Her projemizde, merkeziyetsizlik felsefesini adil ödül mekanizmalarıyla güçlendiriyor ve topluluk katılımına açık, erişilebilir Web3 çözümleri sunuyoruz.'
    },
    ecosystem: {
      tagline: 'Geliştirdiğimiz Çözümler',
      title: 'Kristal Ekosistemi',
      desc: 'KristaTech altyapısı üzerinde çalışan, blokzincir deneyimini kolaylaştıran ve zenginleştiren projelerimiz.',
      category: 'Kategori',
      features: 'Özellikler',
      kristatechDesc: 'Core v2.3.1.0 (Proto 71009) üzerinde çalışan; UPGRADE_MODELD (#200), KTDIP3 deterministik Masternode (wallet.dat mnmeta), BIP324 şifreli P2P v2, 17 tek geçişli algoritma (4.080 3’lü permütasyon), KTIP-0016 5+5 ADAM konsensüsü (5 Coin-Lock 250 + 5 Ücretsiz 0 KRISTA, 150 kapasite, 240 blok kira, ADAM_MN_COORD_V6), O(1) 99B dinamik 2/3+1 BFT BLS12-381 LLMQ, Model D (%45 MN / %35+ ADAM / %20 Üretici, M < 25 iken 0 enflasyonla kademeli geçiş), KTIP-0015 rewarddb + OP_RETURN <"KTBRN"> ve MESCAL v2 Taproot (kt1p...) / SegWit v0 (kt1q...) altyapısını; 9 sekmeli Qt Core, @kristatech/sdk (17 dil), Electrum 1.4 SPV (Lite PWA, Mobil Capacitor, window.krista MV3 Tarayıcı Cüzdanı), MESCAL Web Studio, Treasury Portal ve Miner Manager ekosistemiyle birleştiren hibrit Katman-1 ağı.',
      activeProjects: 'Aktif Projeler',
      projectsDesc: 'Kendi laboratuvarımızda filizlenen, her biri merkeziyetsiz geleceğe farklı bir perspektif getiren yenilikçi teknoloji girişimlerimiz.',
      kristatech: {
        category: 'Katman-1 Blokzincir • Core v2.3.1.0',
        title: 'KristaTech Coin (KRISTA)',
        text: 'Core v2.3.1.0 (Proto 71009) üzerinde çalışan; UPGRADE_MODELD (#200), KTDIP3 deterministik Masternode (wallet.dat mnmeta), BIP324 şifreli P2P v2, 17 tek geçişli algoritma (4.080 3’lü permütasyon), KTIP-0016 5+5 ADAM konsensüsü (5 Coin-Lock 250 + 5 Ücretsiz 0 KRISTA, 150 kapasite, 240 blok kira, ADAM_MN_COORD_V6), O(1) 99B dinamik 2/3+1 BFT BLS12-381 LLMQ, Model D (%45 MN / %35+ ADAM / %20 Üretici, M < 25 iken 0 enflasyonla kademeli geçiş), KTIP-0015 rewarddb + OP_RETURN <"KTBRN"> ve MESCAL v2 Taproot (kt1p...) / SegWit v0 (kt1q...) altyapısını; 9 sekmeli Qt Core, @kristatech/sdk (17 dil), Electrum 1.4 SPV (Lite PWA, Mobil Capacitor, window.krista MV3 Tarayıcı Cüzdanı), MESCAL Web Studio, Treasury Portal ve Miner Manager ekosistemiyle birleştiren hibrit Katman-1 ağı.',
        feature1: 'KTIP-0016 5+5 ADAM, KTDIP3 (wallet.dat) & BIP324 P2P',
        feature2: 'Model D (%45 MN [%10+%35 LLMQ] / %35+ ADAM / %20 Üretici)',
        feature3: 'MESCAL v2 Taproot (kt1p...), SegWit (kt1q...) & Electrum 1.4 SPV',
        link1: 'KristaTech Coin Ziyaret Et'
      },
      explorer: {
        category: 'Blokzincir Kaşifi & REST/SSE API v2.3.1',
        title: 'KristaTech Block Explorer',
        text: 'KristaTech ağındaki tüm blokları, transferleri, MESCAL v2 Taproot akıllı sözleşmelerini, Model D 45/35/20 + M < 25 LLMQ kademeli geçiş ödüllerini, KTIP-0015 rewarddb ile OP_RETURN <"KTBRN"> yakımlarını (burn) ve KTIP-0016 5+5 doğrulayıcı analitiğini gerçek zamanlı izlemenizi sağlayan; OpenAPI spesifikasyonlu, SSE canlı akışlı ve cüzdan/borsa uç noktalı Explorer v2.3.1 arayüzü.',
        feature1: 'REST & SSE API v2.3.1 (OpenAPI) + Canlı Akış',
        feature2: 'Model D 45/35/20, KTIP-0015/KTBRN & 5+5 Doğrulayıcı Analitiği',
        feature3: 'Taproot (kt1p...), SegWit (kt1q...), Cüzdan/Borsa & Kontrat API',
        link1: 'Kaşifi Başlat',
        link2: 'API Dokümantasyonu (v2.3.1)'
      },
      velvet: {
        category: 'Kreatif Web3 Oyun',
        title: 'Velvet: Ateşli Bir Oyun',
        text: 'Gelişmiş bulmacalar, zengin dijital sanat galerileri ve yapay zeka destekli interaktif kurgusal hikayeler barındıran, Web3 tabanlı premium yetişkin interaktif eğlence deneyimi.',
        feature1: 'İnteraktif Yapay Zeka Kurguları',
        feature2: 'Bulmaca & Galeri Ödülleri',
        feature3: 'Bulut Tabanlı İlerleme Kaydı',
        link1: 'Oyunu Oyna'
      },
      nudearts: {
        category: 'Yapay Zeka Destekli Sanat Portalı',
        title: 'Nudearts Studio',
        text: 'Sanatçıların ve yaratıcıların sınırları aşan dijital sanat eserlerini yüksek sadakatle sentezlemesine, sergilemesine ve tescil etmesine imkan veren lider kreatif Web3 yapay zeka stüdyosu.',
        feature1: 'Yüksek Çözünürlüklü Sentez',
        feature2: 'Kreatif Özgürlük Modelleri',
        feature3: 'Akıllı Sözleşme Lisanslama',
        link1: 'Stüdyoyu İncele'
      },
      fastchange: {
        category: 'Çapraz Zincir Takas Platformu',
        title: 'FastChange Exchange',
        text: 'Üyelik, kayıt veya kimlik doğrulama adımları gerektirmeden, farklı blokzincir ağları arasında anında, düşük işlem ücretli ve güvenli coin takası sağlayan yeni nesil borsa aracı.',
        feature1: 'Hesapsız & Kayıtsız Takas',
        feature2: 'Maksimum Hız & Minimum Gas',
        feature3: 'Gerçek Zamanlı Takas Akışı',
        link1: 'Takasa Başla'
      },
      quickybet: {
        category: 'Merkeziyetsiz Kripto Bahis',
        title: 'Quicky Bet',
        text: 'Kayıt veya hesap açma zahmeti olmadan, cüzdandan doğrudan katılım sağlayıp kazançlarınızı anında yine cüzdanınızda toplamanızı sağlayan güvenli ve hızlı Web3 bahis platformu.',
        feature1: 'Sıfır Kayıt, Sıfır Hesap',
        feature2: 'Doğrudan Akıllı Sözleşme Payı',
        feature3: 'Anında Otomatik Çekim',
        link1: 'Bahisleri Gör'
      },
      alicante: {
        category: 'Kreatif Şehir Rehberi',
        title: 'Alicante Guide',
        text: 'Alicante\'nin tarihi dokusunu, altın kumlu plajlarını ve yerel lezzet duraklarını modern, interaktif ve kullanıcı dostu bir arayüzle sunan dijital turizm rehberi.',
        feature1: 'İnteraktif Şehir Haritası',
        feature2: 'Yerel Mekan & Rota Önerileri',
        feature3: 'Plaj & Etkinlik Rehberi',
        link1: 'Alicante\'yi Keşfet'
      }
    },
    lab: {
      seoTitle: 'Kristal Laboratuvarı | Sandbox & Teknolojiler',
      seoDesc: '3D Kristal Tasarımcısı, PoBLS Kripto Loterisi ve Kristal Teknoloji\'nin yenilikçi altyapı mimarisini keşfedin.',
      tagline: 'Sıradışı Sayfalar',
      title: 'Kristal Laboratuvarı',
      desc: 'Fikirlerimizi kristalize ettiğimiz yer. Aşağıdaki interaktif araçları kullanarak teknolojimizi ve felsefemizi uygulamalı olarak keşfedebilirsiniz.',
      designerTab: '3D Kristal Tasarımcısı',
      lotteryTab: 'PoBLS Kripto Loterisi',
      techTitle: 'Çekirdek Teknolojilerimiz',
      techSubtitle: 'Yenilikçi Altyapı Çözümlerimiz',
      techDesc: 'KristaTech ekosisteminin arkasındaki matematiksel, kriptografik ve yazılımsal temel taşı teknolojileri yakından tanıyın.',
      viewDoc: 'Dokümantasyonu İncele',
      designer: {
        title: '3D Kristal Oluşturucu',
        intro: 'Kristal yapısını belirleyen parametreleri değiştirerek gerçek zamanlı 3D kristal modelinizi oluşturun.',
        complexity: 'Karmaşıklık',
        facets: 'Yüzey Sayısı',
        glow: 'Parlama Yoğunluğu',
        hue: 'Renk Tonu (Hue)',
        seed: 'Seed Değeri',
        exportBtn: '3D Modeli Dışa Aktar',
        infoTitle: 'Kristal Geometrisi Hakkında',
        infoText: 'Kristalin köşe ve yüzey koordinatları, girdiğiniz tohum (seed) değerinin SHA-256 özeti kullanılarak deterministik olarak hesaplanır. Her tohum tamamen benzersiz bir geometrik parmak izi üretir.',
        paramsTitle: 'Kristal Parametreleri',
        paramsDesc: 'Kendi kristalinizi oluşturmak için geometrik parametreleri, ışık kırma indeksini ve yansıma renklerini özelleştirin.',
        facetsLabel: 'Geometrik Köşe Sayısı',
        refractionLabel: 'Işık Kırılması (Refraction)',
        rotationSpeedLabel: 'Dönüş Hızı',
        colorLabel: 'Kristal Rengi',
        crystallizeBtn: 'Fikri Kristalize Et'
      },
      lottery: {
        title: 'PoBLS Blok Çekiliş Simülatörü',
        intro: 'BLS eşik imzalı loteri algoritmasının çalışmasını interaktif olarak deneyimleyin.',
        drawBtn: 'Çekilişi Başlat',
        drawing: 'İmzalar Birleştiriliyor...',
        winnerTitle: 'Çekiliş Sonucu',
        winnerLabel: 'Kazanan Madenci',
        hashLabel: 'Eşik İmza Özeti',
        nodesLabel: 'Katılan Düğümler',
        statusReady: 'Sistem hazır. Çekilişi başlatmak için butona tıklayın.',
        statusDrawing: 'Quorum imzaları toplanıyor ve eşik imza oluşturuluyor...',
        statusWinner: 'Kazanan düğüm kriptografik olarak başarıyla doğrulandı!'
      },
      tech: {
        mescal: {
          tagline: 'MESCAL v2 Taproot (kt1p...) & Deterministik CScript',
          desc: 'JSON/YAML bildirimsel şablonlarından doğrudan BIP-341 Taproot (kt1p... Bech32m, BIP-342 OP_CHECKSIGADD), Native SegWit v0 (kt1q...) ve yığın tabanlı CScript byte koduna derlenen (CMescal), döngüsüz ve re-entrancy korumalı akıllı sözleşme mimarisi. Cüzdan içi görsel tasarımcı, MESCAL Web Studio (20+ kurumsal/kişisel şablon), @kristatech/sdk ve BIP174 PSBT ile 250 KRISTA Coin-Lock, 0 KRISTA Ücretsiz Katılım (150 kapasite / 240 blok kira), M-of-N kasa, zaman kilidi, vesting (CSV) ve HTLC takaslarını yerleşik olarak destekler.',
          spec1Name: 'Kilit & Kayıt Protokolü',
          spec1Val: '250 Coin-Lock / 0 Free Entry (150 Cap, 240-Blok Kira)',
          spec2Name: 'Desteklenen Şablonlar',
          spec2Val: 'Time-Lock, M-of-N Kasa, Vesting (CSV) & HTLC Takas',
          spec3Name: 'Yürütme & İmza Mimarisi',
          spec3Val: 'Taproot (kt1p... BIP-342) • SegWit (kt1q...) • CScript & PSBT'
        },
        adam: {
          tagline: 'KTIP-0016 5+5 Komite & %100 MN Koordinatör VRF',
          desc: 'KTIP-0016 ile tam rol ayrımı uygulayan kooperatif konsensüs katmanı: Masternode’lar (4.200 KRISTA) madencilik dışında tutulur ve 10 KRISTA PoW-Lock emeklidir; her blok turunda 10-koltuklu ADAM komitesi (5 × 250 KRISTA Coin-Lock + 5 × 0 KRISTA Ücretsiz Katılım [150 madenci kapasitesi, 240 blok kira]) ve %100 MN tabanlı ADAM_MN_COORD_V6 koordinatörü seçilir. 17 tek geçişli algoritma ve 4.080 3’lü permütasyon kullanır.',
          spec1Name: 'Doğrulayıcı Komitesi',
          spec1Val: 'KTIP-0016 5+5 (5 Coin-Lock [250] + 5 Free Entry [0, 150 Cap])',
          spec2Name: 'Bulmaca & ASIC Direnci',
          spec2Val: '17 Tek Geçişli Algoritma + 4.080 3’lü Permütasyon VRF',
          spec3Name: 'Koordinatör Seçimi',
          spec3Val: 'ADAM_MN_COORD_V6 (%100 MN-Only Koordinatör VRF)'
        },
        pobls: {
          tagline: 'KTDIP3 BLS12-381 O(1) LLMQ & BIP324 Güvenlik Katmanı',
          desc: 'supranational/blst üzerinde KTDIP3 deterministik operatör anahtarlarını (wallet.dat mnmeta) ve BIP324 şifreli P2P v2 ağını kullanan kesinlik katmanı. UPGRADE_MODELD (Mainnet #200) ile 4/5’ten 11/15’e dinamik 2/3+1 BFT LLMQ yeter sayısı (O(1) 99B Kompakt BLS, 1 blok gecikmeli "KTLQ" aktif imzacılara %35’e kadar ödül [M < 25 iken M/25 kademeli geçiş], yalnızca birincil Koordinatöre +5 PoSe, imzacıya -5, 120 blok cooldown) ve XOR mesafe loterisi çalışır.',
          spec1Name: 'Kriptografik Motor',
          spec1Val: 'supranational/blst (KTDIP3 O(1) 99B BLS) • BIP324 P2P v2',
          spec2Name: 'Quorum & Eşik Yapısı',
          spec2Val: '4/5–11/15 Dinamik 2/3+1 BFT LLMQ (Lag-1 "KTLQ" ≤%35 • -5/+5 PoSe)',
          spec3Name: 'Aktivasyon & Geçiş',
          spec3Val: 'UPGRADE_MODELD (#200) • M < 25 LLMQ Kademeli Geçişi (M/25)'
        },
        modelD: {
          tagline: 'Sıfır Premine & KTIP-0016 Model D (%45/%35/%20 • %93 Net)',
          desc: '210M KRISTA üst sınırına (~204,95M asimptot) ve 0 Premine ilkesine sahip ekonomik model (Blok 2+ 17 KRISTA ve her 259.200 blokta -%2,15 azalma). %7 LLMQ yönetimli Geliştirici Hazinesi (240 blok / 2 saat epoch) sonrası %93 net havuz denge halinde (M ≥ 25 MN) %45 MN (%10 Pasif + %35 İmzacı LLMQ), %35 ADAM (10 koltuk × %3,50) ve %20 Üretici (PoS’ta %17 Staker [600 blok olgunluk, PoL 3x] + %3 Koord. + %100 işlem ücreti) arasında bölüşülür; M < 25 iken kullanılmayan LLMQ payı 0 enflasyonla ADAM madencilerine aktarılır ve KTIP-0015 rewarddb (4.20 KRISTA / 2.880 blok) olgun ödülleri öder, sahipsiz paylar OP_RETURN <"KTBRN"> ile %50 Yakım / %50 Hazine olur.',
          spec1Name: 'Arz & Net Ödül Havuzu',
          spec1Val: '210M KRISTA (0 Premine) • %93 Net / %7 Hazine (240-Blok)',
          spec2Name: 'Model D Dağılımı (M ≥ 25)',
          spec2Val: '%45 MN (%10+%35 LLMQ) / %35 ADAM / %20 Üretici (%17+%3)',
          spec3Name: 'Erken Geçiş & KTIP-0015',
          spec3Val: 'M < 25 LLMQ→ADAM Geçişi (0 Enflasyon) • KTBRN %50/%50'
        }
      }
    },
    contact: {
      tagline: 'Bize Ulaşın',
      title: 'İletişime Geçin',
      desc: 'Projelerimiz hakkında bilgi almak, ekosisteme katılmak ya da sadece bir çay içip merkeziyetsiz fikirler üzerine konuşmak için bize yazın. Samimi bir ekip sizi bekliyor.',
      name: 'Adınız Soyadınız',
      namePlaceholder: 'John Doe',
      email: 'E-Posta Adresiniz',
      emailPlaceholder: 'john@example.com',
      emailLabel: 'E-Posta',
      subject: 'Konu',
      subjectPlaceholder: 'Ortaklık, Yatırım, Bilgi Edinme...',
      message: 'Mesajınız',
      messagePlaceholder: 'Fikrinizi bizimle paylaşın...',
      sendBtn: 'Mesaj Gönder',
      sending: 'Gönderiliyor...',
      success: 'Mesajınız başarıyla iletildi! En kısa sürede dönüş yapacağız.',
      successTitle: 'Mesaj Gönderildi',
      errorTitle: 'Hata Oluştu',
      errorDesc: 'Mesajınız gönderilirken bir sorun oluştu. Lütfen tekrar deneyin.'
    },
    footer: {
      tagline: 'Geleceğin Teknolojik Kristallerini İnşa Ediyoruz.',
      corporate: 'Kurumsal',
      developer: 'Geliştirici & Lab',
      privacy: 'Gizlilik Politikası',
      terms: 'Kullanım Koşulları',
      copyright: 'Tüm hakları saklıdır.'
    },
    legal: {
      updated: 'Son güncelleme: 2026-12-03',
      privacyTag: 'YASAL // GİZLİLİK',
      privacyTitle: 'Gizlilik Politikası',
      privacyDesc: 'Kristal Teknoloji web portalları, KristaTech (KRISTA) blokzincir servisleri ve gözetimsiz (non-custodial) cüzdan yazılımları için veri minimizasyonu ve gizlilik ilkeleri.',
      privacyS1Title: '1. Sıfır Telemetri ve Gözetimsiz Cüzdan İlkesi',
      privacyS1Body: 'KRISTA Core Desktop, Light Wallet, Browser Wallet ve Mobile Wallet yazılımları tamamen gözetimsizdir (non-custodial). Özel anahtarlarınız (WIF), tohum kelimeleriniz (mnemonic), şifreleriniz ve cüzdan yedekleriniz cihazınızdan dışarı çıkarılmaz; Kristal Teknoloji veya sunucularımız tarafından toplanmaz, görülmez ya da saklanmaz.',
      privacyS2Title: '2. İstemci Tarafı İmzacılar (MESCAL & Web Araçları)',
      privacyS2Body: 'MESCAL Web ve cüzdan arayüzlerindeki tüm anahtar üretimi ve işlem imzalama süreçleri tarayıcınızda yerel olarak (secp256k1 WebCrypto CSPRNG) yürütülür. Sunucular yalnızca kamuya açık ağ durumu sorgularını ve imzalanmış ham işlem yayınlarını (rawtx broadcast) iletir.',
      privacyS3Title: '3. Web Portalları, Electrum SPV ve Ağ Günlükleri',
      privacyS3Body: 'Kristal Teknoloji portalları ve Electrum SPV düğümleri ticari izleme çerezi veya üçüncü taraf reklam analiz aracı kullanmaz. Ters vekil (Nginx) katmanı kötüye kullanım koruması ve hız sınırlaması amacıyla standart kısa süreli erişim günlükleri tutabilir.',
      privacyS4Title: '4. İletişim Formu Verileri',
      privacyS4Body: 'İletişim sayfamız üzerinden ilettiğiniz ad, e-posta, konu ve mesaj bilgileri yalnızca talebinize yanıt vermek amacıyla güvenli şekilde işlenir ve yasal zorunluluklar dışında üçüncü taraflarla paylaşılmaz.',
      privacyS5Title: '5. Sorumlu Bildirim ve İletişim',
      privacyS5Body: 'Gizlilik talepleriniz için contact@kristalteknoloji.com adresinden, güvenlik açıkları için security@kristalteknoloji.com adresinden bizimle iletişime geçebilirsiniz.',
      termsTag: 'YASAL // KOŞULLAR',
      termsTitle: 'Kullanım Koşulları',
      termsDesc: 'Kristal Teknoloji web uygulamaları, açık kaynak KristaTech (KRISTA) blokzincir yazılımı ve API servislerinin kullanım şartları.',
      termsS1Title: '1. Açık Kaynak Yazılım ve Lisanslama',
      termsS1Body: 'KristaTech Core, cüzdanlar ve ekosistem bileşenleri MIT lisansı (madencilik araçları için ilgili GPLv2 lisansları saklı kalmak üzere) kapsamında açık kaynak olarak sunulmaktadır. Tüm yazılımlar ve web araçları herhangi bir garanti olmaksızın "OLDUĞU GİBİ" sağlanır.',
      termsS2Title: '2. Kullanıcı Sorumluluğu ve Anahtar Güvenliği',
      termsS2Body: 'Gözetimsiz blokzincir araçlarını kullanırken tohum kelimelerinizi, özel anahtarlarınızı ve wallet.dat dosyalarınızı yedeklemek ve korumak tamamen sizin sorumluluğunuzdadır. Kaybedilen anahtarlar veya yanlış adrese gönderilen işlemler teknik olarak geri alınamaz.',
      termsS3Title: '3. Protokol İşlemleri ve Kesinlik',
      termsS3Body: 'KRISTA Mainnet üzerindeki işlemler (PoS staking, KTDIP3 Masternode teminatları, ADAM madenci kayıtları ve MESCAL v2 Taproot sözleşmeleri) ağ konsensüs kuralları tarafından deterministik biçimde doğrulanır. Testnet veya Mainnet ağını seçmek kullanıcının sorumluluğundadır.',
      termsS4Title: '4. Yatırım Tavsiyesi Değildir',
      termsS4Body: 'Bu sitede veya ekosistem portallarında yer alan teknik dokümanlar, ROI simülasyonları ve ağ istatistikleri yalnızca bilgilendirme amaçlıdır; finansal, yatırım veya hukuki tavsiye niteliği taşımaz.',
      termsS5Title: '5. Adil Kullanım ve Güvenlik',
      termsS5Body: 'Kamuya açık RPC, Explorer ve Electrum uç noktalarına yönelik DDoS, hız sınırı aşımı veya yetkisiz erişim girişimleri engellenir. Güvenlik açıklarını security@kristalteknoloji.com üzerinden sorumlu bildirim ilkeleri çerçevesinde iletebilirsiniz.',
      contactLabel: 'İletişim & Güvenlik',
      backHome: 'Ana Sayfaya Dön',
      switchToTerms: 'Kullanım Koşulları',
      switchToPrivacy: 'Gizlilik Politikası'
    }
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      ecosystem: 'Ecosystem',
      lab: 'Laboratory',
      contact: 'Contact',
      menu: 'Kristal Menu',
      close: 'Close',
      lang: 'Language'
    },
    common: {
      docs: 'Explore Documentation',
      visit: 'Visit Site',
      downloadWallet: 'Download Wallet',
      explorer: 'Block Explorer',
      github: 'GitHub'
    },
    home: {
      tagline: 'Cooperative Consensus & Smart Contracts',
      title: 'Secure and Peaceful Decentralized Infrastructure',
      description: 'Next-generation blockchain architecture offering ultra-fast cooperative consensus, Boneh-Lynn-Shacham (BLS) threshold lottery, and gas-free visual smart contracts.',
      exploreBtn: 'Explore Features',
      circulatingSupply: 'Max Supply (0 Premine)',
      hardcap: '210M KRISTA • 93% Net Reward Pool',
      masternodes: 'Active Validator Committee',
      masternodeCollateral: '4,200 KRISTA MN • 250 / 0 KRISTA (150 Cap) ADAM',
      tps: 'Network Finality Time',
      blockSpacing: '30s Block • Model D (45%/35%/20%)',
      coreTechTitle: 'Core Technologies',
      coreTechSubtitle: 'Innovative engineering works powering the KristaTech Core v2.3.1.0 (Proto 71009) network.',
      viewTechBtn: 'Review Details',
      adam: {
        title: 'ADAM Consensus (KTIP-0016 5+5)',
        desc: 'Consensus model utilizing Verifiable Random Functions (VRF) and rolling-seed mechanics with strict KTIP-0016 role separation: Masternodes are separated from mining and 10 KRISTA PoW-Lock is retired; a 5+5 10-seat ADAM committee (5 × 250 KRISTA Coin-Lock + 5 × 0 KRISTA Free Entry [150-miner cap, 240-block lease]) pairs with 100% MN-only ADAM_MN_COORD_V6 coordinator election, 17 uniform single-pass algorithms, and 4,080 3-permutations (X11KVS reserved for PoW Registration).'
      },
      pobls: {
        title: 'Proof of BLS (PoBLS)',
        desc: 'Cryptographic finality layer powered by supranational/blst, KTDIP3 deterministic operator keys (wallet.dat mnmeta), and BIP324 encrypted P2P v2 transport. Following UPGRADE_MODELD (Mainnet #200), dynamic 4-of-5 to 11-of-15 (2/3+1 BFT) BLS12-381 LLMQ quorums enforce finality with O(1) 99-byte Compact BLS, lag-1 "KTLQ" signer rewards up to 35% (M/25 early-MN ramp-in for M < 25), and -5/+5 PoSe.'
      },
      mescal: {
        title: 'MESCAL Contracts',
        desc: 'Deterministic MESCAL v2 Taproot (kt1p... Bech32m, BIP-342 OP_CHECKSIGADD), Native SegWit v0 (kt1q...), and CScript (CMescal) smart contract engine with predictable byte-sized fees and zero gas wars. Powered by the in-wallet JSON/YAML visual designer and BIP174 PSBT, natively supporting 250 KRISTA Coin-Lock, 0 KRISTA Free Entry, M-of-N vaults, time-locks, vesting (CSV), and HTLC swaps.'
      },
      heroBadge: 'Shaping the Tomorrows',
      heroTitleStart: 'Building the Technological',
      heroTitleSpan: 'Crystals',
      heroTitleEnd: 'of the Future',
      heroDesc: 'We design the internet of tomorrow today with decentralized finance, advanced bridge protocols, and smart contract languages.',
      exploreProjectsBtn: 'Explore Our Projects',
      sandboxLabBtn: 'Sandbox Laboratory',
      teaserTagline: 'Our Sections',
      teaserTitle: 'Explore the Kristal World',
      teaserSubtitle: 'Browse the relevant sections to review our innovative technologies, developer tools, and corporate vision.',
      teaserAboutTitle: 'Who We Are',
      teaserAboutDesc: 'We transform ideas and digital assets into the clearest, most durable, and scalable structures. Learn about our transparent, secure, and human-centric ecosystem.',
      teaserAboutBtn: 'Detailed Info About Us',
      teaserProjectsTitle: 'Our Projects',
      teaserProjectsDesc: 'Explore our vast tech ecosystem featuring our Layer-1 hybrid blockchain KristaTech (KRISTA), SPV/Electrum 1.4 multi-wallet suite, Block Explorer v2.3.1 (OpenAPI & SSE), FastChange Exchange, and creative Web3 initiatives.',
      teaserProjectsBtn: 'Explore the Ecosystem',
      teaserLabTitle: 'Kristal Laboratory',
      teaserLabDesc: 'Personalize the 3D Crystal Designer or test the PoBLS consensus lottery simulator to interactively experience our blockchain technology.',
      teaserLabBtn: 'Enter the Laboratory',
      teaserContactTitle: 'Contact',
      teaserContactDesc: 'Contact us to get information about our projects, join the ecosystem, or discuss decentralized ideas.',
      teaserContactBtn: 'Go to Contact Form'
    },
    about: {
      tagline: 'Our Vision and Team',
      title: 'Crystallizing the Future',
      desc: 'Kristal Technology is a technology laboratory established to transform ideas and digital assets into the most durable, scalable, and clear structures. Instead of cold, alien, and inaccessible engineering; we build an intimate, minimalist, and human-centric ecosystem.',
      visionTitle: 'Our Vision',
      visionDesc: 'To create a fair, transparent, and unmanipulable decentralized economy for everyone.',
      missionTitle: 'Our Mission',
      missionDesc: 'To develop high-performance, eco-friendly, and gas-free smart contract languages and consensus protocols.',
      teamTitle: 'Our Core Team',
      teamSubtitle: 'Our expert team specializing in cryptography, distributed systems, and software architecture.',
      pillar1Title: 'High Clarity',
      pillar1Desc: 'We prioritize transparency and simplicity in our design and coding processes, working to make complex structures understandable.',
      pillar2Title: 'Unbreakable Security',
      pillar2Desc: 'Our consensus protocols and smart contract architectures are ready for the most demanding conditions with cryptographic lotteries and formal verifications.',
      pillar3Title: 'Warm Collaborations',
      pillar3Desc: 'We establish bonds based on fair reward distribution and open dialogue with our communities, miners, stakers, and node operators.',
      philosophyTitle: 'Our Vision & Philosophy',
      philosophyP1: 'We believe technology is not just about cold algorithms and numbers. The crystal structure is one of the most perfect geometric arrangements in nature. Complex atomic bonds create an extremely simple and flawless crystal form from the outside.',
      philosophyP2: 'This is exactly our perspective on software and blockchain architectures: transforming the complex cryptography and mathematical infrastructure behind them into clear, understandable products that make users\' lives easier.',
      philosophyP3: 'In each of our projects, we reinforce the philosophy of decentralization with fair reward mechanisms and offer accessible Web3 solutions open to community participation.'
    },
    ecosystem: {
      tagline: 'Solutions We Develop',
      title: 'Kristal Ecosystem',
      desc: 'Our projects working on the KristaTech infrastructure that simplify and enrich the blockchain experience.',
      category: 'Category',
      features: 'Features',
      kristatechDesc: 'Powered by Core v2.3.1.0 (Proto 71009), a hybrid Layer-1 blockchain network combining UPGRADE_MODELD (#200), KTDIP3 deterministic Masternodes (wallet.dat mnmeta), BIP324 encrypted P2P v2, 17 uniform algorithms (4,080 3-permutations), KTIP-0016 5+5 ADAM consensus (5 Coin-Lock 250 + 5 Free Entry 0 KRISTA, 150 cap, 240-block lease, ADAM_MN_COORD_V6), O(1) 99B dynamic 2/3+1 BFT BLS12-381 LLMQs, Model D (45% MN / 35%+ ADAM / 20% Producer with 0%-inflation M<25 ramp-in), KTIP-0015 rewarddb + OP_RETURN <"KTBRN">, and MESCAL v2 Taproot (kt1p...) / SegWit v0 (kt1q...) with a complete client stack: 9-tab Qt Core, @kristatech/sdk (17 languages), Electrum 1.4 SPV wallets (Lite PWA, Mobile Capacitor, window.krista MV3 Browser Extension), MESCAL Web Studio, Treasury Portal, and Miner Manager.',
      activeProjects: 'Active Projects',
      projectsDesc: 'Our innovative technology ventures sprouting in our own laboratory, each bringing a different perspective to the decentralized future.',
      kristatech: {
        category: 'Layer-1 Blockchain • Core v2.3.1.0',
        title: 'KristaTech Coin (KRISTA)',
        text: 'Powered by Core v2.3.1.0 (Proto 71009), a hybrid Layer-1 blockchain network combining UPGRADE_MODELD (#200), KTDIP3 deterministic Masternodes (wallet.dat mnmeta), BIP324 encrypted P2P v2, 17 uniform algorithms (4,080 3-permutations), KTIP-0016 5+5 ADAM consensus (5 Coin-Lock 250 + 5 Free Entry 0 KRISTA, 150 cap, 240-block lease, ADAM_MN_COORD_V6), O(1) 99B dynamic 2/3+1 BFT BLS12-381 LLMQs, Model D (45% MN / 35%+ ADAM / 20% Producer with 0%-inflation M<25 ramp-in), KTIP-0015 rewarddb + OP_RETURN <"KTBRN">, and MESCAL v2 Taproot (kt1p...) / SegWit v0 (kt1q...) with a complete client stack: 9-tab Qt Core, @kristatech/sdk (17 languages), Electrum 1.4 SPV wallets (Lite PWA, Mobile Capacitor, window.krista MV3 Browser Extension), MESCAL Web Studio, Treasury Portal, and Miner Manager.',
        feature1: 'KTIP-0016 5+5 ADAM, KTDIP3 (wallet.dat) & BIP324 P2P',
        feature2: 'Model D (45% MN [10%+35% LLMQ] / 35%+ ADAM / 20% Producer)',
        feature3: 'MESCAL v2 Taproot (kt1p...), SegWit (kt1q...) & Electrum 1.4 SPV',
        link1: 'Visit KristaTech Coin'
      },
      explorer: {
        category: 'Blockchain Explorer & REST/SSE API v2.3.1',
        title: 'KristaTech Block Explorer',
        text: 'Explorer v2.3.1 interface featuring an OpenAPI-documented REST & SSE API, live event streaming, wallet/exchange & contract endpoints, real-time MESCAL v2 Taproot tracking, Model D 45/35/20 + M<25 LLMQ ramp-in splits, KTIP-0015 rewarddb & OP_RETURN <"KTBRN"> burns, and KTIP-0016 5+5 validator analytics.',
        feature1: 'REST & SSE API v2.3.1 (OpenAPI) + Live Stream',
        feature2: 'Model D 45/35/20, KTIP-0015/KTBRN & 5+5 Validator Analytics',
        feature3: 'Taproot (kt1p...), SegWit (kt1q...), Wallet/Exchange & Contract API',
        link1: 'Launch Explorer',
        link2: 'API Docs (v2.3.1)'
      },
      velvet: {
        category: 'Creative Web3 Game',
        title: 'Velvet: A Fiery Game',
        text: 'Premium Web3-based interactive adult entertainment experience containing advanced puzzles, rich digital art galleries, and AI-powered interactive fictional stories.',
        feature1: 'Interactive AI Fictions',
        feature2: 'Puzzle & Gallery Rewards',
        feature3: 'Cloud-Based Progress Saving',
        link1: 'Play the Game'
      },
      nudearts: {
        category: 'AI-Powered Art Portal',
        title: 'Nudearts Studio',
        text: 'Leading creative Web3 AI studio allowing artists and creators to synthesize, showcase, and register boundary-pushing digital artworks with high fidelity.',
        feature1: 'High-Resolution Synthesis',
        feature2: 'Creative Freedom Models',
        feature3: 'Smart Contract Licensing',
        link1: 'Explore the Studio'
      },
      fastchange: {
        category: 'Cross-Chain Swap Platform',
        title: 'FastChange Exchange',
        text: 'New-generation exchange tool providing instant, low-fee, and secure coin swaps between different blockchain networks without requiring membership, registration, or identity verification.',
        feature1: 'Accountless & Registrationless Swap',
        feature2: 'Maximum Speed & Minimum Gas',
        feature3: 'Real-Time Swap Flow',
        link1: 'Start Swap'
      },
      quickybet: {
        category: 'Decentralized Crypto Betting',
        title: 'Quicky Bet',
        text: 'Secure and fast Web3 betting platform allowing you to participate directly from your wallet and instantly collect your winnings back in your wallet without the hassle of registration or account creation.',
        feature1: 'Zero Registration, Zero Account',
        feature2: 'Direct Smart Contract Payout',
        feature3: 'Instant Automatic Withdrawal',
        link1: 'See Bets'
      },
      alicante: {
        category: 'Creative City Guide',
        title: 'Alicante Guide',
        text: 'Digital tourism guide presenting Alicante\'s historical texture, golden sandy beaches, and local food stops through a modern, interactive, and user-friendly interface.',
        feature1: 'Interactive City Map',
        feature2: 'Local Venue & Route Recommendations',
        feature3: 'Beach & Event Guide',
        link1: 'Explore Alicante'
      }
    },
    lab: {
      seoTitle: 'Crystal Laboratory | Sandbox & Technologies',
      seoDesc: 'Explore the 3D Crystal Designer, PoBLS Crypto Lottery, and Kristal Teknoloji\'s innovative infrastructure architecture (MESCAL, ADAM, PoBLS, Model D).',
      tagline: 'Extraordinary Pages',
      title: 'Kristal Laboratory',
      desc: 'The place where we crystallize our ideas. You can experience our technology and philosophy interactively using the tools below.',
      designerTab: '3D Crystal Designer',
      lotteryTab: 'PoBLS Crypto Lottery',
      techTitle: 'Our Core Technologies',
      techSubtitle: 'Innovative Infrastructure Solutions',
      techDesc: 'Get to know the mathematical, cryptographic, and software building block technologies behind the KristaTech ecosystem.',
      viewDoc: 'Read Documentation',
      designer: {
        title: '3D Crystal Generator',
        intro: 'Modify the parameters that define the crystal structure to create your real-time 3D crystal model.',
        complexity: 'Complexity',
        facets: 'Facet Count',
        glow: 'Glow Intensity',
        hue: 'Color Hue',
        seed: 'Seed Value',
        exportBtn: 'Export 3D Model',
        infoTitle: 'About Crystal Geometry',
        infoText: 'The crystal\'s vertex and face coordinates are deterministically calculated using the SHA-256 hash of the input seed value. Each seed produces a completely unique geometric fingerprint.',
        paramsTitle: 'Crystal Parameters',
        paramsDesc: 'Customize the geometric parameters, refractive index, and reflection colors to create your own crystal.',
        facetsLabel: 'Geometric Facet Count',
        refractionLabel: 'Refraction Index',
        rotationSpeedLabel: 'Rotation Speed',
        colorLabel: 'Crystal Color',
        crystallizeBtn: 'Crystallize Idea'
      },
      lottery: {
        title: 'PoBLS Block Lottery Simulator',
        intro: 'Experience the operation of the BLS threshold signature lottery algorithm interactively.',
        drawBtn: 'Start Lottery Draw',
        drawing: 'Combining Signatures...',
        winnerTitle: 'Lottery Result',
        winnerLabel: 'Winning Miner',
        hashLabel: 'Threshold Signature Hash',
        nodesLabel: 'Participating Nodes',
        statusReady: 'System ready. Click the button to start the lottery draw.',
        statusDrawing: 'Gathering quorum signatures and generating threshold signature...',
        statusWinner: 'Winning node successfully verified cryptographically!'
      },
      tech: {
        mescal: {
          tagline: 'MESCAL v2 Taproot (kt1p...) & Deterministic CScript',
          desc: 'Deterministic, loop-free declarative smart contract architecture (CMescal) compiling JSON/YAML templates directly to BIP-341 Taproot (kt1p... Bech32m, BIP-342 OP_CHECKSIGADD), Native SegWit v0 (kt1q...), and stack-based CScript bytecode while preventing re-entrancy vulnerabilities. Via the in-wallet visual designer, MESCAL Web Studio (20+ enterprise/personal templates), @kristatech/sdk, and BIP174 PSBT, natively supports 250 KRISTA Coin-Lock, 0 KRISTA Free Entry (150 cap / 240-block lease), M-of-N vaults, time-locks, vesting (CSV), and HTLC swaps.',
          spec1Name: 'Lock & Registration Protocol',
          spec1Val: '250 Coin-Lock / 0 Free Entry (150 Cap, 240-Block Lease)',
          spec2Name: 'Supported Templates',
          spec2Val: 'Time-Lock, M-of-N Vault, Vesting (CSV) & HTLC Swap',
          spec3Name: 'Execution & Signing Stack',
          spec3Val: 'Taproot (kt1p... BIP-342) • SegWit (kt1q...) • CScript & PSBT'
        },
        adam: {
          tagline: 'KTIP-0016 5+5 Committee & 100% MN Coordinator VRF',
          desc: 'Cooperative consensus layer enforcing strict KTIP-0016 role separation: Masternodes (4,200 KRISTA) are separated from mining and 10 KRISTA PoW-Lock is retired; each round pairs a 10-seat ADAM committee (5 × 250 KRISTA Coin-Lock + 5 × 0 KRISTA Free Entry [150-miner cap, 240-block lease]) with 100% MN-only ADAM_MN_COORD_V6 coordinator election. Uses 17 uniform single-pass algorithms and 4,080 3-permutations.',
          spec1Name: 'Validator Committee',
          spec1Val: 'KTIP-0016 5+5 (5 Coin-Lock [250] + 5 Free Entry [0, 150 Cap])',
          spec2Name: 'Puzzle & ASIC Resistance',
          spec2Val: '17 Uniform Algorithms + 4,080 3-Permutation VRF',
          spec3Name: 'Coordinator Election',
          spec3Val: 'ADAM_MN_COORD_V6 (100% MN-Only Coordinator VRF)'
        },
        pobls: {
          tagline: 'KTDIP3 BLS12-381 O(1) LLMQ & BIP324 Security Layer',
          desc: 'Cryptographic finality layer powered by supranational/blst, KTDIP3 deterministic operator keys (wallet.dat mnmeta), and BIP324 encrypted P2P v2 transport. Following UPGRADE_MODELD (Mainnet #200), dynamic 4-of-5 to 11-of-15 (2/3+1 BFT) LLMQ threshold finality enforces O(1) 99B Compact BLS, lag-1 "KTLQ" signer rewards up to 35% (M/25 ramp-in for M < 25), +5 PoSe for primary Coordinator only, -5 PoSe for LLMQ signers (120-block cooldown), and XOR distance selection.',
          spec1Name: 'Cryptographic Engine',
          spec1Val: 'supranational/blst (KTDIP3 O(1) 99B BLS) • BIP324 P2P v2',
          spec2Name: 'Quorum & Threshold Model',
          spec2Val: '4/5–11/15 Dynamic 2/3+1 BFT LLMQ (Lag-1 "KTLQ" ≤35% • -5/+5 PoSe)',
          spec3Name: 'Activation & Ramp-In',
          spec3Val: 'UPGRADE_MODELD (#200) • M < 25 LLMQ Ramp-In (M/25)'
        },
        modelD: {
          tagline: 'Zero Premine & KTIP-0016 Model D (45%/35%/20% • 93% Net)',
          desc: 'Economic model with a 210M KRISTA hard cap (~204.95M asymptote), 0 Premine, 17 KRISTA Block 2+ emission, and -2.15% decay per 259,200 blocks. After the 7% LLMQ-governed Developer Treasury (240-block / 2h epoch), the 93% net pool at steady state (M ≥ 25 MNs) splits 45% MN (10% Passive + 35% LLMQ), 35% ADAM (10 seats × 3.50%), and 20% Producer (in PoS: 17% Staker [600-block maturity, PoL 3x] + 3% Coord + 100% tx fees); while M < 25, unused LLMQ share shifts to ADAM miners at 0% inflation, KTIP-0015 rewarddb (4.20 KRISTA / 2,880 blocks) flushes matured rewards, and unclaimed shares split 50% Burn / 50% Treasury via OP_RETURN <"KTBRN">.',
          spec1Name: 'Supply & Net Reward Pool',
          spec1Val: '210M KRISTA (0 Premine) • 93% Net / 7% Treasury (240-Block)',
          spec2Name: 'Model D Split (M ≥ 25)',
          spec2Val: '45% MN (10%+35% LLMQ) / 35% ADAM / 20% Producer (17%+3%)',
          spec3Name: 'Ramp-In & KTIP-0015',
          spec3Val: 'M < 25 LLMQ→ADAM Shift (0% Inflation) • KTBRN 50%/50%'
        }
      }
    },
    contact: {
      tagline: 'Contact Us',
      title: 'Get in Touch',
      desc: 'Write to us to get information about our projects, join the ecosystem, or just to have a cup of tea and talk about decentralized ideas. A warm team is waiting for you.',
      name: 'Full Name',
      namePlaceholder: 'John Doe',
      email: 'Email Address',
      emailPlaceholder: 'john@example.com',
      emailLabel: 'Email',
      subject: 'Subject',
      subjectPlaceholder: 'Partnership, Investment, Inquiry...',
      message: 'Your Message',
      messagePlaceholder: 'Share your ideas with us...',
      sendBtn: 'Send Message',
      sending: 'Sending...',
      success: 'Your message has been successfully sent! We will get back to you as soon as possible.',
      successTitle: 'Message Sent',
      errorTitle: 'Error Occurred',
      errorDesc: 'Something went wrong while sending your message. Please try again.'
    },
    footer: {
      tagline: 'Building the Technological Crystals of the Future.',
      corporate: 'Corporate',
      developer: 'Developer & Lab',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      copyright: 'All rights reserved.'
    },
    legal: {
      updated: 'Last updated: 2026-12-03',
      privacyTag: 'LEGAL // PRIVACY',
      privacyTitle: 'Privacy Policy',
      privacyDesc: 'Data minimization and privacy principles across Kristal Teknoloji web portals, KristaTech (KRISTA) blockchain services, and non-custodial wallets.',
      privacyS1Title: '1. Zero Telemetry & Non-Custodial Wallet Principle',
      privacyS1Body: 'KRISTA Core Desktop, Light Wallet, Browser Wallet, and Mobile Wallet are strictly non-custodial. Your private keys (WIF), mnemonic seed phrases, passphrases, and wallet backups never leave your device and are never collected, viewed, or stored by Kristal Teknoloji.',
      privacyS2Title: '2. Client-Side Signing (MESCAL & Web Tools)',
      privacyS2Body: 'All key generation and transaction signing in MESCAL Web and wallet interfaces occur locally in your browser using secp256k1 and WebCrypto CSPRNG. Servers only relay public network state and user-signed raw transactions.',
      privacyS3Title: '3. Web Portals, Electrum SPV & Infrastructure Logs',
      privacyS3Body: 'Kristal Teknoloji web portals and Electrum SPV nodes do not use commercial tracking cookies or third-party ad analytics. Standard short-lived reverse-proxy logs may be processed solely for DDoS mitigation, rate limiting, and operational security.',
      privacyS4Title: '4. Contact Form Submissions',
      privacyS4Body: 'Information submitted via our contact page (name, email, subject, message) is used solely to respond to your inquiry and is never sold or shared with third parties except as required by law.',
      privacyS5Title: '5. Inquiries & Security Reporting',
      privacyS5Body: 'For privacy questions contact contact@kristalteknoloji.com; for security disclosures contact security@kristalteknoloji.com.',
      termsTag: 'LEGAL // TERMS',
      termsTitle: 'Terms of Use',
      termsDesc: 'Terms governing the use of Kristal Teknoloji web portals, open-source KristaTech (KRISTA) blockchain software, and public APIs.',
      termsS1Title: '1. Open-Source Software & Licensing',
      termsS1Body: 'KristaTech Core, wallets, and ecosystem services are published as open-source software under the MIT License (with upstream mining tools retaining their applicable GPLv2 licenses). All software and hosted portals are provided "AS IS" without warranty of any kind.',
      termsS2Title: '2. User Responsibility & Key Custody',
      termsS2Body: 'You are solely responsible for safeguarding your mnemonic phrases, private keys, and wallet.dat backups when using non-custodial software. Lost credentials or transactions sent to incorrect addresses cannot be reversed.',
      termsS3Title: '3. Consensus Rules & Finality',
      termsS3Body: 'Transactions on the KRISTA Mainnet (including PoS staking, KTDIP3 Masternode collaterals, ADAM miner registrations, and MESCAL v2 Taproot contracts) are settled deterministically by peer consensus rules. Verifying target network selection is the user responsibility.',
      termsS4Title: '4. No Financial Advice',
      termsS4Body: 'Technical documentation, tokenomics analyses, ROI estimates, and live network telemetry across our portals are provided for informational purposes only and do not constitute financial, investment, or legal advice.',
      termsS5Title: '5. Acceptable Use & Security',
      termsS5Body: 'Abuse, automated scraping beyond rate limits, or attacks targeting public RPC, Explorer, Faucet, or Electrum endpoints are prohibited. Please report vulnerabilities responsibly via security@kristalteknoloji.com.',
      contactLabel: 'Contact & Security',
      backHome: 'Back to Home',
      switchToTerms: 'Terms of Use',
      switchToPrivacy: 'Privacy Policy'
    }
  }
}

export type SupportedLocale = 'tr' | 'en'

export const SUPPORTED_LOCALES: readonly SupportedLocale[] = Object.freeze(['tr', 'en'])

export function isValidLocale(lang: unknown): lang is SupportedLocale {
  return lang === 'tr' || lang === 'en'
}

export function normalizeLocale(lang: unknown): SupportedLocale {
  return isValidLocale(lang) ? lang : 'tr'
}

function getOwnNestedValue(root: Record<string, any> | undefined, keys: string[]): string | undefined {
  let current: any = root
  for (const key of keys) {
    if (
      current !== null &&
      typeof current === 'object' &&
      Object.prototype.hasOwnProperty.call(current, key)
    ) {
      current = current[key]
    } else {
      return undefined
    }
  }
  return typeof current === 'string' ? current : undefined
}

export function resolveTranslation(key: string, lang: unknown = 'tr'): string {
  if (typeof key !== 'string' || key.length === 0) {
    return ''
  }
  const activeLocale = normalizeLocale(lang)
  const keys = key.split('.')

  const localized = getOwnNestedValue(translations[activeLocale], keys)
  if (localized !== undefined) {
    return localized
  }

  const fallback = getOwnNestedValue(translations.tr, keys)
  if (fallback !== undefined) {
    return fallback
  }

  return key
}
