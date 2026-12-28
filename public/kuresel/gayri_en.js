/* Gayrinizami katmanı. GAYRI anahtarları data.js içindeki dosya id'leridir; DENETIM anahtarları ülke kodlarıdır.
   Denetim düzeyleri kaynaklardan türetilmiş editoryal değerlendirmedir. gayri.js ve gayri_en.js aynı yapıda tutulur. */
const GAYRI_GUNCELLEME = "28 December 2026";

const YONTEM = {
 "gerilla": {
  "ad": "Guerrilla and ambush",
  "d": "Hit-and-run by small mobile units, wearing the enemy down rather than holding a front."
 },
 "abluka": {
  "ad": "Blockade and siege",
  "d": "Cutting a town’s roads, fuel or market to force its hand."
 },
 "bomba": {
  "ad": "Bombings and mines",
  "d": "Improvised explosives, mines and vehicle bombs."
 },
 "iha": {
  "ad": "Armed drones",
  "d": "Using cheap drones to get around state air superiority."
 },
 "sabotaj": {
  "ad": "Sabotage and arson",
  "d": "Covert damage to infrastructure, cables and logistics."
 },
 "vekil": {
  "ad": "Proxy forces",
  "d": "A state fighting through an organisation acting on its behalf."
 },
 "suc": {
  "ad": "Criminal economy",
  "d": "Funding through extortion, ransom and smuggling."
 },
 "paralel": {
  "ad": "Parallel rule",
  "d": "Replacing the state with taxes, courts and institutions."
 }
};

const DENETIM_AD = {
 "genis": "Controls wide areas",
 "sinirli": "Limited or contested areas",
 "eylem": "No territory; attacks or sabotage",
 "surec": "Disarmament or integration process"
};

const DENETIM = {
 "104": {
  "d": "genis",
  "h": "myanmar",
  "n": "An estimate cited by CFR puts resistance and ethnic armies at about 42% of the country and the military at 21%."
 },
 "120": {
  "d": "eylem",
  "h": "nijerya",
  "n": "Eight soldiers were reported killed in Darak; Cameroon has not confirmed it."
 },
 "148": {
  "d": "eylem",
  "h": "nijerya",
  "n": "Boko Haram killed 56 soldiers on 24 December."
 },
 "170": {
  "d": "sinirli",
  "h": "kolombiya",
  "n": "PARES counts armed groups in 527 municipalities; this shows presence, not full control."
 },
 "180": {
  "d": "genis",
  "h": "kongo",
  "n": "The FRN, successor to M23, holds a wide area in the east, including Goma and Bukavu."
 },
 "233": {
  "d": "eylem",
  "h": "gribolge",
  "n": "An arson plot against a drone maker was reported foiled in November."
 },
 "246": {
  "d": "eylem",
  "h": "gribolge",
  "n": "Cables in the Gulf of Finland are threatened by shadow-fleet ships."
 },
 "275": {
  "d": "sinirli",
  "h": "gazze",
  "n": "Hamas still governs the part of Gaza that Israel does not control."
 },
 "276": {
  "d": "eylem",
  "h": "gribolge",
  "n": "One of the two most targeted countries for sabotage in IISS data."
 },
 "332": {
  "d": "genis",
  "h": "haiti",
  "n": "Gangs control an estimated 90% of the capital."
 },
 "368": {
  "d": "sinirli",
  "h": "iran",
  "n": "Kataib Hezbollah has held Jurf al-Sakhar as a closed zone; the government began seizing its weapons in December."
 },
 "422": {
  "d": "sinirli",
  "h": "lubnan",
  "n": "Hezbollah keeps its armed force; the government has banned its military activity."
 },
 "428": {
  "d": "eylem",
  "h": "gribolge",
  "n": "The Riga arson is assessed to have been ordered by the GRU."
 },
 "466": {
  "d": "genis",
  "h": "mali",
  "n": "JNIM is active across much of the countryside and on main roads."
 },
 "562": {
  "d": "sinirli",
  "h": "mali",
  "n": "JNIM and Islamic State’s Sahel branch are fighting in Tillaberi and Dosso."
 },
 "566": {
  "d": "sinirli",
  "h": "nijerya",
  "n": "ISWAP and Boko Haram operate in the northeast, armed gangs in the northwest."
 },
 "586": {
  "d": "sinirli",
  "h": "pakistan",
  "n": "The TTP attacks in Khyber Pakhtunkhwa, Baloch groups in Balochistan."
 },
 "616": {
  "d": "eylem",
  "h": "gribolge",
  "n": "One of the two most targeted countries for sabotage in IISS data."
 },
 "643": {
  "d": "eylem",
  "h": "ukrayna",
  "n": "The Atesh movement claims it burned a locomotive in Rostov."
 },
 "706": {
  "d": "genis",
  "h": "somali",
  "n": "Al-Shabaab holds most of the rural south and many small towns."
 },
 "729": {
  "d": "genis",
  "h": "sudan",
  "n": "The RSF holds most of Darfur and parts of Kordofan."
 },
 "760": {
  "d": "surec",
  "h": "suriye",
  "n": "The SDF announced its dissolution; integration into the state was due by the end of 2026."
 },
 "792": {
  "d": "surec",
  "h": "turkiye",
  "n": "Official confirmation that the PKK has disarmed is pending."
 },
 "804": {
  "d": "eylem",
  "h": "ukrayna",
  "n": "Pro-Ukrainian resistance cells claim sabotage in occupied areas."
 },
 "854": {
  "d": "genis",
  "h": "mali",
  "n": "According to an ACLED analyst, JNIM has consolidated across large parts of the country."
 },
 "887": {
  "d": "genis",
  "h": "yemen",
  "n": "The Houthis govern part of the country, including Sanaa."
 }
};

