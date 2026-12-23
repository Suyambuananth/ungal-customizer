import img3d from '../assets/images/3d-printing.jpg';
import imgSublimation from '../assets/images/sublimation.jpg';
import imgPlates from '../assets/images/plate-printing.jpg';
import imgLaser from '../assets/images/co2-laser.jpg';
import imgCnc from '../assets/images/cnc-manufacturing.jpg';
import imgGifts from '../assets/images/personalized-gifts.jpg';

export const SERVICES = [
  {
    id: 'srv-3d',
    title: '3D Printing',
    code: '01',
    subtitle: 'FDM & 8K SLA Resin Fabrication',
    turnaround: '24–72 Hours',
    tolerance: '±0.15 mm Precision',
    image: img3d,
    description:
      'From functional mechanical prototypes and custom enclosures to sculptural lamps and personalized 3D collectibles printed layer-by-layer.',
    highlights: [
      'STL, OBJ, STEP & 3MF support',
      'Custom CAD modeling from sketches',
      'PLA+, PETG, Nylon, TPU & Photopolymer Resin',
    ],
  },
  {
    id: 'srv-sublimation',
    title: 'Sublimation Printing',
    code: '02',
    subtitle: 'Full-Spectrum Heat Fusion',
    turnaround: '24–48 Hours',
    tolerance: '1440 DPI Color Lock',
    image: imgSublimation,
    description:
      'Permanent dye-sublimation graphics molecularly bonded into mugs, cups, heavyweight T-shirts, keychains, and insulated bottles.',
    highlights: [
      'Zero peel, crack, or fade',
      'Single custom piece to corporate batches',
      'Color-calibrated studio profiles',
    ],
  },
  {
    id: 'srv-plates',
    title: 'Plate Printing',
    code: '03',
    subtitle: 'Metal, Wood & Hybrid Plaques',
    turnaround: '2–4 Days',
    tolerance: 'UV & Weather Sealed',
    image: imgPlates,
    description:
      'Architectural metal nameplates, brushed brass awards, and rich hardwood commemorative plaques printed with crisp studio typography.',
    highlights: [
      'Anodized aluminum, brass & walnut',
      'Indoor & outdoor UV resistance',
      'Concealed standoff mounting options',
    ],
  },
  {
    id: 'srv-laser',
    title: 'CO2 Laser Cutting & Engraving',
    code: '04',
    subtitle: 'Optical Precision Micro-Etching',
    turnaround: '24–72 Hours',
    tolerance: '0.08 mm Kerf Width',
    image: imgLaser,
    description:
      'Razor-sharp CO2 laser cutting and photographic engraving across cast acrylic, hardwood, leatherette, and bespoke MDR gift boxes.',
    highlights: [
      'Flame-polished acrylic edges',
      'Custom MDR boxes & living hinges',
      'Vector SVG/DXF & photo rastering',
    ],
  },
  {
    id: 'srv-cnc',
    title: 'CNC Manufacturing',
    code: '05',
    subtitle: 'Multi-Axis Carving & Milling',
    turnaround: '4–7 Days',
    tolerance: '±0.05 mm Toolpath',
    image: imgCnc,
    description:
      'Deep 3D relief carving, topographic art panels, custom wooden plates, and precision-milled desk hardware on solid timber and composites.',
    highlights: [
      '3-axis & 2.5D relief sculpting',
      'Solid ash, teak, walnut & aluminum',
      'Hand-sanded studio oil finishing',
    ],
  },
  {
    id: 'srv-gifts',
    title: 'Customized Products & Personalized Gifts',
    code: '06',
    subtitle: 'Bespoke End-to-End Curation',
    turnaround: '2–5 Days',
    tolerance: '1-of-1 Craftsmanship',
    image: imgGifts,
    description:
      'Multi-process creations combining 3D printing, laser engraving, sublimation, and CNC woodcraft into unforgettable signature gift boxes.',
    highlights: [
      'Dedicated design proof before production',
      'Custom monograms, QR keepsakes & portraits',
      'Premium Ink & Raspberry Pink gift packaging',
    ],
  },
];

export const ORDER_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Dream & Share',
    duration: 'Step One',
    detail: 'Tell us your vision, select a base product, or upload your STL, SVG, PNG, or rough hand sketch.',
  },
  {
    step: '02',
    title: 'Digital Proof & 3D Preview',
    duration: 'Within 12 Hrs',
    detail: 'Our studio designers refine proportions, materials, and typography, sending an interactive proof for approval.',
  },
  {
    step: '03',
    title: 'Precision Fabrication',
    duration: '1–5 Days',
    detail: 'Your piece enters production across our 3D printers, CO2 lasers, sublimation presses, or CNC spindles.',
  },
  {
    step: '04',
    title: 'Quality Check & Dispatch',
    duration: 'Tracked Delivery',
    detail: 'Every edge, print, and tolerance is studio-inspected, protective-packed, and shipped straight to your door.',
  },
];

export const DELIVERY_TIERS = [
  {
    zone: 'Local Studio Pickup & Express',
    eta: 'Same Day – 24 Hours',
    cost: 'Free Pickup / ₹99 Express',
    details: 'Available for Chennai & surrounding craft hubs once studio QC clears.',
  },
  {
    zone: 'Pan-India Priority Air',
    eta: '2–4 Business Days',
    cost: '₹149 (Free over ₹2,499)',
    details: 'Shock-foam lined packaging with real-time tracking link & unboxing insurance.',
  },
  {
    zone: 'Bulk & Corporate Dispatch',
    eta: '5–8 Business Days',
    cost: 'Custom Freight Quote',
    details: 'Palletized or multi-box fulfillment for events, tech teams, and studio launches.',
  },
];

export const CAPABILITIES_METRICS = [
  { label: 'Layer Resolution', value: '0.05 mm', sub: 'SLA & Fine FDM Detail' },
  { label: 'CO2 Laser Bed', value: '1300×900', sub: 'Large-Format Cutting (mm)' },
  { label: 'CNC Spindle', value: '24,000', sub: 'RPM High-Torque Milling' },
  { label: 'Color Accuracy', value: '99.4%', sub: 'ICC Sublimation Profiles' },
  { label: 'Custom Pieces Shipped', value: '14,800+', sub: 'Bespoke Orders Delivered' },
];
