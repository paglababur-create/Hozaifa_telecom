
import React from 'react';
import { Product, Service } from './types.ts';

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'ফ্লেক্সিলোড ও রিচার্জ',
    description: 'জিপি, রবি, বাংলালিংক, এবং টেলিটক রিচার্জ মাত্র ১ মিনিটে।',
    icon: '📱'
  },
  {
    id: 's2',
    title: 'মোবাইল ব্যাংকিং',
    description: 'বিকাশ, নগদ, রকেট এর মাধ্যমে দ্রুত টাকা লেনদেন।',
    icon: '💸'
  },
  {
    id: 's3',
    title: 'মোবাইল রিপেয়ারিং',
    description: 'দক্ষ টেকনিশিয়ান দ্বারা সব ধরণের মোবাইল মেরামত।',
    icon: '🛠️'
  },
  {
    id: 's4',
    title: 'নতুন সিম কার্ড',
    description: 'সব অপারেটরের নতুন সিম কার্ড এবং বায়োমেট্রিক নিবন্ধন।',
    icon: '🆔'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Samsung 25W Charger',
    price: 1200,
    category: 'Accessory',
    image: 'https://picsum.photos/seed/charger/400/300',
    description: 'Original fast charging adapter for Samsung devices.'
  },
  {
    id: 'p2',
    name: 'Redmi Buds 4 Lite',
    price: 2450,
    category: 'Accessory',
    image: 'https://picsum.photos/seed/earbuds/400/300',
    description: 'Premium sound quality with wireless convenience.'
  },
  {
    id: 'p3',
    name: 'iPhone 15 Pro Case',
    price: 850,
    category: 'Accessory',
    image: 'https://picsum.photos/seed/case/400/300',
    description: 'Durable and stylish protection for your iPhone.'
  },
  {
    id: 'p4',
    name: 'Anker PowerBank 10000mAh',
    price: 3200,
    category: 'Accessory',
    image: 'https://picsum.photos/seed/powerbank/400/300',
    description: 'High capacity portable charger for long trips.'
  }
];
