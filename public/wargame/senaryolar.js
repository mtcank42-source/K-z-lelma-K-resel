/* Wargaming senaryoları. id alanları kuresel/data.js içindeki kriz dosyalarıyla eşleşir:
   başlangıç gerilimi dosyanın güncel durum düzeyinden, özet ve olasılıklar dosyanın kendisinden okunur.
   start değerleri (0–100) editoryal varsayımdır. Metinler [Türkçe, İngilizce]. */
globalThis.WG_SEN = [
  {
    id: 'iran', c: [53, 28.5], k: 1500, ulke: [['840'], ['364']], O: 8, us: [51.5, 23.2],
    taraf: [
      { ad: ['ABD', 'United States'], amac: ['Boğazı açtırmak ve İran’ın deniz baskısını kırmak', 'Reopen the strait and break Iran’s pressure at sea'], start: { cap: 78, dom: 44, eco: 66, dip: 50 } },
      { ad: ['İran', 'Iran'], amac: ['Ablukayı kaldırtmak ve caydırıcılığı korumak', 'Get the blockade lifted and keep deterrence intact'], start: { cap: 52, dom: 50, eco: 34, dip: 42 } }
    ],
    hamle: [
      { vurus: ['Kıyı füze mevzilerini vur', 'Strike coastal missile sites'], baski: ['Deniz ablukasını sıkılaştır', 'Tighten the naval blockade'], ortulu: ['Komuta ağına siber operasyon', 'Cyber operation on command networks'], savunma: ['Ticari gemilere refakat et', 'Escort merchant ships'], yaptirim: ['Petrol alıcılarına ikincil yaptırım', 'Secondary sanctions on oil buyers'], ittifak: ['Körfez ortaklarıyla ortak görev gücü', 'Joint task force with Gulf partners'] },
      { vurus: ['Üslere füze ve İHA salvosu', 'Missile and drone salvo at bases'], baski: ['Hızlı botlar ve mayınla geçişi zorlaştır', 'Harass transit with fast boats and mines'], ortulu: ['Vekil gruplar üzerinden baskı', 'Pressure through proxy groups'], savunma: ['Hava savunmasını dağıt ve gizle', 'Disperse and conceal air defences'], yaptirim: ['Geçiş ücreti ve sigorta baskısı', 'Transit fees and insurance pressure'], ittifak: ['Çin ve Rusya’dan destek ara', 'Seek backing from China and Russia'] }
    ]
  },
  {
    id: 'ukrayna', c: [36, 49], k: 1150, ulke: [['804'], ['643']], O: -10,
    not: ['Harita fiilî denetimi gösterir: Rusya’nın 2014’te ilhak ettiği Kırım, uluslararası alanda Ukrayna toprağı sayılıyor.', 'The map shows de facto control: Crimea, annexed by Russia in 2014, is internationally recognised as Ukrainian territory.'],
    taraf: [
      { ad: ['Ukrayna', 'Ukraine'], amac: ['Hattı tutmak ve güvenlik garantisi almak', 'Hold the line and secure guarantees'], start: { cap: 54, dom: 58, eco: 40, dip: 70 } },
      { ad: ['Rusya', 'Russia'], amac: ['Toprak kazanımlarını kabul ettirmek', 'Lock in territorial gains'], start: { cap: 66, dom: 56, eco: 46, dip: 32 } }
    ],
    hamle: [
      { vurus: ['Cephe gerisine uzun menzilli vuruş', 'Long-range strike behind the front'], baski: ['Karadeniz’de deniz İHA’sı baskısı', 'Sea-drone pressure in the Black Sea'], ortulu: ['Lojistik hatlara sabotaj', 'Sabotage of logistics lines'], savunma: ['Şehirlerin hava savunmasını güçlendir', 'Reinforce city air defences'], yaptirim: ['Gölge filoya yeni yaptırım iste', 'Push new shadow-fleet sanctions'], ittifak: ['Avrupa’dan mühimmat paketi', 'European ammunition package'] },
      { vurus: ['Enerji altyapısına toplu saldırı', 'Mass attack on energy infrastructure'], baski: ['Donbas’ta kara baskısını artır', 'Step up ground pressure in Donbas'], ortulu: ['Avrupa’da hibrit operasyonlar', 'Hybrid operations in Europe'], savunma: ['Savunma hatlarını derinleştir', 'Deepen defensive lines'], yaptirim: ['Liman ve tahıl ihracatını hedef al', 'Target ports and grain exports'], ittifak: ['Kuzey Kore ve Çin’den tedarik', 'Supplies from North Korea and China'] }
    ]
  },
  {
    id: 'tayvan', c: [120, 25], k: 1700, ulke: [['158'], ['156']], O: 0,
    taraf: [
      { ad: ['Tayvan ve ABD', 'Taiwan and the US'], amac: ['Statükoyu ve deniz ulaşımını korumak', 'Preserve the status quo and sea access'], start: { cap: 60, dom: 58, eco: 62, dip: 60 } },
      { ad: ['Çin', 'China'], amac: ['Çatışmasız biçimde fiilî denetim kurmak', 'Build de facto control without a war'], start: { cap: 72, dom: 62, eco: 58, dip: 46 } }
    ],
    hamle: [
      { vurus: ['Abluka gemilerine sınırlı vuruş', 'Limited strike on blockading ships'], baski: ['Boğazdan savaş gemisi geçir', 'Send warships through the strait'], ortulu: ['Siber karşı operasyon', 'Cyber counter-operation'], savunma: ['Adada dağınık savunmaya geç', 'Shift to dispersed island defence'], yaptirim: ['İleri çip kısıtlamalarını genişlet', 'Widen advanced-chip controls'], ittifak: ['Japonya ve Filipinler’le ortak plan', 'Joint planning with Japan and the Philippines'] },
      { vurus: ['Dış adalara sınırlı harekât', 'Limited operation on outlying islands'], baski: ['Karantina adıyla deniz denetimi', 'Maritime inspections as a “quarantine”'], ortulu: ['Denizaltı kablolarına müdahale', 'Interfere with undersea cables'], savunma: ['Kıyı füze kuvvetini alarma geçir', 'Put coastal missile forces on alert'], yaptirim: ['Nadir toprak ihracatını kıs', 'Cut rare-earth exports'], ittifak: ['Rusya ile ortak tatbikat', 'Joint exercise with Russia'] }
    ]
  },
  {
    id: 'yemen', c: [44.5, 17.5], k: 1500, ulke: [['682'], ['887']], O: 0,
    not: ['Yemen tek renk gösterilir, ancak Husiler ülkenin yalnızca bir bölümünü denetliyor.', 'Yemen is shown in one colour, but the Houthis control only part of the country.'],
    taraf: [
      { ad: ['Suudi Arabistan', 'Saudi Arabia'], amac: ['Limanları ve Kızıldeniz hattını güvenceye almak', 'Secure ports and the Red Sea route'], start: { cap: 66, dom: 60, eco: 62, dip: 56 } },
      { ad: ['Husiler', 'Houthis'], amac: ['Aden’e ilerlemek ve ablukayı kaldırtmak', 'Advance on Aden and end the blockade'], start: { cap: 54, dom: 56, eco: 36, dip: 28 } }
    ],
    hamle: [
      { vurus: ['Füze depolarına hava harekâtı', 'Air campaign on missile depots'], baski: ['Hudeyde’ye deniz denetimi', 'Naval inspections off Hodeidah'], ortulu: ['Aşiretleri saf değiştirmeye ikna', 'Win over local tribes'], savunma: ['Yanbu ve Cidde’ye hava savunması', 'Air defence for Yanbu and Jeddah'], yaptirim: ['Banka ve yakıt kısıtlaması', 'Banking and fuel restrictions'], ittifak: ['Pakistan ve Türkiye’den destek iste', 'Request Pakistani and Turkish support'] },
      { vurus: ['Limanlara füze ve İHA salvosu', 'Missile and drone salvo at ports'], baski: ['Babülmendep’te gemileri hedef al', 'Target ships at Bab el-Mandeb'], ortulu: ['Sınır ötesi sızma', 'Cross-border infiltration'], savunma: ['Lançerleri dağlık bölgeye taşı', 'Move launchers into the mountains'], yaptirim: ['Gemilere geçiş izni şartı', 'Impose transit permits on shipping'], ittifak: ['İran’dan füze parçası al', 'Obtain missile parts from Iran'] }
    ]
  }
];