const GAYRI = {
 "somali": {
  "ozet": "The region’s most entrenched insurgency: al-Shabaab does not only attack, it taxes and governs where it holds ground.",
  "destek": "The Houthis are reported to provide training and weapons to al-Shabaab and drone parts and GPS units to pirates.",
  "karsi": "The African Union force, US air support and local militias; the main weakness is failing to hold ground once taken.",
  "aktor": [
   {
    "ad": "Al-Shabaab",
    "n": "Linked to al-Qaeda; governs the rural south."
   },
   {
    "ad": "Forces loyal to Laftagareen",
    "n": "Fighters of the former South West state president; took Wajid."
   },
   {
    "ad": "Somali pirates",
    "n": "Hijack ships in the Gulf of Aden."
   }
  ],
  "yontem": [
   "gerilla",
   "bomba",
   "abluka",
   "paralel",
   "suc"
  ],
  "kaynak": []
 },
 "mali": {
  "ozet": "Economic strangulation rather than front-line war: JNIM cuts roads, fuel and markets instead of storming cities.",
  "destek": "The junta relies on Russian support. The two jihadist groups have fought each other about 320 times since 2019, killing more than 2,200 fighters (ACLED).",
  "karsi": "Escorted convoys and air strikes; allegations of civilian executions by the army erode public support.",
  "aktor": [
   {
    "ad": "JNIM",
    "n": "Al-Qaeda’s Sahel branch; active in Mali and Burkina Faso."
   },
   {
    "ad": "Islamic State Sahel Province (ISSP)",
    "n": "Based in Menaka; pushing into Niger and also fighting JNIM."
   },
   {
    "ad": "FLA",
    "n": "Mainly Tuareg separatist front in the north."
   },
   {
    "ad": "Africa Corps",
    "n": "Russian force fighting alongside Mali’s army."
   }
  ],
  "yontem": [
   "abluka",
   "gerilla",
   "bomba",
   "iha",
   "paralel"
  ],
  "kaynak": [
   {
    "ad": "Eurasia Review: rival groups in the Sahel (12 November)",
    "u": "https://www.eurasiareview.com/12112026-rival-terror-groups-devastate-the-sahel/"
   }
  ]
 },
 "nijerya": {
  "ozet": "Lake islands and four countries’ borders give the groups somewhere to retreat after each raid.",
  "destek": "No state backing is known for ISWAP or Boko Haram; ISWAP is part of the Islamic State network.",
  "karsi": "US intelligence support continues; Niger’s exit weakened the regional joint force.",
  "aktor": [
   {
    "ad": "ISWAP",
    "n": "Islamic State’s West Africa branch."
   },
   {
    "ad": "Boko Haram",
    "n": "The group ISWAP split from; active around the lake and a rival of ISWAP."
   },
   {
    "ad": "Lakurawa",
    "n": "Active in the northwest; seen as a logistics link between Islamic State’s Sahel and West Africa branches."
   },
   {
    "ad": "Northwest armed gangs",
    "n": "Village raids, cattle theft and kidnapping for ransom."
   }
  ],
  "yontem": [
   "gerilla",
   "bomba",
   "suc"
  ],
  "kaynak": [
   {
    "ad": "Critical Threats: Lakurawa and the northwest (20 August)",
    "u": "https://www.criticalthreats.org/analysis/sudan-rsf-splm-issp-lakirawa-nigeria-africa-file-august-20-2026"
   }
  ]
 },
 "sudan": {
  "ozet": "A militia became a rival to the state’s army: the RSF both holds territory and strikes deep with drones.",
  "destek": "UN experts and Western officials accuse the UAE of arming the RSF; the UAE denies it. Proposals on drone supplies were dropped from UN resolution 2841.",
  "karsi": "The army is trying to win over RSF commanders and close the borders.",
  "aktor": [
   {
    "ad": "Rapid Support Forces (RSF)",
    "n": "Paramilitary force that grew out of the Janjaweed militias."
   },
   {
    "ad": "SPLM-N (al-Hilu faction)",
    "n": "RSF ally in South Kordofan and Blue Nile."
   },
   {
    "ad": "Pro-army militias",
    "n": "Darfur groups and volunteer units on the army’s side."
   }
  ],
  "yontem": [
   "iha",
   "abluka",
   "gerilla",
   "vekil",
   "paralel"
  ],
  "kaynak": [
   {
    "ad": "Critical Threats: RSF and SPLM-N (20 August)",
    "u": "https://www.criticalthreats.org/analysis/sudan-rsf-splm-issp-lakirawa-nigeria-africa-file-august-20-2026"
   },
   {
    "ad": "Critical Threats: RSF-held areas (19 November)",
    "u": "https://www.criticalthreats.org/analysis/rsf-saf-sudan-frn-fardc-drc"
   }
  ]
 },
 "kongo": {
  "ozet": "A rebel alliance takes towns and builds parallel institutions; the dispute over state backing is at the heart of the war.",
  "destek": "Kinshasa says Rwanda has sent troops and armoured vehicles; Rwanda denies supporting armed groups.",
  "karsi": "The US and regional states are pressing for a ceasefire; Burundian troops support the Congolese army.",
  "aktor": [
   {
    "ad": "FRN",
    "n": "Front formed by former president Kabila in October; it succeeded M23, which had taken Goma and Bukavu."
   },
   {
    "ad": "Wazalendo",
    "n": "Local militias fighting on the Congolese army’s side."
   }
  ],
  "yontem": [
   "gerilla",
   "iha",
   "vekil",
   "paralel",
   "suc"
  ],
  "kaynak": [
   {
    "ad": "Critical Threats: FRN and RSF (19 November)",
    "u": "https://www.criticalthreats.org/analysis/rsf-saf-sudan-frn-fardc-drc"
   }
  ]
 },
 "yemen": {
  "ozet": "An insurgent movement turned regional missile force: the Houthis govern like a state and strike at long range.",
  "destek": "UN experts and Western countries say Iran supplies weapons and technology. The Houthis are in turn reported to arm and train al-Shabaab in Somalia.",
  "karsi": "Air strikes and port bombing; the Houthis survive by dispersing launchers in mountainous terrain.",
  "aktor": [
   {
    "ad": "Houthis (Ansar Allah)",
    "n": "Have governed Sanaa since 2014."
   },
   {
    "ad": "Pro-government forces",
    "n": "Fragmented units backed by the Saudi-led coalition."
   }
  ],
  "yontem": [
   "iha",
   "abluka",
   "vekil",
   "paralel",
   "bomba"
  ],
  "kaynak": []
 },
 "gazze": {
  "ozet": "Tunnel and cell warfare is frozen by the ceasefire; the struggle is now over disarmament and who governs.",
  "destek": "Iran long funded and armed Hamas and Islamic Jihad. Israel in turn gave weapons and money to anti-Hamas militias.",
  "karsi": "The Board of Peace ties reconstruction to disarmament; Israel has set a 90-day deadline.",
  "aktor": [
   {
    "ad": "Hamas and the Qassam Brigades",
    "n": "Says it accepts storing weapons, not destroying them."
   },
   {
    "ad": "Palestinian Islamic Jihad",
    "n": "Second-largest group, fighting alongside Hamas."
   },
   {
    "ad": "Israeli-backed militias",
    "n": "Five groups in Israeli-held areas; at most a few thousand members."
   }
  ],
  "yontem": [
   "gerilla",
   "bomba",
   "vekil",
   "paralel"
  ],
  "kaynak": [
   {
    "ad": "Long War Journal: disarmament dispute (December)",
    "u": "https://www.longwarjournal.org/archives/2026/12/new-israeli-pm-moves-to-empower-gaza-board-of-peace-idf-reports-33-ceasefire-violations-nov-25-to-dec-22.php"
   },
   {
    "ad": "Ynet: militias in Gaza, opinion (August)",
    "u": "https://www.ynetnews.com/opinions-analysis/article/bja1x7rdme"
   }
  ]
 },
 "lubnan": {
  "ozet": "An armed force inside the state: the contest has moved from the front to the street and to who may bear arms.",
  "destek": "Iran’s oldest and best-equipped ally in the region; the Iran war weakened its supply line.",
  "karsi": "The government banned its military activity and sent an explosives shipment case to the Judicial Council; UNIFIL’s mandate ends on 31 December.",
  "aktor": [
   {
    "ad": "Hezbollah",
    "n": "Political party, social network and armed force; Amal did not join its rally."
   }
  ],
  "yontem": [
   "vekil",
   "gerilla",
   "iha",
   "paralel"
  ],
  "kaynak": []
 },
 "iran": {
  "ozet": "Iran answers conventional superiority with mines, fast boats, drones and allied militias in Iraq.",
  "destek": "Iran is the supporter here, not the supported: it arms groups in Iraq, Lebanon and Yemen.",
  "karsi": "Iraq’s government seized weapons in Jurf al-Sakhar on 18 December. Kataib Hezbollah issued a warning around the US Embassy on 26 December and the army went on alert; the next day the group told its fighters to hold off until further orders.",
  "aktor": [
   {
    "ad": "IRGC Quds Force",
    "n": "Runs ties with allied groups in the region."
   },
   {
    "ad": "Kataib Hezbollah",
    "n": "Militia whose weapons Iraq’s government began seizing in December."
   },
   {
    "ad": "Popular Mobilisation Forces",
    "n": "Umbrella of militias formed in Iraq in 2014."
   }
  ],
  "yontem": [
   "vekil",
   "iha",
   "bomba",
   "abluka"
  ],
  "kaynak": [
   {
    "ad": "Al Jazeera: militia standoff in Iraq (26 December)",
    "u": "https://www.aljazeera.com/news/2026/12/26/iraq-deploys-forces-kataib-hezbollah-issues-us-embassy-alert-what-we-know"
   },
   {
    "ad": "Antiwar.com: Kataib Hezbollah stands down (27 December)",
    "u": "https://news.antiwar.com/2026/12/27/kataib-hezbollah-orders-stand-down-amid-tensions-in-iraq-following-us-drone-strike/"
   }
  ]
 },
 "suriye": {
  "ozet": "Former rebels are now the state; the question is how the remaining armed structures join the army.",
  "destek": "The SDF fought for years with US support; Türkiye considers it an extension of the PKK and wants integration completed.",
  "karsi": "Bringing armed groups under one army; whether the year-end target was met could not be confirmed.",
  "aktor": [
   {
    "ad": "SDF",
    "n": "Announced its dissolution on 25 August; command posts and deployment are unresolved."
   },
   {
    "ad": "Islamic State cells",
    "n": "Hold no territory but carry out attacks."
   }
  ],
  "yontem": [
   "bomba",
   "gerilla"
  ],
  "kaynak": []
 },
 "turkiye": {
  "ozet": "A disarmament phase after more than 40 years of conflict: the law has passed, official confirmation is pending.",
  "destek": "The group’s bases were in northern Iraq for decades; its link to the SDF in Syria is among the most disputed parts of the process.",
  "karsi": "The framework law passed in August makes its measures depend on security agencies confirming disarmament. The National Security Council’s 26 November statement contained no such confirmation.",
  "aktor": [
   {
    "ad": "PKK",
    "n": "Listed as a terrorist organisation by Türkiye, the US and the EU; announced its dissolution in May 2025."
   },
   {
    "ad": "Security agencies and the National Security Council",
    "n": "Confirming disarmament rests on their decision."
   },
   {
    "ad": "Parliamentary Monitoring Commission",
    "n": "Held its first meeting on 4 December; the second was moved to January."
   }
  ],
  "yontem": [
   "gerilla",
   "bomba"
  ],
  "kaynak": [
   {
    "ad": "Milli Gazete: confirmation of disarmament awaited (6 December)",
    "u": "https://www.milligazete.com.tr/pkknin-silah-birakmasina-iliskin-teyit-bekleniyor-izleme-komisyonu-goreve-basladi"
   }
  ]
 },
 "pakistan": {
  "ozet": "Two separate insurgencies at once: the TTP in the west and Baloch groups in the southwest.",
  "destek": "Pakistan says the TTP is backed from Afghanistan and Baloch groups from India; Kabul and New Delhi deny it.",
  "karsi": "PICSS counted 135 attacks in November; 1,522 in the first 11 months against 1,066 in all of 2025. Cross-border air strikes are raising tension with the Taliban.",
  "aktor": [
   {
    "ad": "Pakistani Taliban (TTP)",
    "n": "Described by a UN report as the most active group."
   },
   {
    "ad": "Balochistan Liberation Front (BLF)",
    "n": "Claimed the Reko Diq mine attack."
   },
   {
    "ad": "Balochistan Liberation Army (BLA)",
    "n": "Separatist group that also targets Chinese investment."
   }
  ],
  "yontem": [
   "gerilla",
   "bomba",
   "iha",
   "sabotaj"
  ],
  "kaynak": [
   {
    "ad": "The Terrorism Count: PICSS data (December)",
    "u": "https://davidfiresterphd.substack.com/p/the-terrorism-count-no-2-lull-or"
   }
  ]
 },
 "myanmar": {
  "ozet": "The world’s most fragmented insurgency: urban resistance and decades-old ethnic armies fight the same military.",
  "destek": "China keeps ties with both the military and ethnic armies on its border; Russia supplies the military with weapons.",
  "karsi": "The military tries to offset lost ground with air strikes while putting forward a peace plan.",
  "aktor": [
   {
    "ad": "People’s Defence Force",
    "n": "Resistance units formed after the 2021 coup."
   },
   {
    "ad": "Arakan Army",
    "n": "Took 14 of Rakhine’s 17 townships (February 2025)."
   },
   {
    "ad": "Ethnic armies",
    "n": "Kachin, Karen, Karenni, MNDAA and TNLA."
   }
  ],
  "yontem": [
   "gerilla",
   "iha",
   "paralel",
   "suc"
  ],
  "kaynak": [
   {
    "ad": "CFR: civil war in Myanmar",
    "u": "https://www.cfr.org/global-conflict-tracker/conflict/rohingya-crisis-myanmar"
   },
   {
    "ad": "Wikipedia: territory of the Arakan Army",
    "u": "https://en.wikipedia.org/wiki/Territory_of_the_Arakan_Army"
   }
  ]
 },
 "ukrayna": {
  "ozet": "A rear-area struggle in the shadow of a major conventional war: resistance cells, sabotage and assassination.",
  "destek": "Ukraine backs its resistance networks through the state. For sabotage attributed to Russia, see the “Europe’s grey zone” file.",
  "karsi": "Atesh announced three acts of sabotage in Berdyansk, Crimea and Rostov between 2 and 13 December. Whether the ceasefires cover such acts is unclear.",
  "aktor": [
   {
    "ad": "Atesh movement",
    "n": "Claims sabotage in occupied areas and in Russia; its claims are not independently verified."
   },
   {
    "ad": "Ukrainian special services",
    "n": "Long-range and covert operations behind the front."
   },
   {
    "ad": "GRU and FSB",
    "n": "Accused of sabotage inside Ukraine and in Europe; Moscow denies it."
   }
  ],
  "yontem": [
   "sabotaj",
   "bomba",
   "iha"
  ],
  "kaynak": [
   {
    "ad": "Charter97: Rostov locomotive claim (13 December)",
    "u": "https://charter97.org/en/news/2026/12/13/708819"
   },
   {
    "ad": "Intent: Crimea base claim (6 December)",
    "u": "https://intent.press/en/news/war/2026/in-crimea-partisans-cut-off-power-to-an-occupiers-base/"
   }
  ]
 },
 "gribolge": {
  "ozet": "Pressure kept below the threshold of war: cheap, deniable acts that are hard to trace to their sponsor.",
  "destek": "Assessed as direct state action, using criminal networks as intermediaries.",
  "karsi": "Joint inquiries, ship boardings and sanctions; the IISS says these have not changed Moscow’s approach.",
  "aktor": [
   {
    "ad": "Networks attributed to the GRU",
    "n": "The focus of inquiries in Latvia, Poland and Germany; Moscow denies it."
   },
   {
    "ad": "Disposable agents",
    "n": "Unskilled recruits found online and paid in cryptocurrency."
   },
   {
    "ad": "Shadow fleet",
    "n": "Sanctions-evading tankers, also linked to cable damage."
   }
  ],
  "yontem": [
   "sabotaj",
   "suc",
   "vekil"
  ],
  "kaynak": []
 },
 "kolombiya": {
  "ozet": "From ideological guerrilla war to a many-sided armed contest fuelled by drugs, gold and extortion.",
  "destek": "The ELN is reported to have used Venezuelan territory as a refuge for years; its main income is drugs and illegal mining.",
  "karsi": "The government relies on air strikes and extradition to the US; drone attacks have risen 140 percent.",
  "aktor": [
   {
    "ad": "ELN",
    "n": "More than 7,000 members (government); strong on the Venezuelan border."
   },
   {
    "ad": "FARC breakaway factions (EMC and others)",
    "n": "About 7,500 members in the Mordisco and Calarcá structures."
   },
   {
    "ad": "Clan del Golfo",
    "n": "The largest armed group, with more than 10,500 members."
   }
  ],
  "yontem": [
   "iha",
   "bomba",
   "gerilla",
   "suc",
   "paralel"
  ],
  "kaynak": []
 },
 "haiti": {
  "ozet": "Armed power without a political programme: gangs seek less to overthrow the state than to replace it and take its revenue.",
  "destek": "No state backing is known; income comes from extortion, ransom and control of port routes.",
  "karsi": "The Gang Suppression Force, Salvadoran troops and a private company; the UN warns about civilian casualties.",
  "aktor": [
   {
    "ad": "Viv Ansanm",
    "n": "Alliance formed by rival gangs in the capital in 2023."
   },
   {
    "ad": "Gran Grif",
    "n": "Gang active in Artibonite."
   },
   {
    "ad": "Bwa Kale self-defence groups",
    "n": "Residents who armed themselves against the gangs."
   },
   {
    "ad": "Vectus Global",
    "n": "Private military company hired by the government."
   }
  ],
  "yontem": [
   "suc",
   "abluka",
   "paralel"
  ],
  "kaynak": []
 }
};

