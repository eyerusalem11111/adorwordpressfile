export interface LocationDetail {
  subcities: {
    name: string;
    areas: string[];
    landmarks: string[];
  }[];
}

export const ETHIOPIAN_LOCATIONS: Record<string, LocationDetail> = {
  'Addis Ababa': {
    subcities: [
      {
        name: 'Bole',
        areas: ['CMC', 'Bole Medhanialem', 'Rwanda', 'Atlas', 'Gerji', 'Ayat', 'Figa', 'Bole Bulbula', 'Brass', 'Hayat Hospital Area'],
        landmarks: ['Edna Mall', 'Bole Medhanialem Cathedral', 'Bole International Airport', 'Friendship Park', 'Millennium Hall', 'Atlas Hotel', 'CMC Michael Church'],
      },
      {
        name: 'Yeka',
        areas: ['Megenagna', 'Ferensay Legasion', 'Kotebe', 'CMC 2', 'Kara', 'Shola', 'Signal', 'Gurd Shola', 'Lem Hotel'],
        landmarks: ['Megenagna Roundabout', 'British Embassy', 'Kotebe Metropolitan University', 'Shola Market', 'Yeka Michael Church', 'Zefmesh Grand Mall'],
      },
      {
        name: 'Kirkos',
        areas: ['Meskel Flower', 'Kazanchis', 'Gotera', 'Mexico', 'Beklo Bet', 'Wollo Sefer', 'Olympia', 'Stadium', 'Riche'],
        landmarks: ['Meskel Square', 'UNECA (ECA)', 'African Union HQ', 'Addis Ababa Stadium', 'Mexico Square', 'Gotera Interchange'],
      },
      {
        name: 'Arada',
        areas: ['Piazza', 'Arat Kilo', 'Amist Kilo', 'Ras Desta', 'Sebara Babur', 'Giorgis', 'Eri Bekentu'],
        landmarks: ['St. George Cathedral', 'National Museum of Ethiopia', 'AAU Arat Kilo Campus', 'Menelik II Palace', 'Churchill Avenue', 'Cinema Empire'],
      },
      {
        name: 'Gulele',
        areas: ['Shiromeda', 'Addisu Gebeya', 'Winget', 'Semen Mazegaja', 'Pastor', 'Entoto', 'Rufael'],
        landmarks: ['Entoto Natural Park', 'Addisu Gebeya Market', 'Winget Technical College', 'Shiromeda Traditional Clothes Market', 'St. Rufael Church'],
      },
      {
        name: 'Lideta',
        areas: ['Lideta Condominium', 'Balcha', 'Tor Hailoch', 'Abinet', 'Geja Sefer', 'Coca', 'Teklehaimanot'],
        landmarks: ['Lideta St. Mary Church', 'Balcha Hospital', 'Federal High Court Lideta', 'Tor Hailoch Hospital', 'Teklehaimanot Square'],
      },
      {
        name: 'Kolfe Keranio',
        areas: ['Ayer Tena', 'Zenebework', 'Total', 'Keranio', 'ALERT', '18 Mazoriya', 'Alem Bank', 'Lomi Meda'],
        landmarks: ['ALERT Specialized Hospital', 'Ayer Tena Roundabout', 'Kolfe Police College', 'Alem Bank Junction'],
      },
      {
        name: 'Nifas Silk-Lafto',
        areas: ['Sarbet', 'Jomo (1-3)', 'Lebu', 'Lafto', 'Kera', 'Haile Garment', 'Mekanisa', 'Varnero'],
        landmarks: ['Bisrate Gabriel Church', 'Sarbet Roundabout', 'Lebu Varnero Commercial Center', 'Haile Garment Junction', 'Kera Livestock Market'],
      },
      {
        name: 'Akaki Kality',
        areas: ['Kality', 'Akaki', 'Gelan Condominium', 'Tulu Dimtu', 'Koye Feche', 'Saris', 'Peacock'],
        landmarks: ['Crown Hotel', 'Tulu Dimtu Expressway Junction', 'Koye Feche Condominiums', 'Akaki Bridge', 'Kality Driver Training Center'],
      },
      {
        name: 'Addis Ketema',
        areas: ['Merkato', 'Autobus Tera', 'Sebategna', 'Abenet', 'Military Tera', 'Gojam Berenda'],
        landmarks: ['Addis Ketema Grand Merkato', 'Grand Anwar Mosque', 'Autobus Tera Intercity Station', 'St. Raguel Church'],
      },
      {
        name: 'Lemi Kura',
        areas: ['Summit', 'Ayat 2', 'Meri Luke', 'Goro', 'Bole Arabsa', 'Tafo Road', 'Wosen'],
        landmarks: ['Summit Beverages Factory', 'Ayat Real Estate Roundabout', 'Bole Arabsa Condominium Blocks', 'Goro Roundabout'],
      },
    ],
  },
  'Adama (Nazret)': {
    subcities: [
      {
        name: 'Boku',
        areas: ['Boku Sefer', 'Melka Adama', 'Goro', 'Wonji Road Kebele'],
        landmarks: ['Boku Ridge', 'ASTU North Gate', 'Wonji Junction Roundabout'],
      },
      {
        name: 'Posta (Central)',
        areas: ['Posta Bet', 'Kebele 02', 'Central Square', 'Hotel Strip'],
        landmarks: ['Adama Central Post Office', 'Rift Valley Hotel', 'Adama Municipal Administration'],
      },
      {
        name: 'Dembela',
        areas: ['Dembela Sefer', 'Migira', 'Kebele 08', 'Hospital Area'],
        landmarks: ['Dembela Market', 'St. Joseph Catholic School', 'Adama General Hospital'],
      },
      {
        name: 'Lugaba',
        areas: ['Lugaba Area', 'Bus Station Area', 'Kebele 04'],
        landmarks: ['Adama Intercity Bus Station', 'Aba Gada Cultural Hall'],
      },
      {
        name: 'Bole Adama',
        areas: ['Bole Kebele', 'Expressway Toll Gate Area', 'Mojo Exit'],
        landmarks: ['Addis-Adama Expressway Toll Plaza', 'Adama Science & Technology University (ASTU)'],
      },
    ],
  },
  'Hawassa': {
    subcities: [
      {
        name: 'Menehariya',
        areas: ['Menehariya Kebele', 'Bus Terminal Area', 'Commercial Core'],
        landmarks: ['Hawassa Main Intercity Bus Station', 'Central Municipal Market'],
      },
      {
        name: 'Tabor',
        areas: ['Mount Tabor Area', 'Kebele 05', 'Millennium Park Sefer'],
        landmarks: ['Mount Tabor Viewpoint', 'Hawassa University Main Campus Gate'],
      },
      {
        name: 'Hayek Dar (Lakeside)',
        areas: ['Amora Gedel', 'Lake View Strip', 'Resort District', 'Kebele 01'],
        landmarks: ['Lake Hawassa Shore & Fishermans Pier', 'Haile Resort Hawassa', 'Amora Gedel National Park', 'St. Gabriel Cathedral'],
      },
      {
        name: 'Misrak (East)',
        areas: ['Kebele 07', 'Kebele 08', 'Industrial Zone Area'],
        landmarks: ['Hawassa Industrial Park Main Gate', 'Sidama Regional Administration Complex'],
      },
      {
        name: 'Bahil Adarash',
        areas: ['Kebele 03', 'Cultural Center Area', 'Stadium Quarter'],
        landmarks: ['Sidama Cultural Hall', 'Hawassa International Stadium'],
      },
    ],
  },
  'Bahir Dar': {
    subcities: [
      {
        name: 'Fasilo',
        areas: ['Kebele 04', 'Kebele 05', 'St. George Sefer'],
        landmarks: ['Fasilo Stadium', 'St. George Church Bahir Dar', 'Felege Hiwot Comprehensive Specialized Hospital'],
      },
      {
        name: 'Belay Zeleke',
        areas: ['Kebele 01', 'Kebele 02', 'Lake Tana Port Quarter'],
        landmarks: ['Lake Tana Boat Port', 'Kuriftu Resort Bahir Dar', 'Historic Blue Nile Bridge'],
      },
      {
        name: 'Ginbot 20',
        areas: ['Kebele 07', 'Kebele 08', 'Peda Campus District'],
        landmarks: ['Bahir Dar University (BDU) Peda Campus', 'Amhara Regional State Council'],
      },
      {
        name: 'Shum Abo',
        areas: ['Shum Abo Waterfront', 'Kebele 11', 'Tana Waterfront Sefer'],
        landmarks: ['Shum Abo Monument', 'Tana Hotel', 'Papyrus Hotel & Palm Groves'],
      },
      {
        name: 'Shimbit',
        areas: ['Kebele 13', 'Kebele 14', 'Airport Road'],
        landmarks: ['Ginbot 20 Airport', 'Bahir Dar International Stadium'],
      },
    ],
  },
  'Dire Dawa': {
    subcities: [
      {
        name: 'Sabian',
        areas: ['Sabian Kebele 01', 'Sabian High School Sefer', 'Police Camp Area'],
        landmarks: ['Sabian General Hospital', 'Sabian Secondary High School', 'Ethio-Djibouti Railway Crossing'],
      },
      {
        name: 'Megala (Kezira)',
        areas: ['Kezira Railway Quarter', 'French Quarter', 'Station District'],
        landmarks: ['Historic Chemin de Fer Djibouto-Éthiopien Station', 'Ras Hotel Dire Dawa', 'Greek Orthodox Church'],
      },
      {
        name: 'Taiwan',
        areas: ['Ashawa Area', 'Taiwan Market', 'Kebele 03'],
        landmarks: ['Taiwan Grand Commercial Market', 'Ashawa Livestock & Goods Market'],
      },
      {
        name: 'Dechatu',
        areas: ['Dechatu Riverbank', 'Bridge Quarter', 'Kebele 05'],
        landmarks: ['Historic Dechatu Bridge', 'Dire Dawa Administrative Council'],
      },
      {
        name: 'Gende Kore',
        areas: ['Kebele 06', 'Melka', 'Airport Road Area'],
        landmarks: ['Dire Dawa International Airport (Aba Tenna)', 'Dire Dawa Textile Factory'],
      },
    ],
  },
  'Bishoftu (Debre Zeyit)': {
    subcities: [
      {
        name: 'Babogaya',
        areas: ['Lake Babogaya Shore', 'Resort Boulevard', 'Kebele 01'],
        landmarks: ['Babogaya Lake Resort', 'Bishoftu Health Sciences College'],
      },
      {
        name: 'Hora',
        areas: ['Lake Hora Shore', 'Irreecha Sacred Grounds', 'Kebele 02'],
        landmarks: ['Sacred Hora Harsadi Irreecha Site', 'Asham Africa Resort'],
      },
      {
        name: 'Bishoftu Central',
        areas: ['Kebele 03', 'Town Center', 'Posta Area'],
        landmarks: ['Bishoftu General Hospital', 'Air Force Base Main Gate', 'Bishoftu Bus Terminal'],
      },
      {
        name: 'Kuriftu',
        areas: ['Lake Kuriftu Shore', 'Liesak Area', 'Kebele 05'],
        landmarks: ['Kuriftu Resort & Spa Bishoftu', 'Liesak Sanctuary'],
      },
    ],
  },
  'Mekelle': {
    subcities: [
      {
        name: 'Kedamay Weyane',
        areas: ['Romanat', 'Central Market', 'Adi Haki'],
        landmarks: ['Romanat Square', 'Mekelle Grand Market', 'Atse Yohannes IV Palace Museum'],
      },
      {
        name: 'Hawelti',
        areas: ['Martyrs Monument Sefer', 'Kebele 12', 'Kebele 13'],
        landmarks: ['Hawelti Martyrs Monument', 'Mekelle University Adi Haki Campus'],
      },
      {
        name: 'Ayder',
        areas: ['Ayder Medical Campus', 'Kebele 04', 'Dembeguina'],
        landmarks: ['Ayder Comprehensive Specialized Hospital', 'MU College of Health Sciences'],
      },
      {
        name: 'Hadnet',
        areas: ['Airport Road', 'Kebele 15', 'Kebele 16'],
        landmarks: ['Alula Aba Nega Airport (MQX)', 'Mekelle Industrial Park'],
      },
    ],
  },
  'Gondar': {
    subcities: [
      {
        name: 'Fasil',
        areas: ['Piassa Gondar', 'Posta', 'Royal Enclosure District'],
        landmarks: ['Fasil Ghebbi (Royal Enclosure World Heritage)', 'Gondar Post Office', 'Quo Vadis'],
      },
      {
        name: 'Maraki',
        areas: ['University Area', 'Kebele 08', 'Kebele 09'],
        landmarks: ['University of Gondar Maraki Campus', 'Maraki Stadium'],
      },
      {
        name: 'Arada Gondar',
        areas: ['Arada Market', 'Kebele 03', 'Debre Berhan Sefer'],
        landmarks: ['Debre Berhan Selassie Church (Winged Cherubs)', 'Arada Central Market'],
      },
      {
        name: 'Azezo',
        areas: ['Azezo Kebele', 'Airport Road', 'Tseda District'],
        landmarks: ['Gondar Atse Tewodros Airport', 'Tseda Agricultural College'],
      },
    ],
  },
  'Jimma': {
    subcities: [
      {
        name: 'Ginjo',
        areas: ['Ginjo Kebele', 'University Campus District', 'Kito'],
        landmarks: ['Jimma University Main Campus', 'Kito Furdisa Technology Campus'],
      },
      {
        name: 'Mendera',
        areas: ['Mendera Kebele', 'Abba Jifar Palace Area', 'Kochoro'],
        landmarks: ['King Abba Jifar Historic Palace', 'Jimma Cultural Hall'],
      },
      {
        name: 'Hirmata',
        areas: ['Hirmata Mentina', 'Mercato Jimma', 'Central Commercial'],
        landmarks: ['Jimma Grand Central Mosque', 'Jimma Central Mercato'],
      },
    ],
  },
  'Dessie': {
    subcities: [
      {
        name: 'Menafesha',
        areas: ['Menafesha Public Park Area', 'Kebele 01', 'Stadium Sefer'],
        landmarks: ['Wollo Stadium', 'Menafesha Public Park', 'Wollo Cultural Center'],
      },
      {
        name: 'Arada Dessie',
        areas: ['Arada Kebele 03', 'Piazza Dessie', 'Memhir Akalewold Sefer'],
        landmarks: ['Dessie Central Market', 'Memhir Akalewold Secondary School'],
      },
      {
        name: 'Buanbua',
        areas: ['Kebele 07', 'Kebele 08', 'Hospital Road'],
        landmarks: ['Boru Meda Specialized Hospital', 'Wollo University Main Campus'],
      },
    ],
  },
};

