export type BranchId = 'akota' | 'alkapuri' | 'alkapuri_3';

export interface PricingPlan {
  type: string;
  price: string;
  popular?: boolean;
}

export interface AmenityItem {
  title: string;
}

export interface Branch {
  id: BranchId;
  name: string;
  subtitle: string;
  forWhom: string;
  address: string;
  phone: string;
  displayPhone: string;
  email: string;
  mapUrl: string;
  mapEmbedUrl: string;
  description: string;
  images: string[];
  pricing: PricingPlan[];
  amenities: AmenityItem[];
}

export const branchData: Record<BranchId, Branch> = {
  akota: {
    id: 'akota',
    name: 'RADHE SHYAM PG',
    subtitle: 'Akota, Vadodara',
    forWhom: 'Girls & Boys',
    address: 'Silver Square, apartments, Shree Nagar Society, Akota, Vadodara, Gujarat 390020',
    phone: '919316698524',
    displayPhone: '+91 93166 98524',
    email: 'radhesyampg7373@gmail.com',
    mapUrl: 'https://www.google.com/maps/place/Radhe+Shyam+Pg/data=!4m2!3m1!1s0x0:0xf331343bedc97d9b?sa=X&ved=1t:2428&hl=en-US&ictx=111',
    mapEmbedUrl: 'https://maps.google.com/maps?width=100%25&height=600&hl=en&q=Silver%20Square,%20apartments,%20Shree%20Nagar%20Society,%20Akota,%20Vadodara+(Radhe%20Shyam%20PG)&t=&z=15&ie=UTF8&iwloc=B&output=embed',
    description: 'Premium Paying Guest accommodation for Girls & Boys focusing on safety, comfort, and community. Your home away from home.',
    images: [
      'https://iili.io/CNTshBV.png',
      'https://iili.io/CNTQw5F.png',
      'https://iili.io/CNTt9GR.png',
      'https://iili.io/CNTbJet.png',
      'https://iili.io/CNTpm1j.png',
      'https://iili.io/CNuHfUv.png',
      'https://iili.io/CNuJs3b.png'
    ],
    pricing: [
      { type: 'Starting Rent', price: '₹4,500', popular: false },
      { type: 'Triple Sharing', price: '₹6,000', popular: false },
      { type: 'Double Sharing', price: '₹7,500', popular: true }
    ],
    amenities: [
      { title: 'Air Conditioned Rooms' },
      { title: 'Refrigerator' },
      { title: 'Fully Automatic Washing Machine' },
      { title: 'RO Drinking Water' },
      { title: '24×7 Hot Water (Geyser)' },
      { title: 'High-speed Wi-Fi' },
      { title: 'Daily Housekeeping' },
      { title: '24×7 CCTV Security' }
    ]
  },
  alkapuri: {
    id: 'alkapuri',
    name: 'RADHE SHYAM PG',
    subtitle: 'Ellora Park, Vadodara',
    forWhom: 'Girls & Boys',
    address: 'VIP Apartment, Near Genda Circle, Atmajyoti Asaram Road, Ellora Park, Vadodara, Gujarat 390023',
    phone: '919316698524',
    displayPhone: '+91 93166 98524',
    email: 'radheshyampg7070@gmail.com',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=VIP+Apartment+Near+Genda+Circle+Atmajyoti+Asaram+Road+Ellora+Park+Vadodara+390023',
    mapEmbedUrl: 'https://maps.google.com/maps?width=100%25&height=600&hl=en&q=VIP%20Apartment,%20Near%20Genda%20Circle,%20Atmajyoti%20Asaram%20Road,%20Ellora%20Park,%20Vadodara,%20Gujarat%20390023+(Radhe%20Shyam%20PG)&t=&z=17&ie=UTF8&iwloc=B&output=embed',
    description: 'Radhe Shyam PG is a premium PG in Ellora Park, Vadodara, offering a safe, comfortable, and well-maintained stay for students and working professionals.',
    images: [
      'https://iili.io/Cv48mqg.jpg',
      'https://iili.io/Cv4SrQt.jpg',
      'https://iili.io/Cv464rF.jpg',
      'https://iili.io/Cv44TFe.jpg',
      'https://iili.io/Cv4krQe.jpg',
      'https://iili.io/Cv4vbS4.jpg'
    ],
    pricing: [
      { type: 'Starting From', price: '₹4,500', popular: false },
      { type: '3 Sharing AC', price: '₹6,000', popular: false },
      { type: '2 Sharing AC', price: '₹7,500', popular: true }
    ],
    amenities: [
      { title: 'Air Conditioned Rooms' },
      { title: 'Refrigerator' },
      { title: 'Fully Automatic Washing Machine' },
      { title: 'RO Drinking Water' },
      { title: '24×7 Hot Water (Geyser)' },
      { title: 'High-Speed Wi-Fi' },
      { title: '24×7 CCTV Security' },
      { title: 'Modern Modular Kitchen' },
      { title: 'Gas Stove Facility' },
      { title: 'Comfortable Personal Bed' },
      { title: 'Individual Locker' },
      { title: 'Attached Bathroom & Private Balcony' },
      { title: 'Daily Housekeeping & Cleaning' },
      { title: 'Electricity Included (AC charged separately)' }
    ]
  },
  alkapuri_3: {
    id: 'alkapuri_3',
    name: 'RADHE SHYAM PG',
    subtitle: 'Alkapuri, Vadodara',
    forWhom: 'Girls & Boys',
    address: 'Punam Apartment, Near Mahalaxmi Provision Store, Alkapuri, Vadodara, Gujarat – 390007, India',
    phone: '919316698524',
    displayPhone: '+91 93166 98524',
    email: 'radheshyampg7070@gmail.com',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Punam+Apartment+Near+Mahalaxmi+Provision+Store+Alkapuri+Vadodara+Gujarat+390007+India',
    mapEmbedUrl: 'https://maps.google.com/maps?width=100%25&height=600&hl=en&q=Punam%20Apartment,%20Near%20Mahalaxmi%20Provision%20Store,%20Alkapuri,%20Vadodara,%20Gujarat%20390007,%20India+(Radhe%20Shyam%20PG)&t=&z=17&ie=UTF8&iwloc=B&output=embed',
    description: 'Radhe Shyam PG is a premium PG in Alkapuri, Vadodara, offering a safe, comfortable, and well-maintained stay for students and working professionals.',
    images: [
      'https://iili.io/oRELH1p.png',
      'https://iili.io/oREQTMv.png',
      'https://iili.io/oREZ8mX.png',
      'https://iili.io/oREDuPj.png',
      'https://iili.io/oREmHEG.png',
      'https://iili.io/oREmSa4.png'
    ],
    pricing: [
      { type: 'Starting From', price: '₹4,500', popular: false },
      { type: '3 Sharing AC', price: '₹6,000', popular: false },
      { type: '2 Sharing AC', price: '₹7,000', popular: true }
    ],
    amenities: [
      { title: 'Air Conditioned Rooms' },
      { title: 'Refrigerator' },
      { title: 'Fully Automatic Washing Machine' },
      { title: 'RO Drinking Water' },
      { title: '24×7 Hot Water (Geyser)' },
      { title: 'High-Speed Wi-Fi' },
      { title: '24×7 CCTV Security' },
      { title: 'Modern Modular Kitchen' },
      { title: 'Gas Stove Facility' },
      { title: 'Comfortable Personal Bed' },
      { title: 'Individual Locker' },
      { title: 'Attached Bathroom & Private Balcony' },
      { title: 'Daily Housekeeping & Cleaning' },
      { title: 'Electricity Included (AC charged separately)' }
    ]
  }
};
