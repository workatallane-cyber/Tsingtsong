// src/data/products.js
// Clean, matched to your src/images filenames (as you posted).

// APPLE PHONES
import iphone15promax from '../images/iphone-15-promax.jpg';
import iphone15plus    from '../images/iphone-15plus.jpg';
import iphone15        from '../images/iphone-15.jpg';
import iphone14pro     from '../images/iphone-14.jpg';
import iphonese2024    from '../images/iphone-se-2024.jpg';

// SAMSUNG PHONES
import samsungs24ultra from '../images/samsung-galaxy-s24-ultra.jpg';
import samsungs24og    from '../images/samsung-galaxy-s24-og.jpg';
import samsunggalaxya55 from '../images/samsung-galaxy-a55.jpg';
import samsunggalaxys23 from '../images/samsung-galaxy-s23.jpg';
import samsunggalaxya34 from '../images/samsung-galaxy-a34.jpg';
import samsunggalaxyzflip5 from '../images/samsung-galaxy-z-flip5.jpg';
import samsungzfold5    from '../images/samsung-galaxy-z-fold5.jpg';

// ASUS PHONES
import rogphone8       from '../images/rog-8-pro.jpg';
import zenfone10       from '../images/asus-zenfone10.jpg';

// APPLE LAPTOPS / DESKTOP
import mcbookair13    from '../images/macbook-air-13.jpg';
import mcbookpro13    from '../images/macbook-pro-14.jpg';
import mcbookpro16    from '../images/macbook-pro-16.jpg';
import applemacmini   from '../images/apple-mac-mini.jpg';

// ASUS LAPTOPS
import asusvivobooks15 from '../images/asus-vivobook-s15.jpg';
import asuszenbook14   from '../images/asus-zenbook-14.jpg';
import asustufgaming   from '../images/asus-tuf-gaming.jpg';

// NOTE: If you want more local images, add them to src/images and import above.

const currency = (n) => `₱${n.toFixed(2)}`;

export const SAMPLE_PRODUCTS = [
  // ---------- APPLE PHONES ----------
  { id: 'p1',  title: 'iPhone 15 Pro Max', brand: 'Apple', category: 'phone', price: 79999.00, img: iphone15promax, description: 'A17 chip, pro camera system, premium stainless design.' },
  { id: 'p2',  title: 'iPhone 15',         brand: 'Apple', category: 'phone', price: 44999.00, img: iphone15, description: 'Powerful performance in a compact design.' },
  { id: 'p3',  title: 'iPhone 15 Plus',    brand: 'Apple', category: 'phone', price: 52999.00, img: iphone15plus, description: 'Large-display iPhone with great battery life.' },
  { id: 'p4',  title: 'iPhone SE (2024)',  brand: 'Apple', category: 'phone', price: 24999.00, img: iphonese2024, description: 'Compact iPhone with excellent performance for the price.' },
  { id: 'p5',  title: 'iPhone 14 Pro',     brand: 'Apple', category: 'phone', price: 59999.00, img: iphone14pro, description: 'Still a great pro device with excellent cameras.' },

  // ---------- SAMSUNG PHONES ----------
  { id: 'p6',  title: 'Samsung Galaxy S24 Ultra', brand: 'Samsung', category: 'phone', price: 69999.00, img: samsungs24ultra, description: 'Premium camera performance and S-Pen support.' },
  { id: 'p7',  title: 'Samsung Galaxy S24',       brand: 'Samsung', category: 'phone', price: 44999.00, img: samsungs24og, description: 'Balanced performance with vibrant AMOLED display.' },
  { id: 'p8',  title: 'Samsung Galaxy A55',       brand: 'Samsung', category: 'phone', price: 19999.00, img: samsunggalaxya55, description: 'Solid mid-range performer with reliable battery life.' },
  { id: 'p9',  title: 'Samsung Z Flip5',          brand: 'Samsung', category: 'phone', price: 51999.00, img: samsunggalaxyzflip5, description: 'Premium foldable with improved hinge and display.' },
  { id: 'p10', title: 'Samsung Z Fold5',          brand: 'Samsung', category: 'phone', price: 119999.00, img: samsungzfold5, description: 'Tablet-grade screen in a folding form factor.' },
  { id: 'p11', title: 'Samsung Galaxy S23 FE',    brand: 'Samsung', category: 'phone', price: 27999.00, img: samsunggalaxys23, description: 'Fan Edition: balanced features and price.' },
  { id: 'p12', title: 'Samsung Galaxy A34',       brand: 'Samsung', category: 'phone', price: 16999.00, img: samsunggalaxya34, description: 'Reliable midrange with solid battery life.' },

  // ---------- ASUS PHONES ----------
  { id: 'p13', title: 'ASUS ROG Phone 8 Pro',    brand: 'Asus', category: 'phone', price: 55999.00, img: rogphone8, description: 'Gaming phone with high refresh rate and strong cooling.' },
  { id: 'p14', title: 'ASUS Zenfone 10',         brand: 'Asus', category: 'phone', price: 30999.00, img: zenfone10, description: 'Compact flagship with balanced performance.' },

  // ---------- APPLE LAPTOPS / DESKTOP ----------
  { id: 'p15', title: 'MacBook Air M2 13"',      brand: 'Apple', category: 'laptop', price: 69999.00, img: mcbookair13, description: 'Ultra-light design with M2 efficiency and quiet operation.' },
  { id: 'p16', title: 'MacBook Pro 14" M3',      brand: 'Apple', category: 'laptop', price: 129999.00, img: mcbookpro13, description: 'Pro-level performance, XDR display, and long battery life.' },
  { id: 'p17', title: 'MacBook Pro 16" M3 Max',  brand: 'Apple', category: 'laptop', price: 229999.00, img: mcbookpro16, description: 'Top-tier power for professional workflows and editing.' },
  { id: 'p18', title: 'Apple Mac Mini M2',       brand: 'Apple', category: 'laptop', price: 43999.00, img: applemacmini, description: 'Compact desktop-class performance for home offices.' },

  // ---------- ASUS LAPTOPS ----------
  { id: 'p19', title: 'ASUS ZenBook 14',         brand: 'Asus', category: 'laptop', price: 59999.00, img: asuszenbook14, description: 'Slim ultrabook with long battery life and premium feel.' },
  { id: 'p21', title: 'ASUS VivoBook S15',       brand: 'Asus', category: 'laptop', price: 45999.00, img: asusvivobooks15, description: 'Stylish all-rounder for work and entertainment.' },
  { id: 'p22', title: 'ASUS TUF Gaming',         brand: 'Asus', category: 'laptop', price: 72999.00, img: asustufgaming, description: 'Durable gaming laptop with high-refresh display.' },


];

export default SAMPLE_PRODUCTS;
