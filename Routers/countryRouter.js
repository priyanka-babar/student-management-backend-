const express = require("express");
const router = express.Router();

const countryData = [
  {
    id: 1,
    name: "India",
    states: [
      { name: "Maharashtra", cities: ["Mumbai", "Pune", "Nagpur", "Nashik", "Kolhapur", "Solapur", "Satara", "Latur", "Jalgaon", "Aurangabad"] },
      { name: "Gujarat", cities: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Junagadh", "Anand", "Vapi", "Navsari", "Morbi"] },
      { name: "Punjab", cities: ["Amritsar", "Ludhiana", "Jalandhar", "Patiala", "Bathinda", "Hoshiarpur", "Mohali", "Barnala", "Moga", "Pathankot"] },
      { name: "Karnataka", cities: ["Bengaluru", "Mysore", "Mangalore", "Hubli", "Belgaum", "Bijapur", "Tumkur", "Udupi", "Karwar", "Shivamogga"] },
      { name: "Tamil Nadu", cities: ["Chennai", "Coimbatore", "Madurai", "Trichy", "Salem", "Erode", "Vellore", "Tirunelveli", "Tanjore", "Karur"] },
      { name: "Kerala", cities: ["Kochi", "Trivandrum", "Kozhikode", "Thrissur", "Kannur", "Alappuzha", "Kollam", "Palakkad", "Kottayam", "Wayanad"] },
      { name: "Rajasthan", cities: ["Jaipur", "Udaipur", "Jodhpur", "Kota", "Ajmer", "Alwar", "Bikaner", "Chittorgarh", "Pali", "Bharatpur"] },
      { name: "Uttar Pradesh", cities: ["Lucknow", "Kanpur", "Agra", "Varanasi", "Prayagraj", "Mathura", "Jhansi", "Ghaziabad", "Noida", "Bareilly"] },
      { name: "Bihar", cities: ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Ara", "Purnia", "Darbhanga", "Begusarai", "Sitamarhi", "Munger"] },
      { name: "West Bengal", cities: ["Kolkata", "Howrah", "Durgapur", "Asansol", "Siliguri", "Kharagpur", "Haldia", "Malda", "Behrampore", "Jalpaiguri"] }
    ]
  },

  {
    id: 2,
    name: "USA",
    states: [
      { name: "California", cities: ["Los Angeles", "San Diego", "San Jose", "San Francisco", "Fresno", "Oakland", "Bakersfield", "Anaheim", "Irvine", "Pasadena"] },
      { name: "Texas", cities: ["Houston", "Dallas", "Austin", "San Antonio", "El Paso", "Fort Worth", "Arlington", "Plano", "Lubbock", "Amarillo"] },
      { name: "Florida", cities: ["Miami", "Orlando", "Tampa", "Jacksonville", "Tallahassee", "Sarasota", "Ocala", "Lakeland", "Gainesville", "Fort Myers"] },
      { name: "New York", cities: ["New York City", "Buffalo", "Rochester", "Albany", "Syracuse", "Yonkers", "Utica", "Binghamton", "Ithaca", "White Plains"] },
      { name: "Washington", cities: ["Seattle", "Spokane", "Tacoma", "Bellevue", "Bellingham", "Olympia", "Yakima", "Kent", "Renton", "Redmond"] },
      { name: "Nevada", cities: ["Las Vegas", "Reno", "Henderson", "Carson City", "Sparks", "Elko", "Boulder City", "Mesquite", "Fallon", "Winnemucca"] },
      { name: "Georgia", cities: ["Atlanta", "Savannah", "Augusta", "Athens", "Macon", "Columbus", "Albany", "Rome", "Valdosta", "Norcross"] },
      { name: "Ohio", cities: ["Columbus", "Cleveland", "Cincinnati", "Toledo", "Akron", "Dayton", "Canton", "Lorain", "Youngstown", "Hamilton"] },
      { name: "Arizona", cities: ["Phoenix", "Tucson", "Mesa", "Chandler", "Gilbert", "Glendale", "Scottsdale", "Tempe", "Yuma", "Flagstaff"] },
      { name: "Illinois", cities: ["Chicago", "Aurora", "Naperville", "Peoria", "Rockford", "Springfield", "Joliet", "Elgin", "Decatur", "Waukegan"] }
    ]
  },

  {
    id: 3,
    name: "Australia",
    states: [
      { name: "New South Wales", cities: ["Sydney", "Newcastle", "Wollongong", "Albury", "Dubbo", "Tamworth", "Wagga Wagga", "Bathurst", "Orange", "Coffs Harbour"] },
      { name: "Victoria", cities: ["Melbourne", "Geelong", "Ballarat", "Bendigo", "Shepparton", "Warrnambool", "Traralgon", "Mildura", "Wangaratta", "Horsham"] },
      { name: "Queensland", cities: ["Brisbane", "Gold Coast", "Cairns", "Townsville", "Ipswich", "Toowoomba", "Mackay", "Rockhampton", "Bundaberg", "Gladstone"] },
      { name: "Tasmania", cities: ["Hobart", "Launceston", "Devonport", "Burnie", "Ulverstone", "Glenorchy", "Kingston", "New Norfolk", "Huonville", "Sorell"] },
      { name: "South Australia", cities: ["Adelaide", "Mount Gambier", "Gawler", "Whyalla", "Port Pirie", "Port Augusta", "Victor Harbor", "Murray Bridge", "Ceduna", "Renmark"] },
      { name: "Western Australia", cities: ["Perth", "Fremantle", "Bunbury", "Broome", "Geraldton", "Albany", "Kalgoorlie", "Karratha", "Mandurah", "Port Hedland"] },
      { name: "Northern Territory", cities: ["Darwin", "Palmerston", "Alice Springs", "Katherine", "Tennant Creek", "Nhulunbuy", "Elliott", "Yulara", "Batchelor", "Mataranka"] },
      { name: "Canberra", cities: ["Canberra City", "Belconnen", "Woden", "Gungahlin", "Tuggeranong", "Narrabundah", "Kingston", "Manuka", "Fyshwick", "Braddon"] },
      { name: "Gold Coast Region", cities: ["Southport", "Robina", "Coolangatta", "Burleigh Heads", "Broadbeach", "Nerang", "Ashmore", "Helensvale", "Oxenford", "Labrador"] },
      { name: "Sunshine Coast Region", cities: ["Caloundra", "Maroochydore", "Noosa", "Mooloolaba", "Nambour", "Buderim", "Coolum", "Pelican Waters", "Mudjimba", "Woombye"] }
    ]
  },

  {
    id: 4,
    name: "Canada",
    states: [
      { name: "Ontario", cities: ["Toronto", "Ottawa", "Hamilton", "London", "Kingston", "Windsor", "Thunder Bay", "Sudbury", "Barrie", "Kitchener"] },
      { name: "Quebec", cities: ["Montreal", "Quebec City", "Laval", "Gatineau", "Longueuil", "Sherbrooke", "Saguenay", "Trois-Rivières", "Terrebonne", "Lévis"] },
      { name: "British Columbia", cities: ["Vancouver", "Victoria", "Kelowna", "Abbotsford", "Kamloops", "Nanaimo", "Surrey", "Richmond", "Burnaby", "Langley"] },
      { name: "Alberta", cities: ["Calgary", "Edmonton", "Red Deer", "Lethbridge", "Grande Prairie", "Medicine Hat", "Fort McMurray", "St. Albert", "Airdrie", "Leduc"] },
      { name: "Manitoba", cities: ["Winnipeg", "Brandon", "Steinbach", "Thompson", "Portage la Prairie", "Selkirk", "Morden", "Dauphin", "Winkler", "Carman"] },
      { name: "Saskatchewan", cities: ["Saskatoon", "Regina", "Prince Albert", "Moose Jaw", "Swift Current", "Yorkton", "North Battleford", "Estevan", "Weyburn", "Melfort"] },
      { name: "Nova Scotia", cities: ["Halifax", "Sydney", "Truro", "New Glasgow", "Dartmouth", "Yarmouth", "Bridgewater", "New Minas", "Wolfville", "Kentville"] },
      { name: "New Brunswick", cities: ["Fredericton", "Moncton", "Saint John", "Bathurst", "Miramichi", "Campbellton", "Edmundston", "Sackville", "Caraquet", "Shippagan"] },
      { name: "Prince Edward Island", cities: ["Charlottetown", "Summerside", "Cornwall", "Souris", "Montague", "Borden-Carleton", "Georgetown", "Kingsboro", "Uigg", "Crapaud"] },
      { name: "Newfoundland and Labrador", cities: ["St. John's", "Corner Brook", "Gander", "Grand Falls-Windsor", "Happy Valley-Goose Bay", "Stephenville", "Bonavista", "Clarenville", "Glovertown", "Carbonear"] }
    ]
  },

  {
    id: 5,
    name: "UK",
    states: [
      { name: "England", cities: ["London", "Manchester", "Birmingham", "Liverpool", "Leeds", "Sheffield", "Bristol", "Newcastle", "Nottingham", "Leicester"] },
      { name: "Scotland", cities: ["Edinburgh", "Glasgow", "Aberdeen", "Dundee", "Inverness", "Stirling", "Perth", "Dumfries", "Kilmarnock", "Paisley"] },
      { name: "Wales", cities: ["Cardiff", "Swansea", "Newport", "Bangor", "St Asaph", "Llanelli", "Wrexham", "Neath", "Bridgend", "Aberystwyth"] },
      { name: "Northern Ireland", cities: ["Belfast", "Derry", "Lisburn", "Newry", "Armagh", "Banbridge", "Craigavon", "Lurgan", "Coleraine", "Antrim"] },
      { name: "Yorkshire", cities: ["Leeds", "Sheffield", "Bradford", "Hull", "Wakefield", "York", "Huddersfield", "Halifax", "Ripon", "Doncaster"] },
      { name: "Lancashire", cities: ["Lancaster", "Blackpool", "Preston", "Burnley", "Accrington", "Chorley", "Clitheroe", "Pendle", "Rossendale", "Fylde"] },
      { name: "Cheshire", cities: ["Chester", "Crewe", "Macclesfield", "Birkenhead", "Stockport", "Runcorn", "Widnes", "Winsford", "Northwich", "Ellesmere Port"] },
      { name: "Surrey", cities: ["Guildford", "Woking", "Farnham", "Epsom", "Reigate", "Camberley", "Dorking", "Godalming", "Leatherhead", "Addlestone"] },
      { name: "Kent", cities: ["Maidstone", "Canterbury", "Dartford", "Tonbridge", "Dover", "Ashford", "Folkestone", "Sevenoaks", "Tunbridge Wells", "Gravesend"] },
      { name: "Cornwall", cities: ["Truro", "Falmouth", "Penzance", "St Ives", "Redruth", "Helston", "Newquay", "Bodmin", "Padstow", "Launceston"] }
    ]
  },

  {
    id: 6,
    name: "Japan",
    states: [
      { name: "Tokyo", cities: ["Shinjuku", "Shibuya", "Akihabara", "Ginza", "Roppongi", "Asakusa", "Ueno", "Ikebukuro", "Odaiba", "Harajuku"] },
      { name: "Osaka", cities: ["Umeda", "Namba", "Shinsaibashi", "Tennoji", "Sakai", "Higashi Osaka", "Takaishi", "Fujiidera", "Suita", "Higashiosaka"] },
      { name: "Kyoto", cities: ["Gion", "Arashiyama", "Fushimi", "Higashiyama", "Nijo", "Sakyo", "Kamigyo", "Minami", "Nakagyo", "Ukyo"] },
      { name: "Hokkaido", cities: ["Sapporo", "Hakodate", "Asahikawa", "Otaru", "Obihiro", "Kushiro", "Kaguraoka", "Furano", "Rumoi", "Nemuro"] },
      { name: "Osaka Prefecture", cities: ["Sakai", "Higashi Osaka", "Takatsuki", "Kadoma", "Moriguchi", "Ibaraki", "Minoh", "Higashiyodogawa", "Toyonaka", "Suita"] },
      { name: "Aichi", cities: ["Nagoya", "Toyota", "Okazaki", "Ichinomiya", "Kasugai", "Anjo", "Toyota-shi", "Tokoname", "Chiryuu", "Inazawa"] },
      { name: "Fukuoka", cities: ["Fukuoka City", "Kitakyushu", "Kurume", "Omuta", "Tagawa", "Iizuka", "Miyama", "Buzen", "Itoshima", "Munakata"] },
      { name: "Kanagawa", cities: ["Yokohama", "Kawasaki", "Sagamihara", "Fujisawa", "Odawara", "Yamato", "Atsugi", "Zama", "Hadano", "Chigasaki"] },
      { name: "Hiroshima", cities: ["Hiroshima City", "Fukuyama", "Kure", "Higashihiroshima", "Mihara", "Onomichi", "Shobara", "Takehara", "Kaita", "Fuchu"] },
      { name: "Shizuoka", cities: ["Shizuoka City", "Hamamatsu", "Fuji", "Numazu", "Izu", "Fujinomiya", "Atami", "Kakegawa", "Yaizu", "Fujieda"] }
    ]
  },

  {
    id: 7,
    name: "UAE",
    states: [
      { name: "Dubai", cities: ["Dubai City", "Jumeirah", "Deira", "Bur Dubai", "Al Quoz", "Business Bay", "Marina", "JBR", "Al Barsha", "Downtown"] },
      { name: "Abu Dhabi", cities: ["Abu Dhabi City", "Al Ain", "Mussafah", "Khalifa City", "Masdar City", "Al Shamkha", "Al Raha", "Mohammed Bin Zayed", "Reem Island", "Saadiyat Island"] },
      { name: "Sharjah", cities: ["Sharjah City", "Al Majaz", "Al Khan", "Al Nahda", "Al Qasba", "Muwaileh", "Al Taawun", "Al Yarmook", "Industrial Area", "Al Juraina"] },
      { name: "Ajman", cities: ["Ajman City", "Ajman Corniche", "Al Rashidiya", "Al Nuaimiya", "Al Jurf", "Al Mowaihat", "Al Rumaila", "Al Hamidiya", "Al Rashidiya 2", "Al Jazi"] },
      { name: "Ras Al Khaimah", cities: ["Ras Al Khaimah City", "Al Nakheel", "Al Jazirah", "Al Hamra", "Al Dhait", "Al Nakheel 2", "Al Rams", "Al Khatt", "Al Jazeera", "Al Nakheel 3"] },
      { name: "Fujairah", cities: ["Fujairah City", "Dibba", "Khor Fakkan", "Masafi", "Bidiyah", "Dibba Al-Fujairah", "Madhab", "Al Aqah", "Sakamkam", "Madam"] },
      { name: "Umm Al Quwain", cities: ["Umm Al Quwain City", "Falaj Al Mualla", "Al Salamah", "Al Raas", "Al Shawkah", "Al Khadrah", "Al Juraina", "Al Rifa", "Al Kharijah", "Al Dhaid"] },
      { name: "Sharjah Desert", cities: ["City 1", "City 2", "City 3", "City 4", "City 5", "City 6", "City 7", "City 8", "City 9", "City 10"] },
      { name: "Abu Dhabi Desert", cities: ["City 1", "City 2", "City 3", "City 4", "City 5", "City 6", "City 7", "City 8", "City 9", "City 10"] },
      { name: "Dubai Desert", cities: ["City 1", "City 2", "City 3", "City 4", "City 5", "City 6", "City 7", "City 8", "City 9", "City 10"] }
    ]
  },

  {
    id: 8,
    name: "Germany",
    states: [
      { name: "Bavaria", cities: ["Munich", "Nuremberg", "Augsburg", "Regensburg", "Würzburg", "Ingolstadt", "Fürth", "Erlangen", "Bayreuth", "Landshut"] },
      { name: "Berlin", cities: ["Berlin City", "Charlottenburg", "Kreuzberg", "Prenzlauer Berg", "Friedrichshain", "Neukölln", "Mitte", "Tempelhof", "Spandau", "Pankow"] },
      { name: "Hamburg", cities: ["Hamburg City", "Altona", "Harburg", "Eimsbüttel", "Wandsbek", "Bergedorf", "Hamburg-Nord", "Wilstorf", "Billstedt", "Sasel"] },
      { name: "Baden-Württemberg", cities: ["Stuttgart", "Heidelberg", "Mannheim", "Freiburg", "Karlsruhe", "Ulm", "Tübingen", "Heilbronn", "Filderstadt", "Sindelfingen"] },
      { name: "Hesse", cities: ["Frankfurt", "Wiesbaden", "Darmstadt", "Kassel", "Marburg", "Offenbach", "Hanau", "Giessen", "Fulda", "Rüsselsheim"] },
      { name: "Saxony", cities: ["Dresden", "Leipzig", "Chemnitz", "Zwickau", "Plauen", "Görlitz", "Freiberg", "Meissen", "Bautzen", "Radebeul"] },
      { name: "Lower Saxony", cities: ["Hanover", "Braunschweig", "Osnabrück", "Göttingen", "Hildesheim", "Oldenburg", "Wolfsburg", "Celle", "Lüneburg", "Delmenhorst"] },
      { name: "Schleswig-Holstein", cities: ["Kiel", "Lübeck", "Flensburg", "Neumünster", "Norderstedt", "Pinneberg", "Elmshorn", "Itzehoe", "Wedel", "Ahrensburg"] },
      { name: "Rhineland-Palatinate", cities: ["Mainz", "Ludwigshafen", "Koblenz", "Trier", "Kaiserslautern", "Neuwied", "Worms", "Speyer", "Frankenthal", "Bad Kreuznach"] },
      { name: "Saarland", cities: ["Saarbrücken", "Neunkirchen", "Homburg", "Völklingen", "St. Ingbert", "Homburg 2", "Merzig", "Sankt Wendel", "Blieskastel", "Lebach"] }
    ]
  },

  {
    id: 9,
    name: "France",
    states: [
      { name: "Île-de-France", cities: ["Paris", "Boulogne-Billancourt", "Saint-Denis", "Argenteuil", "Montreuil", "Nanterre", "Versailles", "Courbevoie", "Créteil", "Vitry-sur-Seine"] },
      { name: "Provence-Alpes-Côte d'Azur", cities: ["Marseille", "Nice", "Toulon", "Aix-en-Provence", "Avignon", "Cannes", "Grasse", "Digne-les-Bains", "Arles", "Gap"] },
      { name: "Auvergne-Rhône-Alpes", cities: ["Lyon", "Grenoble", "Saint-Étienne", "Clermont-Ferrand", "Annecy", "Chambéry", "Valence", "Villeurbanne", "Roanne", "Vienne"] },
      { name: "Nouvelle-Aquitaine", cities: ["Bordeaux", "Limoges", "Poitiers", "La Rochelle", "Périgueux", "Bayonne", "Pau", "Niort", "Angoulême", "Brive-la-Gaillarde"] },
      { name: "Occitanie", cities: ["Toulouse", "Montpellier", "Nîmes", "Perpignan", "Albi", "Carcassonne", "Narbonne", "Montauban", "Cahors", "Tarbes"] },
      { name: "Brittany", cities: ["Rennes", "Brest", "Quimper", "Saint-Malo", "Vannes", "Lorient", "Saint-Brieuc", "Fougères", "Lannion", "Morlaix"] },
      { name: "Hauts-de-France", cities: ["Lille", "Amiens", "Roubaix", "Tourcoing", "Dunkerque", "Calais", "Boulogne-sur-Mer", "Arras", "Beauvais", "Valenciennes"] },
      { name: "Grand Est", cities: ["Strasbourg", "Reims", "Metz", "Mulhouse", "Nancy", "Troyes", "Epinal", "Colmar", "Thionville", "Châlons-en-Champagne"] },
      { name: "Normandy", cities: ["Caen", "Rouen", "Le Havre", "Cherbourg", "Évreux", "Alençon", "Lisieux", "Avranches", "Fécamp", "Saint-Lô"] },
      { name: "Centre-Val de Loire", cities: ["Orléans", "Tours", "Blois", "Chartres", "Bourges", "Châteauroux", "Vierzon", "Montargis", "Château-Renault", "Vendôme"] }
    ]
  },

  {
    id: 10,
    name: "Brazil",
    states: [
      { name: "São Paulo", cities: ["São Paulo", "Campinas", "Santos", "São Bernardo", "Ribeirão Preto", "Sorocaba", "São José dos Campos", "Franca", "Piracicaba", "Bauru"] },
      { name: "Rio de Janeiro", cities: ["Rio de Janeiro", "Niterói", "Petrópolis", "Nova Iguaçu", "Duque de Caxias", "São Gonçalo", "Angra dos Reis", "Belford Roxo", "Volta Redonda", "Campos"] },
      { name: "Minas Gerais", cities: ["Belo Horizonte", "Uberlândia", "Contagem", "Juiz de Fora", "Montes Claros", "Betim", "Governador Valadares", "Ipatinga", "Divinópolis", "Sete Lagoas"] },
      { name: "Bahia", cities: ["Salvador", "Feira de Santana", "Vitória da Conquista", "Camaçari", "Ilhéus", "Jequié", "Alagoinhas", "Porto Seguro", "Teixeira de Freitas", "Juazeiro"] },
      { name: "Paraná", cities: ["Curitiba", "Londrina", "Maringá", "Ponta Grossa", "Foz do Iguaçu", "Cascavel", "Guarapuava", "Paranaguá", "Apucarana", "Campo Mourão"] },
      { name: "Rio Grande do Sul", cities: ["Porto Alegre", "Caxias do Sul", "Pelotas", "Canoas", "Santa Maria", "Gravataí", "Novo Hamburgo", "Santa Cruz do Sul", "Passo Fundo", "Uruguaiana"] },
      { name: "Santa Catarina", cities: ["Florianópolis", "Joinville", "Blumenau", "Chapecó", "Itajaí", "Criciúma", "Lages", "Jaraguá do Sul", "São José", "Tubarão"] },
      { name: "Pernambuco", cities: ["Recife", "Olinda", "Jaboatão", "Caruaru", "Petrolina", "Cabo de Santo Agostinho", "Igarassu", "Camaragibe", "Goiana", "Paudalho"] },
      { name: "Ceará", cities: ["Fortaleza", "Sobral", "Juazeiro do Norte", "Maracanaú", "Itapipoca", "Russas", "Canindé", "Icó", "Crateús", "Quixadá"] },
      { name: "Amazonas", cities: ["Manaus", "Parintins", "Itacoatiara", "Coari", "Manacapuru", "Tefé", "Tabatinga", "Humaitá", "Benjamin Constant", "Itapiranga"] }
    ]
  }
];

// ROUTE
router.get("/countries", (req, res) => {
  res.json(countryData);
});

module.exports = router;
