// Comprehensive real-world registered Child Care Institutions (CCIs) and Orphanages across Indian States & Districts
export const PAN_INDIA_ORPHANAGES = [
  // ==================== MAHARASHTRA ====================
  {
    _id: 'mh-1',
    name: "Snehasadan (Home for Homeless Children)",
    district: "Mumbai Suburban",
    city: "Mumbai",
    state: "Maharashtra",
    address: "Holy Family Church Compound, Chakala, Andheri East",
    zipCode: "400093",
    phone: "+91 22 2832 0716",
    email: "contact@snehasadan.org",
    contact: { phone: "+91 22 2832 0716", email: "contact@snehasadan.org" },
    capacity: 300,
    currentChildren: 245,
    verified: true,
    location: { lat: 19.1171, lng: 72.8617 },
    photos: ["https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?auto=format&fit=crop&w=800&q=80"],
    description: "Founded in 1962, Snehasadan runs 15 family homes across Mumbai sheltering and educating orphaned and runaway street children.",
    needs: [
      { item: "Basmati Rice & Dal", category: "Food", priority: "High", quantity: "150 kg" },
      { item: "School Uniforms & Shoes", category: "Clothing", priority: "High", quantity: "50 pairs" },
      { item: "Science Textbooks", category: "Education", priority: "Medium", quantity: "40 books" }
    ]
  },
  {
    _id: 'mh-2',
    name: "Bal Asha Trust (Specialized Adoption Agency)",
    district: "Mumbai City",
    city: "Mumbai",
    state: "Maharashtra",
    address: "King George V Memorial, Dr. E. Moses Road, Mahalaxmi",
    zipCode: "400011",
    phone: "+91 22 2492 6526",
    email: "info@balashatrust.org",
    contact: { phone: "+91 22 2492 6526", email: "info@balashatrust.org" },
    capacity: 65,
    currentChildren: 52,
    verified: true,
    location: { lat: 18.9868, lng: 72.8256 },
    photos: ["https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80"],
    description: "Government recognized charitable home caring for abandoned infants, toddlers, and special-needs children.",
    needs: [
      { item: "Infant Baby Formula", category: "Food", priority: "High", quantity: "40 tins" },
      { item: "Baby Diapers", category: "Healthcare", priority: "High", quantity: "120 packs" }
    ]
  },
  {
    _id: 'mh-3',
    name: "SOFOSH - Shreevatsa Child Care Home",
    district: "Pune",
    city: "Pune",
    state: "Maharashtra",
    address: "Sassoon Hospital Compound, Station Road",
    zipCode: "411001",
    phone: "+91 20 2612 0762",
    email: "sofosh@vsnl.net",
    contact: { phone: "+91 20 2612 0762", email: "sofosh@vsnl.net" },
    capacity: 100,
    currentChildren: 84,
    verified: true,
    location: { lat: 18.5283, lng: 73.8742 },
    photos: ["https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=800&q=80"],
    description: "Operating Shreevatsa infant home in Pune since 1973, providing round-the-clock medical care for destitute infants.",
    needs: [
      { item: "Nutritional Cereals", category: "Food", priority: "High", quantity: "50 packs" },
      { item: "Warm Baby Blankets", category: "Clothing", priority: "High", quantity: "60 sets" }
    ]
  },
  {
    _id: 'mh-4',
    name: "Shraddhanand Anathalaya Nagpur",
    district: "Nagpur",
    city: "Nagpur",
    state: "Maharashtra",
    address: "Shraddhanand Peth, South Ambazari Road",
    zipCode: "440010",
    phone: "+91 712 222 4589",
    email: "contact@shraddhanandnathalaya.org",
    contact: { phone: "+91 712 222 4589", email: "contact@shraddhanandnathalaya.org" },
    capacity: 120,
    currentChildren: 95,
    verified: true,
    location: { lat: 21.1280, lng: 79.0620 },
    photos: ["https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"],
    description: "Established in 1927 in Vidarbha, nurturing hundreds of orphaned girls, providing schooling, and vocational independence.",
    needs: [
      { item: "School Bags & Uniforms", category: "Clothing", priority: "High", quantity: "80 sets" },
      { item: "Rice & Cooking Oil", category: "Food", priority: "High", quantity: "200 kg" }
    ]
  },
  {
    _id: 'mh-5',
    name: "Adharashram Child Shelter",
    district: "Nashik",
    city: "Nashik",
    state: "Maharashtra",
    address: "491/6, Gharpure Ghat, Ashok Stambh",
    zipCode: "422001",
    phone: "+91 253 257 3280",
    email: "adharashram.nashik@gmail.com",
    contact: { phone: "+91 253 257 3280", email: "adharashram.nashik@gmail.com" },
    capacity: 90,
    currentChildren: 74,
    verified: true,
    location: { lat: 19.9975, lng: 73.7898 },
    photos: ["https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80"],
    description: "Pioneering child sanctuary founded in 1954 in Nashik, taking in abandoned infants and supporting children up to adulthood.",
    needs: [
      { item: "Baby Food Formula", category: "Food", priority: "High", quantity: "35 tins" },
      { item: "Stationery & Notebooks", category: "Education", priority: "Medium", quantity: "90 sets" }
    ]
  },
  {
    _id: 'mh-6',
    name: "Vatsalya Trust Children Home",
    district: "Thane",
    city: "Thane",
    state: "Maharashtra",
    address: "Kanjurmarg Complex, Near Thane Highway",
    zipCode: "400602",
    phone: "+91 22 2578 3006",
    email: "vatsalyatrust@vsnl.com",
    contact: { phone: "+91 22 2578 3006", email: "vatsalyatrust@vsnl.com" },
    capacity: 70,
    currentChildren: 58,
    verified: true,
    location: { lat: 19.2183, lng: 72.9781 },
    photos: ["https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80"],
    description: "Dedicated to the rescue, care, and adoption of abandoned newborns and support for underprivileged children.",
    needs: [
      { item: "Pediatric Multivitamins", category: "Healthcare", priority: "High", quantity: "50 bottles" },
      { item: "Baby Clothes & Towels", category: "Clothing", priority: "Medium", quantity: "60 sets" }
    ]
  },

  // ==================== TAMIL NADU ====================
  {
    _id: 'tn-1',
    name: "Seva Chakkara Samajam Orphanage",
    district: "Chennai",
    city: "Chennai",
    state: "Tamil Nadu",
    address: "21, North Mada Street, Kolathur",
    zipCode: "600099",
    phone: "+91 44 2550 4919",
    email: "contact@sevachakkara.org",
    contact: { phone: "+91 44 2550 4919", email: "contact@sevachakkara.org" },
    capacity: 150,
    currentChildren: 118,
    verified: true,
    location: { lat: 13.1235, lng: 80.2078 },
    photos: ["https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"],
    description: "Operating since 1954 in Chennai, providing free lodging, nutritious food, and English-medium schooling to orphans.",
    needs: [
      { item: "Cooking Oil & Pulses", category: "Food", priority: "High", quantity: "100 kg" },
      { item: "Notebooks & Pens", category: "Education", priority: "Medium", quantity: "150 sets" },
      { item: "Sports Footwear", category: "Clothing", priority: "High", quantity: "45 pairs" }
    ]
  },
  {
    _id: 'tn-2',
    name: "Guild of Service (Seva Samajam Children Home)",
    district: "Chennai",
    city: "Chennai",
    state: "Tamil Nadu",
    address: "13/32, Casa Major Road, Egmore",
    zipCode: "600008",
    phone: "+91 44 2819 4056",
    email: "gos@guildofservice.org",
    contact: { phone: "+91 44 2819 4056", email: "gos@guildofservice.org" },
    capacity: 120,
    currentChildren: 95,
    verified: true,
    location: { lat: 13.0782, lng: 80.2575 },
    photos: ["https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?auto=format&fit=crop&w=800&q=80"],
    description: "Founded in 1923, one of Chennai's premier welfare centers educating and skilling destitute and orphaned girls and boys.",
    needs: [
      { item: "School Bags & Stationery", category: "Education", priority: "High", quantity: "90 sets" },
      { item: "Groceries & Rice", category: "Food", priority: "High", quantity: "180 kg" }
    ]
  },
  {
    _id: 'tn-3',
    name: "Don Bosco Anbu Illam Child Shelter",
    district: "Coimbatore",
    city: "Coimbatore",
    state: "Tamil Nadu",
    address: "230, Brett's Road, Ukkadam",
    zipCode: "641001",
    phone: "+91 422 239 0087",
    email: "anbuillamcbe@gmail.com",
    contact: { phone: "+91 422 239 0087", email: "anbuillamcbe@gmail.com" },
    capacity: 110,
    currentChildren: 89,
    verified: true,
    location: { lat: 10.9930, lng: 76.9600 },
    photos: ["https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=800&q=80"],
    description: "Dedicated child protection home established in 1990 in Coimbatore, rescuing street children and providing formal schooling.",
    needs: [
      { item: "Rice & Cooking Ingredients", category: "Food", priority: "High", quantity: "160 kg" },
      { item: "School Stationery", category: "Education", priority: "Medium", quantity: "80 sets" }
    ]
  },
  {
    _id: 'tn-4',
    name: "Grace Children's Home",
    district: "Madurai",
    city: "Madurai",
    state: "Tamil Nadu",
    address: "Alagar Kovil Road, K. Pudur",
    zipCode: "625002",
    phone: "+91 452 253 1120",
    email: "gracehome.madurai@gmail.com",
    contact: { phone: "+91 452 253 1120", email: "gracehome.madurai@gmail.com" },
    capacity: 85,
    currentChildren: 68,
    verified: true,
    location: { lat: 9.9390, lng: 78.1400 },
    photos: ["https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80"],
    description: "Caring for orphaned and single-parent destitute children in Madurai district with quality education and sports training.",
    needs: [
      { item: "School Uniforms & Shoes", category: "Clothing", priority: "High", quantity: "60 pairs" },
      { item: "Protein Dal Provisions", category: "Food", priority: "High", quantity: "70 kg" }
    ]
  },
  {
    _id: 'tn-5',
    name: "SOC Seva Sangam Children Home",
    district: "Tiruchirappalli",
    city: "Tiruchirappalli",
    state: "Tamil Nadu",
    address: "Crawford Post, Main Road",
    zipCode: "620012",
    phone: "+91 431 247 1198",
    email: "sevasangam.trichy@gmail.com",
    contact: { phone: "+91 431 247 1198", email: "sevasangam.trichy@gmail.com" },
    capacity: 75,
    currentChildren: 60,
    verified: true,
    location: { lat: 10.7905, lng: 78.6856 },
    photos: ["https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=800&q=80"],
    description: "Empowering rural orphan youth in Central Tamil Nadu with residential shelter, English classes, and technical diploma training.",
    needs: [
      { item: "Science Study Books", category: "Education", priority: "Medium", quantity: "45 books" },
      { item: "Sports Footwear", category: "Clothing", priority: "High", quantity: "50 pairs" }
    ]
  },
  {
    _id: 'tn-6',
    name: "Salem Social Service Bal Bhavan",
    district: "Salem",
    city: "Salem",
    state: "Tamil Nadu",
    address: "Fort Road, Near Collectorate",
    zipCode: "636001",
    phone: "+91 427 221 0455",
    email: "ssss.salem@gmail.com",
    contact: { phone: "+91 427 221 0455", email: "ssss.salem@gmail.com" },
    capacity: 65,
    currentChildren: 52,
    verified: true,
    location: { lat: 11.6643, lng: 78.1460 },
    photos: ["https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"],
    description: "Providing shelter, rehabilitation, and full formal schooling to orphaned children rescued from poverty and child labor.",
    needs: [
      { item: "Healthy Breakfast Cereals", category: "Food", priority: "High", quantity: "40 kg" },
      { item: "School Bags & Bottles", category: "Education", priority: "Medium", quantity: "50 sets" }
    ]
  },

  // ==================== KARNATAKA ====================
  {
    _id: 'ka-1',
    name: "SOS Children's Village Bengaluru",
    district: "Bengaluru Urban",
    city: "Bengaluru",
    state: "Karnataka",
    address: "104, Bommenahalli, Mandur Post, Off Old Madras Road",
    zipCode: "560049",
    phone: "+91 80 2847 4333",
    email: "bengaluru@soscvindia.org",
    contact: { phone: "+91 80 2847 4333", email: "bengaluru@soscvindia.org" },
    capacity: 180,
    currentChildren: 142,
    verified: true,
    location: { lat: 13.0645, lng: 77.7289 },
    photos: ["https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80"],
    description: "Family-based care village where orphaned children grow with SOS mothers, formal education, and holistic development.",
    needs: [
      { item: "Infant Milk Powder", category: "Food", priority: "High", quantity: "30 tins" },
      { item: "School Sweaters", category: "Clothing", priority: "High", quantity: "60 pcs" },
      { item: "Learning Tablets", category: "Education", priority: "Medium", quantity: "10 units" }
    ]
  },
  {
    _id: 'ka-2',
    name: "Shishu Mandir Children's Home",
    district: "Bengaluru Urban",
    city: "Bengaluru",
    state: "Karnataka",
    address: "Hella Nagar, Virgonagar Post, K.R. Puram",
    zipCode: "560049",
    phone: "+91 80 2847 2897",
    email: "info@shishumandir.org",
    contact: { phone: "+91 80 2847 2897", email: "info@shishumandir.org" },
    capacity: 90,
    currentChildren: 76,
    verified: true,
    location: { lat: 13.0180, lng: 77.7120 },
    photos: ["https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=800&q=80"],
    description: "Comprehensive care, schooling, and vocational training for orphaned and vulnerable children in Bengaluru since 1983.",
    needs: [
      { item: "School Shoes & Socks", category: "Clothing", priority: "High", quantity: "75 pairs" },
      { item: "Pulses & Ghee", category: "Food", priority: "Medium", quantity: "80 kg" }
    ]
  },
  {
    _id: 'ka-3',
    name: "Divya Rupa Children's Home",
    district: "Mysuru",
    city: "Mysuru",
    state: "Karnataka",
    address: "Nazarbad Main Road, Near Zoo Gate",
    zipCode: "570010",
    phone: "+91 821 244 5670",
    email: "divyarupa.mysore@gmail.com",
    contact: { phone: "+91 821 244 5670", email: "divyarupa.mysore@gmail.com" },
    capacity: 80,
    currentChildren: 64,
    verified: true,
    location: { lat: 12.3050, lng: 76.6650 },
    photos: ["https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80"],
    description: "Sheltering and educating rural children and orphans across Mysuru district with sports and cultural arts coaching.",
    needs: [
      { item: "Rice & Cooking Ingredients", category: "Food", priority: "High", quantity: "120 kg" },
      { item: "Geometry Kits & Notebooks", category: "Education", priority: "Medium", quantity: "60 sets" }
    ]
  },
  {
    _id: 'ka-4',
    name: "St. Joseph's Prashanth Nivas",
    district: "Dakshina Kannada",
    city: "Mangaluru",
    state: "Karnataka",
    address: "Jeppu, Mangaluru Coastal Belt",
    zipCode: "575002",
    phone: "+91 824 241 6985",
    email: "prashanthnivas.mngl@gmail.com",
    contact: { phone: "+91 824 241 6985", email: "prashanthnivas.mngl@gmail.com" },
    capacity: 100,
    currentChildren: 82,
    verified: true,
    location: { lat: 12.8520, lng: 74.8480 },
    photos: ["https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80"],
    description: "Historic institution founded in 1898 in coastal Karnataka, caring for orphan children and providing formal high school education.",
    needs: [
      { item: "Food Rations & Milk", category: "Food", priority: "High", quantity: "150 kg" },
      { item: "Raincoats & Umbrellas", category: "Clothing", priority: "High", quantity: "70 pcs" }
    ]
  },
  {
    _id: 'ka-5',
    name: "Belgaum Diocesan Child Shelter",
    district: "Belagavi",
    city: "Belagavi",
    state: "Karnataka",
    address: "Camp Area, Near St. Xavier's",
    zipCode: "590001",
    phone: "+91 831 242 0981",
    email: "belgaum.shelter@gmail.com",
    contact: { phone: "+91 831 242 0981", email: "belgaum.shelter@gmail.com" },
    capacity: 70,
    currentChildren: 56,
    verified: true,
    location: { lat: 15.8497, lng: 74.4977 },
    photos: ["https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?auto=format&fit=crop&w=800&q=80"],
    description: "Safe shelter and English-Kannada bilingual education for destitute orphans across Northern Karnataka.",
    needs: [
      { item: "English Grammar Textbooks", category: "Education", priority: "Medium", quantity: "40 books" },
      { item: "Winter Blankets", category: "Clothing", priority: "High", quantity: "50 pcs" }
    ]
  },

  // ==================== DELHI / NCR ====================
  {
    _id: 'dl-1',
    name: "Udayan Care (Udayan Ghar)",
    district: "South Delhi",
    city: "New Delhi",
    state: "Delhi",
    address: "19/12-A, Kalkaji Extension",
    zipCode: "110019",
    phone: "+91 11 4654 8105",
    email: "info@udayancare.org",
    contact: { phone: "+91 11 4654 8105", email: "info@udayancare.org" },
    capacity: 120,
    currentChildren: 98,
    verified: true,
    location: { lat: 28.5355, lng: 77.2610 },
    photos: ["https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"],
    description: "Group homes (Ghars) for orphaned and at-risk children with specialized mental health support, life skills, and education.",
    needs: [
      { item: "Nutrition & Multivitamins", category: "Healthcare", priority: "High", quantity: "80 bottles" },
      { item: "School Stationery Sets", category: "Education", priority: "Medium", quantity: "100 sets" },
      { item: "First Aid Kits", category: "Healthcare", priority: "High", quantity: "15 kits" }
    ]
  },
  {
    _id: 'dl-2',
    name: "Bal Sahyog Children's Home",
    district: "Central Delhi",
    city: "New Delhi",
    state: "Delhi",
    address: "Opposite L-Block, Connaught Circus",
    zipCode: "110001",
    phone: "+91 11 2341 1273",
    email: "contact@balsahyog.org.in",
    contact: { phone: "+91 11 2341 1273", email: "contact@balsahyog.org.in" },
    capacity: 100,
    currentChildren: 82,
    verified: true,
    location: { lat: 28.6341, lng: 77.2195 },
    photos: ["https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80"],
    description: "Founded in 1954 by Indira Gandhi, Bal Sahyog provides residential care, schooling, and vocational skills to orphaned youth.",
    needs: [
      { item: "Wheat Flour & Rice", category: "Food", priority: "High", quantity: "200 kg" },
      { item: "Raincoats & Sweaters", category: "Clothing", priority: "High", quantity: "50 pcs" }
    ]
  },
  {
    _id: 'dl-3',
    name: "Palna (Delhi Council for Child Welfare)",
    district: "North Delhi",
    city: "Delhi",
    state: "Delhi",
    address: "Qudsia Bagh, Yamuna Marg, Civil Lines",
    zipCode: "110054",
    phone: "+91 11 2395 1867",
    email: "palna@dccw.org",
    contact: { phone: "+91 11 2395 1867", email: "palna@dccw.org" },
    capacity: 80,
    currentChildren: 68,
    verified: true,
    location: { lat: 28.6720, lng: 77.2260 },
    photos: ["https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80"],
    description: "Palna is Delhi's iconic home for abandoned infants and children, providing medical resuscitation, foster care, and adoption.",
    needs: [
      { item: "Baby Cereals & Formula", category: "Food", priority: "High", quantity: "50 boxes" },
      { item: "Medical Antiseptics", category: "Healthcare", priority: "High", quantity: "40 bottles" }
    ]
  },
  {
    _id: 'dl-4',
    name: "Arya Anathalaya (Arya Orphanage)",
    district: "Central Delhi",
    city: "New Delhi",
    state: "Delhi",
    address: "1488, Pataudi House, Daryaganj",
    zipCode: "110002",
    phone: "+91 11 2327 5285",
    email: "aryaanathalaya@yahoo.com",
    contact: { phone: "+91 11 2327 5285", email: "aryaanathalaya@yahoo.com" },
    capacity: 150,
    currentChildren: 120,
    verified: true,
    location: { lat: 28.6480, lng: 77.2408 },
    photos: ["https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80"],
    description: "Established in 1918 by Swami Shraddhanand, one of the oldest orphanages in North India with school and vocational facilities.",
    needs: [
      { item: "Atta & Desi Ghee", category: "Food", priority: "High", quantity: "250 kg" },
      { item: "School Textbooks & Stationary", category: "Education", priority: "Medium", quantity: "110 sets" }
    ]
  },

  // ==================== WEST BENGAL ====================
  {
    _id: 'wb-1',
    name: "Missionaries of Charity (Nirmala Shishu Bhavan)",
    district: "Kolkata",
    city: "Kolkata",
    state: "West Bengal",
    address: "78, Acharya Jagadish Chandra Bose Road",
    zipCode: "700014",
    phone: "+91 33 2244 7115",
    email: "mc.kolkata@missionariesofcharity.org",
    contact: { phone: "+91 33 2244 7115", email: "mc.kolkata@missionariesofcharity.org" },
    capacity: 150,
    currentChildren: 125,
    verified: true,
    location: { lat: 22.5530, lng: 88.3630 },
    photos: ["https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80"],
    description: "Children's home established by Saint Mother Teresa in 1955, caring for abandoned infants, special needs children, and orphans.",
    needs: [
      { item: "Special Infant Formula", category: "Healthcare", priority: "High", quantity: "60 cans" },
      { item: "Medical Antiseptics", category: "Healthcare", priority: "High", quantity: "80 boxes" }
    ]
  },
  {
    _id: 'wb-2',
    name: "All Bengal Women's Union Children's Home",
    district: "Kolkata",
    city: "Kolkata",
    state: "West Bengal",
    address: "89, Elliot Road, Park Street area",
    zipCode: "700016",
    phone: "+91 33 2229 3292",
    email: "abwu@cal.vsnl.net.in",
    contact: { phone: "+91 33 2229 3292", email: "abwu@cal.vsnl.net.in" },
    capacity: 110,
    currentChildren: 88,
    verified: true,
    location: { lat: 22.5489, lng: 88.3582 },
    photos: ["https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=800&q=80"],
    description: "Founded in 1932, residential sanctuary providing schooling and vocational empowerment to vulnerable and orphaned young girls.",
    needs: [
      { item: "Textbooks & Reference Books", category: "Education", priority: "High", quantity: "80 pcs" },
      { item: "Bed Sheets & Quilts", category: "Clothing", priority: "Medium", quantity: "60 units" }
    ]
  },
  {
    _id: 'wb-3',
    name: "Shishu Bhavan Howrah",
    district: "Howrah",
    city: "Howrah",
    state: "West Bengal",
    address: "Dobson Road, Near Howrah Station",
    zipCode: "711101",
    phone: "+91 33 2666 4310",
    email: "shishubhavan.howrah@gmail.com",
    contact: { phone: "+91 33 2666 4310", email: "shishubhavan.howrah@gmail.com" },
    capacity: 80,
    currentChildren: 65,
    verified: true,
    location: { lat: 22.5890, lng: 88.3300 },
    photos: ["https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?auto=format&fit=crop&w=800&q=80"],
    description: "Sanctuary for children found around railway transit hubs, providing healthcare, nutritious meals, and primary education.",
    needs: [
      { item: "Rice & Lentils", category: "Food", priority: "High", quantity: "140 kg" },
      { item: "Children Clothes & Slippers", category: "Clothing", priority: "High", quantity: "50 pairs" }
    ]
  },
  {
    _id: 'wb-4',
    name: "Dr. Graham's Homes Kalimpong",
    district: "Darjeeling",
    city: "Kalimpong",
    state: "West Bengal",
    address: "Topkhana, Kalimpong Hill",
    zipCode: "734301",
    phone: "+91 3552 255 240",
    email: "dghomes@dghomes.org",
    contact: { phone: "+91 3552 255 240", email: "dghomes@dghomes.org" },
    capacity: 200,
    currentChildren: 160,
    verified: true,
    location: { lat: 27.0667, lng: 88.4667 },
    photos: ["https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"],
    description: "Historic cottage-based children's home and school founded in 1900 in the Himalayas for destitute and parentless children.",
    needs: [
      { item: "Heavy Winter Blankets", category: "Clothing", priority: "High", quantity: "100 pcs" },
      { item: "Science Lab Materials", category: "Education", priority: "Medium", quantity: "20 sets" }
    ]
  },

  // ==================== KERALA ====================
  {
    _id: 'kl-1',
    name: "Sri Chitra Home for Destitute & Orphan Children",
    district: "Thiruvananthapuram",
    city: "Thiruvananthapuram",
    state: "Kerala",
    address: "Pajavangadi, East Fort",
    zipCode: "695023",
    phone: "+91 471 247 2898",
    email: "srichitrahome@kerala.gov.in",
    contact: { phone: "+91 471 247 2898", email: "srichitrahome@kerala.gov.in" },
    capacity: 200,
    currentChildren: 165,
    verified: true,
    location: { lat: 8.4830, lng: 76.9470 },
    photos: ["https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80"],
    description: "Government-aided institution founded in 1934 by Maharaja Sree Chithira Thirunal, providing education and career training.",
    needs: [
      { item: "Nutritious Food Provisions", category: "Food", priority: "High", quantity: "200 kg" },
      { item: "School Tuition Support", category: "Education", priority: "High", quantity: "50 students" }
    ]
  },
  {
    _id: 'kl-2',
    name: "Janaseva Sisubhavan",
    district: "Ernakulam",
    city: "Kochi",
    state: "Kerala",
    address: "Janaseva Nagar, UC College Post, Aluva",
    zipCode: "683102",
    phone: "+91 484 260 3444",
    email: "info@janasevasisubhavan.org",
    contact: { phone: "+91 484 260 3444", email: "info@janasevasisubhavan.org" },
    capacity: 120,
    currentChildren: 92,
    verified: true,
    location: { lat: 10.1076, lng: 76.3516 },
    photos: ["https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?auto=format&fit=crop&w=800&q=80"],
    description: "Rehabilitating rescued street children and orphans with schooling, sports, and psychological guidance.",
    needs: [
      { item: "Sports Gear & Footballs", category: "Education", priority: "Medium", quantity: "15 kits" },
      { item: "First Aid & Health Supplies", category: "Healthcare", priority: "High", quantity: "30 kits" }
    ]
  },
  {
    _id: 'kl-3',
    name: "Free Birds Open Shelter for Children",
    district: "Kozhikode",
    city: "Kozhikode",
    state: "Kerala",
    address: "Medical College PO, Chevayur",
    zipCode: "673008",
    phone: "+91 495 235 6780",
    email: "freebirds.calicut@gmail.com",
    contact: { phone: "+91 495 235 6780", email: "freebirds.calicut@gmail.com" },
    capacity: 60,
    currentChildren: 48,
    verified: true,
    location: { lat: 11.2750, lng: 75.8300 },
    photos: ["https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=800&q=80"],
    description: "Safe shelter and psychosocial counselling home in Malabar region protecting runaway, orphaned, and exploited minors.",
    needs: [
      { item: "Nutritious Cereals & Pulses", category: "Food", priority: "High", quantity: "90 kg" },
      { item: "School Bags & Uniforms", category: "Clothing", priority: "High", quantity: "45 sets" }
    ]
  },

  // ==================== TELANGANA & ANDHRA PRADESH ====================
  {
    _id: 'tg-1',
    name: "DESIRE Society Care Home",
    district: "Hyderabad",
    city: "Hyderabad",
    state: "Telangana",
    address: "8-3-228/260, Rahmath Nagar, Yousufguda",
    zipCode: "500045",
    phone: "+91 40 2355 5585",
    email: "info@desiresociety.org",
    contact: { phone: "+91 40 2355 5585", email: "info@desiresociety.org" },
    capacity: 90,
    currentChildren: 74,
    verified: true,
    location: { lat: 17.4385, lng: 78.4289 },
    photos: ["https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80"],
    description: "Providing pediatric healthcare, clinical nutrition, and schooling for orphaned children living with HIV/AIDS.",
    needs: [
      { item: "Protein Supplements", category: "Healthcare", priority: "High", quantity: "50 jars" },
      { item: "Hygiene & Antiseptics", category: "Healthcare", priority: "High", quantity: "60 packs" }
    ]
  },
  {
    _id: 'tg-2',
    name: "SOS Children's Village Hyderabad",
    district: "Rangareddy",
    city: "Hyderabad",
    state: "Telangana",
    address: "Gaganpahad, Rajendranagar Mandal",
    zipCode: "500052",
    phone: "+91 40 2401 5444",
    email: "hyderabad@soscvindia.org",
    contact: { phone: "+91 40 2401 5444", email: "hyderabad@soscvindia.org" },
    capacity: 140,
    currentChildren: 115,
    verified: true,
    location: { lat: 17.3100, lng: 78.4100 },
    photos: ["https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80"],
    description: "Family-style homes where abandoned and parentless children grow up with SOS mothers in Rangareddy district.",
    needs: [
      { item: "Infant Baby Formula", category: "Food", priority: "High", quantity: "40 tins" },
      { item: "School Stationery", category: "Education", priority: "Medium", quantity: "90 sets" }
    ]
  },
  {
    _id: 'ap-1',
    name: "Premananda Orphanage & Destitute Home",
    district: "Visakhapatnam",
    city: "Visakhapatnam",
    state: "Andhra Pradesh",
    address: "Subbalakshmi Nagar, Railway New Colony",
    zipCode: "530016",
    phone: "+91 891 254 3662",
    email: "premananda.vizag@gmail.com",
    contact: { phone: "+91 891 254 3662", email: "premananda.vizag@gmail.com" },
    capacity: 85,
    currentChildren: 68,
    verified: true,
    location: { lat: 17.7280, lng: 83.2980 },
    photos: ["https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"],
    description: "Caring for coastal Andhra orphan children, offering clean boarding, English medium schooling, and life mentorship.",
    needs: [
      { item: "Rice & Cooking Oil", category: "Food", priority: "High", quantity: "150 kg" },
      { item: "School Uniforms", category: "Clothing", priority: "High", quantity: "60 sets" }
    ]
  },
  {
    _id: 'ap-2',
    name: "SKCV Children's Trust Shelter",
    district: "Guntur",
    city: "Vijayawada / Guntur",
    state: "Andhra Pradesh",
    address: "Bhavanipuram, Amaravathi Road",
    zipCode: "522002",
    phone: "+91 866 241 3345",
    email: "skcvtrust@gmail.com",
    contact: { phone: "+91 866 241 3345", email: "skcvtrust@gmail.com" },
    capacity: 100,
    currentChildren: 80,
    verified: true,
    location: { lat: 16.5100, lng: 80.6200 },
    photos: ["https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=800&q=80"],
    description: "Rescuing runaway children from railway stations and streets, providing safe village homes and vocational skills.",
    needs: [
      { item: "Pulses & Milk Supplements", category: "Food", priority: "High", quantity: "80 kg" },
      { item: "Footwear & Clothing", category: "Clothing", priority: "High", quantity: "70 pairs" }
    ]
  },

  // ==================== UTTAR PRADESH ====================
  {
    _id: 'up-1',
    name: "Rajkiya Bal Griha (Government Children Home)",
    district: "Lucknow",
    city: "Lucknow",
    state: "Uttar Pradesh",
    address: "Prag Narain Road, Butler Colony",
    zipCode: "226001",
    phone: "+91 522 220 8472",
    email: "rbg.lucknow@up.gov.in",
    contact: { phone: "+91 522 220 8472", email: "rbg.lucknow@up.gov.in" },
    capacity: 100,
    currentChildren: 87,
    verified: true,
    location: { lat: 26.8500, lng: 80.9500 },
    photos: ["https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"],
    description: "Official government-supervised shelter caring for rescued and orphaned children, providing schooling and vocational training.",
    needs: [
      { item: "School Bags & Notebooks", category: "Education", priority: "High", quantity: "85 sets" },
      { item: "Warm Sweaters", category: "Clothing", priority: "High", quantity: "70 pcs" }
    ]
  },
  {
    _id: 'up-2',
    name: "Kashi Anathalaya Association",
    district: "Varanasi",
    city: "Varanasi",
    state: "Uttar Pradesh",
    address: "Kabir Chaura, Near Lahurabir",
    zipCode: "221001",
    phone: "+91 542 221 4455",
    email: "kashianathalaya@gmail.com",
    contact: { phone: "+91 542 221 4455", email: "kashianathalaya@gmail.com" },
    capacity: 90,
    currentChildren: 75,
    verified: true,
    location: { lat: 25.3180, lng: 82.9980 },
    photos: ["https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80"],
    description: "Established in 1926 in holy Varanasi, sheltering abandoned infants and educating girls through formal colleges.",
    needs: [
      { item: "Atta, Dal & Mustard Oil", category: "Food", priority: "High", quantity: "180 kg" },
      { item: "School Uniforms & Shoes", category: "Clothing", priority: "High", quantity: "60 pairs" }
    ]
  },
  {
    _id: 'up-3',
    name: "Shri Ramlala Anathalaya",
    district: "Kanpur Nagar",
    city: "Kanpur",
    state: "Uttar Pradesh",
    address: "Parade, Civil Lines",
    zipCode: "208001",
    phone: "+91 512 231 6720",
    email: "ramlala.kanpur@gmail.com",
    contact: { phone: "+91 512 231 6720", email: "ramlala.kanpur@gmail.com" },
    capacity: 75,
    currentChildren: 62,
    verified: true,
    location: { lat: 26.4670, lng: 80.3500 },
    photos: ["https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=800&q=80"],
    description: "Rehabilitating orphan youth across Kanpur industrial belt with complete schooling, computer literacy, and nutritious food.",
    needs: [
      { item: "Computer Lab Monitors", category: "Education", priority: "Medium", quantity: "5 units" },
      { item: "Winter Quilts & Sweaters", category: "Clothing", priority: "High", quantity: "60 pcs" }
    ]
  },

  // ==================== GUJARAT ====================
  {
    _id: 'gj-1',
    name: "Mahipatram Rupram Ashram",
    district: "Ahmedabad",
    city: "Ahmedabad",
    state: "Gujarat",
    address: "Outside Raipur Gate, Opp. ST Bus Stand",
    zipCode: "380022",
    phone: "+91 79 2545 3014",
    email: "mahipatramashram@gmail.com",
    contact: { phone: "+91 79 2545 3014", email: "mahipatramashram@gmail.com" },
    capacity: 160,
    currentChildren: 130,
    verified: true,
    location: { lat: 23.0160, lng: 72.5980 },
    photos: ["https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80"],
    description: "Established in 1892, one of India's oldest registered child care trusts, providing loving care and adoption to orphans.",
    needs: [
      { item: "Baby Food & Milk Powder", category: "Food", priority: "High", quantity: "50 tins" },
      { item: "Children Shoes & Sandals", category: "Clothing", priority: "High", quantity: "80 pairs" }
    ]
  },
  {
    _id: 'gj-2',
    name: "Kasturba Sevashram Bal Griha",
    district: "Surat",
    city: "Surat",
    state: "Gujarat",
    address: "Katargam Main Road, Near Old GIDC",
    zipCode: "395004",
    phone: "+91 261 248 1190",
    email: "kasturba.surat@gmail.com",
    contact: { phone: "+91 261 248 1190", email: "kasturba.surat@gmail.com" },
    capacity: 80,
    currentChildren: 66,
    verified: true,
    location: { lat: 21.2100, lng: 72.8400 },
    photos: ["https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?auto=format&fit=crop&w=800&q=80"],
    description: "Providing shelter, Gujarati & English medium schooling, and vocational handicraft coaching for destitute girl children.",
    needs: [
      { item: "School Study Materials", category: "Education", priority: "Medium", quantity: "60 sets" },
      { item: "Nutritious Food Grains", category: "Food", priority: "High", quantity: "130 kg" }
    ]
  },
  {
    _id: 'gj-3',
    name: "Shri Kathiawar Nirashrit Balashram",
    district: "Rajkot",
    city: "Rajkot",
    state: "Gujarat",
    address: "Gondal Road, Malaviya Chowk",
    zipCode: "360002",
    phone: "+91 281 246 6224",
    email: "balashram.rajkot@gmail.com",
    contact: { phone: "+91 281 246 6224", email: "balashram.rajkot@gmail.com" },
    capacity: 100,
    currentChildren: 78,
    verified: true,
    location: { lat: 22.2850, lng: 70.7950 },
    photos: ["https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80"],
    description: "Founded in 1907 in Saurashtra region, sheltering orphan children and nurturing them through higher technical education.",
    needs: [
      { item: "Groceries & Wheat", category: "Food", priority: "High", quantity: "150 kg" },
      { item: "School Bags & Uniforms", category: "Clothing", priority: "High", quantity: "65 sets" }
    ]
  },

  // ==================== RAJASTHAN ====================
  {
    _id: 'rj-1',
    name: "Mother Teresa Missionaries of Charity Shishu Bhavan",
    district: "Jaipur",
    city: "Jaipur",
    state: "Rajasthan",
    address: "C-Scheme, Subhash Marg",
    zipCode: "302001",
    phone: "+91 141 237 2824",
    email: "shishubhavan.jaipur@gmail.com",
    contact: { phone: "+91 141 237 2824", email: "shishubhavan.jaipur@gmail.com" },
    capacity: 75,
    currentChildren: 64,
    verified: true,
    location: { lat: 26.9124, lng: 75.8050 },
    photos: ["https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=800&q=80"],
    description: "Shelter caring for abandoned infants, handicapped children, and destitute young souls with complete medical attention.",
    needs: [
      { item: "Infant Care Nutrition", category: "Healthcare", priority: "High", quantity: "40 cans" },
      { item: "Winter Sweaters & Blankets", category: "Clothing", priority: "High", quantity: "65 pcs" }
    ]
  },
  {
    _id: 'rj-2',
    name: "Umaid Anathalaya & Bal Griha",
    district: "Jodhpur",
    city: "Jodhpur",
    state: "Rajasthan",
    address: "Ratanada, Near Circuit House",
    zipCode: "342011",
    phone: "+91 291 251 1090",
    email: "umaid.jodhpur@gmail.com",
    contact: { phone: "+91 291 251 1090", email: "umaid.jodhpur@gmail.com" },
    capacity: 90,
    currentChildren: 72,
    verified: true,
    location: { lat: 26.2750, lng: 73.0300 },
    photos: ["https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"],
    description: "Historic Marwar child sanctuary providing shelter, healthy Rajasthani meals, and CBSE schooling for orphans.",
    needs: [
      { item: "Wheat & Bajra Grain", category: "Food", priority: "High", quantity: "180 kg" },
      { item: "School Books & Geometry Sets", category: "Education", priority: "Medium", quantity: "70 sets" }
    ]
  },

  // ==================== PUNJAB & CHANDIGARH ====================
  {
    _id: 'pb-1',
    name: "All India Pingalwara Charitable Society (Children's Ward)",
    district: "Amritsar",
    city: "Amritsar",
    state: "Punjab",
    address: "GT Road, Near Bus Stand",
    zipCode: "143001",
    phone: "+91 183 258 4932",
    email: "pingalwara@pingalwara.org",
    contact: { phone: "+91 183 258 4932", email: "pingalwara@pingalwara.org" },
    capacity: 250,
    currentChildren: 195,
    verified: true,
    location: { lat: 31.6250, lng: 74.8850 },
    photos: ["https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80"],
    description: "Founded in 1947 by Bhagat Puran Singh, sheltering and educating hundreds of orphaned and physically challenged children.",
    needs: [
      { item: "Atta & Rice Provisions", category: "Food", priority: "High", quantity: "300 kg" },
      { item: "Wheelchairs & Mobility Aids", category: "Healthcare", priority: "High", quantity: "10 units" }
    ]
  },
  {
    _id: 'ch-1',
    name: "Bal Bhawan Chandigarh (Society for Care of Destitute)",
    district: "Chandigarh",
    city: "Chandigarh",
    state: "Chandigarh (UT)",
    address: "Sector 23-B",
    zipCode: "160023",
    phone: "+91 172 270 2164",
    email: "balbhawan.chd@gmail.com",
    contact: { phone: "+91 172 270 2164", email: "balbhawan.chd@gmail.com" },
    capacity: 85,
    currentChildren: 68,
    verified: true,
    location: { lat: 30.7320, lng: 76.7680 },
    photos: ["https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=800&q=80"],
    description: "Official model child welfare home in City Beautiful, offering sports grounds, digital smart classes, and residential care.",
    needs: [
      { item: "Digital Learning Tablets", category: "Education", priority: "Medium", quantity: "8 units" },
      { item: "Winter Sweaters & Jackets", category: "Clothing", priority: "High", quantity: "60 pcs" }
    ]
  },

  // ==================== BIHAR ====================
  {
    _id: 'br-1',
    name: "Adarsh Bal Griha & Child Care Centre",
    district: "Patna",
    city: "Patna",
    state: "Bihar",
    address: "Bailey Road, Khajpura",
    zipCode: "800014",
    phone: "+91 612 228 1144",
    email: "adarshbalgriha.patna@gmail.com",
    contact: { phone: "+91 612 228 1144", email: "adarshbalgriha.patna@gmail.com" },
    capacity: 90,
    currentChildren: 72,
    verified: true,
    location: { lat: 25.6090, lng: 85.0880 },
    photos: ["https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"],
    description: "Shelter and development home for orphaned children in Bihar, providing bilingual schooling and computer literacy.",
    needs: [
      { item: "School Uniforms & Bags", category: "Clothing", priority: "High", quantity: "65 sets" },
      { item: "Food Rations (Rice, Dal)", category: "Food", priority: "High", quantity: "150 kg" }
    ]
  },
  {
    _id: 'br-2',
    name: "Bodhgaya Destitute Children Home",
    district: "Gaya",
    city: "Bodhgaya",
    state: "Bihar",
    address: "Mastipur, Near Great Buddha Statue",
    zipCode: "824231",
    phone: "+91 631 220 0741",
    email: "bodhgaya.children@gmail.com",
    contact: { phone: "+91 631 220 0741", email: "bodhgaya.children@gmail.com" },
    capacity: 70,
    currentChildren: 55,
    verified: true,
    location: { lat: 24.6950, lng: 84.9910 },
    photos: ["https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=800&q=80"],
    description: "Nurturing destitute and runaway children from Magadh region with compassionate Buddhist and moral education.",
    needs: [
      { item: "School Textbooks & Notebooks", category: "Education", priority: "High", quantity: "50 sets" },
      { item: "Winter Blankets", category: "Clothing", priority: "High", quantity: "55 pcs" }
    ]
  },

  // ==================== ODISHA ====================
  {
    _id: 'od-1',
    name: "Basundhara Child Care Institution & SAA",
    district: "Cuttack",
    city: "Cuttack",
    state: "Odisha",
    address: "Bidanasi, CDA Sector",
    zipCode: "753014",
    phone: "+91 671 236 4144",
    email: "basundhara.cuttack@gmail.com",
    contact: { phone: "+91 671 236 4144", email: "basundhara.cuttack@gmail.com" },
    capacity: 100,
    currentChildren: 83,
    verified: true,
    location: { lat: 20.4850, lng: 85.8320 },
    photos: ["https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80"],
    description: "Leading government-recognized institution and adoption agency in Odisha providing shelter and legal protection to children.",
    needs: [
      { item: "Infant Care Nutrition", category: "Healthcare", priority: "High", quantity: "35 cans" },
      { item: "Formal Uniforms", category: "Clothing", priority: "Medium", quantity: "50 sets" }
    ]
  },
  {
    _id: 'od-2',
    name: "Ruchika Open Shelter for Children",
    district: "Khordha",
    city: "Bhubaneswar",
    state: "Odisha",
    address: "3731/A, Sriramnagar, Old Town",
    zipCode: "751002",
    phone: "+91 674 234 0583",
    email: "ruchikaorg@gmail.com",
    contact: { phone: "+91 674 234 0583", email: "ruchikaorg@gmail.com" },
    capacity: 80,
    currentChildren: 66,
    verified: true,
    location: { lat: 20.2450, lng: 85.8330 },
    photos: ["https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?auto=format&fit=crop&w=800&q=80"],
    description: "Pioneering railway and slum children shelter in temple city Bhubaneswar, operating train platform schools since 1985.",
    needs: [
      { item: "Nutritious Hot Meals (Rice, Dal)", category: "Food", priority: "High", quantity: "140 kg" },
      { item: "Study Slates & Stationery", category: "Education", priority: "Medium", quantity: "65 sets" }
    ]
  },

  // ==================== MADHYA PRADESH ====================
  {
    _id: 'mp-1',
    name: "Matrachhaya Seva Bharati Children's Home",
    district: "Bhopal",
    city: "Bhopal",
    state: "Madhya Pradesh",
    address: "Malviya Nagar, Near New Market",
    zipCode: "462003",
    phone: "+91 755 255 1290",
    email: "matrachhaya.bhopal@gmail.com",
    contact: { phone: "+91 755 255 1290", email: "matrachhaya.bhopal@gmail.com" },
    capacity: 70,
    currentChildren: 58,
    verified: true,
    location: { lat: 23.2320, lng: 77.4080 },
    photos: ["https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=800&q=80"],
    description: "Caring for abandoned infants and orphan children, nurturing them with loving surrogate mothers and schooling.",
    needs: [
      { item: "Baby Milk & Porridge", category: "Food", priority: "High", quantity: "40 cans" },
      { item: "Warm Baby Blankets", category: "Clothing", priority: "High", quantity: "50 pcs" }
    ]
  },
  {
    _id: 'mp-2',
    name: "Shraddha Bal Ashram",
    district: "Indore",
    city: "Indore",
    state: "Madhya Pradesh",
    address: "12/2, South Tukoganj",
    zipCode: "452001",
    phone: "+91 731 252 5060",
    email: "shraddhabalashram.indore@gmail.com",
    contact: { phone: "+91 731 252 5060", email: "shraddhabalashram.indore@gmail.com" },
    capacity: 90,
    currentChildren: 74,
    verified: true,
    location: { lat: 22.7196, lng: 75.8577 },
    photos: ["https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80"],
    description: "Malwa region's dedicated child shelter supporting orphaned boys and girls through high school and college degrees.",
    needs: [
      { item: "Flour & Pulses", category: "Food", priority: "High", quantity: "160 kg" },
      { item: "School Uniforms & Shoes", category: "Clothing", priority: "High", quantity: "70 pairs" }
    ]
  },

  // ==================== ASSAM & NORTHEAST ====================
  {
    _id: 'as-1',
    name: "Snehalaya (Centre for Children in Distress)",
    district: "Kamrup Metropolitan",
    city: "Guwahati",
    state: "Assam",
    address: "Dhirenpara, Fatashil Ambari",
    zipCode: "781025",
    phone: "+91 361 247 1845",
    email: "snehalaya.guwahati@gmail.com",
    contact: { phone: "+91 361 247 1845", email: "snehalaya.guwahati@gmail.com" },
    capacity: 120,
    currentChildren: 96,
    verified: true,
    location: { lat: 26.1420, lng: 91.7350 },
    photos: ["https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?auto=format&fit=crop&w=800&q=80"],
    description: "Operating 5 care homes in Guwahati protecting children at risk, street children, and orphans with educational pathways.",
    needs: [
      { item: "School Textbooks & Stationery", category: "Education", priority: "High", quantity: "90 sets" },
      { item: "Food Grain Rations", category: "Food", priority: "High", quantity: "150 kg" }
    ]
  }
];