const GAYRI_TARIH = [
 {
  "t": "1808–1814",
  "d": "Spaniards resisted Napoleon’s army with small bands. The word “guerrilla”, meaning “little war”, spread from here. The method is far older; this is usually taken as the start of the modern concept."
 },
 {
  "t": "1916–1918",
  "d": "The Arab Revolt: sabotage of the Hejaz railway became an early modern example of an externally backed uprising."
 },
 {
  "t": "1919–1920",
  "d": "The Kuva-yi Milliye led local resistance to occupation in Anatolia; by the end of 1920 it gave way to a regular army."
 },
 {
  "t": "1937",
  "d": "Mao set out a theory of guerrilla war: first popular support, then attrition, finally regular war."
 },
 {
  "t": "1939–1945",
  "d": "Partisan and resistance networks in Yugoslavia, France and Soviet territory; Britain and the US set up covert operations agencies."
 },
 {
  "t": "1946",
  "d": "The yearly data in the Proxy Wars Atlas starts here. In the Cold War, rival states fought indirectly by backing rebels."
 },
 {
  "t": "1954–1975",
  "d": "Algeria and Vietnam: the militarily stronger side lost by losing its political will."
 },
 {
  "t": "1979–1989",
  "d": "In Afghanistan the mujahideen wore down the Soviet army with US, Pakistani and Saudi support."
 },
 {
  "t": "2001–2021",
  "d": "After 9/11, the era of counterinsurgency in Afghanistan and Iraq; the Taliban returned to Kabul in 2021."
 },
 {
  "t": "2014",
  "d": "The annexation of Crimea brought the “grey zone” to the fore, and Islamic State’s capture of Mosul the model of a group holding territory."
 },
 {
  "t": "2022–2026",
  "d": "Cheap drones gave non-state groups air power; sabotage by people hired online spread in Europe."
 }
];
