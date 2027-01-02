const RISK_GUNCELLEME = "2 January 2027";

const RISK_DEGISIKLIK = [
 {
  "t": "2 January 2027",
  "d": "In advisories dated 1 January, the US raised the UAE, Qatar, Saudi Arabia, Kuwait, Bahrain, Oman and Jordan to Level 4 (“do not travel”). The UK advised against all but essential travel to the UAE, Qatar, Kuwait, Bahrain, Jordan and Israel. The Hormuz entry was updated with the 2 January strikes."
 },
 {
  "t": "2 January 2027",
  "d": "Morning check: the US feed did not yet show any change. The tanker hit off Sohar on 31 December was named as the Liberia-flagged Al Faya, with three crew missing; in the same area a projectile landed near another tanker."
 },
 {
  "t": "1 January 2027",
  "d": "No change to travel advisories (US feed read). On 30 December a vehicle carrier was hit and set on fire off Fujairah and a tanker was struck at Jazan; on 31 December an explosion was reported near a tanker off Sohar. EOS Risk says Iran hit 49 ships in December."
 },
 {
  "t": "30 December 2026",
  "d": "No new change to travel advisories (US feed read; Cuba’s Level 3 from 28 December was already on the map). On 29 December a tanker was hit in Hormuz and a projectile exploded near a tanker off Iraq’s Al Faw."
 },
 {
  "t": "29 December 2026",
  "d": "On 28 December the US raised its Cuba advisory from Level 2 to Level 3; the UK’s advice against all but essential travel to Cuba remains in place. Two more tankers were hit in Hormuz on 28 December; one crew member was injured on one of them."
 },
 {
  "t": "28 December 2026",
  "d": "Weekly scan: the first 28 countries in the US feed and the UK pages for Saudi Arabia, the UAE and Bahrain were checked; no change to travel advisories. Two more tankers were hit in and near Hormuz on 27 December."
 },
 {
  "t": "26 December 2026",
  "d": "No change in travel advisories (US feed read). In the Gulf, a tanker was hit off Jubail on the night of 25 December (crew safe); Iran’s mine claims have not been verified."
 },
 {
  "t": "25 December 2026",
  "d": "No change in travel advisories (the US feed and UK pages were read; German data was only available as an old cached copy). In Hormuz, two tanker incidents occurred off Sohar and Shinas in the Gulf of Oman on 24 December; casualty figures differ between sources."
 },
 {
  "t": "24 December 2026",
  "d": "US and German lists re-read: the US reissued its UAE (21 December) and Oman (11 December) advisories at Level 3; Germany updated its warnings for Niger, Ethiopia, Kenya and the Democratic Republic of the Congo on 11 December. In Hormuz, an ADNOC tanker was hit off Sohar on 21 December."
 }
];