export const ETHIOPIAN_CITIES = Object.keys(ETHIOPIAN_LOCATIONS);

export function getSubcitiesForCity(city: string): string[] {
  const loc = ETHIOPIAN_LOCATIONS[city];
  if (!loc) {
    return ['Central Zone', 'North Sub-City', 'South Sub-City', 'East Sub-City', 'West Sub-City'];
  }
  return loc.subcities.map(s => s.name);
}

export function getAreasForCityAndSubcity(city: string, subcity: string): string[] {
  const loc = ETHIOPIAN_LOCATIONS[city];
  if (!loc) return ['Central District', 'Residential Area', 'Near Main Road'];
  const matched = loc.subcities.find(s => s.name.toLowerCase() === subcity.toLowerCase());
  if (matched && matched.areas.length > 0) {
    return matched.areas;
  }
  // Fallback to all areas in city
  return loc.subcities.flatMap(s => s.areas).slice(0, 10);
}

export function getLandmarksForCityAndSubcity(city: string, subcity: string): string[] {
  const loc = ETHIOPIAN_LOCATIONS[city];
  if (!loc) return ['Near Commercial Bank', 'Near Main Square', 'Near Public School'];
  const matched = loc.subcities.find(s => s.name.toLowerCase() === subcity.toLowerCase());
  if (matched && matched.landmarks.length > 0) {
    return matched.landmarks;
  }
  // Fallback to landmarks across city
  return loc.subcities.flatMap(s => s.landmarks).slice(0, 8);
}
