export interface PhoneModel {
  id: string;
  name: string;
  brand: string;
  glassGroupId: string;
  coverGroupId: string;
}

export interface CompatibilityGroup {
  id: string;
  type: 'glass' | 'cover';
  compatibleModels: string[];
}

export const MODELS: PhoneModel[] = [
  // Realme / Oppo / Vivo (Common BBK Group frames)
  { id: '1', name: 'Realme 8s 5G', brand: 'Realme', glassGroupId: 'glass-r8s', coverGroupId: 'cover-r8s' },
  { id: '2', name: 'Realme 8 5G', brand: 'Realme', glassGroupId: 'glass-r8s', coverGroupId: 'cover-r8s' },
  { id: '3', name: 'Narzo 30 5G', brand: 'Realme', glassGroupId: 'glass-r8s', coverGroupId: 'cover-r8s' },
  { id: '14', name: 'Vivo Y20', brand: 'Vivo', glassGroupId: 'glass-v20', coverGroupId: 'cover-v20' },
  { id: '15', name: 'Vivo Y12s', brand: 'Vivo', glassGroupId: 'glass-v20', coverGroupId: 'cover-v20' },
  { id: '18', name: 'Oppo A54', brand: 'Oppo', glassGroupId: 'glass-oa54', coverGroupId: 'cover-oa54' },
  { id: '19', name: 'Oppo A55', brand: 'Oppo', glassGroupId: 'glass-oa54', coverGroupId: 'cover-oa55' },
  { id: '20', name: 'Vivo Y21', brand: 'Vivo', glassGroupId: 'glass-r8s', coverGroupId: 'cover-v21' },
  { id: '21', name: 'Vivo Y33s', brand: 'Vivo', glassGroupId: 'glass-r8s', coverGroupId: 'cover-v21' },
  { id: '22', name: 'Realme C35', brand: 'Realme', glassGroupId: 'glass-rc35', coverGroupId: 'cover-rc35' },
  { id: '23', name: 'Realme Narzo 50A Prime', brand: 'Realme', glassGroupId: 'glass-rc35', coverGroupId: 'cover-rc35' },

  // Apple
  { id: '4', name: 'iPhone 13', brand: 'Apple', glassGroupId: 'glass-ip13', coverGroupId: 'cover-ip13' },
  { id: '5', name: 'iPhone 14', brand: 'Apple', glassGroupId: 'glass-ip13', coverGroupId: 'cover-ip14' },
  { id: '10', name: 'iPhone 11', brand: 'Apple', glassGroupId: 'glass-ip11', coverGroupId: 'cover-ip11' },
  { id: '11', name: 'iPhone XR', brand: 'Apple', glassGroupId: 'glass-ip11', coverGroupId: 'cover-ipxr' },
  { id: '12', name: 'iPhone 12', brand: 'Apple', glassGroupId: 'glass-ip12', coverGroupId: 'cover-ip12' },
  { id: '13', name: 'iPhone 12 Pro', brand: 'Apple', glassGroupId: 'glass-ip12', coverGroupId: 'cover-ip12' },
  { id: '24', name: 'iPhone 13 Pro', brand: 'Apple', glassGroupId: 'glass-ip13', coverGroupId: 'cover-ip13p' },
  { id: '25', name: 'iPhone 14 Pro', brand: 'Apple', glassGroupId: 'glass-ip14p', coverGroupId: 'cover-ip14p' },
  { id: '26', name: 'iPhone 15', brand: 'Apple', glassGroupId: 'glass-ip15', coverGroupId: 'cover-ip15' },
  { id: '27', name: 'iPhone 15 Pro', brand: 'Apple', glassGroupId: 'glass-ip15p', coverGroupId: 'cover-ip15p' },
  { id: '28', name: 'iPhone 11 Pro Max', brand: 'Apple', glassGroupId: 'glass-ip11pm', coverGroupId: 'cover-ip11pm' },
  { id: '29', name: 'iPhone XS Max', brand: 'Apple', glassGroupId: 'glass-ip11pm', coverGroupId: 'cover-ipxsm' },

  // Samsung
  { id: '6', name: 'Samsung A14', brand: 'Samsung', glassGroupId: 'glass-sa14', coverGroupId: 'cover-sa14' },
  { id: '7', name: 'Samsung M14', brand: 'Samsung', glassGroupId: 'glass-sa14', coverGroupId: 'cover-sa14' },
  { id: '30', name: 'Samsung A13', brand: 'Samsung', glassGroupId: 'glass-sa13', coverGroupId: 'cover-sa13' },
  { id: '31', name: 'Samsung A04s', brand: 'Samsung', glassGroupId: 'glass-sa13', coverGroupId: 'cover-sa04s' },
  { id: '32', name: 'Samsung S23', brand: 'Samsung', glassGroupId: 'glass-ss23', coverGroupId: 'cover-ss23' },
  { id: '33', name: 'Samsung S22', brand: 'Samsung', glassGroupId: 'glass-ss22', coverGroupId: 'cover-ss22' },
  { id: '34', name: 'Samsung A54', brand: 'Samsung', glassGroupId: 'glass-sa54', coverGroupId: 'cover-sa54' },
  { id: '35', name: 'Samsung A34', brand: 'Samsung', glassGroupId: 'glass-sa34', coverGroupId: 'cover-sa34' },
  { id: '36', name: 'Samsung M34', brand: 'Samsung', glassGroupId: 'glass-sa34', coverGroupId: 'cover-sm34' },

  // Xiaomi / Redmi / Poco
  { id: '8', name: 'Redmi Note 10 Pro', brand: 'Xiaomi', glassGroupId: 'glass-rn10p', coverGroupId: 'cover-rn10p' },
  { id: '9', name: 'Poco X3', brand: 'Xiaomi', glassGroupId: 'glass-rn10p', coverGroupId: 'cover-rn10p' },
  { id: '16', name: 'Redmi Note 11', brand: 'Xiaomi', glassGroupId: 'glass-rn11', coverGroupId: 'cover-rn11' },
  { id: '17', name: 'Redmi Note 11S', brand: 'Xiaomi', glassGroupId: 'glass-rn11', coverGroupId: 'cover-rn11' },
  { id: '37', name: 'Redmi 9', brand: 'Xiaomi', glassGroupId: 'glass-r9', coverGroupId: 'cover-r9' },
  { id: '38', name: 'Redmi 9 Prime', brand: 'Xiaomi', glassGroupId: 'glass-r9', coverGroupId: 'cover-r9' },
  { id: '39', name: 'Poco M2', brand: 'Xiaomi', glassGroupId: 'glass-r9', coverGroupId: 'cover-r9' },
  { id: '40', name: 'Redmi 12 5G', brand: 'Xiaomi', glassGroupId: 'glass-r12', coverGroupId: 'cover-r12' },
  { id: '41', name: 'Poco M6 Pro 5G', brand: 'Xiaomi', glassGroupId: 'glass-r12', coverGroupId: 'cover-r12' },

  // Others
  { id: '42', name: 'Infinix Hot 11', brand: 'Infinix', glassGroupId: 'glass-r9', coverGroupId: 'cover-ih11' },
  { id: '43', name: 'Tecno Spark 8', brand: 'Tecno', glassGroupId: 'glass-rn11', coverGroupId: 'cover-ts8' },
  { id: '44', name: 'iPhone 15 Pro Max', brand: 'Apple', glassGroupId: 'glass-ip15pm', coverGroupId: 'cover-ip15pm' },
  { id: '45', name: 'iPhone 14 Pro Max', brand: 'Apple', glassGroupId: 'glass-ip14pm', coverGroupId: 'cover-ip14pm' },
  { id: '46', name: 'Samsung S23 Ultra', brand: 'Samsung', glassGroupId: 'glass-ss23u', coverGroupId: 'cover-ss23u' },
  { id: '47', name: 'Samsung S24 Ultra', brand: 'Samsung', glassGroupId: 'glass-ss24u', coverGroupId: 'cover-ss24u' },
  { id: '48', name: 'Realme 11 Pro+', brand: 'Realme', glassGroupId: 'glass-curved', coverGroupId: 'cover-r11pp' },
  { id: '49', name: 'Realme 12 Pro+', brand: 'Realme', glassGroupId: 'glass-curved', coverGroupId: 'cover-r12pp' },
  { id: '50', name: 'iPhone 7', brand: 'Apple', glassGroupId: 'glass-ip7', coverGroupId: 'cover-ip7' },
  { id: '51', name: 'iPhone 8', brand: 'Apple', glassGroupId: 'glass-ip7', coverGroupId: 'cover-ip7' },
  { id: '52', name: 'iPhone SE 2022', brand: 'Apple', glassGroupId: 'glass-ip7', coverGroupId: 'cover-ip7' },
  { id: '53', name: 'Redmi Note 12 Pro', brand: 'Xiaomi', glassGroupId: 'glass-rn12p', coverGroupId: 'cover-rn12p' },
  { id: '54', name: 'Poco X5 Pro', brand: 'Xiaomi', glassGroupId: 'glass-rn12p', coverGroupId: 'cover-rn12p' },
];

