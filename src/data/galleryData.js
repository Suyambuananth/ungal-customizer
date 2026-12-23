import img3d from '../assets/images/3d-printing.jpg';
import imgSublimation from '../assets/images/sublimation.jpg';
import imgPlates from '../assets/images/plate-printing.jpg';
import imgLaser from '../assets/images/co2-laser.jpg';
import imgCnc from '../assets/images/cnc-manufacturing.jpg';
import imgGifts from '../assets/images/personalized-gifts.jpg';

export const GALLERY_CATEGORIES = [
  'All',
  '3D Printing Gallery',
  'Sublimation Gallery',
  'Wooden Products',
  'Metal Products',
  'CNC Works',
  'Laser Engraving',
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Cellular Parametric Luminaires',
    category: '3D Printing Gallery',
    process: 'SLA + Matte PLA+ · 28 Hr Print',
    image: img3d,
  },
  {
    id: 'gal-2',
    title: 'Full-Wrap Studio Drinkware & Apparel',
    category: 'Sublimation Gallery',
    process: 'High-Density Heat Transfer · 200°C',
    image: imgSublimation,
  },
  {
    id: 'gal-3',
    title: 'Walnut Commemorative Crest Series',
    category: 'Wooden Products',
    process: 'Kiln-Dried Walnut + UV Plate Print',
    image: imgPlates,
  },
  {
    id: 'gal-4',
    title: 'Brushed Brass & Alloy Reception Plates',
    category: 'Metal Products',
    process: 'Anodized Alloy + Precision Etch',
    image: imgPlates,
  },
  {
    id: 'gal-5',
    title: '3-Axis Topographic Timber Relief',
    category: 'CNC Works',
    process: 'Ball-Nose Solid Ash Milling',
    image: imgCnc,
  },
  {
    id: 'gal-6',
    title: 'Acrylic Awards & Filigree MDR Boxes',
    category: 'Laser Engraving',
    process: 'CO2 100W Optical Cut & Micro-Etch',
    image: imgLaser,
  },
  {
    id: 'gal-7',
    title: 'Bespoke Anniversary Gift Box Ensemble',
    category: 'Wooden Products',
    process: 'Multi-Process Personalized Suite',
    image: imgGifts,
  },
  {
    id: 'gal-8',
    title: 'Custom Functional Enclosure Batch',
    category: '3D Printing Gallery',
    process: 'Carbon PETG · ±0.15mm Tolerance',
    image: img3d,
  },
];
