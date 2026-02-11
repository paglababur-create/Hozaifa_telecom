
export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Phone' | 'Accessory' | 'Service';
  image: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
