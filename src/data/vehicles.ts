import type { ImageMetadata } from 'astro';
import silver from '../assets/images/car-silver.jpg';
import red from '../assets/images/car-red.jpg';
import yellow from '../assets/images/car-yellow.jpg';
import { site } from './site';

export interface Vehicle {
  name: string;
  image: ImageMetadata;
  alt: string;
  /** CSS object-position used to crop the photo. */
  position?: string;
  year: string;
  registration: string;
  fuel: string;
  mileage: string;
  description: string;
}

const placeholder = {
  name: 'Mercedes-Benz G 450d',
  year: '2026',
  registration: 'Brand new',
  fuel: 'Diesel',
  mileage: '67',
  description: site.description,
};

export const vehicles: Vehicle[] = [
  { ...placeholder, image: silver, alt: 'Silver Mercedes-Benz G-Class' },
  { ...placeholder, image: red, alt: 'Red Mercedes-Benz G-Class' },
  { ...placeholder, image: yellow, alt: 'Yellow Lamborghini Urus', position: '50% 91.7%' },
];