const SEYAHAT = {"100":{"a2":"BG","us":{"l":1,"t":"2025-10-09"},"ad":"Bulgaria"},"104":{"a2":"MM","us":{"l":4,"t":"2026-05-08"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"kismi","n":"Do not travel to many states and regions including Chin, Kachin, Rakhine and Sagaing; avoid all but essential travel to some areas including Mandalay","t":"2026-08-04","u":"https://www.gov.uk/foreign-travel-advice/myanmar"},"tr":{"n":"Security and travel notice for Myanmar","t":"1 November 2025","u":"https://www.mfa.gov.tr/myanmar-a-yonelik-guvenlik-ve-seyahat-duyurusu--1-kasim-2025.tr.mfa"},"ad":"Myanmar (Burma)"},"108":{"a2":"BI","us":{"l":3,"t":"2025-04-29"},"de":{"w":"kismi","t":"2026-12-04"},"ad":"Burundi"},"112":{"a2":"BY","us":{"l":4,"t":"2025-12-29"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Do not travel to any part of the country","t":"2026-09-10","u":"https://www.gov.uk/foreign-travel-advice/belarus"},"ad":"Belarus"},"116":{"a2":"KH","us":{"l":2,"t":"2026-09-15"},"de":{"w":"kismi","t":"2026-10-13"},"ad":"Cambodia"},"120":{"a2":"CM","us":{"l":2,"t":"2026-05-15"},"de":{"w":"kismi","t":"2026-11-11"},"ad":"Cameroon"},"124":{"a2":"CA","us":{"l":1,"t":"2026-06-05"},"ad":"Canada"},"132":{"a2":"CV","us":{"l":1,"t":"2025-12-18"},"ad":"Cape Verde"},"140":{"a2":"CF","us":{"l":4,"t":"2026-01-15"},"de":{"w":"tam","t":"2026-10-22"},"uk":{"s":"tam","n":"Do not travel anywhere except the capital Bangui; avoid all but essential travel to Bangui","t":"2026-12-03","u":"https://www.gov.uk/foreign-travel-advice/central-african-republic"},"ad":"Central African Republic"},"144":{"a2":"LK","us":{"l":2,"t":"2025-10-14"},"ad":"Sri Lanka"},"148":{"a2":"TD","us":{"l":4,"t":"2026-04-28"},"de":{"w":"kismi","t":"2026-10-27"},"ad":"Chad"},"152":{"a2":"CL","us":{"l":2,"t":"2026-08-19"},"ad":"Chile"},"156":{"a2":"CN","us":{"l":2,"t":"2026-10-19"},"ad":"China"},"158":{"a2":"TW","us":{"l":1,"t":"2025-11-25"},"ad":"Taiwan"},"170":{"a2":"CO","us":{"l":3,"t":"2026-03-31"},"de":{"w":"kismi","t":"2026-12-04"},"ad":"Colombia","uk":{"s":"kismi","n":"Do not travel to the Catatumbo region; avoid all but essential travel to many border and Pacific coast areas","t":"2026-12-18","u":"https://www.gov.uk/foreign-travel-advice/colombia"}},"174":{"a2":"KM","us":{"l":2,"t":"2026-01-12"},"ad":"Comoros"},"178":{"a2":"CG","us":{"l":2,"t":"2024-10-02"},"ad":"Congo - Brazzaville"},"180":{"a2":"CD","us":{"l":4,"t":"2026-07-15"},"de":{"w":"kismi","t":"2026-12-11"},"uk":{"s":"kismi","n":"Do not travel to some eastern provinces; avoid all but essential travel to some districts of Kinshasa","t":"2026-10-08","u":"https://www.gov.uk/foreign-travel-advice/democratic-republic-of-the-congo"},"ad":"Congo - Kinshasa"},"188":{"a2":"CR","us":{"l":2,"t":"2026-04-02"},"ad":"Costa Rica"},"191":{"a2":"HR","us":{"l":1,"t":"2026-05-18"},"ad":"Croatia"},"192":{"a2":"CU","us":{"l":3,"t":"2026-12-28"},"uk":{"s":"zorunlu","n":"Avoid all but essential travel to the whole country","t":"2026-12-28","u":"https://www.gov.uk/foreign-travel-advice/cuba"},"ad":"Cuba"},"196":{"a2":"CY","us":{"l":1,"t":"2026-06-01"},"ad":"Greek Cypriot Administration of Southern Cyprus"},"203":{"a2":"CZ","us":{"l":1,"t":"2026-01-08"},"ad":"Czech Republic"},"204":{"a2":"BJ","us":{"l":2,"t":"2026-01-07"},"de":{"w":"kismi","t":"2026-12-03"},"ad":"Benin"},"208":{"a2":"DK","us":{"l":2,"t":"2026-11-23"},"ad":"Denmark"},"212":{"a2":"DM","us":{"l":1,"t":"2026-05-20"},"ad":"Dominica"},"214":{"a2":"DO","us":{"l":2,"t":"2025-06-12"},"ad":"Dominican Republic"},"218":{"a2":"EC","us":{"l":2,"t":"2026-08-18"},"tr":{"n":"Security and travel notice for Ecuador","t":"26 June 2022","u":"https://www.mfa.gov.tr/ekvator-seyahat-duyurusu-hk.tr.mfa"},"ad":"Ecuador"},"222":{"a2":"SV","us":{"l":1,"t":"2026-06-25"},"ad":"El Salvador"},"226":{"a2":"GQ","us":{"l":2,"t":"2025-10-07"},"ad":"Equatorial Guinea"},"231":{"a2":"ET","us":{"l":3,"t":"2026-08-27"},"de":{"w":"kismi","t":"2026-12-11"},"uk":{"s":"kismi","n":"Do not travel to Tigray, Amhara, Gambela and border areas; avoid all but essential travel to parts of Oromia including Borena and parts of the Somali region","t":"2026-11-30","u":"https://www.gov.uk/foreign-travel-advice/ethiopia"},"ad":"Ethiopia"},"232":{"a2":"ER","us":{"l":2,"t":"2026-12-01"},"de":{"w":"kismi","t":"2026-11-19"},"ad":"Eritrea"},"233":{"a2":"EE","us":{"l":1,"t":"2026-03-31"},"ad":"Estonia"},"242":{"a2":"FJ","us":{"l":1,"t":"2024-12-02"},"ad":"Fiji"},"246":{"a2":"FI","us":{"l":1,"t":"2026-03-13"},"ad":"Finland"},"250":{"a2":"FR","us":{"l":2,"t":"2026-10-21"},"ad":"France"},"262":{"a2":"DJ","us":{"l":2,"t":"2026-12-01"},"ad":"Djibouti"},"266":{"a2":"GA","us":{"l":2,"t":"2026-03-30"},"ad":"Gabon"},"268":{"a2":"GE","us":{"l":1,"t":"2025-03-13"},"ad":"Georgia"},"270":{"a2":"GM","us":{"l":2,"t":"2026-01-16"},"ad":"Gambia"},"275":{"a2":"PS","us":{"l":4,"t":"2026-08-26","n":"Gaza Level 4, West Bank Level 3 (26 August 2026)."},"de":{"w":"tam","t":"2026-10-29"},"tr":{"n":"Security and travel notice for Israel and Palestine","t":"7 October 2023","u":"https://www.mfa.gov.tr/israil-ve-filistin-icin-seyahat-uyarisi-7-ekim-2023.tr.mfa"},"ad":"Palestine"},"276":{"a2":"DE","us":{"l":2,"t":"2025-05-13"},"ad":"Germany"},"288":{"a2":"GH","us":{"l":2,"t":"2026-07-07"},"de":{"w":"kismi","t":"2026-12-03"},"ad":"Ghana"},"296":{"a2":"KI","us":{"l":1,"t":"2024-12-02"},"ad":"Kiribati"},"300":{"a2":"GR","us":{"l":1,"t":"2025-10-23"},"ad":"Greece"},"304":{"a2":"GL","us":{"l":2,"t":"2026-11-23"},"ad":"Greenland"},"308":{"a2":"GD","us":{"l":2,"t":"2026-01-05"},"ad":"Grenada"},"320":{"a2":"GT","us":{"l":3,"t":"2026-12-01"},"ad":"Guatemala"},"324":{"a2":"GN","us":{"l":2,"t":"2026-02-25"},"ad":"Guinea"},"328":{"a2":"GY","us":{"l":3,"t":"2026-08-26"},"ad":"Guyana"},"332":{"a2":"HT","us":{"l":4,"t":"2026-12-01"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Do not travel to any part of the country","t":"2025-12-10","u":"https://www.gov.uk/foreign-travel-advice/haiti"},"tr":{"n":"Security and travel notice for Haiti","t":"28 June 2022","u":"https://www.mfa.gov.tr/haiti-seyahat-duyurusu_28-06-2022.tr.mfa"},"ad":"Haiti"},"340":{"a2":"HN","us":{"l":3,"t":"2026-08-25"},"ad":"Honduras"},"344":{"a2":"HK","us":{"l":2,"t":"2026-09-04"},"ad":"Hong Kong"},"348":{"a2":"HU","us":{"l":1,"t":"2026-04-15"},"ad":"Hungary"},"352":{"a2":"IS","us":{"l":1,"t":"2026-05-05"},"ad":"Iceland"},"356":{"a2":"IN","us":{"l":2,"t":"2025-06-16"},"de":{"w":"kismi","t":"2026-10-14"},"ad":"India"},"360":{"a2":"ID","us":{"l":2,"t":"2026-07-07"},"ad":"Indonesia"},"364":{"a2":"IR","us":{"l":4,"t":"2026-10-23"},"de":{"w":"tam","t":"2026-10-29"},"uk":{"s":"tam","n":"Do not travel to any part of the country","t":"2026-11-18","u":"https://www.gov.uk/foreign-travel-advice/iran"},"tr":{"n":"Security alert for citizens in Iran: postpone travel except in emergencies","t":"28 February 2026","u":"https://www.haber7.com/siyaset/haber/3608110-turkiyeden-irandaki-turk-vatandaslarina-uyari"},"ad":"Iran"},"368":{"a2":"IQ","us":{"l":4,"t":"2026-10-23"},"de":{"w":"tam","t":"2026-11-27"},"uk":{"s":"kismi","n":"Do not travel to many parts of federal Iraq; avoid all but essential travel to other areas including Baghdad province and the Kurdistan Region","t":"2026-12-22","u":"https://www.gov.uk/foreign-travel-advice/iraq"},"ad":"Iraq"},"372":{"a2":"IE","us":{"l":1,"t":"2026-03-20"},"ad":"Ireland"},"376":{"a2":"IL","us":{"l":3,"t":"2026-10-23","n":"There is also a separate Level 4 advisory for Gaza."},"uk":{"s":"zorunlu","n":"Do not travel to Gaza, within 500 m of the Gaza border, Tulkarm, Jenin and Tubas in the West Bank, and the northern border area; avoid all but essential travel to the rest of Israel","t":"2027-01-01","u":"https://www.gov.uk/foreign-travel-advice/israel"},"tr":{"n":"Security and travel notice for Israel and Palestine","t":"7 October 2023","u":"https://www.mfa.gov.tr/israil-ve-filistin-icin-seyahat-uyarisi-7-ekim-2023.tr.mfa"},"ad":"Israel"},"380":{"a2":"IT","us":{"l":2,"t":"2026-09-10"},"ad":"Italy"},"384":{"a2":"CI","us":{"l":2,"t":"2026-02-18"},"de":{"w":"kismi","t":"2026-10-13"},"uk":{"s":"kismi","n":"Do not travel within 40 km of the Burkina Faso and Mali borders or to the northern Zanzan and Savanes regions","t":"2026-11-09","u":"https://www.gov.uk/foreign-travel-advice/cote-d-ivoire"},"ad":"Côte d’Ivoire"},"388":{"a2":"JM","us":{"l":2,"t":"2026-06-23"},"ad":"Jamaica"},"392":{"a2":"JP","us":{"l":1,"t":"2026-11-30"},"de":{"w":"kismi","t":"2026-10-13"},"ad":"Japan"},"398":{"a2":"KZ","us":{"l":1,"t":"2026-08-18"},"ad":"Kazakhstan"},"400":{"a2":"JO","us":{"l":4,"t":"2027-01-01"},"uk":{"s":"zorunlu","n":"Do not travel within 3 km of the Syrian border; avoid all but essential travel to the rest of the country","t":"2027-01-02","u":"https://www.gov.uk/foreign-travel-advice/jordan"},"ad":"Jordan"},"404":{"a2":"KE","us":{"l":3,"t":"2026-10-19"},"de":{"w":"kismi","t":"2026-12-11"},"uk":{"s":"kismi","n":"Do not travel to Mandera, most of Garissa, parts of Lamu and areas of Wajir near the Somali border; avoid all but essential travel to Garissa town and north of the Tana River","t":"2026-11-06","u":"https://www.gov.uk/foreign-travel-advice/kenya"},"ad":"Kenya"},"408":{"a2":"KP","us":{"l":4,"t":"2025-04-29"},"ad":"North Korea"},"410":{"a2":"KR","us":{"l":1,"t":"2025-05-28"},"ad":"South Korea"},"414":{"a2":"KW","us":{"l":4,"t":"2027-01-01"},"uk":{"s":"zorunlu","n":"Avoid all but essential travel to the whole country","t":"2027-01-02","u":"https://www.gov.uk/foreign-travel-advice/kuwait"},"ad":"Kuwait"},"417":{"a2":"KG","us":{"l":1,"t":"2026-02-10"},"tr":{"n":"Security and travel notice for the Kyrgyz Republic","t":"6 October 2020","u":"https://www.mfa.gov.tr/kirgiz-seyahat-uyarisi-hk-6-10-2020.tr.mfa"},"ad":"Kyrgyzstan"},"418":{"a2":"LA","us":{"l":2,"t":"2026-07-28"},"ad":"Laos"},"422":{"a2":"LB","us":{"l":4,"t":"2026-10-23"},"de":{"w":"kismi","t":"2026-12-09"},"uk":{"s":"kismi","n":"Do not travel to the South and Nabatieh governorates, Beirut’s southern suburbs, parts of the Bekaa and Baalbek-Hermel, and Palestinian refugee camps; avoid all but essential travel to parts of Tripoli and to Beirut neighbourhoods such as Tariq el-Jdideh, Bachoura, Mazraa and Zokak el-Blat","t":"2026-12-15","u":"https://www.gov.uk/foreign-travel-advice/lebanon"},"tr":{"n":"Security and travel notice for Lebanon","t":"4 August 2024","u":"https://www.mfa.gov.tr/lubnan-icin-seyahat-uyarisi-4-agustos-2024.tr.mfa"},"ad":"Lebanon"},"426":{"a2":"LS","us":{"l":2,"t":"2026-06-17"},"ad":"Lesotho"},"428":{"a2":"LV","us":{"l":1,"t":"2026-04-01"},"ad":"Latvia"},"430":{"a2":"LR","us":{"l":2,"t":"2025-12-11"},"ad":"Liberia"},"434":{"a2":"LY","us":{"l":4,"t":"2026-08-31"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"kismi","n":"Do not travel to some areas; avoid all but essential travel to Tripoli and Benghazi","t":"2026-07-21","u":"https://www.gov.uk/foreign-travel-advice/libya"},"ad":"Libya"},"438":{"a2":"LI","us":{"l":1,"t":"2026-08-18"},"ad":"Liechtenstein"},"440":{"a2":"LT","us":{"l":1,"t":"2026-04-28"},"ad":"Lithuania"},"442":{"a2":"LU","us":{"l":1,"t":"2026-04-08"},"ad":"Luxembourg"},"446":{"a2":"MO","us":{"l":3,"t":"2026-09-04"},"ad":"Macao"},"450":{"a2":"MG","us":{"l":2,"t":"2025-12-05"},"ad":"Madagascar"},"454":{"a2":"MW","us":{"l":2,"t":"2026-05-14"},"ad":"Malawi"},"458":{"a2":"MY","us":{"l":1,"t":"2026-02-22"},"ad":"Malaysia"},"462":{"a2":"MV","us":{"l":2,"t":"2025-10-07"},"ad":"Maldives"},"466":{"a2":"ML","us":{"l":4,"t":"2026-06-08"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Do not travel to any part of the country","t":"2026-07-10","u":"https://www.gov.uk/foreign-travel-advice/mali"},"tr":{"n":"Security and travel notice for Mali","t":"24 October 2025","u":"https://www.mfa.gov.tr/mali-ye-yonelik-guvenlik-ve-seyahat-duyurusu-24-ekim-2025.tr.mfa"},"ad":"Mali"},"470":{"a2":"MT","us":{"l":1,"t":"2026-07-09"},"ad":"Malta"},"478":{"a2":"MR","us":{"l":3,"t":"2026-08-18"},"de":{"w":"kismi","t":"2026-10-13"},"ad":"Mauritania"},"480":{"a2":"MU","us":{"l":2,"t":"2025-12-08"},"ad":"Mauritius"},"484":{"a2":"MX","us":{"l":2,"t":"2026-05-29"},"uk":{"s":"kismi","n":"Avoid all but essential travel to parts of some states, including Guerrero, Sinaloa and Tamaulipas","t":"2026-10-20","u":"https://www.gov.uk/foreign-travel-advice/mexico"},"ad":"Mexico"},"496":{"a2":"MN","us":{"l":1,"t":"2026-07-29"},"ad":"Mongolia"},"498":{"a2":"MD","us":{"l":2,"t":"2026-07-07"},"ad":"Moldova"},"499":{"a2":"ME","us":{"l":1,"t":"2026-08-27"},"ad":"Montenegro"},"504":{"a2":"MA","us":{"l":2,"t":"2026-09-04"},"ad":"Morocco"},"508":{"a2":"MZ","us":{"l":2,"t":"2026-08-21"},"de":{"w":"kismi","t":"2026-12-10"},"ad":"Mozambique"},"512":{"a2":"OM","us":{"l":4,"t":"2027-01-01"},"ad":"Oman"},"516":{"a2":"NA","us":{"l":2,"t":"2026-05-15"},"ad":"Namibia"},"520":{"a2":"NR","us":{"l":1,"t":"2024-12-02"},"ad":"Nauru"},"524":{"a2":"NP","us":{"l":2,"t":"2026-09-04"},"tr":{"n":"Security and travel notice for Nepal","t":"9 September 2025","u":"https://www.mfa.gov.tr/nepal-e-yonelik-guvenlik-ve-seyahat-duyurusu--9-eylul-2025.tr.mfa"},"ad":"Nepal"},"528":{"a2":"NL","us":{"l":2,"t":"2026-08-18"},"ad":"Netherlands"},"540":{"a2":"NC","us":{"l":2,"t":"2026-05-21"},"ad":"New Caledonia"},"548":{"a2":"VU","us":{"l":1,"t":"2025-05-22"},"ad":"Vanuatu"},"554":{"a2":"NZ","us":{"l":1,"t":"2026-04-29"},"ad":"New Zealand"},"558":{"a2":"NI","us":{"l":3,"t":"2026-05-14"},"ad":"Nicaragua"},"562":{"a2":"NE","us":{"l":4,"t":"2026-07-09"},"de":{"w":"tam","t":"2026-12-11"},"uk":{"s":"tam","n":"Do not travel to any part of the country, including the capital Niamey","t":"2026-10-23","u":"https://www.gov.uk/foreign-travel-advice/niger"},"ad":"Niger"},"566":{"a2":"NG","us":{"l":3,"t":"2026-06-12"},"de":{"w":"kismi","t":"2026-10-21"},"uk":{"s":"kismi","n":"Do not travel to Borno, Yobe, Adamawa, Gombe, Katsina, Zamfara, Sokoto and the riverine areas of the south; avoid all but essential travel to many states including Kaduna, Kano, Bauchi and Benue","t":"2026-11-10","u":"https://www.gov.uk/foreign-travel-advice/nigeria"},"ad":"Nigeria"},"578":{"a2":"NO","us":{"l":1,"t":"2026-07-06"},"ad":"Norway"},"583":{"a2":"FM","us":{"l":1,"t":"2026-07-07"},"ad":"Micronesia"},"584":{"a2":"MH","us":{"l":1,"t":"2026-05-21"},"ad":"Marshall Islands"},"585":{"a2":"PW","us":{"l":1,"t":"2026-01-07"},"ad":"Palau"},"586":{"a2":"PK","us":{"l":3,"t":"2026-06-16"},"de":{"w":"kismi","t":"2026-10-13"},"uk":{"s":"kismi","n":"Do not travel within 10 miles of the Afghan border or the Line of Control, to Balochistan or to many districts of Khyber Pakhtunkhwa; avoid all but essential travel to some areas","t":"2026-12-23","u":"https://www.gov.uk/foreign-travel-advice/pakistan"},"ad":"Pakistan"},"591":{"a2":"PA","us":{"l":2,"t":"2026-08-19"},"ad":"Panama"},"598":{"a2":"PG","us":{"l":3,"t":"2025-04-29"},"uk":{"s":"kismi","n":"Avoid all but essential travel to parts of Hela, Southern Highlands and Enga (except Wabag)","t":"2026-08-17","u":"https://www.gov.uk/foreign-travel-advice/papua-new-guinea"},"ad":"Papua New Guinea"},"600":{"a2":"PY","us":{"l":1,"t":"2026-08-19"},"ad":"Paraguay"},"604":{"a2":"PE","us":{"l":2,"t":"2026-09-04"},"tr":{"n":"Security and travel notice for Peru","t":"20 December 2022","u":"https://www.mfa.gov.tr/peru-ya-iliskin-seyahat-duyurusu-20-aralik-2022.tr.mfa"},"ad":"Peru"},"608":{"a2":"PH","us":{"l":2,"t":"2026-09-01"},"de":{"w":"kismi","t":"2026-10-13"},"ad":"Philippines"},"616":{"a2":"PL","us":{"l":1,"t":"2025-06-05"},"ad":"Poland"},"620":{"a2":"PT","us":{"l":1,"t":"2025-12-23"},"ad":"Portugal"},"624":{"a2":"GW","us":{"l":3,"t":"2025-12-11"},"ad":"Guinea-Bissau"},"626":{"a2":"TL","us":{"l":2,"t":"2026-05-21"},"ad":"Timor-Leste"},"634":{"a2":"QA","us":{"l":4,"t":"2027-01-01"},"uk":{"s":"zorunlu","n":"Avoid all but essential travel to the whole country","t":"2027-01-02","u":"https://www.gov.uk/foreign-travel-advice/qatar"},"ad":"Qatar"},"642":{"a2":"RO","us":{"l":1,"t":"2025-10-14"},"ad":"Romania"},"643":{"a2":"RU","us":{"l":4,"t":"2025-12-29"},"de":{"w":"tam","t":"2026-10-21"},"uk":{"s":"tam","n":"Do not travel to any part of the country","t":"2026-12-01","u":"https://www.gov.uk/foreign-travel-advice/russia"},"ad":"Russia"},"646":{"a2":"RW","us":{"l":3,"t":"2026-06-04"},"ad":"Rwanda"},"659":{"a2":"KN","us":{"l":1,"t":"2026-07-07"},"ad":"St. Kitts & Nevis"},"662":{"a2":"LC","us":{"l":2,"t":"2026-07-10"},"ad":"St. Lucia"},"670":{"a2":"VC","us":{"l":1,"t":"2026-07-07"},"ad":"St. Vincent & Grenadines"},"678":{"a2":"ST","us":{"l":2,"t":"2026-09-04"},"ad":"São Tomé & Príncipe"},"682":{"a2":"SA","us":{"l":4,"t":"2027-01-01"},"de":{"w":"tam","t":"2026-12-09"},"uk":{"s":"zorunlu","n":"Do not travel within 10 km of the Yemen border; avoid all but essential travel to the rest of the country","t":"2026-12-15","u":"https://www.gov.uk/foreign-travel-advice/saudi-arabia"},"ad":"Saudi Arabia"},"686":{"a2":"SN","us":{"l":1,"t":"2025-12-01"},"ad":"Senegal"},"688":{"a2":"RS","us":{"l":2,"t":"2026-08-27"},"ad":"Serbia"},"690":{"a2":"SC","us":{"l":1,"t":"2025-12-09"},"ad":"Seychelles"},"694":{"a2":"SL","us":{"l":2,"t":"2025-09-15"},"ad":"Sierra Leone"},"702":{"a2":"SG","us":{"l":1,"t":"2026-03-09"},"ad":"Singapore"},"703":{"a2":"SK","us":{"l":1,"t":"2026-02-12"},"ad":"Slovakia"},"704":{"a2":"VN","us":{"l":1,"t":"2026-06-24"},"ad":"Vietnam"},"705":{"a2":"SI","us":{"l":1,"t":"2026-05-15"},"ad":"Slovenia"},"706":{"a2":"SO","us":{"l":4,"t":"2026-05-21"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Do not travel to any part, including Somaliland, except Awdal, Maroodijeh and Sahil; avoid all but essential travel to those areas","t":"2026-06-04","u":"https://www.gov.uk/foreign-travel-advice/somalia"},"ad":"Somalia"},"710":{"a2":"ZA","us":{"l":2,"t":"2025-05-27"},"ad":"South Africa"},"716":{"a2":"ZW","us":{"l":2,"t":"2026-12-01"},"ad":"Zimbabwe"},"724":{"a2":"ES","us":{"l":2,"t":"2026-08-01"},"ad":"Spain"},"728":{"a2":"SS","us":{"l":4,"t":"2026-05-17"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Do not travel to any part of the country","t":"2026-08-25","u":"https://www.gov.uk/foreign-travel-advice/south-sudan"},"tr":{"n":"Security and travel notice for South Sudan","t":"30 March 2025","u":"https://www.mfa.gov.tr/guney-sudan-a-iliskin-seyahat-uyarisi-30-mart-2025.tr.mfa"},"ad":"South Sudan"},"729":{"a2":"SD","us":{"l":4,"t":"2026-05-15"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Do not travel to any part of the country except the Hala’ib Triangle and Bir Tawil","t":"2026-05-11","u":"https://www.gov.uk/foreign-travel-advice/sudan"},"tr":{"n":"Security and travel notice for Sudan","t":"8 May 2025","u":"https://www.mfa.gov.tr/sudan-a-yonelik-guvenlik-ve-seyahat-duyurusu-8-mayis-2025.tr.mfa"},"ad":"Sudan"},"740":{"a2":"SR","us":{"l":1,"t":"2026-09-08"},"ad":"Suriname"},"748":{"a2":"SZ","us":{"l":2,"t":"2026-07-10"},"ad":"Eswatini"},"752":{"a2":"SE","us":{"l":2,"t":"2026-05-18"},"ad":"Sweden"},"756":{"a2":"CH","us":{"l":1,"t":"2026-08-14"},"ad":"Switzerland"},"760":{"a2":"SY","us":{"l":4,"t":"2026-10-23"},"de":{"w":"tam","t":"2026-10-29"},"uk":{"s":"tam","n":"Do not travel to any part of the country","t":"2026-09-02","u":"https://www.gov.uk/foreign-travel-advice/syria"},"ad":"Syria"},"762":{"a2":"TJ","us":{"l":2,"t":"2026-09-04"},"ad":"Tajikistan"},"764":{"a2":"TH","us":{"l":1,"t":"2026-07-07"},"de":{"w":"kismi","t":"2026-10-26"},"ad":"Thailand"},"768":{"a2":"TG","us":{"l":2,"t":"2026-03-09"},"de":{"w":"kismi","t":"2026-11-18"},"ad":"Togo"},"776":{"a2":"TO","us":{"l":1,"t":"2024-12-02"},"ad":"Tonga"},"780":{"a2":"TT","us":{"l":2,"t":"2026-12-18"},"ad":"Trinidad & Tobago"},"784":{"a2":"AE","us":{"l":4,"t":"2027-01-01"},"uk":{"s":"zorunlu","n":"Avoid all but essential travel to the whole country","t":"2027-01-02","u":"https://www.gov.uk/foreign-travel-advice/united-arab-emirates"},"ad":"United Arab Emirates"},"788":{"a2":"TN","us":{"l":2,"t":"2026-05-21"},"ad":"Tunisia"},"792":{"a2":"TR","us":{"l":2,"t":"2026-06-09"},"uk":{"s":"kismi","n":"Do not travel within 10 km of the Syrian border","t":"2026-11-18","u":"https://www.gov.uk/foreign-travel-advice/turkey"},"ad":"Türkiye"},"795":{"a2":"TM","us":{"l":1,"t":"2026-08-21"},"ad":"Turkmenistan"},"798":{"a2":"TV","us":{"l":1,"t":"2024-12-02"},"ad":"Tuvalu"},"800":{"a2":"UG","us":{"l":4,"t":"2026-06-04"},"ad":"Uganda"},"804":{"a2":"UA","us":{"l":4,"t":"2026-08-28"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Do not travel to any part except some western areas; avoid all but essential travel to those areas","t":"2026-12-03","u":"https://www.gov.uk/foreign-travel-advice/ukraine"},"tr":{"n":"Security and travel notice for Ukraine","t":"24 February 2022","u":"https://www.mfa.gov.tr/ukrayna-da-yasayan-vatandaslarimiz-icin-duyuru.tr.mfa"},"ad":"Ukraine"},"807":{"a2":"MK","us":{"l":1,"t":"2026-09-10"},"ad":"North Macedonia"},"818":{"a2":"EG","us":{"l":2,"t":"2026-11-24"},"de":{"w":"kismi","t":"2026-11-09"},"uk":{"s":"kismi","n":"Do not travel within 20 km of the Libyan border or to North Sinai; avoid all but essential travel to some areas","t":"2026-10-27","u":"https://www.gov.uk/foreign-travel-advice/egypt"},"ad":"Egypt"},"826":{"a2":"GB","us":{"l":2,"t":"2026-09-09"},"ad":"United Kingdom"},"834":{"a2":"TZ","us":{"l":2,"t":"2026-10-16"},"ad":"Tanzania"},"840":{"a2":"US","tr":{"n":"Security and travel notice for the US","t":"28 January 2023","u":"https://www.mfa.gov.tr/abd-icin-seyahat-uyarisi-28-ocak-2023.tr.mfa"},"ad":"United States"},"854":{"a2":"BF","us":{"l":4,"t":"2026-05-04"},"de":{"w":"kismi","t":"2026-10-13"},"uk":{"s":"tam","n":"Do not travel to any part of the country","t":"2026-10-26","u":"https://www.gov.uk/foreign-travel-advice/burkina-faso"},"ad":"Burkina Faso"},"858":{"a2":"UY","us":{"l":2,"t":"2026-07-28"},"ad":"Uruguay"},"860":{"a2":"UZ","us":{"l":1,"t":"2026-01-26"},"ad":"Uzbekistan"},"862":{"a2":"VE","us":{"l":3,"t":"2026-06-27"},"de":{"w":"kismi","t":"2026-10-13"},"uk":{"s":"zorunlu","n":"Do not travel to Amazonas, Arco Minero or within 40 km of the Colombian, Brazilian and Guyanese borders; avoid all but essential travel to the rest of the country","t":"2026-11-18","u":"https://www.gov.uk/foreign-travel-advice/venezuela"},"ad":"Venezuela"},"882":{"a2":"WS","us":{"l":1,"t":"2026-07-07"},"ad":"Samoa"},"887":{"a2":"YE","us":{"l":4,"t":"2026-10-23"},"de":{"w":"tam","t":"2026-10-29"},"uk":{"s":"tam","n":"Do not travel to any part of the country","t":"2026-11-18","u":"https://www.gov.uk/foreign-travel-advice/yemen"},"tr":{"n":"Security and travel notice for Yemen","t":"14 February 2022","u":"https://www.mfa.gov.tr/yemen_e-iliskin-seyahat-uyarisi_14-02-2022.tr.mfa"},"ad":"Yemen"},"894":{"a2":"ZM","us":{"l":1,"t":"2023-07-31"},"ad":"Zambia"},"048":{"a2":"BH","us":{"l":4,"t":"2027-01-01"},"uk":{"s":"zorunlu","n":"Avoid all but essential travel to the whole country","t":"2027-01-02","u":"https://www.gov.uk/foreign-travel-advice/bahrain"},"ad":"Bahrain"},"064":{"a2":"BT","us":{"l":1,"t":"2026-09-04"},"ad":"Bhutan"},"076":{"a2":"BR","us":{"l":2,"t":"2026-08-31"},"ad":"Brazil"},"070":{"a2":"BA","us":{"l":2,"t":"2026-08-27"},"ad":"Bosnia & Herzegovina"},"008":{"a2":"AL","us":{"l":2,"t":"2026-08-26"},"ad":"Albania"},"012":{"a2":"DZ","us":{"l":2,"t":"2026-08-25"},"de":{"w":"kismi","t":"2026-10-13"},"ad":"Algeria"},"-99K":{"a2":"XK","us":{"l":2,"t":"2026-08-25"},"ad":"Kosovo"},"040":{"a2":"AT","us":{"l":1,"t":"2026-08-21"},"ad":"Austria"},"068":{"a2":"BO","us":{"l":2,"t":"2026-08-18"},"ad":"Bolivia"},"036":{"a2":"AU","us":{"l":1,"t":"2026-08-18"},"ad":"Australia"},"050":{"a2":"BD","us":{"l":2,"t":"2026-07-30"},"ad":"Bangladesh"},"044":{"a2":"BS","us":{"l":2,"t":"2026-07-28"},"ad":"Bahamas"},"056":{"a2":"BE","us":{"l":2,"t":"2026-07-23"},"ad":"Belgium"},"032":{"a2":"AR","us":{"l":1,"t":"2026-07-10"},"ad":"Argentina"},"072":{"a2":"BW","us":{"l":2,"t":"2026-06-17"},"ad":"Botswana"},"020":{"a2":"AD","us":{"l":1,"t":"2026-05-21"},"ad":"Andorra"},"028":{"a2":"AG","us":{"l":1,"t":"2026-12-02"},"ad":"Antigua & Barbuda"},"096":{"a2":"BN","us":{"l":1,"t":"2026-05-14"},"ad":"Brunei"},"031":{"a2":"AZ","us":{"l":3,"t":"2026-04-28"},"de":{"w":"kismi","t":"2026-10-15"},"ad":"Azerbaijan"},"052":{"a2":"BB","us":{"l":2,"t":"2026-12-11"},"ad":"Barbados"},"084":{"a2":"BZ","us":{"l":2,"t":"2026-03-12"},"ad":"Belize"},"024":{"a2":"AO","us":{"l":2,"t":"2026-03-05"},"ad":"Angola"},"004":{"a2":"AF","us":{"l":4,"t":"2026-11-24"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Do not travel to any part of the country","t":"2026-07-30","u":"https://www.gov.uk/foreign-travel-advice/afghanistan"},"ad":"Afghanistan"},"051":{"a2":"AM","us":{"l":2,"t":"2025-09-05"},"de":{"w":"kismi","t":"2026-10-13"},"ad":"Armenia"},"090":{"a2":"SB","us":{"l":2,"t":"2025-04-29"},"ad":"Solomon Islands"}};

const TICARET = {"100":{"a2":"BG","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"104":{"a2":"MM","yap":{"k":"hedefli","r":"EU · US · UK","n":"Targeted measures against the military government and its companies; the US listed commanders of an armed group on 19 November."}},"112":{"a2":"BY","yap":{"k":"genis","r":"EU · US · UK","n":"Sectoral measures parallel to the Russia regime; the EU widened mirror measures with its 21st package (July 2026)."}},"116":{"a2":"KH","abd":{"k":"10","v":"10%","n":"In the baseline rate group. On 25 November 2026 an overcapacity tariff of up to 18% (at most 25%) was proposed.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"124":{"a2":"CA","abd":{"k":"cok","v":"10% + 50% on listed goods","n":"USMCA goods exempt from the 10%; 50% on certain goods under Section 338 and some import bans since 29 September 2026.","u":"https://trumpinsight.com/trump-tariffs"}},"140":{"a2":"CF","yap":{"k":"hedefli","r":"UN · EU · US","n":"Arms embargo and targeted measures."}},"144":{"a2":"LK","abd":{"k":"10","v":"10%","n":"In the baseline rate group.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"152":{"a2":"CL","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"156":{"a2":"CN","abd":{"k":"cok","v":"12.5% + 7.5%–100","n":"The forced-labour tariff is added on top of the old Section 301 lists. On 23 December the trade truce was extended by six months to 10 July 2027 (no formal text published yet). A proposed overcapacity tariff raising the total to 20% (40% in the alternative) is still pending and not in force: comments close on 5 January, hearing on 25 January.","u":"https://businessupturn.com/trade-policy/china/us-china-truce-extended-july-2027-section-301-january-hearing/"}},"158":{"a2":"TW","abd":{"k":"10","v":"10% (total, capped)","n":"Ceiling including normal tariffs. On 25 November 2026 a 15% (up to 25%) overcapacity tariff including MFN was proposed; not in force.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"170":{"a2":"CO","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"180":{"a2":"CD","yap":{"k":"hedefli","r":"UN · EU · US","n":"Targeted measures against armed groups."}},"188":{"a2":"CR","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"191":{"a2":"HR","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"192":{"a2":"CU","yap":{"k":"kapsamli","r":"United States","n":"US embargo; fuel blockade and tightened rules in 2026. A new OFAC sectoral determination targeting manufacturing, technology, electronics and maritime sectors was issued on 5 November; food and medicine suppliers were excluded."}},"196":{"a2":"CY","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"203":{"a2":"CZ","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"208":{"a2":"DK","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"214":{"a2":"DO","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"218":{"a2":"EC","abd":{"k":"10","v":"10%","n":"Extra 10% on most products.","u":"https://ustariffrates.com/tariff-tracker"}},"222":{"a2":"SV","abd":{"k":"10","v":"10%","n":"In the baseline rate group; CAFTA-DR textiles and apparel exempt.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"233":{"a2":"EE","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"246":{"a2":"FI","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"250":{"a2":"FR","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"276":{"a2":"DE","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"300":{"a2":"GR","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"320":{"a2":"GT","abd":{"k":"10","v":"10%","n":"Extra 10% on most products.","u":"https://ustariffrates.com/tariff-tracker"}},"328":{"a2":"GY","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"332":{"a2":"HT","yap":{"k":"hedefli","r":"UN · US","n":"UN regime targeting gangs; extended for another year by resolution 2831 (2026)."}},"340":{"a2":"HN","abd":{"k":"10","v":"10%","n":"In the baseline rate group; CAFTA-DR textiles and apparel exempt.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"344":{"a2":"HK","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"348":{"a2":"HU","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"356":{"a2":"IN","abd":{"k":"10","v":"10%","n":"The extra 25% tariff added over Russian oil was removed on 7 February 2026. On 25 November 2026 an overcapacity tariff of up to 25% (at least 17%) was proposed; not in force.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"360":{"a2":"ID","abd":{"k":"10","v":"10%","n":"On 25 November 2026 an overcapacity tariff of up to 18% (at most 25%) was proposed; not in force.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"364":{"a2":"IR","yap":{"k":"kapsamli","r":"UN · EU · US · UK","n":"In 2026 the US made its Iran programme the strictest in its history; in November new listings were added for shadow banking networks, exchange houses and the oil sector."}},"368":{"a2":"IQ","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"372":{"a2":"IE","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"376":{"a2":"IL","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026). The US–Israel FTA gives no exemption from this tariff.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"380":{"a2":"IT","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"392":{"a2":"JP","abd":{"k":"125","v":"12.5% (total, capped)","n":"15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed; not in force.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"398":{"a2":"KZ","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"400":{"a2":"JO","abd":{"k":"10","v":"10%","n":"In the baseline rate group; textiles and apparel under the US–Jordan FTA exempt.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"408":{"a2":"KP","yap":{"k":"kapsamli","r":"UN · EU · US · UK","n":"Comprehensive trade and financial bans."}},"410":{"a2":"KR","abd":{"k":"125","v":"12.5% (total, capped)","n":"15% on cars and parts. On 25 November 2026 a 15% (up to 25%) overcapacity tariff including MFN was proposed; not in force.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"414":{"a2":"KW","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"428":{"a2":"LV","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"434":{"a2":"LY","yap":{"k":"hedefli","r":"UN · EU","n":"Arms embargo and targeted measures; on 24 November the UN listed a tanker over illicit oil exports."},"abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"440":{"a2":"LT","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"442":{"a2":"LU","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"458":{"a2":"MY","abd":{"k":"10","v":"10%","n":"In the baseline rate group. On 25 November 2026 an overcapacity tariff of up to 18% (at most 25%) was proposed.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"470":{"a2":"MT","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"484":{"a2":"MX","abd":{"k":"10","v":"10%","n":"Goods complying with USMCA rules exempt. No decision yet for Mexico in the overcapacity investigation.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"504":{"a2":"MA","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"512":{"a2":"OM","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"528":{"a2":"NL","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"554":{"a2":"NZ","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"558":{"a2":"NI","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"},"yap":{"k":"hedefli","r":"US · EU","n":"Targeted measures against government officials."}},"566":{"a2":"NG","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"578":{"a2":"NO","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026). No decision yet for Norway in the overcapacity investigation.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"586":{"a2":"PK","abd":{"k":"10","v":"10%","n":"In the baseline rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"604":{"a2":"PE","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"608":{"a2":"PH","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"616":{"a2":"PL","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"620":{"a2":"PT","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"634":{"a2":"QA","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"642":{"a2":"RO","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"643":{"a2":"RU","yap":{"k":"genis","r":"EU · US · UK","n":"Broad sectoral sanctions, export controls and an oil price cap. The EU adopted its 22nd package on 17 December: 163 new listings, a transaction ban on 64 banks and financial institutions and 735 shadow fleet vessels in total; economic sanctions were extended to the end of December 2029. On 12 November the UK added Slavneft, sanctioning all 10 major oil producers."},"abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"682":{"a2":"SA","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"702":{"a2":"SG","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026). On 25 November an overcapacity tariff of up to 20% (at least 10%) was proposed.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"703":{"a2":"SK","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"704":{"a2":"VN","abd":{"k":"125","v":"12.5%","n":"On 25 November 2026 an overcapacity tariff of up to 35% (at least 20%) was proposed; the existing Section 301 tariff is deducted. The decision date in the intellectual property investigation was extended to 28 February 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"705":{"a2":"SI","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"706":{"a2":"SO","yap":{"k":"hedefli","r":"UN · US","n":"Regime targeting al-Shabaab."}},"710":{"a2":"ZA","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"724":{"a2":"ES","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"728":{"a2":"SS","yap":{"k":"hedefli","r":"UN · EU · US","n":"Arms embargo and targeted measures."}},"729":{"a2":"SD","yap":{"k":"hedefli","r":"UN · EU · US · UK","n":"Darfur regime and measures against the warring parties."}},"752":{"a2":"SE","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"756":{"a2":"CH","abd":{"k":"125","v":"12.5% (total, capped)","n":"Ceiling including normal tariffs. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed; not in force.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"760":{"a2":"SY","yap":{"k":"hedefli","r":"EU · UK (partial)","n":"The US lifted comprehensive sanctions in 2025 and removed the country from the state sponsors of terrorism list on 24 August 2026; individual listings remain."}},"764":{"a2":"TH","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026). On 25 November an overcapacity tariff of up to 18% (at most 25%) was proposed.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"780":{"a2":"TT","abd":{"k":"10","v":"10%","n":"In the baseline rate group.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"784":{"a2":"AE","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"792":{"a2":"TR","abd":{"k":"125","v":"12.5%","n":"On top of MFN rates since 24 July 2026; excluding products on the exemption list. Section 232 tariffs of 50% on steel and aluminium and 25% on cars apply separately.","u":"https://www.bloomberght.com/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-3783673"}},"818":{"a2":"EG","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"826":{"a2":"GB","abd":{"k":"10","v":"10%","n":"Lower Section 232 rates on steel, aluminium and cars; 10% on polysilicon derivatives from 4 December.","u":"https://www.ghy.com/trade-compliance/us-section-232-polysilicon-tariff/"}},"858":{"a2":"UY","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"862":{"a2":"VE","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"},"yap":{"k":"hedefli","r":"US · EU","n":"After Maduro the US is easing oil, gas and mining through general licences; some blocking sanctions on the government remain."}},"887":{"a2":"YE","yap":{"k":"hedefli","r":"UN · US","n":"UN Houthi sanctions were extended for a year in November 2026."}},"040":{"a2":"AT","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"056":{"a2":"BE","abd":{"k":"10","v":"10% (total, capped)","n":"Capped at 10% in total including the normal tariff; 15% on cars and parts under Section 232. On 25 November 2026 a 15% (up to 20%) overcapacity tariff including MFN was proposed for the EU; not in force, comments until 5 January 2027.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"044":{"a2":"BS","abd":{"k":"125","v":"12.5%","n":"In the high rate group.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"076":{"a2":"BR","abd":{"k":"cok","v":"12.5% + 25%","n":"A Brazil-specific 25% Section 301 tariff since 22 July 2026 (with exclusions). On 30 November a switch to a per-kilogram duty on sugar and 10% on aircraft were proposed; comments until 30 December.","u":"https://htshero.com/tariff-updates/2026"}},"004":{"a2":"AF","yap":{"k":"hedefli","r":"UN · US","n":"UN regime targeting the Taliban government."}},"032":{"a2":"AR","abd":{"k":"10","v":"10%","n":"In the baseline rate group; country-specific product exemptions apply.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"050":{"a2":"BD","abd":{"k":"10","v":"10%","n":"In the baseline rate group. On 25 November 2026 an overcapacity tariff of up to 18% (at most 20%) was proposed.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"012":{"a2":"DZ","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"024":{"a2":"AO","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"036":{"a2":"AU","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"048":{"a2":"BH","abd":{"k":"125","v":"12.5%","n":"In the high rate group (since 24 July 2026).","u":"https://htshero.com/tariffs/section-301-forced-labor"}}};

const BOGAZLAR = [
 {
  "id": "hurmuz",
  "ad": "Strait of Hormuz",
  "kisa": "Hormuz",
  "lon": 56.4,
  "lat": 26.5,
  "d": "kapali",
  "dosya": "iran",
  "ozet": "After the US and Israel attacked Iran again on 2 January, Iranian Foreign Minister Araghchi said the strait was closed. The Revolutionary Guards banned tankers from berthing at oil terminals in the Gulf and the Sea of Oman, said they would target violators and claimed to have hit eight ships (unverified). Bloomberg reports that the US military has suspended security support for commercial ships; crossings appear to have halted. UKMTO said a tanker was hit by two projectiles 44 nautical miles northwest of Mina Al Fahal the same day; the crew are safe. QatarEnergy halted port operations at Ras Laffan and Mesaieed. Earlier developments: the US blockade of Iranian ports was in force, the strait was effectively closed to commercial ships and most crossings were made under US escort. UKMTO recorded at least 174 transits on 10–16 December, about 80% below pre-war levels. Fourteen incidents were reported in the area on 14–20 December. On 22–23 December three oil tankers were hit by drones off Basra; whether Iraq halted oil exports is disputed. US Central Command disabled the tanker Ken G in the Gulf of Oman. The Revolutionary Guards’ mine claims are unverified. The IMO recorded at least 150 verified ship incidents from the start of the war to 3 December. On 21 December the ADNOC tanker Bani Yas was hit 8 nautical miles north of Sohar (crew safe); ship-to-ship transfers have moved from Fujairah to off Sohar. Two incidents were reported in the Gulf of Oman on 24 December: according to UKMTO, an anchored tanker 22 nautical miles north of Sohar was hit by an unknown projectile, with multiple casualties; the same morning the Nicaragua-flagged tanker Al Tarf was involved in an incident off Shinas. India’s shipping minister said two Indian seafarers were missing and three injured; UKMTO first said the tanker had been hit, then said a tug attached to it was struck and the tanker’s crew were safe. Oman’s coast guard is still searching for the two missing seafarers from the Al Tarf. According to UKMTO, a tanker was hit by an unknown projectile 66 nautical miles northeast of Jubail, Saudi Arabia, on the night of 25 December; the fire was put out and the crew are safe. The same day the Revolutionary Guards claimed two tankers hit mines north of Ghanam Island, and Iran’s military claimed 14 vessels had struck mines in two days; US Treasury Secretary Bessent rejected this and said the strait is open to vessels not belonging to the Revolutionary Guards. None of the claims have been independently verified. According to Marisks, the container ship Charlotte Maersk, anchored 10 nautical miles east of Khor Fakkan, was hit by an unknown object (probably debris) on 22 December; the crew are safe and Maersk said the damage was superficial. The Revolutionary Guards claimed four more tankers hit mines on 25 December (unverified). UKMTO reported on 27 December that two more tankers were hit by unknown projectiles, one off Saudi Arabia and one while transiting Hormuz. According to UKMTO, two more tankers were hit on 28 December: a tanker leaving the strait was struck on its bridge and one crew member was injured (the location was given as 9 nautical miles east of Kumzar; another report from the same outlet says Khasab), and in the evening a tanker was hit 7 nautical miles north of Khasab, with the crew safe. A fire on the tanker hit off Khasab on 28 December was put out. On 29 December an inbound tanker was hit in the strait (crew safe); the same day a projectile exploded near the starboard side of a tanker 42 nautical miles south of Iraq’s Al Faw, with no damage reported. Gulf News counts 11 tanker incidents in December. Iran’s navy claimed four tankers hit mines in a prohibited area east of the strait overnight on 29–30 December, and the Revolutionary Guards claimed two more tankers exploded and caught fire on the morning of 30 December; no ships were named, the claims are unverified and the US rejects them. On 30 December the Panama-flagged YT Victory (as identified by analysts), anchored 5 nautical miles east of Fujairah with about 3,000 cars aboard, was hit by an unknown projectile and set on fire; a large hole was opened in its hull, and early reports said the crew were evacuated by helicopter. On the night of 31 December a tanker reported an explosion 9 nautical miles north of Sohar; no casualties were reported. EOS Risk Group says Iran hit 49 ships in December, the worst month of the war. India’s shipping minister Sonowal said the tanker hit off Sohar was the Liberia-flagged very large crude carrier Al Faya, with 13 Indian seafarers aboard, and that three crew, including two Indians, are missing; firefighting and search operations are under way. UKMTO said a projectile landed near another tanker about 10 nautical miles north of Sohar, with no damage. Iran’s navy claimed two more tankers hit mines and caught fire (unverified).",
  "rakam": [
   {
    "k": "Transits, 10–16 December (UKMTO)",
    "v": "174+"
   },
   {
    "k": "Versus pre-war level",
    "v": "~80% lower"
   },
   {
    "k": "Incidents in the area, 14–20 December",
    "v": "14"
   },
   {
    "k": "Blockade: ships turned back / disabled",
    "v": "175 / 8"
   },
   {
    "k": "Brent (31 December settlement)",
    "v": "$90.33"
   }
  ],
  "kaynak": [
   {
    "ad": "Shipping Telegraph: Hormuz and the tanker ban (2 January)",
    "u": "https://shippingtelegraph.com/shipping-reports/hormuz-closed-iran-bans-tanker-berthing-in-gulf-after-us-israeli-attacks/"
   },
   {
    "ad": "ROIC (citing Bloomberg): US suspends security support for ships (2 January)",
    "u": "https://www.roic.ai/news/hormuz-shipping-freezes-as-us-suspends-security-support-oil-surges-01-02-2027"
   },
   {
    "ad": "The Hawk/IANS: tanker hit in the Gulf of Oman (2 January)",
    "u": "https://www.thehawk.in/news/world/middle-east/tanker-hit-in-gulf-of-oman-after-renewed-us-israeli-strikes-on-iran"
   },
   {
    "ad": "Gulf News live: casualties and attacks in the Gulf (2 January)",
    "u": "https://gulfnews.com/uae/middle-east-war-us-drops-mother-of-all-bombs-on-iran-uae-issues-missile-warnings-1.500802959"
   },
   {
    "ad": "Anadolu/Express Tribune: three seafarers missing from Al Faya (1 January)",
    "u": "https://tribune.com.pk/story/2648403/2-indian-seafarers-missing-after-liberia-flagged-tanker-attacked-near-strait-of-hormuz"
   },
   {
    "ad": "Reuters/Arab News: two tanker incidents off Sohar (1 January)",
    "u": "https://www.arabnews.com/middle-east/two-tanker-incidents-reported-off-omans-sohar-ukmto-says-3018516"
   },
   {
    "ad": "Gulf News: explosion near a tanker off Sohar (31 December)",
    "u": "https://gulfnews.com/world/gulf/oman/tanker-reports-explosion-off-oman-as-uk-issues-maritime-warning-near-strait-of-hormuz-1.500802186"
   },
   {
    "ad": "The Defense Post: vehicle carrier ablaze off Fujairah (30 December)",
    "u": "https://thedefensepost.com/2026/12/31/projectile-vehicle-carrier-fujairah/"
   },
   {
    "ad": "The Defense Post: Iran’s new mine claims (30 December)",
    "u": "https://thedefensepost.com/2026/12/30/iran-hormuz-tankers-mines/"
   },
   {
    "ad": "Gulf News: another tanker hit in Hormuz (29 December)",
    "u": "https://gulfnews.com/business/energy/another-tanker-hit-in-hormuz-ukmto-issues-fresh-warning-as-gulf-shipping-risks-mount-1.500800033"
   },
   {
    "ad": "Reuters/KFGO: tanker attacks off Iraq and in Hormuz (29 December)",
    "u": "https://kfgo.com/2026/12/29/tanker-attacked-off-iraq-another-in-hormuz-ukmto-says/"
   },
   {
    "ad": "TAFS: two tankers hit in Hormuz in one day (28 December)",
    "u": "https://tafs.uz/en/2026/12/29/tankers-in-the-strait-of-hormuz-two-hits-by-unidentified-projectiles-in-one-day"
   },
   {
    "ad": "Khaleej Times: two tankers hit on 27 December",
    "u": "https://www.khaleejtimes.com/world/mena/us-israel-iran-saudi-arabia-yemen-war-live-updates-december-27-2026"
   },
   {
    "ad": "Riviera: Maersk ship hit, tanker crew killed at Jazan, US disables Ken G (20–22 December)",
    "u": "https://www.rivieramm.com/news-content-hub/maersk-box-ship-reportedly-hit-tanker-crew-killed-and-injured-us-strikes-bulker-90962"
   },
   {
    "ad": "Gulf News live blog: tanker off Jubail, mine claims and US statements (25 December)",
    "u": "https://gulfnews.com/uae/middle-east-war-trump-claims-us-controls-irans-oil-and-hormuz-as-tehran-says-three-us-drones-downed-1.500795685"
   },
   {
    "ad": "IBTimes Singapore (UKMTO): two tanker incidents off Oman (24 December)",
    "u": "https://www.ibtimes.sg/oman-tanker-attacks-multiple-casualties-reported-gulf-shipping-crisis-escalates-98022"
   },
   {
    "ad": "Seatrade Maritime: ADNOC tanker struck off Sohar (22 December)",
    "u": "https://seatrade-maritime.com/security/andoc-tanker-attacked-off-sohar"
   },
   {
    "ad": "Straits.live: daily brief (23 December)",
    "u": "https://straits.live/briefs/2026-12-23"
   },
   {
    "ad": "Al Jazeera: three tankers attacked near Basra (23 December)",
    "u": "https://www.aljazeera.com/news/2026/12/23/drone-attacks-target-three-oil-tankers-near-basra-iraq-halts-oil-exports"
   },
   {
    "ad": "Zona Militar: Ken G and blockade figures (22 December)",
    "u": "https://www.zona-militar.com/en/2026/12/22/centcom-disables-ken-g-gulf-oman"
   },
   {
    "ad": "Palaemon: maritime security report (14–20 December)",
    "u": "https://palaemonmaritime.com/post/maritime-security-report-14th-20th-december-2026"
   },
   {
    "ad": "Global Oil Shock: Brent (23 December)",
    "u": "https://globaloilshock.com/en/news/brent-crude-price-trump-iran-tankers-basra-23-december-2026/"
   },
   {
    "ad": "Al Jazeera: IMO data (4 December)",
    "u": "https://www.aljazeera.com/news/2026/12/4/why-are-attacks-intensifying-in-the-strait-of-hormuz-and-whats-next"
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
  "ozet": "The Houthi–Saudi war continues. A tanker was hit north-east of Djibouti on 16 December and an LPG tanker at Ras Isa on 19 December; an attack on the terminal at Jazan killed one person on 20 December. On 24 December the Houthis claimed hits on energy sites, while Saudi Arabia said it shot down a missile and drones. Even so, 1,380 ships crossed Bab al-Mandab in November, the highest monthly count since December 2023. The EU’s Operation Aspides runs until the end of February 2027. UKMTO reported on 30 December that a tanker moored at Aramco’s Jazan refinery was hit by a projectile.",
  "rakam": [
   {
    "k": "Bab al-Mandab transits, November (Lloyd’s List)",
    "v": "1,380"
   },
   {
    "k": "Killed in the Jazan terminal attack (20 December)",
    "v": "1"
   },
   {
    "k": "War risk premium (Yanbu / southern Red Sea, 26 November)",
    "v": "3% / 7%"
   }
  ],
  "kaynak": [
   {
    "ad": "The Defense Post: tanker hit at Jazan (30 December)",
    "u": "https://thedefensepost.com/2026/12/31/projectile-vehicle-carrier-fujairah/"
   },
   {
    "ad": "Al Jazeera: Houthi attacks and Saudi defences (24 December)",
    "u": "https://www.aljazeera.com/news/2026/12/24/saudi-forces-down-missile-drones-as-houthis-claim-hits-on-energy-sites"
   },
   {
    "ad": "Palaemon: maritime security report (14–20 December)",
    "u": "https://palaemonmaritime.com/post/maritime-security-report-14th-20th-december-2026"
   },
   {
    "ad": "Al Jazeera (Lloyd’s List): how ships are getting through Bab al-Mandab (5 December)",
    "u": "https://www.aljazeera.com/news/2026/12/5/how-are-ships-getting-through-bab-al-mandeb-despite-houthi-threat"
   },
   {
    "ad": "Lloyd’s List Intelligence, Red Sea Brief 26 November",
    "u": "https://www.lloydslistintelligence.com/resources/blog/red-sea-brief---26-november-2026"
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
  "ozet": "The recovery is accelerating: 726 ships transited on 1–15 December (531 in the same period last year, +36.7%). Revenue rose 100.5% to $373 million and net tonnage 96.6% to 45.6 million tonnes. HMM and Yang Ming plan to return to Suez in April–May 2027. Returns depend on security in the Red Sea.",
  "rakam": [
   {
    "k": "Transits, 1–15 December",
    "v": "726 (531 a year earlier)"
   },
   {
    "k": "Revenue, 1–15 December",
    "v": "$373m (+100.5%)"
   },
   {
    "k": "Net tonnage, 1–15 December",
    "v": "45.6m t (+96.6%)"
   },
   {
    "k": "November transits",
    "v": "1,550"
   }
  ],
  "kaynak": [
   {
    "ad": "Container News: revenue doubles in first half of December",
    "u": "https://container-news.com/suez-canal-revenues-double-as-vessel-traffic-surges-in-first-half-of-december/"
   },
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
  "ozet": "On 18 December three commercial ships were hit by drones in Romanian waters; the Panama-flagged tanker Oris Sofi caught fire 11 km south of Sulina. Romania’s president blamed Russian drones sent from Crimea, which Moscow denies. A bulk carrier hit off Sinop on 14 December ran aground off Trabzon on 16 December; its 21 crew were safe. Russia claimed to have hit seven cargo ships near Odesa on 13–14 December; the claims are unverified. The UN Security Council heard on 23 November that there had been over 300 attacks and at least 40 deaths in the Black Sea in 2026 and that grain ships passing the Straits were down 63%.",
  "rakam": [
   {
    "k": "Ships hit in Romanian waters (18 December)",
    "v": "3"
   },
   {
    "k": "Ship attacks in the Black Sea in 2026 (UN/WFP, November)",
    "v": "300+"
   },
   {
    "k": "Grain ships passing the Straits (mid-October, year on year)",
    "v": "−63%"
   },
   {
    "k": "Hull war premium on some voyages",
    "v": "Up to 20%"
   }
  ],
  "kaynak": [
   {
    "ad": "Irish Examiner: ships in Romanian waters (21 December)",
    "u": "https://www.irishexaminer.com/world/arid-41952874.html"
   },
   {
    "ad": "Palaemon: maritime security report (14–20 December)",
    "u": "https://palaemonmaritime.com/post/maritime-security-report-14th-20th-december-2026"
   },
   {
    "ad": "SAFETY4SEA: Russia’s cargo ship claims (December)",
    "u": "https://safety4sea.com/russia-claims-fresh-strikes-on-cargo-vessels-in-black-sea/"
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
  "ozet": "The Kerch Bridge was hit twice more within three days up to 20 December and rail traffic was suspended; limited three-car commuter trains have run since 21 December. The road span of about 6,000 tonnes that collapsed on 17 November blocks the only shipping channel into the Sea of Azov. Ukraine’s defence minister expects clearance to take months. No report was found that the channel has reopened.",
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
    "ad": "Critical Threats: Ukraine assessment (22 December)",
    "u": "https://www.criticalthreats.org/analysis/russian-offensive-campaign-assessment-december-22-2026"
   },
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
  "ozet": "The maximum draft in the Neopanamax locks falls from 50 to 49 feet (14.94 m) on 27 December. November 2026 was the driest November on record; Gatun Lake stood at about 86.3 feet on 2 December. The 34 daily booking slots are kept through December and may fall to 32 in January–February. The draft could be cut to as low as 44 feet by the end of the dry season. El Niño brings a risk of new restrictions in 2027.",
  "rakam": [
   {
    "k": "Neopanamax maximum draft (from 27 December)",
    "v": "49 ft / 14.94 m"
   },
   {
    "k": "Gatun Lake level (2 December)",
    "v": "~86.3 ft"
   },
   {
    "k": "Daily booking slots (December)",
    "v": "34"
   },
   {
    "k": "Possible slots in January–February",
    "v": "32"
   }
  ],
  "kaynak": [
   {
    "ad": "Latin Times: draft and daily transit limits (December)",
    "u": "https://www.latintimes.com/panama-canal-draft-limit-daily-crossings-water-shortage-602761"
   },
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
  "ozet": "Passage is open. On 24 December China launched its second “special maritime law enforcement operation” east of Taiwan since June, with a coast guard ship escorting three government vessels. Taiwan says the ships did not enter restricted waters; Taipei sent two ships and three patrol boats to monitor them. The defence ministry detected 23 aircraft sorties, six warships and five official ships in the period to the morning of 24 December.",
  "rakam": [
   {
    "k": "Chinese aircraft sorties / warships (morning of 24 December)",
    "v": "23 / 6"
   },
   {
    "k": "Sorties crossing the median line",
    "v": "19"
   },
   {
    "k": "ADIZ incursions in November (AEI)",
    "v": "203"
   }
  ],
  "kaynak": [
   {
    "ad": "Focus Taiwan: coast guard statement (24 December)",
    "u": "https://focustaiwan.tw/politics/202612240009"
   },
   {
    "ad": "The Tribune (ANI): 23 sorties (24 December)",
    "u": "https://www.tribuneindia.com/news/adiz-violations/taiwan-detects-23-pla-sorties-6-chinese-naval-vessels-around-island"
   },
   {
    "ad": "Crisis file: the Taiwan Strait",
    "ic": "tayvan"
   },
   {
    "ad": "AEI: China & Taiwan Update (1 December)",
    "u": "https://www.aei.org/commentary/china-taiwan-update-december-1-2026/"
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
   "t": "2 January 2027"
  },
  {
   "ad": "German Federal Foreign Office (Auswärtiges Amt)",
   "d": "Travel warning (full / partial) · official open data",
   "u": "https://www.auswaertiges-amt.de/opendata/travelwarning",
   "t": "12 December 2026"
  },
  {
   "ad": "UK Foreign Office (FCDO)",
   "d": "“Advise against all travel” / “all but essential travel” · GOV.UK country pages",
   "u": "https://www.gov.uk/foreign-travel-advice",
   "t": "28 December 2026"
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