export const GROUPS: CompatibilityGroup[] = [
  {
    id: 'glass-r8s',
    type: 'glass',
    compatibleModels: ['Realme 8s 5G', 'Realme 8 5G', 'Narzo 30 5G', 'Vivo Y21', 'Vivo Y33s', 'Vivo V23e', 'Oppo A74']
  },
  {
    id: 'cover-r8s',
    type: 'cover',
    compatibleModels: ['Realme 8s 5G', 'Realme 8 5G', 'Narzo 30 5G']
  },
  {
    id: 'glass-ip13',
    type: 'glass',
    compatibleModels: ['iPhone 13', 'iPhone 13 Pro', 'iPhone 14']
  },
  {
    id: 'glass-ip11',
    type: 'glass',
    compatibleModels: ['iPhone 11', 'iPhone XR']
  },
  {
    id: 'glass-ip12',
    type: 'glass',
    compatibleModels: ['iPhone 12', 'iPhone 12 Pro']
  },
  {
    id: 'glass-ip11pm',
    type: 'glass',
    compatibleModels: ['iPhone 11 Pro Max', 'iPhone XS Max']
  },
  {
    id: 'glass-v20',
    type: 'glass',
    compatibleModels: ['Vivo Y20', 'Vivo Y20i', 'Vivo Y20G', 'Vivo Y12s', 'Vivo Y15s', 'Realme C11']
  },
  {
    id: 'glass-rn11',
    type: 'glass',
    compatibleModels: ['Redmi Note 11', 'Redmi Note 11S', 'Poco M4 Pro', 'Samsung A23', 'Tecno Spark 8']
  },
  {
    id: 'glass-oa54',
    type: 'glass',
    compatibleModels: ['Oppo A54', 'Oppo A55', 'Realme 8i', 'Narzo 50']
  },
  {
    id: 'glass-sa14',
    type: 'glass',
    compatibleModels: ['Samsung Galaxy A14 5G', 'Samsung Galaxy M14 5G']
  },
  {
    id: 'glass-sa13',
    type: 'glass',
    compatibleModels: ['Samsung A13', 'Samsung A04s', 'Samsung M13']
  },
  {
    id: 'glass-r9',
    type: 'glass',
    compatibleModels: ['Redmi 9', 'Redmi 9 Prime', 'Poco M2', 'Infinix Hot 11', 'Infinix Hot 12 Play']
  },
  {
    id: 'glass-rc35',
    type: 'glass',
    compatibleModels: ['Realme C35', 'Narzo 50A Prime', 'Realme C31']
  },
  {
    id: 'glass-r12',
    type: 'glass',
    compatibleModels: ['Redmi 12 5G', 'Poco M6 Pro 5G', 'Redmi Note 12 4G']
  },
  {
    id: 'glass-ip7',
    type: 'glass',
    compatibleModels: ['iPhone 7', 'iPhone 8', 'iPhone SE 2', 'iPhone SE 3']
  },
  {
    id: 'glass-rn12p',
    type: 'glass',
    compatibleModels: ['Redmi Note 12 Pro 5G', 'Poco X5 Pro 5G', 'Redmi Note 11 Pro 5G']
  },
  {
    id: 'glass-ip15pm',
    type: 'glass',
    compatibleModels: ['iPhone 15 Pro Max']
  },
  {
    id: 'glass-curved',
    type: 'glass',
    compatibleModels: ['Realme 11 Pro+', 'Realme 12 Pro+', 'Oppo Reno 10 Pro', 'Vivo V29']
  }
];
