export interface Property {
  id: string;
  title: string;
  price: string;
  location: string;
  beds: number;
  baths: number;
  area: string;
  image: string;
  type: 'Buy' | 'Rent';
  isFeatured: boolean;
  tag?: string;
}

export interface Service {
  id: string;
  title: string;
  iconName: string;
  description: string;
}

export interface WhyUsItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  message: string;
}
