// Mock database for Wave Clone App

export const userData = {
  pin: '1234',
  accountNumber: '1803',
  balance: 230,
  balanceVisible: true,
  phoneNumber: '77 795 18 03',
  name: 'Fatima Diouf',
};

export const transactions = [
  {
    id: '1',
    type: 'payment',
    description: 'Paiement Evolution',
    amount: -11,
    date: '18 October 2025 at 23:10',
  },
  {
    id: '2',
    type: 'vault_transfer',
    description: 'Transfert vers coffre - Emergency',
    amount: -10000,
    date: '18 October 2025 at 16:52',
  },
  {
    id: '3',
    type: 'received',
    description: 'Received from Fatoumata D 76 622 91 38',
    amount: 10000,
    date: '18 October 2025 at 16:52',
  },
  {
    id: '4',
    type: 'vault_transfer',
    description: 'Transfert vers coffre - Emergency',
    amount: -54000,
    date: '18 October 2025 at 16:50',
  },
  {
    id: '5',
    type: 'sent',
    description: 'Sent to Moussa S 78 793 74 64',
    amount: -3030,
    date: '18 October 2025 at 15:20',
  },
  {
    id: '6',
    type: 'deposit',
    description: 'Dépôt',
    amount: 52000,
    date: '18 October 2025 at 09:27',
  },
];

export const vaults = [
  {
    id: '1',
    name: 'Principal Vault',
    balance: 300.005,
    color: '#FFB6C1',
    icon: '🔐',
  },
  {
    id: '2',
    name: 'Emergency',
    balance: 118.0,
    color: '#ADD8E6',
    icon: '⚠️',
  },
  {
    id: '3',
    name: 'Bills',
    balance: 200.1,
    color: '#FFFFE0',
    icon: '💡',
  },
  {
    id: '4',
    name: 'Dieyna',
    balance: 0,
    color: '#90EE90',
    icon: '💰',
  },
];

export const contacts = [
  {
    id: '1',
    name: 'My Abdoul Akhad',
    phoneNumber: '77 519 89 33',
    isFavorite: true,
  },
  {
    id: '2',
    name: 'Nabou Daust',
    phoneNumber: '77 388 85 09',
    isFavorite: true,
  },
  {
    id: '3',
    name: 'Ibrahima S',
    phoneNumber: '77 935 69 10',
    isFavorite: true,
  },
];

export const rewards = [
  {
    id: '1',
    title: 'Bonus de 50F',
    description: 'gagné le 1 octobre',
    status: 'awarded',
  },
  {
    id: '2',
    title: "Bonus jusqu'a 25...",
    description: 'sur votre prochain paiement de carburant',
    status: 'expired',
  },
];

export const totalRewards = 2650;

export const banks = [
  { id: '1', name: 'Afrika Banque Sénégal' },
  { id: '2', name: 'BGFIBank SÉNÉGAL' },
  { id: '3', name: 'BIMAO' },
  { id: '4', name: 'BOA' },
  { id: '5', name: 'Banque Atlantique' },
];

export const vaultCategories = [
  { id: '1', name: 'Emergency', emoji: '⚠️', color: '#ADD8E6' },
  { id: '2', name: 'Health', emoji: '🤕', color: '#FFB6C1' },
  { id: '3', name: 'Bills', emoji: '💡', color: '#FFFFE0' },
  { id: '4', name: 'Celebrations', emoji: '🎂', color: '#FFE4E1' },
  { id: '5', name: 'Studies', emoji: '📚', color: '#E6E6FA' },
  { id: '6', name: 'Business', emoji: '💼', color: '#F5DEB3' },
  { id: '7', name: 'Travel', emoji: '✈️', color: '#B0E0E6' },
  { id: '8', name: 'Tontine', emoji: '👥', color: '#D3D3D3' },
  { id: '9', name: 'Other', emoji: '💰', color: '#98FB98' },
];