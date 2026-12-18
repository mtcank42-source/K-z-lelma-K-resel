const RISK_GUNCELLEME = "18 December 2026";
const RISK_DEGISIKLIK = [
 {
  "t": "18 December 2026",
  "d": "Active alert/monitor: Trump says he has 'nothing to hide' after Congress overrides Epstein files veto."
 },
 {
  "t": "18 December 2026",
  "d": "Active alert/monitor: Board of Peace and Cairo sign deal to train new Gaza police force in Egypt."
 },
 {
  "t": "17 December 2026",
  "d": "Active alert/monitor: Trump vetoes Epstein files bill minutes before deadline."
 },
 {
  "t": "17 December 2026",
  "d": "Active alert/monitor: Four UN peacekeepers killed by Israeli artillery in southern Syria, agency says."
 },
 {
  "t": "16 December 2026",
  "d": "Active alert/monitor: Trump closes G20 summit saying Putin wants a deal, but Zelensky does not."
 },
 {
  "t": "16 December 2026",
  "d": "Active alert/monitor: G20 exposes rifts between Trump and allies on Russia."
 },
 {
  "t": "11 December 2026",
  "d": "No level changes in travel advisories: Germany updated its partial warning for Mozambique on 10 December; the UK updated its Central African Republic page on 3 December (“do not travel” remains); the US open data service could not be reached in this run; the Turkish Foreign Ministry list is unchanged. In Hormuz, the Revolutionary Guards claimed two tankers exploded on 9 December (unverified); according to Bloomberg, at least six tankers are idling offshore rather than approaching Fujairah and Sohar."
 },
 {
  "t": "10 December 2026",
  "d": "No level changes in travel advisories: Germany renewed its full warning for Saudi Arabia and its partial warning for Lebanon on 9 December; the UK updated its Russia page on 1 December (“do not travel” remains); no new updates in the US feed after 2 December; the Turkish Foreign Ministry list is unchanged. In Hormuz, ship-to-ship transfers are shifting to Omani waters because of the attacks off Fujairah (Bloomberg); on 8 December the US sanctioned a shipping network accused of carrying Iranian oil; Brent closed below $90 on 9 December."
 },
 {
  "t": "9 December 2026",
  "d": "No change in travel advisories: no new US feed updates since 2 December; the German and Turkish Foreign Ministry lists are unchanged. In Hormuz, the LNG tanker that caught fire on 7 December was identified as Qatar’s Umm Slal; on 8 December Qatar blamed Iran for the attack. Iran’s navy claimed on 8 December that another tanker had hit a mine (unverified); Brent closed 7 December at $89.89. Russia said it struck a cargo ship at Odesa port on 6 December (unverified)."
 },
 {
  "t": "8 December 2026",
  "d": "No change in advisory levels: no new US feed updates since 2 December; Germany renewed its full warning for Saudi Arabia on 7 December; no change seen in UK entries. In Hormuz, UKMTO reported on 7 December that two tankers were struck by unidentified projectiles, one an LNG tanker set ablaze 9 nautical miles northeast of Khasab. The IRGC claimed three more tankers hit mines (unverified); Brent rose to $93.73 intraday."
 },
 {
  "t": "7 December 2026",
  "d": "Weekly full scan: no change in US or German advisory levels. Jordan, Nigeria, Ethiopia and Kenya added to UK coverage; Israel (1 December) and Lebanon (4 December) advice updated; Qatar, the UAE, Kuwait, Bahrain and Oman carry a regional tensions warning but no travel restriction. In trade, a 15% Section 232 tariff on polysilicon and solar products took effect on 4 December. The Panama Canal is cutting its draft to 49 feet from 27 December after a record-dry November (“restricted”); Suez revenue rose 105% year on year in November; six tanker incidents occurred around Hormuz on 4–6 December."
 },
 {
  "t": "6 December 2026",
  "d": "No change in travel advisory levels: no new US updates in the feed since 2 December; Germany’s list is unchanged. In Hormuz, UKMTO reported three tankers struck off Fujairah and Dibba on 5 December; the Revolutionary Guards claimed the same day that five tankers exploded and caught fire east of the strait (unverified)."
 },
 {
  "t": "5 December 2026",
  "d": "No change in travel advisory levels: no new US updates in the feed since 2 December; Germany updated its partial warnings for Burundi and Colombia on 4 December. In Hormuz, UKMTO reported an engine-room fire on a tanker 9 nautical miles east of Fujairah on 4 December, injuring several crew; US Central Command said 163 vessels had been turned back under the blockade by 3 December. Brent fell to $90.73 on 4 December. Russia said on 3 December it had struck two cargo ships off Odesa (unverified)."
 },
 {
  "t": "4 December 2026",
  "d": "No level changes in travel advisories: the US reissued its advisories for Antigua and Barbuda (2 December, Level 1) and Djibouti (1 December, Level 2) at the same level; Germany updated its full warning for Saudi Arabia and its partial warnings for Ghana and Benin on 3 December. In Hormuz, the Revolutionary Guards claimed three more tankers hit mines on 2–3 December (unverified); according to Windward, only 9 ships transited the strait on 2 December."
 }
];
const SEYAHAT = {"100":{"a2":"BG","us":{"l":1,"t":"2025-10-09"},"ad":"Bulgaria"},"104":{"a2":"MM","us":{"l":4,"t":"2026-05-08"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"kismi","n":"Do not travel to many states and regions including Chin, Kachin, Rakhine and Sagaing; avoid all but essential travel to some areas including Mandalay","t":"2026-08-04","u":"https://www.gov.uk/foreign-travel-advice/myanmar"},"tr":{"n":"Security and travel notice for Myanmar","t":"1 November 2025","u":"https://www.mfa.gov.tr/myanmar-a-yonelik-guvenlik-ve-seyahat-duyurusu--1-kasim-2025.tr.mfa"},"ad":"Myanmar (Burma)"},"108":{"a2":"BI","us":{"l":3,"t":"2025-04-29"},"de":{"w":"kismi","t":"2026-12-04"},"ad":"Burundi"},"112":{"a2":"BY","us":{"l":4,"t":"2025-12-29"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Do not travel to any part of the country","t":"2026-09-10","u":"https://www.gov.uk/foreign-travel-advice/belarus"},"ad":"Belarus"},"116":{"a2":"KH","us":{"l":2,"t":"2026-09-15"},"de":{"w":"kismi","t":"2026-10-13"},"ad":"Cambodia"},"120":{"a2":"CM","us":{"l":2,"t":"2026-05-15"},"de":{"w":"kismi","t":"2026-11-11"},"ad":"Cameroon"},"124":{"a2":"CA","us":{"l":1,"t":"2026-06-05"},"ad":"Canada"},"132":{"a2":"CV","us":{"l":1,"t":"2025-12-18"},"ad":"Cape Verde"},"140":{"a2":"CF","us":{"l":4,"t":"2026-01-15"},"de":{"w":"tam","t":"2026-10-22"},"uk":{"s":"tam","n":"Do not travel anywhere except the capital Bangui; avoid all but essential travel to Bangui","t":"2026-12-03","u":"https://www.gov.uk/foreign-travel-advice/central-african-republic"},"ad":"Central African Republic"},"144":{"a2":"LK","us":{"l":2,"t":"2025-10-14"},"ad":"Sri Lanka"},"148":{"a2":"TD","us":{"l":4,"t":"2026-04-28"},"de":{"w":"kismi","t":"2026-10-27"},"ad":"Chad"},"152":{"a2":"CL","us":{"l":2,"t":"2026-08-19"},"ad":"Chile"},"156":{"a2":"CN","us":{"l":2,"t":"2026-10-19"},"ad":"China"},"158":{"a2":"TW","us":{"l":1,"t":"2025-11-25"},"ad":"Taiwan"},"170":{"a2":"CO","us":{"l":3,"t":"2026-03-31"},"de":{"w":"kismi","t":"2026-12-04"},"ad":"Colombia"},"174":{"a2":"KM","us":{"l":2,"t":"2026-01-12"},"ad":"Comoros"},"178":{"a2":"CG","us":{"l":2,"t":"2024-10-02"},"ad":"Congo - Brazzaville"},"180":{"a2":"CD","us":{"l":4,"t":"2026-07-15"},"de":{"w":"kismi","t":"2026-10-16"},"uk":{"s":"kismi","n":"Do not travel to some eastern provinces; avoid all but essential travel to some districts of Kinshasa","t":"2026-10-08","u":"https://www.gov.uk/foreign-travel-advice/democratic-republic-of-the-congo"},"ad":"Congo - Kinshasa"},"188":{"a2":"CR","us":{"l":2,"t":"2026-04-02"},"ad":"Costa Rica"},"191":{"a2":"HR","us":{"l":1,"t":"2026-05-18"},"ad":"Croatia"},"192":{"a2":"CU","us":{"l":2,"t":"2025-05-07"},"uk":{"s":"zorunlu","n":"Avoid all but essential travel to the whole country","t":"2026-09-25","u":"https://www.gov.uk/foreign-travel-advice/cuba"},"ad":"Cuba"},"196":{"a2":"CY","us":{"l":1,"t":"2026-06-01"},"ad":"Greek Cypriot Administration of Southern Cyprus"},"203":{"a2":"CZ","us":{"l":1,"t":"2026-01-08"},"ad":"Czech Republic"},"204":{"a2":"BJ","us":{"l":2,"t":"2026-01-07"},"de":{"w":"kismi","t":"2026-12-03"},"ad":"Benin"},"208":{"a2":"DK","us":{"l":2,"t":"2026-11-23"},"ad":"Denmark"},"212":{"a2":"DM","us":{"l":1,"t":"2026-05-20"},"ad":"Dominica"},"214":{"a2":"DO","us":{"l":2,"t":"2025-06-12"},"ad":"Dominican Republic"},"218":{"a2":"EC","us":{"l":2,"t":"2026-08-18"},"tr":{"n":"Security and travel notice for Ecuador","t":"26 June 2022","u":"https://www.mfa.gov.tr/ekvator-seyahat-duyurusu-hk.tr.mfa"},"ad":"Ecuador"},"222":{"a2":"SV","us":{"l":1,"t":"2026-06-25"},"ad":"El Salvador"},"226":{"a2":"GQ","us":{"l":2,"t":"2025-10-07"},"ad":"Equatorial Guinea"},"231":{"a2":"ET","us":{"l":3,"t":"2026-08-27"},"de":{"w":"kismi","t":"2026-11-19"},"uk":{"s":"kismi","n":"Do not travel to Tigray, Amhara, Gambela and border areas; avoid all but essential travel to parts of Oromia including Borena and parts of the Somali region","t":"2026-11-30","u":"https://www.gov.uk/foreign-travel-advice/ethiopia"},"ad":"Ethiopia"},"232":{"a2":"ER","us":{"l":2,"t":"2026-12-01"},"de":{"w":"kismi","t":"2026-11-19"},"ad":"Eritrea"},"233":{"a2":"EE","us":{"l":1,"t":"2026-03-31"},"ad":"Estonia"},"242":{"a2":"FJ","us":{"l":1,"t":"2024-12-02"},"ad":"Fiji"},"246":{"a2":"FI","us":{"l":1,"t":"2026-03-13"},"ad":"Finland"},"250":{"a2":"FR","us":{"l":2,"t":"2026-10-21"},"ad":"France"},"262":{"a2":"DJ","us":{"l":2,"t":"2026-12-01"},"ad":"Djibouti"},"266":{"a2":"GA","us":{"l":2,"t":"2026-03-30"},"ad":"Gabon"},"268":{"a2":"GE","us":{"l":1,"t":"2025-03-13"},"ad":"Georgia"},"270":{"a2":"GM","us":{"l":2,"t":"2026-01-16"},"ad":"Gambia"},"275":{"a2":"PS","us":{"l":4,"t":"2026-08-26","n":"Gaza Level 4, West Bank Level 3 (26 August 2026)."},"de":{"w":"tam","t":"2026-10-29"},"tr":{"n":"Security and travel notice for Israel and Palestine","t":"7 October 2023","u":"https://www.mfa.gov.tr/israil-ve-filistin-icin-seyahat-uyarisi-7-ekim-2023.tr.mfa"},"ad":"Palestine"},"276":{"a2":"DE","us":{"l":2,"t":"2025-05-13"},"ad":"Germany"},"288":{"a2":"GH","us":{"l":2,"t":"2026-07-07"},"de":{"w":"kismi","t":"2026-12-03"},"ad":"Ghana"},"296":{"a2":"KI","us":{"l":1,"t":"2024-12-02"},"ad":"Kiribati"},"300":{"a2":"GR","us":{"l":1,"t":"2025-10-23"},"ad":"Greece"},"304":{"a2":"GL","us":{"l":2,"t":"2026-11-23"},"ad":"Greenland"},"308":{"a2":"GD","us":{"l":2,"t":"2026-01-05"},"ad":"Grenada"},"320":{"a2":"GT","us":{"l":3,"t":"2026-12-01"},"ad":"Guatemala"},"324":{"a2":"GN","us":{"l":2,"t":"2026-02-25"},"ad":"Guinea"},"328":{"a2":"GY","us":{"l":3,"t":"2026-08-26"},"ad":"Guyana"},"332":{"a2":"HT","us":{"l":4,"t":"2026-12-01"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Do not travel to any part of the country","t":"2025-12-10","u":"https://www.gov.uk/foreign-travel-advice/haiti"},"tr":{"n":"Security and travel notice for Haiti","t":"28 June 2022","u":"https://www.mfa.gov.tr/haiti-seyahat-duyurusu_28-06-2022.tr.mfa"},"ad":"Haiti"},"340":{"a2":"HN","us":{"l":3,"t":"2026-08-25"},"ad":"Honduras"},"344":{"a2":"HK","us":{"l":2,"t":"2026-09-04"},"ad":"Hong Kong"},"348":{"a2":"HU","us":{"l":1,"t":"2026-04-15"},"ad":"Hungary"},"352":{"a2":"IS","us":{"l":1,"t":"2026-05-05"},"ad":"Iceland"},"356":{"a2":"IN","us":{"l":2,"t":"2025-06-16"},"de":{"w":"kismi","t":"2026-10-14"},"ad":"India"},"360":{"a2":"ID","us":{"l":2,"t":"2026-07-07"},"ad":"Indonesia"},"364":{"a2":"IR","us":{"l":4,"t":"2026-10-23"},"de":{"w":"tam","t":"2026-10-29"},"uk":{"s":"tam","n":"Do not travel to any part of the country","t":"2026-11-18","u":"https://www.gov.uk/foreign-travel-advice/iran"},"tr":{"n":"Security alert for citizens in Iran: postpone travel except in emergencies","t":"28 February 2026","u":"https://www.haber7.com/siyaset/haber/3608110-turkiyeden-irandaki-turk-vatandaslarina-uyari"},"ad":"Iran"},"368":{"a2":"IQ","us":{"l":4,"t":"2026-10-23"},"de":{"w":"tam","t":"2026-11-27"},"uk":{"s":"kismi","n":"Do not travel to many parts of federal Iraq; avoid all but essential travel to other areas including Baghdad province and the Kurdistan Region","t":"2026-10-27","u":"https://www.gov.uk/foreign-travel-advice/iraq"},"ad":"Iraq"},"372":{"a2":"IE","us":{"l":1,"t":"2026-03-20"},"ad":"Ireland"},"376":{"a2":"IL","us":{"l":3,"t":"2026-10-23","n":"There is also a separate Level 4 advisory for Gaza."},"uk":{"s":"kismi","n":"Do not travel to Gaza, within 500 m of the Gaza border, the north of the West Bank and the northern border area; avoid all but essential travel to most of the West Bank","t":"2026-12-01","u":"https://www.gov.uk/foreign-travel-advice/israel"},"tr":{"n":"Security and travel notice for Israel and Palestine","t":"7 October 2023","u":"https://www.mfa.gov.tr/israil-ve-filistin-icin-seyahat-uyarisi-7-ekim-2023.tr.mfa"},"ad":"Israel"},"380":{"a2":"IT","us":{"l":2,"t":"2026-09-10"},"ad":"Italy"},"384":{"a2":"CI","us":{"l":2,"t":"2026-02-18"},"de":{"w":"kismi","t":"2026-10-13"},"uk":{"s":"kismi","n":"Do not travel within 40 km of the Burkina Faso and Mali borders or to the northern Zanzan and Savanes regions","t":"2026-11-09","u":"https://www.gov.uk/foreign-travel-advice/cote-d-ivoire"},"ad":"Côte d’Ivoire"},"388":{"a2":"JM","us":{"l":2,"t":"2026-06-23"},"ad":"Jamaica"},"392":{"a2":"JP","us":{"l":1,"t":"2026-11-30"},"de":{"w":"kismi","t":"2026-10-13"},"ad":"Japan"},"398":{"a2":"KZ","us":{"l":1,"t":"2026-08-18"},"ad":"Kazakhstan"},"400":{"a2":"JO","us":{"l":3,"t":"2026-10-23"},"uk":{"s":"kismi","n":"Do not travel within 3 km of the Syrian border","t":"2026-11-18","u":"https://www.gov.uk/foreign-travel-advice/jordan"},"ad":"Jordan"},"404":{"a2":"KE","us":{"l":3,"t":"2026-10-19"},"de":{"w":"kismi","t":"2026-11-25"},"uk":{"s":"kismi","n":"Do not travel to Mandera, most of Garissa, parts of Lamu and areas of Wajir near the Somali border; avoid all but essential travel to Garissa town and north of the Tana River","t":"2026-11-06","u":"https://www.gov.uk/foreign-travel-advice/kenya"},"ad":"Kenya"},"408":{"a2":"KP","us":{"l":4,"t":"2025-04-29"},"ad":"North Korea"},"410":{"a2":"KR","us":{"l":1,"t":"2025-05-28"},"ad":"South Korea"},"414":{"a2":"KW","us":{"l":3,"t":"2026-10-23"},"ad":"Kuwait"},"417":{"a2":"KG","us":{"l":1,"t":"2026-02-10"},"tr":{"n":"Security and travel notice for the Kyrgyz Republic","t":"6 October 2020","u":"https://www.mfa.gov.tr/kirgiz-seyahat-uyarisi-hk-6-10-2020.tr.mfa"},"ad":"Kyrgyzstan"},"418":{"a2":"LA","us":{"l":2,"t":"2026-07-28"},"ad":"Laos"},"422":{"a2":"LB","us":{"l":4,"t":"2026-10-23"},"de":{"w":"kismi","t":"2026-12-09"},"uk":{"s":"kismi","n":"Do not travel to the South and Nabatieh governorates, Beirut’s southern suburbs, parts of the Bekaa and Baalbek-Hermel, and Palestinian refugee camps; avoid all but essential travel to other areas including parts of Tripoli","t":"2026-12-04","u":"https://www.gov.uk/foreign-travel-advice/lebanon"},"tr":{"n":"Security and travel notice for Lebanon","t":"4 August 2024","u":"https://www.mfa.gov.tr/lubnan-icin-seyahat-uyarisi-4-agustos-2024.tr.mfa"},"ad":"Lebanon"},"426":{"a2":"LS","us":{"l":2,"t":"2026-06-17"},"ad":"Lesotho"},"428":{"a2":"LV","us":{"l":1,"t":"2026-04-01"},"ad":"Latvia"},"430":{"a2":"LR","us":{"l":2,"t":"2025-12-11"},"ad":"Liberia"},"434":{"a2":"LY","us":{"l":4,"t":"2026-08-31"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"kismi","n":"Do not travel to some areas; avoid all but essential travel to Tripoli and Benghazi","t":"2026-07-21","u":"https://www.gov.uk/foreign-travel-advice/libya"},"ad":"Libya"},"438":{"a2":"LI","us":{"l":1,"t":"2026-08-18"},"ad":"Liechtenstein"},"440":{"a2":"LT","us":{"l":1,"t":"2026-04-28"},"ad":"Lithuania"},"442":{"a2":"LU","us":{"l":1,"t":"2026-04-08"},"ad":"Luxembourg"},"446":{"a2":"MO","us":{"l":3,"t":"2026-09-04"},"ad":"Macao"},"450":{"a2":"MG","us":{"l":2,"t":"2025-12-05"},"ad":"Madagascar"},"454":{"a2":"MW","us":{"l":2,"t":"2026-05-14"},"ad":"Malawi"},"458":{"a2":"MY","us":{"l":1,"t":"2026-02-22"},"ad":"Malaysia"},"462":{"a2":"MV","us":{"l":2,"t":"2025-10-07"},"ad":"Maldives"},"466":{"a2":"ML","us":{"l":4,"t":"2026-06-08"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Do not travel to any part of the country","t":"2026-07-10","u":"https://www.gov.uk/foreign-travel-advice/mali"},"tr":{"n":"Security and travel notice for Mali","t":"24 October 2025","u":"https://www.mfa.gov.tr/mali-ye-yonelik-guvenlik-ve-seyahat-duyurusu-24-ekim-2025.tr.mfa"},"ad":"Mali"},"470":{"a2":"MT","us":{"l":1,"t":"2026-07-09"},"ad":"Malta"},"478":{"a2":"MR","us":{"l":3,"t":"2026-08-18"},"de":{"w":"kismi","t":"2026-10-13"},"ad":"Mauritania"},"480":{"a2":"MU","us":{"l":2,"t":"2025-12-08"},"ad":"Mauritius"},"484":{"a2":"MX","us":{"l":2,"t":"2026-05-29"},"uk":{"s":"kismi","n":"Avoid all but essential travel to parts of some states, including Guerrero, Sinaloa and Tamaulipas","t":"2026-10-20","u":"https://www.gov.uk/foreign-travel-advice/mexico"},"ad":"Mexico"},"496":{"a2":"MN","us":{"l":1,"t":"2026-07-29"},"ad":"Mongolia"},"498":{"a2":"MD","us":{"l":2,"t":"2026-07-07"},"ad":"Moldova"},"499":{"a2":"ME","us":{"l":1,"t":"2026-08-27"},"ad":"Montenegro"},"504":{"a2":"MA","us":{"l":2,"t":"2026-09-04"},"ad":"Morocco"},"508":{"a2":"MZ","us":{"l":2,"t":"2026-08-21"},"de":{"w":"kismi","t":"2026-12-10"},"ad":"Mozambique"},"512":{"a2":"OM","us":{"l":3,"t":"2026-10-23"},"ad":"Oman"},"516":{"a2":"NA","us":{"l":2,"t":"2026-05-15"},"ad":"Namibia"},"520":{"a2":"NR","us":{"l":1,"t":"2024-12-02"},"ad":"Nauru"},"524":{"a2":"NP","us":{"l":2,"t":"2026-09-04"},"tr":{"n":"Security and travel notice for Nepal","t":"9 September 2025","u":"https://www.mfa.gov.tr/nepal-e-yonelik-guvenlik-ve-seyahat-duyurusu--9-eylul-2025.tr.mfa"},"ad":"Nepal"},"528":{"a2":"NL","us":{"l":2,"t":"2026-08-18"},"ad":"Netherlands"},"540":{"a2":"NC","us":{"l":2,"t":"2026-05-21"},"ad":"New Caledonia"},"548":{"a2":"VU","us":{"l":1,"t":"2025-05-22"},"ad":"Vanuatu"},"554":{"a2":"NZ","us":{"l":1,"t":"2026-04-29"},"ad":"New Zealand"},"558":{"a2":"NI","us":{"l":3,"t":"2026-05-14"},"ad":"Nicaragua"},"562":{"a2":"NE","us":{"l":4,"t":"2026-07-09"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Do not travel to any part of the country, including the capital Niamey","t":"2026-10-23","u":"https://www.gov.uk/foreign-travel-advice/niger"},"ad":"Niger"},"566":{"a2":"NG","us":{"l":3,"t":"2026-06-12"},"de":{"w":"kismi","t":"2026-10-21"},"uk":{"s":"kismi","n":"Do not travel to Borno, Yobe, Adamawa, Gombe, Katsina, Zamfara, Sokoto and the riverine areas of the south; avoid all but essential travel to many states including Kaduna, Kano, Bauchi and Benue","t":"2026-11-10","u":"https://www.gov.uk/foreign-travel-advice/nigeria"},"ad":"Nigeria"},"578":{"a2":"NO","us":{"l":1,"t":"2026-07-06"},"ad":"Norway"},"583":{"a2":"FM","us":{"l":1,"t":"2026-07-07"},"ad":"Micronesia"},"584":{"a2":"MH","us":{"l":1,"t":"2026-05-21"},"ad":"Marshall Islands"},"585":{"a2":"PW","us":{"l":1,"t":"2026-01-07"},"ad":"Palau"},"586":{"a2":"PK","us":{"l":3,"t":"2026-06-16"},"de":{"w":"kismi","t":"2026-10-13"},"uk":{"s":"kismi","n":"Do not travel within 10 miles of the Afghan border or to Balochistan and many districts of Khyber Pakhtunkhwa; avoid all but essential travel to some areas","t":"2026-10-27","u":"https://www.gov.uk/foreign-travel-advice/pakistan"},"ad":"Pakistan"},"591":{"a2":"PA","us":{"l":2,"t":"2026-08-19"},"ad":"Panama"},"598":{"a2":"PG","us":{"l":3,"t":"2025-04-29"},"uk":{"s":"kismi","n":"Avoid all but essential travel to parts of Hela, Southern Highlands and Enga (except Wabag)","t":"2026-08-17","u":"https://www.gov.uk/foreign-travel-advice/papua-new-guinea"},"ad":"Papua New Guinea"},"600":{"a2":"PY","us":{"l":1,"t":"2026-08-19"},"ad":"Paraguay"},"604":{"a2":"PE","us":{"l":2,"t":"2026-09-04"},"tr":{"n":"Security and travel notice for Peru","t":"20 December 2022","u":"https://www.mfa.gov.tr/peru-ya-iliskin-seyahat-duyurusu-20-aralik-2022.tr.mfa"},"ad":"Peru"},"608":{"a2":"PH","us":{"l":2,"t":"2026-09-01"},"de":{"w":"kismi","t":"2026-10-13"},"ad":"Philippines"},"616":{"a2":"PL","us":{"l":1,"t":"2025-06-05"},"ad":"Poland"},"620":{"a2":"PT","us":{"l":1,"t":"2025-12-23"},"ad":"Portugal"},"624":{"a2":"GW","us":{"l":3,"t":"2025-12-11"},"ad":"Guinea-Bissau"},"626":{"a2":"TL","us":{"l":2,"t":"2026-05-21"},"ad":"Timor-Leste"},"634":{"a2":"QA","us":{"l":3,"t":"2026-10-23"},"ad":"Qatar"},"642":{"a2":"RO","us":{"l":1,"t":"2025-10-14"},"ad":"Romania"},"643":{"a2":"RU","us":{"l":4,"t":"2025-12-29"},"de":{"w":"tam","t":"2026-10-21"},"uk":{"s":"tam","n":"Do not travel to any part of the country","t":"2026-12-01","u":"https://www.gov.uk/foreign-travel-advice/russia"},"ad":"Russia"},"646":{"a2":"RW","us":{"l":3,"t":"2026-06-04"},"ad":"Rwanda"},"659":{"a2":"KN","us":{"l":1,"t":"2026-07-07"},"ad":"St. Kitts & Nevis"},"662":{"a2":"LC","us":{"l":2,"t":"2026-07-10"},"ad":"St. Lucia"},"670":{"a2":"VC","us":{"l":1,"t":"2026-07-07"},"ad":"St. Vincent & Grenadines"},"678":{"a2":"ST","us":{"l":2,"t":"2026-09-04"},"ad":"São Tomé & Príncipe"},"682":{"a2":"SA","us":{"l":3,"t":"2026-10-23"},"de":{"w":"tam","t":"2026-12-09"},"uk":{"s":"zorunlu","n":"Do not travel within 10 km of the Yemen border; avoid all but essential travel to the rest of the country","t":"2026-11-18","u":"https://www.gov.uk/foreign-travel-advice/saudi-arabia"},"ad":"Saudi Arabia"},"686":{"a2":"SN","us":{"l":1,"t":"2025-12-01"},"ad":"Senegal"},"688":{"a2":"RS","us":{"l":2,"t":"2026-08-27"},"ad":"Serbia"},"690":{"a2":"SC","us":{"l":1,"t":"2025-12-09"},"ad":"Seychelles"},"694":{"a2":"SL","us":{"l":2,"t":"2025-09-15"},"ad":"Sierra Leone"},"702":{"a2":"SG","us":{"l":1,"t":"2026-03-09"},"ad":"Singapore"},"703":{"a2":"SK","us":{"l":1,"t":"2026-02-12"},"ad":"Slovakia"},"704":{"a2":"VN","us":{"l":1,"t":"2026-06-24"},"ad":"Vietnam"},"705":{"a2":"SI","us":{"l":1,"t":"2026-05-15"},"ad":"Slovenia"},"706":{"a2":"SO","us":{"l":4,"t":"2026-05-21"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Do not travel to any part, including Somaliland, except Awdal, Maroodijeh and Sahil; avoid all but essential travel to those areas","t":"2026-06-04","u":"https://www.gov.uk/foreign-travel-advice/somalia"},"ad":"Somalia"},"710":{"a2":"ZA","us":{"l":2,"t":"2025-05-27"},"ad":"South Africa"},"716":{"a2":"ZW","us":{"l":2,"t":"2026-12-01"},"ad":"Zimbabwe"},"724":{"a2":"ES","us":{"l":2,"t":"2026-08-01"},"ad":"Spain"},"728":{"a2":"SS","us":{"l":4,"t":"2026-05-17"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Do not travel to any part of the country","t":"2026-08-25","u":"https://www.gov.uk/foreign-travel-advice/south-sudan"},"tr":{"n":"Security and travel notice for South Sudan","t":"30 March 2025","u":"https://www.mfa.gov.tr/guney-sudan-a-iliskin-seyahat-uyarisi-30-mart-2025.tr.mfa"},"ad":"South Sudan"},"729":{"a2":"SD","us":{"l":4,"t":"2026-05-15"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Do not travel to any part of the country except the Hala’ib Triangle and Bir Tawil","t":"2026-05-11","u":"https://www.gov.uk/foreign-travel-advice/sudan"},"tr":{"n":"Security and travel notice for Sudan","t":"8 May 2025","u":"https://www.mfa.gov.tr/sudan-a-yonelik-guvenlik-ve-seyahat-duyurusu-8-mayis-2025.tr.mfa"},"ad":"Sudan"},"740":{"a2":"SR","us":{"l":1,"t":"2026-09-08"},"ad":"Suriname"},"748":{"a2":"SZ","us":{"l":2,"t":"2026-07-10"},"ad":"Eswatini"},"752":{"a2":"SE","us":{"l":2,"t":"2026-05-18"},"ad":"Sweden"},"756":{"a2":"CH","us":{"l":1,"t":"2026-08-14"},"ad":"Switzerland"},"760":{"a2":"SY","us":{"l":4,"t":"2026-10-23"},"de":{"w":"tam","t":"2026-10-29"},"uk":{"s":"tam","n":"Do not travel to any part of the country","t":"2026-09-02","u":"https://www.gov.uk/foreign-travel-advice/syria"},"ad":"Syria"},"762":{"a2":"TJ","us":{"l":2,"t":"2026-09-04"},"ad":"Tajikistan"},"764":{"a2":"TH","us":{"l":1,"t":"2026-07-07"},"de":{"w":"kismi","t":"2026-10-26"},"ad":"Thailand"},"768":{"a2":"TG","us":{"l":2,"t":"2026-03-09"},"de":{"w":"kismi","t":"2026-11-18"},"ad":"Togo"},"776":{"a2":"TO","us":{"l":1,"t":"2024-12-02"},"ad":"Tonga"},"780":{"a2":"TT","us":{"l":3,"t":"2026-04-13"},"ad":"Trinidad & Tobago"},"784":{"a2":"AE","us":{"l":3,"t":"2026-10-23"},"ad":"United Arab Emirates"},"788":{"a2":"TN","us":{"l":2,"t":"2026-05-21"},"ad":"Tunisia"},"792":{"a2":"TR","us":{"l":2,"t":"2026-06-09"},"uk":{"s":"kismi","n":"Do not travel within 10 km of the Syrian border","t":"2026-11-18","u":"https://www.gov.uk/foreign-travel-advice/turkey"},"ad":"Türkiye"},"795":{"a2":"TM","us":{"l":1,"t":"2026-08-21"},"ad":"Turkmenistan"},"798":{"a2":"TV","us":{"l":1,"t":"2024-12-02"},"ad":"Tuvalu"},"800":{"a2":"UG","us":{"l":4,"t":"2026-06-04"},"ad":"Uganda"},"804":{"a2":"UA","us":{"l":4,"t":"2026-08-28"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Do not travel to any part except some western areas; avoid all but essential travel to those areas","t":"2026-10-02","u":"https://www.gov.uk/foreign-travel-advice/ukraine"},"tr":{"n":"Security and travel notice for Ukraine","t":"24 February 2022","u":"https://www.mfa.gov.tr/ukrayna-da-yasayan-vatandaslarimiz-icin-duyuru.tr.mfa"},"ad":"Ukraine"},"807":{"a2":"MK","us":{"l":1,"t":"2026-09-10"},"ad":"North Macedonia"},"818":{"a2":"EG","us":{"l":2,"t":"2026-11-24"},"de":{"w":"kismi","t":"2026-11-09"},"uk":{"s":"kismi","n":"Do not travel within 20 km of the Libyan border or to North Sinai; avoid all but essential travel to some areas","t":"2026-10-27","u":"https://www.gov.uk/foreign-travel-advice/egypt"},"ad":"Egypt"},"826":{"a2":"GB","us":{"l":2,"t":"2026-09-09"},"ad":"United Kingdom"},"834":{"a2":"TZ","us":{"l":2,"t":"2026-10-16"},"ad":"Tanzania"},"840":{"a2":"US","tr":{"n":"Security and travel notice for the US","t":"28 January 2023","u":"https://www.mfa.gov.tr/abd-icin-seyahat-uyarisi-28-ocak-2023.tr.mfa"},"ad":"United States"},"854":{"a2":"BF","us":{"l":4,"t":"2026-05-04"},"de":{"w":"kismi","t":"2026-10-13"},"uk":{"s":"tam","n":"Do not travel to any part of the country","t":"2026-10-26","u":"https://www.gov.uk/foreign-travel-advice/burkina-faso"},"ad":"Burkina Faso"},"858":{"a2":"UY","us":{"l":2,"t":"2026-07-28"},"ad":"Uruguay"},"860":{"a2":"UZ","us":{"l":1,"t":"2026-01-26"},"ad":"Uzbekistan"},"862":{"a2":"VE","us":{"l":3,"t":"2026-06-27"},"de":{"w":"kismi","t":"2026-10-13"},"uk":{"s":"zorunlu","n":"Do not travel to Amazonas, Arco Minero or within 40 km of the Colombian, Brazilian and Guyanese borders; avoid all but essential travel to the rest of the country","t":"2026-10-14","u":"https://www.gov.uk/foreign-travel-advice/venezuela"},"ad":"Venezuela"},"882":{"a2":"WS","us":{"l":1,"t":"2026-07-07"},"ad":"Samoa"},"887":{"a2":"YE","us":{"l":4,"t":"2026-10-23"},"de":{"w":"tam","t":"2026-10-29"},"uk":{"s":"tam","n":"Do not travel to any part of the country","t":"2026-11-18","u":"https://www.gov.uk/foreign-travel-advice/yemen"},"tr":{"n":"Security and travel notice for Yemen","t":"14 February 2022","u":"https://www.mfa.gov.tr/yemen_e-iliskin-seyahat-uyarisi_14-02-2022.tr.mfa"},"ad":"Yemen"},"894":{"a2":"ZM","us":{"l":1,"t":"2023-07-31"},"ad":"Zambia"},"048":{"a2":"BH","us":{"l":3,"t":"2026-10-23"},"ad":"Bahrain"},"064":{"a2":"BT","us":{"l":1,"t":"2026-09-04"},"ad":"Bhutan"},"076":{"a2":"BR","us":{"l":2,"t":"2026-08-31"},"ad":"Brazil"},"070":{"a2":"BA","us":{"l":2,"t":"2026-08-27"},"ad":"Bosnia & Herzegovina"},"008":{"a2":"AL","us":{"l":2,"t":"2026-08-26"},"ad":"Albania"},"012":{"a2":"DZ","us":{"l":2,"t":"2026-08-25"},"de":{"w":"kismi","t":"2026-10-13"},"ad":"Algeria"},"-99K":{"a2":"XK","us":{"l":2,"t":"2026-08-25"},"ad":"Kosovo"},"040":{"a2":"AT","us":{"l":1,"t":"2026-08-21"},"ad":"Austria"},"068":{"a2":"BO","us":{"l":2,"t":"2026-08-18"},"ad":"Bolivia"},"036":{"a2":"AU","us":{"l":1,"t":"2026-08-18"},"ad":"Australia"},"050":{"a2":"BD","us":{"l":2,"t":"2026-07-30"},"ad":"Bangladesh"},"044":{"a2":"BS","us":{"l":2,"t":"2026-07-28"},"ad":"Bahamas"},"056":{"a2":"BE","us":{"l":2,"t":"2026-07-23"},"ad":"Belgium"},"032":{"a2":"AR","us":{"l":1,"t":"2026-07-10"},"ad":"Argentina"},"072":{"a2":"BW","us":{"l":2,"t":"2026-06-17"},"ad":"Botswana"},"020":{"a2":"AD","us":{"l":1,"t":"2026-05-21"},"ad":"Andorra"},"028":{"a2":"AG","us":{"l":1,"t":"2026-12-02"},"ad":"Antigua & Barbuda"},"096":{"a2":"BN","us":{"l":1,"t":"2026-05-14"},"ad":"Brunei"},"031":{"a2":"AZ","us":{"l":3,"t":"2026-04-28"},"de":{"w":"kismi","t":"2026-10-15"},"ad":"Azerbaijan"},"052":{"a2":"BB","us":{"l":1,"t":"2026-04-10"},"ad":"Barbados"},"084":{"a2":"BZ","us":{"l":2,"t":"2026-03-12"},"ad":"Belize"},"024":{"a2":"AO","us":{"l":2,"t":"2026-03-05"},"ad":"Angola"},"004":{"a2":"AF","us":{"l":4,"t":"2026-11-24"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Do not travel to any part of the country","t":"2026-07-30","u":"https://www.gov.uk/foreign-travel-advice/afghanistan"},"ad":"Afghanistan"},"051":{"a2":"AM","us":{"l":2,"t":"2025-09-05"},"de":{"w":"kismi","t":"2026-10-13"},"ad":"Armenia"},"090":{"a2":"SB","us":{"l":2,"t":"2025-04-29"},"ad":"Solomon Islands"}};
const TICARET = {"100":{"a2":"BG","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"104":{"a2":"MM","yap":{"k":"hedefli","r":"EU · US · UK","n":"Targeted measures against the military government and its companies; the US listed commanders of an armed group on 19 November."}},"112":{"a2":"BY","yap":{"k":"genis","r":"EU · US · UK","n":"Sectoral measures parallel to the Russia regime; the EU widened mirror measures with its 21st package (July 2026)."}},"116":{"a2":"KH","abd":{"k":"10","v":"10%","n":"In the baseline rate group. On 25 November 2026 an overcapacity tariff of up to 18% (at most 25%) was proposed.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"124":{"a2":"CA","abd":{"k":"cok","v":"10% + 50% on listed goods","n":"USMCA goods exempt from the 10%; 50% on certain goods under Section 338 and some import bans since 29 September 2026.","u":"https://trumpinsight.com/trump-tariffs"}},"140":{"a2":"CF","yap":{"k":"hedefli","r":"UN · EU · US","n":"Arms embargo and targeted measures."}},"144":{"a2":"LK","abd":{"k":"10","v":"10%","n":"In the baseline rate group.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"152":{"a2":"CL","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"156":{"a2":"CN","abd":{"k":"cok","v":"12.5% + 7.5%–100","n":"The forced-labour tariff is added on top of the old Section 301 lists. 178 exclusions were extended on 10 November to 9 January 2027 (one report says 10 January). On 25 November 2026 an overcapacity tariff raising the total to 20% (40% in the alternative) was proposed; not in force.","u":"https://htshero.com/tariff-updates/2026"}},"158":{"a2":"TW","abd":{"k":"10","v":"10% (total, capped)","n":"Ceiling including normal tariffs. On 25 November 2026 a 15% (up to 25%) overcapacity tariff including MFN was proposed; not in force.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"170":{"a2":"CO","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"180":{"a2":"CD","yap":{"k":"hedefli","r":"UN · EU · US","n":"Targeted measures against armed groups."}},"188":{"a2":"CR","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"191":{"a2":"HR","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"192":{"a2":"CU","yap":{"k":"kapsamli","r":"United States","n":"US embargo; fuel blockade and tightened rules in 2026. A new OFAC sectoral determination targeting manufacturing, technology, electronics and maritime sectors was issued on 5 November; food and medicine suppliers were excluded."}},"196":{"a2":"CY","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"203":{"a2":"CZ","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"208":{"a2":"DK","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"214":{"a2":"DO","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"218":{"a2":"EC","abd":{"k":"10","v":"10%","n":"Extra 10% on most products.","u":"https://ustariffrates.com/tariff-tracker"}},"222":{"a2":"SV","abd":{"k":"10","v":"10%","n":"In the baseline rate group; CAFTA-DR textiles and apparel exempt.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"233":{"a2":"EE","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"246":{"a2":"FI","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"250":{"a2":"FR","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"276":{"a2":"DE","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"300":{"a2":"GR","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"320":{"a2":"GT","abd":{"k":"10","v":"10%","n":"Extra 10% on most products.","u":"https://ustariffrates.com/tariff-tracker"}},"328":{"a2":"GY","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"332":{"a2":"HT","yap":{"k":"hedefli","r":"UN · US","n":"UN regime targeting gangs; extended for another year by resolution 2831 (2026)."}},"340":{"a2":"HN","abd":{"k":"10","v":"10%","n":"In the baseline rate group; CAFTA-DR textiles and apparel exempt.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"344":{"a2":"HK","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"348":{"a2":"HU","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"356":{"a2":"IN","abd":{"k":"10","v":"10%","n":"The extra 25% tariff added over Russian oil was removed on 7 February 2026. On 25 November 2026 an overcapacity tariff of up to 25% (at least 17%) was proposed; not in force.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"360":{"a2":"ID","abd":{"k":"10","v":"10%","n":"On 25 November 2026 an overcapacity tariff of up to 18% (at most 25%) was proposed; not in force.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"364":{"a2":"IR","yap":{"k":"kapsamli","r":"UN · EU · US · UK","n":"In 2026 the US made its Iran programme the strictest in its history; in November new listings were added for shadow banking networks, exchange houses and the oil sector."}},"368":{"a2":"IQ","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"372":{"a2":"IE","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"376":{"a2":"IL","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026). The US–Israel FTA gives no exemption from this tariff.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"380":{"a2":"IT","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"392":{"a2":"JP","abd":{"k":"125","v":"12.5% (total, capped)","n":"15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed; not in force.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"398":{"a2":"KZ","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"400":{"a2":"JO","abd":{"k":"10","v":"10%","n":"In the baseline rate group; textiles and apparel under the US–Jordan FTA exempt.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"408":{"a2":"KP","yap":{"k":"kapsamli","r":"UN · EU · US · UK","n":"Comprehensive trade and financial bans."}},"410":{"a2":"KR","abd":{"k":"125","v":"12.5% (total, capped)","n":"15% on cars and parts. On 25 November 2026 a 15% (up to 25%) overcapacity tariff including MFN was proposed; not in force.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"414":{"a2":"KW","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"428":{"a2":"LV","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"434":{"a2":"LY","yap":{"k":"hedefli","r":"UN · EU","n":"Arms embargo and targeted measures; on 24 November the UN listed a tanker over illicit oil exports."},"abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"440":{"a2":"LT","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"442":{"a2":"LU","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"458":{"a2":"MY","abd":{"k":"10","v":"10%","n":"In the baseline rate group. On 25 November 2026 an overcapacity tariff of up to 18% (at most 25%) was proposed.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"470":{"a2":"MT","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"484":{"a2":"MX","abd":{"k":"10","v":"10%","n":"Goods complying with USMCA rules exempt. No decision yet for Mexico in the overcapacity investigation.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"504":{"a2":"MA","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"512":{"a2":"OM","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"528":{"a2":"NL","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"554":{"a2":"NZ","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"558":{"a2":"NI","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"},"yap":{"k":"hedefli","r":"US · EU","n":"Targeted measures against government officials."}},"566":{"a2":"NG","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"578":{"a2":"NO","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026). No decision yet for Norway in the overcapacity investigation.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"586":{"a2":"PK","abd":{"k":"10","v":"10%","n":"In the baseline rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"604":{"a2":"PE","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"608":{"a2":"PH","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"616":{"a2":"PL","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"620":{"a2":"PT","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"634":{"a2":"QA","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"642":{"a2":"RO","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"643":{"a2":"RU","yap":{"k":"genis","r":"EU · US · UK","n":"Broad sectoral sanctions, export controls and an oil price cap. On 16 November the EU announced new listings including about 50 banks; the 22nd package proposed on 23 November (60 more banks, over 70 shadow fleet vessels) awaits member state approval. On 12 November the UK added Slavneft, sanctioning all 10 major oil producers."},"abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"682":{"a2":"SA","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"702":{"a2":"SG","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026). On 25 November an overcapacity tariff of up to 20% (at least 10%) was proposed.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"703":{"a2":"SK","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"704":{"a2":"VN","abd":{"k":"125","v":"12.5%","n":"On 25 November 2026 an overcapacity tariff of up to 35% (at least 20%) was proposed; the existing Section 301 tariff is deducted. The decision date in the intellectual property investigation was extended to 28 February 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"705":{"a2":"SI","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"706":{"a2":"SO","yap":{"k":"hedefli","r":"UN · US","n":"Regime targeting al-Shabaab."}},"710":{"a2":"ZA","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"724":{"a2":"ES","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"728":{"a2":"SS","yap":{"k":"hedefli","r":"UN · EU · US","n":"Arms embargo and targeted measures."}},"729":{"a2":"SD","yap":{"k":"hedefli","r":"UN · EU · US · UK","n":"Darfur regime and measures against the warring parties."}},"752":{"a2":"SE","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"756":{"a2":"CH","abd":{"k":"125","v":"12.5% (total, capped)","n":"Ceiling including normal tariffs. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed; not in force.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"760":{"a2":"SY","yap":{"k":"hedefli","r":"EU · UK (partial)","n":"The US lifted comprehensive sanctions in 2025 and removed the country from the state sponsors of terrorism list on 24 August 2026; individual listings remain."}},"764":{"a2":"TH","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026). On 25 November an overcapacity tariff of up to 18% (at most 25%) was proposed.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"780":{"a2":"TT","abd":{"k":"10","v":"10%","n":"In the baseline rate group.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"784":{"a2":"AE","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"792":{"a2":"TR","abd":{"k":"125","v":"12.5%","n":"On top of MFN rates since 24 July 2026; excluding products on the exemption list. Section 232 tariffs of 50% on steel and aluminium and 25% on cars apply separately.","u":"https://www.bloomberght.com/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-3783673"}},"818":{"a2":"EG","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"826":{"a2":"GB","abd":{"k":"10","v":"10%","n":"Lower Section 232 rates on steel, aluminium and cars; 10% on polysilicon derivatives from 4 December.","u":"https://www.ghy.com/trade-compliance/us-section-232-polysilicon-tariff/"}},"858":{"a2":"UY","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"862":{"a2":"VE","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"},"yap":{"k":"hedefli","r":"US · EU","n":"After Maduro the US is easing oil, gas and mining through general licences; some blocking sanctions on the government remain."}},"887":{"a2":"YE","yap":{"k":"hedefli","r":"UN · US","n":"UN Houthi sanctions were extended for a year in November 2026."}},"040":{"a2":"AT","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"056":{"a2":"BE","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"044":{"a2":"BS","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"076":{"a2":"BR","abd":{"k":"cok","v":"12.5% + 25%","n":"A Brazil-specific 25% Section 301 tariff since 22 July 2026 (with exclusions). On 30 November a switch to a per-kilogram duty on sugar and 10% on aircraft were proposed; comments until 30 December.","u":"https://htshero.com/tariff-updates/2026"}},"004":{"a2":"AF","yap":{"k":"hedefli","r":"UN · US","n":"UN regime targeting the Taliban government."}},"032":{"a2":"AR","abd":{"k":"10","v":"10%","n":"In the baseline rate group; country-specific product exemptions apply.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"050":{"a2":"BD","abd":{"k":"10","v":"10%","n":"In the baseline rate group. On 25 November 2026 an overcapacity tariff of up to 18% (at most 20%) was proposed.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"012":{"a2":"DZ","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"024":{"a2":"AO","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"036":{"a2":"AU","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"048":{"a2":"BH","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}}};
const BOGAZLAR = [
  {
    "id": "hurmuz",
    "ad": "Strait of Hormuz",
    "kisa": "Hormuz",
    "lon": 56.4,
    "lat": 26.5,
    "d": "kapali",
    "dosya": "iran",
    "ozet": "The US blockade of Iranian ports continues; the strait is effectively closed to commercial shipping and transits are largely under US escort. According to UKMTO, eight tanker incidents have occurred in the area since 4 December, seven of them attacks. On 7 December two tankers were hit by unidentified projectiles: in the morning a tanker was struck inside the strait (no damage, crew safe); in the afternoon the outbound LNG tanker Umm Slal, owned by Qatar’s Nakilat, caught fire 9 nautical miles northeast of Khasab, Oman (crew safe, vessel damaged). On 8 December Qatar’s Foreign Ministry blamed Iran for the attack and condemned it as “a serious escalation”. On the morning of 8 December Iran’s navy claimed another tanker had hit a mine and caught fire east of the strait (unverified). That evening the Revolutionary Guards claimed that three oil tankers using a “restricted southern passage” under US air cover hit mines and caught fire (unverified). Earlier: on 5 December at least four tankers were targeted off Fujairah and Dibba; on 6 December a tanker at anchor 13 nautical miles east of Khor Fakkan was hit by an unknown projectile (crew safe), and an LPG tanker off Sohar reported an incident involving military forces. On 6 December US Central Command disabled the Angola-flagged tanker Fogas in the Gulf of Oman as it tried to run the blockade; it has turned back 166 vessels and disabled seven since July. The pilot of a US F-16 that went down over the strait on 4 December was rescued by an uncrewed surface vessel; a preliminary assessment says the jet was lost to incorrect targeting by another US aircraft. Mine claims made by the Revolutionary Guards since late November have not been verified. According to MarineTraffic, transits fell 18.3% to 107 in the week to 29 November; the pre-war February average was 129 a day (UNCTAD). The IMO recorded at least 150 verified ship incidents from the start of the war to 3 December; the busiest month was October (35). Iran says the strait will not open until its seven conditions are met; on 6 December Araghchi said Iran had formally submitted an offer to reopen it on day two if the conditions are met on day one, and on 7 December Foreign Ministry spokesman Baghaei said the offer “remained on the table”. According to Bloomberg, ship-to-ship oil transfers have been shifting increasingly towards Omani waters as of 9 December because of the attacks off Fujairah; UKMTO had reported that five tankers were struck at Gulf of Oman anchorages since 4 December, at least three of them off Fujairah. On 8 December the US Treasury imposed new sanctions on a shipping network accused of carrying Iranian oil. According to Goldman Sachs, Gulf oil exports in November held at 88% of their 2025 average. Brent fell on 9 December after a larger-than-expected build in US stocks and closed below $90; war risk premiums are at 6–9% of hull value (26 November). The Revolutionary Guards navy claimed that two tankers exploded in the strait on 9 December; as of 10 December neither UKMTO, JMIC nor CENTCOM had confirmed it. CENTCOM said the same day it had protected 4,500 ships. Bloomberg ship-tracking data showed at least six tankers bound for Fujairah and Sohar idling in the Gulf of Oman and Arabian Sea on 10 December rather than approaching transfer areas.",
    "rakam": [
      {
        "k": "Tanker incidents, 4–7 December (UKMTO)",
        "v": "8 (7 attacks)"
      },
      {
        "k": "Verified ship incidents (IMO, to 3 December)",
        "v": "150+"
      },
      {
        "k": "Weekly transits (to 29 November, MarineTraffic)",
        "v": "107 (−18.3%)"
      },
      {
        "k": "Ships turned back / disabled under the blockade (CENTCOM, since July)",
        "v": "166 / 7"
      },
      {
        "k": "War risk premium (as share of vessel value, 26 November)",
        "v": "6–9%"
      },
      {
        "k": "Gulf oil exports, November (vs 2025 average, Goldman Sachs)",
        "v": "88%"
      },
      {
        "k": "Brent (9 December close, Bloomberg)",
        "v": "Below $90"
      }
    ],
    "kaynak": [
      {
        "ad": "House of Saud: IRGC claim of two tankers exploding on 9 December unconfirmed (10 December)",
        "u": "https://houseofsaud.com/iran-hormuz-tanker-escorts-dec9/"
      },
      {
        "ad": "News Beep (Bloomberg): tanker owners wary of transfers outside Hormuz (10 December)",
        "u": "https://www.newsbeep.com/842432/"
      },
      {
        "ad": "Bloomberg: tanker transfers shift to Oman as Fujairah risks mount (9 December)",
        "u": "https://www.bloomberg.com/news/articles/2026-12-09/oil-tanker-shuttling-shifts-toward-oman-as-fujairah-risks-mount"
      },
      {
        "ad": "Business Recorder (Reuters): oil prices, Goldman Sachs data and US sanctions (10 December)",
        "u": "https://www.brecorder.com/news/40452903/oil-prices-drift-lower"
      },
      {
        "ad": "Al-Monitor: Qatar blames Iran for LNG tanker attack (8 December)",
        "u": "https://www.al-monitor.com/originals/2026/12/qatar-blames-iran-lng-tanker-attack-strait-hormuz-exports-lag"
      },
      {
        "ad": "GlobalEye: Iranian navy’s 8 December mine claim and Brent close",
        "u": "https://globaleye24.com/news/tanker-hits-mine-east-of-hormuz-as-qatar-warns-over-lng-tanker-attack-4492"
      },
      {
        "ad": "Arab Times (UKMTO 237-26): LNG tanker on fire off Khasab (7 December)",
        "u": "https://www.arabtimesonline.com/news/lng-tanker-catches-fire-after-projectile-strike-near-omans-khasab/"
      },
      {
        "ad": "Gulf News live blog: two tanker incidents, IRGC claim and Brent (7 December)",
        "u": "https://gulfnews.com/uae/middle-east-conflict-iran-supreme-leader-yet-to-approve-nuclear-talks-as-two-tankers-report-incidents-in-strait-of-hormuz-1.500773622"
      },
      {
        "ad": "ABC News live updates: the F-16, the tanker Fogas and UKMTO incidents (4–6 December)",
        "u": "https://abcnews.com/International/live-updates/iran-live-updates-centcom-claims-strike-iranian-minelaying/?id=138525913"
      },
      {
        "ad": "Iran International (UKMTO): tanker struck off Khor Fakkan (6 December)",
        "u": "https://www.iranintl.com/en/202612064732"
      },
      {
        "ad": "Al Jazeera: why Hormuz attacks are intensifying, MarineTraffic and IMO data (4 December)",
        "u": "https://www.aljazeera.com/news/2026/12/4/why-are-attacks-intensifying-in-the-strait-of-hormuz-and-whats-next"
      },
      {
        "ad": "Pragativadi: Araghchi’s two-day offer (7 December)",
        "u": "https://pragativadi.com/iran-offers-to-reopen-strait-of-hormuz-in-2-days-if-us-meets-7-demands-cia-chief-signals-tougher-blockade-pressure/"
      },
      {
        "ad": "gCaptain (UKMTO): tanker struck off Fujairah (5 December)",
        "u": "https://gcaptain.com/tanker-struck-by-unidentified-projectile-off-uae/"
      },
      {
        "ad": "Enterprise: Saudi ports and Hormuz war risk premiums (26 November)",
        "u": "https://enterpriseam.com/ksa/2026/11/26/shipping-lines-stay-in-jeddah-but-raise-prices-as-houthis-threaten-saudi-red-sea-ports/"
      },
      {
        "ad": "Crisis file: the Iran war and Hormuz",
        "ic": "iran"
      }
    ]
  },
  {
    "id": "babulmendep",
    "ad": "Bab el-Mandeb and the Red Sea",
    "kisa": "Bab el-Mandeb",
    "lon": 43.4,
    "lat": 12.6,
    "d": "yuksek",
    "dosya": "yemen",
    "ozet": "The Houthi–Saudi war continues: on 7 December the Houthis said they had hit a skyscraper in Riyadh and a Red Sea power plant; according to the Houthis, Saudi airstrikes that followed killed nine people, and the coalition said it intercepted a ballistic missile fired at Riyadh that night. The Houthis had also fired a cruise missile at Riyadh on 3 December; on 29 November they declared Saudi Red Sea ports including Jeddah to be targets and told shipping companies to withdraw their vessels. Even so, according to Lloyd’s List Intelligence 1,380 ships crossed Bab al-Mandab in November, the highest monthly count since December 2023 and the third consecutive monthly rise. Container traffic has reached about 68% of pre-crisis levels by ship count, while other ship types are at about half; only one LNG carrier crossed in October. About half of October’s container sailings had tracking transponders switched off. Saudi-linked ships remain targets; after the Tihamah attack several major insurers withdrew fixed-premium war cover for parts of the Red Sea and Gulf of Aden. War risk quotes are about 3% of hull value at Yanbu and 7% further south (26 November). The EU’s Operation Aspides runs until the end of February 2027.",
    "rakam": [
      {
        "k": "Bab al-Mandab transits, November (Lloyd’s List)",
        "v": "1,380"
      },
      {
        "k": "Container traffic versus pre-crisis (ship count)",
        "v": "~68%"
      },
      {
        "k": "Container sailings with transponders off in October",
        "v": "212 / 426"
      },
      {
        "k": "War risk premium (Yanbu / southern Red Sea)",
        "v": "3% / 7%"
      }
    ],
    "kaynak": [
      {
        "ad": "The New Arab live blog: Houthi attacks and Saudi airstrikes (7 December)",
        "u": "https://www.newarab.com/news/tankers-fire-hormuz-saudi-coalition-strikes-yemen"
      },
      {
        "ad": "Al Jazeera (Lloyd’s List): how ships are getting through Bab al-Mandab (5 December)",
        "u": "https://www.aljazeera.com/news/2026/12/5/how-are-ships-getting-through-bab-al-mandeb-despite-houthi-threat"
      },
      {
        "ad": "Al Jazeera: missile debris hits a Riyadh tower (3 December)",
        "u": "https://www.aljazeera.com/news/2026/12/3/four-hurt-in-saudi-arabia-as-debris-from-houthi-missile-hits-riyadh-tower"
      },
      {
        "ad": "Lloyd’s List Intelligence, Red Sea Brief 26 November",
        "u": "https://www.lloydslistintelligence.com/resources/blog/red-sea-brief---26-november-2026"
      },
      {
        "ad": "Jerusalem Post (Reuters): Ras Isa and the Houthi port threat (29 November)",
        "u": "https://www.jpost.com/middle-east/article-916452"
      },
      {
        "ad": "SCMP: Houthis say they struck Jeddah port (29 November)",
        "u": "https://www.scmp.com/news/world/middle-east/article/3376214/houthis-say-they-struck-jeddah-port-saudi-gas-and-military-targets"
      },
      {
        "ad": "Enterprise: lines stay in Jeddah, raise prices (26 November)",
        "u": "https://enterpriseam.com/ksa/2026/11/26/shipping-lines-stay-in-jeddah-but-raise-prices-as-houthis-threaten-saudi-red-sea-ports/"
      },
      {
        "ad": "Crisis file: Yemen and Bab el-Mandeb",
        "ic": "yemen"
      }
    ]
  },
  {
    "id": "suveys",
    "ad": "Suez Canal",
    "kisa": "Suez",
    "lon": 32.35,
    "lat": 30.6,
    "d": "toparlaniyor",
    "dosya": null,
    "ozet": "The recovery continues: according to the Canal Authority chairman, 1,550 ships transited in November (1,160 a year earlier, +33.6%), revenue rose 105% year on year to $780 million and net tonnage was up 95%. ONE returned to the canal on 15 November; Maersk and Hapag-Lloyd are moving three Asia–Europe services back to the canal in December–January. Returns depend on security in the Red Sea.",
    "rakam": [
      {
        "k": "November transits (Canal Authority)",
        "v": "1,550 (1,160 a year earlier)"
      },
      {
        "k": "November revenue",
        "v": "$780m (+105%)"
      },
      {
        "k": "November net tonnage",
        "v": "94.4m t (+95%)"
      },
      {
        "k": "Maersk AE2 / AE3 / AE1 return",
        "v": "4 Dec / 20 Dec / 14 Jan"
      }
    ],
    "kaynak": [
      {
        "ad": "Ahram Online: November revenue and transits (3 December)",
        "u": "https://english.ahram.org.eg/News/585015.aspx"
      },
      {
        "ad": "Maritime News: November traffic and service returns (25 November)",
        "u": "https://www.maritimenews.com/suez-canal/suez-canal-traffic-recovery-accelerates-services-return"
      },
      {
        "ad": "gCaptain: three Gemini services return to Suez (16 November)",
        "u": "https://gcaptain.com/maersk-hapag-lloyd-expand-suez-canal-return-with-three-more-gemini-services/"
      },
      {
        "ad": "SAFETY4SEA: ONE begins transits (16 November)",
        "u": "https://safety4sea.com/one-resumes-suez-canal-transits-as-premier-alliance-plans-further-returns/"
      },
      {
        "ad": "Rio Times: Sisi–Maersk meeting (26 November)",
        "u": "https://www.riotimesonline.com/maersk-plans-full-return-suez-canal/"
      },
      {
        "ad": "Seatrade Maritime: full return in the first quarter of 2027",
        "u": "https://www.seatrade-maritime.com/containers/full-suez-return-for-container-carriers-expected-by-q1-2027?linkId=1021102955"
      }
    ]
  },
  {
    "id": "karadeniz",
    "ad": "Turkish Straits and the Black Sea",
    "kisa": "Straits",
    "lon": 29.05,
    "lat": 41.15,
    "d": "yuksek",
    "dosya": "ukrayna",
    "ozet": "Russia’s defence ministry said it had struck a dry cargo ship with a drone at Odesa port on the afternoon of 6 December, claiming it was carrying military cargo for Ukraine; no ship name or damage details were given, and Ukrainian officials rejected the claim. The ministry had also said on 3 December that it struck two cargo ships south and southwest of Odesa; the claims are unverified. On the night of 25–26 November the Greek-operated Gladiator and Virtuous Striker, leaving the Ukrainian corridor near Odesa with more than 100,000 tonnes of maize and wheat between them, were hit (no injuries); a grain depot in the Odesa region was damaged on 28 November. At the UN Security Council on 23 November it was reported that there had been over 300 attacks and at least 40 deaths in the Black Sea in 2026 and that the number of grain ships passing the Straits in mid-October was down 63% on a year earlier. Russia rejected a new grain deal; Türkiye said it was preparing a safe passage mechanism for merchant ships. Insurers’ listed areas have covered most of the Black Sea since September; war premiums of up to 20% of hull value were discussed for Novorossiysk voyages, though most quotes are well below that.",
    "rakam": [
      {
        "k": "Ship attacks in the Black Sea in 2026 (UN/WFP)",
        "v": "300+"
      },
      {
        "k": "Grain ships passing the Straits (mid-October, year on year)",
        "v": "−63%"
      },
      {
        "k": "Hull war premium on some voyages",
        "v": "Up to 20%"
      },
      {
        "k": "Ukraine grain exports 2026/27 (same period last season)",
        "v": "7.6m t (11.5m t)"
      }
    ],
    "kaynak": [
      {
        "ad": "Marine Insight: Russia claims strike on cargo ship at Odesa port (6 December)",
        "u": "https://www.marineinsight.com/russia-claims-drone-strike-cargo-ship-odesa-port/"
      },
      {
        "ad": "PiQ (Reuters): Russia says it struck two cargo ships off Odesa (3 December)",
        "u": "https://piqmarkets.com/story/russia-says-it-struck-two-cargo-vessels-near-odesa-kharkiv-strike-injures-nine"
      },
      {
        "ad": "Marine Insight: grain ships hit near Odesa (26 November)",
        "u": "https://www.marineinsight.com/russia-strikes-grain-ships-near-odesa-gladiator-virtuous-striker-attack-odesa-gr/"
      },
      {
        "ad": "UkrAgroConsult/AA: grain ship traffic in the Straits down 63% (24 November)",
        "u": "https://ukragroconsult.com/en/news/grain-vessel-traffic-through-the-bosphorus-falls-63-amid-black-sea-attacks-un/"
      },
      {
        "ad": "Hürriyet Daily News: Türkiye’s safe passage plan (24 November)",
        "u": "https://www.hurriyetdailynews.com/turkiye-draws-up-plan-to-secure-black-sea-shipping-229770"
      },
      {
        "ad": "UkrAgroConsult: war premiums up to 20% (9 November)",
        "u": "https://ukragroconsult.com/en/news/black-sea-vessel-insurance-costs-reach-record-20-amid-fresh-attacks/"
      },
      {
        "ad": "CMB News: attack on Odesa grain depot and wheat prices (30 November)",
        "u": "https://commodity-board.com/russian-strike-on-odesa-grain-hub-reprices-black-sea-wheat-risk"
      },
      {
        "ad": "Crisis file: Russia–Ukraine",
        "ic": "ukrayna"
      }
    ]
  },
  {
    "id": "kerc",
    "ad": "Kerch Strait",
    "kisa": "Kerch",
    "lon": 36.55,
    "lat": 45.3,
    "d": "kapali",
    "dosya": "ukrayna",
    "ozet": "The road span of the Kerch Bridge that collapsed on 17 November (about 6,000 tonnes) blocks the only navigation channel into the Sea of Azov; according to Ukrainian Navy spokesman Pletenchuk, Russian ships cannot currently pass and clearing the wreckage is waiting on the weather. The rail bridge is standing but damaged; Russia had already suspended passages in early November. Ukraine’s defence minister expects clearance to take months; Zelensky is reported to have ordered the bridge’s complete destruction.",
    "rakam": [
      {
        "k": "Main navigation span (width / depth)",
        "v": "~120 m / ~8 m"
      },
      {
        "k": "Bridge span fallen into the channel",
        "v": "~6,000 t"
      }
    ],
    "kaynak": [
      {
        "ad": "Maritime Executive: bridge attack cut Azov trade (18 November)",
        "u": "https://maritime-executive.com/article/kerch-strait-bridge-strike-cuts-off-sea-of-azov-shipping"
      },
      {
        "ad": "Maritime News roundup: Kerch Strait status (25 November)",
        "u": "https://marnewssa.substack.com/p/maritime-news-25-november-2026"
      },
      {
        "ad": "Kyiv Post: Zelensky’s Kerch Bridge order (28 November)",
        "u": "https://www.kyivpost.com/post/91483"
      },
      {
        "ad": "Hellenic Shipping News / CNBC: conflict zones at sea",
        "u": "https://www.hellenicshippingnews.com/?p=1142967"
      },
      {
        "ad": "Crisis file: Russia–Ukraine",
        "ic": "ukrayna"
      }
    ]
  },
  {
    "id": "panama",
    "ad": "Panama Canal",
    "kisa": "Panama",
    "lon": -79.7,
    "lat": 9.1,
    "d": "kisitli",
    "dosya": null,
    "ozet": "On 2 December the ACP announced that, after the driest November on record, it will cut the maximum draft in the Neopanamax locks from 50 to 49 feet (14.94 m) from 27 December; on 2 December Gatun Lake stood at 86.29 feet and Alhajuela at 251.27 feet. Daily booking slots had been raised to 34 on 9 November. On 3 December the canal auctioned 66 transit slots for 3 January–3 April 2027, which falls in the dry season. A dry season that may start early because of El Niño brings a risk of new restrictions in 2027; disruption in the Middle East is raising energy carriers’ demand for slots.",
    "rakam": [
      {
        "k": "Neopanamax maximum draft (from 27 December)",
        "v": "49 ft / 14.94 m"
      },
      {
        "k": "Gatun Lake level (2 December)",
        "v": "86.29 ft"
      },
      {
        "k": "Daily booking slots (ACP, 9 November)",
        "v": "34"
      },
      {
        "k": "Slots in the 3 December auction (January–April 2027)",
        "v": "66"
      }
    ],
    "kaynak": [
      {
        "ad": "ACP: draft adjustment, ADV-44-26 (2 December)",
        "u": "https://pancanal.com/en/?p=57388"
      },
      {
        "ad": "Seatrade Maritime: auction of 66 slots for early 2027",
        "u": "https://seatrade-maritime.com/maritime-transportation/panama-canal-to-auction-66-transit-slots-for-early-2027"
      },
      {
        "ad": "gCaptain: ACP raised transit capacity (11 November)",
        "u": "https://gcaptain.com/panama-canal-raises-daily-transit-capacity-as-water-conditions-improve/"
      },
      {
        "ad": "Marine Insight: 34 slots and 50 ft draught (12 November)",
        "u": "https://www.marineinsight.com/panama-canal-raises-daily-transits-to-34-and-restores-50-foot-neopanamax-draft-as-water-levels-recover/"
      },
      {
        "ad": "SAFETY4SEA: El Niño and 2027 capacity risk (14 October)",
        "u": "https://safety4sea.com/el-nino-puts-panama-canal-capacity-and-grain-shipments-at-risk-in-2027/"
      }
    ]
  },
  {
    "id": "tayvanbogazi",
    "ad": "The Taiwan Strait",
    "kisa": "Taiwan Str.",
    "lon": 119.6,
    "lat": 24.3,
    "d": "gerilim",
    "dosya": "tayvan",
    "ozet": "Passage is open. On the first working day after the election, China announced coast guard “law enforcement patrols” in waters east of Taiwan; Taiwan’s defence ministry said it saw no sign of a large-scale PLA exercise. On election day (27–28 November) 8 warships and 33 aircraft were detected around the island; an amphibious drill using civilian vessels in Fujian’s Dacheng Bay has been monitored since early November. According to AEI, the PLA made 203 incursions into Taiwan’s ADIZ in November.",
    "rakam": [
      {
        "k": "Chinese warships / aircraft on election day",
        "v": "8 / 33"
      },
      {
        "k": "PLA ADIZ incursions in November (AEI)",
        "v": "203"
      },
      {
        "k": "Floating pier built with civilian vessels at Dacheng",
        "v": "~800 m"
      }
    ],
    "kaynak": [
      {
        "ad": "Crisis file: the Taiwan Strait",
        "ic": "tayvan"
      },
      {
        "ad": "Taipei Times: no sign yet of major PLA drills (2 December)",
        "u": "https://www.taipeitimes.com/News/taiwan/archives/2026/12/02/2003868736"
      },
      {
        "ad": "AEI: China & Taiwan Update (1 December)",
        "u": "https://www.aei.org/commentary/china-taiwan-update-december-1-2026/"
      },
      {
        "ad": "Reuters (Taipei Times): Dacheng Bay landing drill (28 November)",
        "u": "https://www.taipeitimes.com/News/taiwan/archives/2026/11/28/2003868536"
      },
      {
        "ad": "Al Jazeera: Chinese aircraft and ships on election day (28 November)",
        "u": "https://www.aljazeera.com/news/2026/11/28/taiwan-opposition-party-wins-re-election-in-taipei-mayoral-race"
      }
    ]
  }
];
const TR_NOTLAR = [
  {
    "b": "Exports to the US",
    "v": "12.5% additional tariff",
    "d": "Since 24 July 2026 the US has applied 12.5% on top of MFN rates to Türkiye on forced-labour grounds; goods under Section 232 are exempt from this tariff. Section 232 tariffs of up to 50% on steel and aluminium and 25% on cars apply separately; since 31 July the general rate on patented medicines is 100% (generics exempt).",
    "u": "https://htshero.com/tariffs/section-301-forced-labor"
  },
  {
    "b": "US solar products tariff",
    "v": "15% + minimum price",
    "d": "Since 4 December 2026 a 15% Section 232 tariff and minimum import prices ($0.22/W for cells, $0.38/W for modules) apply to polysilicon, wafers, solar cells and modules. The rate is 15% including MFN for the EU, Japan, Korea, Taiwan and Switzerland and 10% for the UK; no separate rate is specified for Türkiye. These goods can claim an exemption from overlapping Section 301 tariffs.",
    "u": "https://taxnews.ey.com/news/2026-1695-us-section-232-proclamation-establishes-minimum-import-prices-and-a-15-percent-tariff-on-polysilicon-and-derivative-products"
  },
  {
    "b": "US overcapacity proposal",
    "v": "Türkiye not included",
    "d": "The new tariffs, mostly of 15–35%, that the US proposed on 25 November 2026 for 14 economies including the EU, China, Japan, Vietnam and India do not cover Türkiye. The China notice was published in the Federal Register on 3 December; the proposal is not in force, with comments due by 5 January and a hearing on 25 January 2027.",
    "u": "https://www.aljazeera.com/news/2026/11/25/trump-announces-new-trade-tariffs-which-countries-will-they-target"
  },
  {
    "b": "US tin mill steel investigation",
    "v": "3.89–42.06% (preliminary)",
    "d": "In November 2026 the US Commerce Department set preliminary anti-dumping margins on tin- and chrome-plated flat steel from Türkiye; a final decision is pending.",
    "u": "https://steelorbis.com/steel-news/latest-news/us-sets-preliminary-ad-on-tin-mill-products-from-turkey-1490147.htm"
  },
  {
    "b": "EU steel measure",
    "v": "Quota −47%, out-of-quota 50%",
    "d": "The safeguard in place since 2019 was replaced by a new measure on 1 July 2026: the duty-free quota fell about 47% compared with 2024 and the out-of-quota duty rose from 25% to 50%. Türkiye received the largest country quota for hot-rolled coil at 642,000 tonnes.",
    "u": "https://www.ekonomigazetesi.com/ekonomi/ab-celikte-kaleyi-guclendiriyor-82315"
  },
  {
    "b": "EU electrical steel quota",
    "v": "14,161.55 tonnes",
    "d": "Since 25 September 2026 a Türkiye-specific quota and product-level minimum price thresholds apply to transformer steel, laminations and cores.",
    "u": "https://www.dunya.com/ekonomi/abden-turk-celigine-yeni-kota-25-eylulde-basliyor-haberi-840918"
  },
  {
    "b": "EU cold-rolled steel duty",
    "v": "3–7.8% anti-dumping",
    "d": "Since 17 November 2026 the EU has applied definitive anti-dumping duties on cold-rolled flat steel from Türkiye, India, Japan, Taiwan and Vietnam. For Turkish producers the rate ranges from 3% to 7.8% by company; 4.9% for the Erdemir group.",
    "u": "https://www.endeks24.com/ab-turk-soguk-haddelenmis-celige-vergi-koydu-erdemir-eregl-kapsamda"
  },
  {
    "b": "Steel exports to the EU",
    "v": "Between −6.7% and −23.3%",
    "d": "For January–September 2026 Trade Minister Bolat announced a 6.7% fall in iron and steel exports to the EU, while the Turkish Steel Producers Association reports steel exports down 23.3% to 3.7 million tonnes. The gap is thought to stem from differences in measures and product scope; the sources could not be reconciled.",
    "u": "https://www.ekonomigazetesi.com/sektor-haberleri/celik-ihracatinda-4-milyon-tonluk-kayip-riski-kapida-93015"
  },
  {
    "b": "Carbon Border Adjustment Mechanism (CBAM)",
    "v": "€82.32/tonne (Q3)",
    "d": "2026 definitive-period certificate prices: Q1 €75.36, Q2 €75.28, Q3 €82.32. Certificates can be bought from 1 February 2027 and must be surrendered for 2026 imports by 30 September 2027; in 2027 pricing moves to weekly. The Turkish Steel Producers Association expects an extra cost of about €60 per tonne.",
    "u": "https://climease.com/en/cbam-certificate-price-2026/"
  },
  {
    "b": "Turkish Emissions Trading System",
    "v": "Pilot period 2026–2027",
    "d": "The regulation was published on 27 August 2026. In the pilot period covering large installations in power, cement, iron and steel, aluminium and fertiliser, 2026 is a reporting-only year; the carbon price will take effect in 2027 and free allocation will be calculated by benchmarking.",
    "u": "https://yesilhaber.net/turkiye-ets-pilotu-karbon-fiyati/"
  },
  {
    "b": "Türkiye’s imports",
    "v": "Additional duty of up to 48%",
    "d": "Since 1 January 2026 an additional customs duty of up to 48% has applied to imports of 4,344 products from outside the EU. The latest change was made by decision no. 11508 in Official Gazette no. 33307 of 11 July 2026; no additional duty applies to exempt imports. The ministry list shows no newer decision.",
    "u": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/2-1-ithalatta-ilave-gumruk-vergisi-uygulanmasina-iliskin-kararda-degisiklik-yapilmasina-dair-kararlar-2026-yili"
  }
];
const RISK_KAYNAK = {
  "seyahat": [
    {
      "ad": "US Department of State",
      "d": "Levels 1–4 · official open data service (cadataapi.state.gov)",
      "u": "https://travel.state.gov/en/international-travel/travel-advisories.html",
      "t": "11 December 2026"
    },
    {
      "ad": "German Federal Foreign Office (Auswärtiges Amt)",
      "d": "Travel warning (full / partial) · official open data",
      "u": "https://www.auswaertiges-amt.de/opendata/travelwarning",
      "t": "11 December 2026"
    },
    {
      "ad": "UK Foreign Office (FCDO)",
      "d": "“Advise against all travel” / “all but essential travel” · GOV.UK country pages",
      "u": "https://www.gov.uk/foreign-travel-advice",
      "t": "11 December 2026"
    },
    {
      "ad": "Turkish Ministry of Foreign Affairs",
      "d": "Overseas travel notices list",
      "u": "https://www.mfa.gov.tr/sub.tr.mfa?b3026181-6b8f-4fc6-9327-a5113446ce95",
      "t": "11 December 2026"
    }
  ],
  "ticaret": [
    {
      "ad": "Turkish Ministry of Trade: Additional Customs Duty Decision (consolidated)",
      "u": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/2-ithalatta-ilave-gumruk-vergisi-uygulanmasina-iliskin-karar-karar-sayisi-3351-karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
    },
    {
      "ad": "Turkish Ministry of Trade: US Market Information 2026",
      "u": "https://ticaret.gov.tr/data/5f119b7e13b87614f041ae7c/ABD Pazar Bilgileri-2026.pdf"
    },
    {
      "ad": "US Treasury OFAC sanctions programmes",
      "u": "https://ofac.treasury.gov/sanctions-programs-and-country-information"
    },
    {
      "ad": "EU sanctions map",
      "u": "https://www.sanctionsmap.eu/"
    },
    {
      "ad": "UK sanctions list",
      "u": "https://www.gov.uk/government/publications/the-uk-sanctions-list"
    },
    {
      "ad": "UN Security Council consolidated sanctions list",
      "u": "https://main.un.org/securitycouncil/en/content/un-sc-consolidated-list"
    },
    {
      "ad": "USTR overcapacity Section 301 proposal (Wiley, 25 November)",
      "u": "https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"
    },
    {
      "ad": "Section 301 forced-labour tariff country list (HTS Hero)",
      "u": "https://www.htshero.com/tariffs/section-301-forced-labor"
    },
    {
      "ad": "2026 US tariff updates (HTS Hero)",
      "u": "https://www.htshero.com/tariff-updates/2026"
    },
    {
      "ad": "November 2026 sanctions list changes (Globalior)",
      "u": "https://globalior.com/sanctions-list-changes-november-2026/"
    }
  ]
};
