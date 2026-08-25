/**
 * Download Unsplash images for DG Legacy Holdings (no API key).
 * Uses curated photo IDs via images.unsplash.com direct URLs.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");

const UA = "DGLegacyHoldingsLLC/1.0 (storefront-images)";

/** Curated Unsplash photo IDs — warm interiors, architecture, product lifestyle */
const DOWNLOADS = [
  // Hero — sunlit contemporary interiors / desert modern architecture
  ["hero/hero-1.jpg", "photo-1600210492486-724fe5c67fb0", 1600, 1000],
  ["hero/hero-2.jpg", "photo-1600607687939-ce8a6c25118c", 1400, 1000],
  ["hero/hero-3.jpg", "photo-1600585154340-be6161a56a0c", 1400, 1000],
  // Banners / rooms
  ["banners/featured.jpg", "photo-1618221195710-dd95b93b7393", 1400, 1000],
  ["banners/about.jpg", "photo-1497366216548-37526070297c", 1400, 1000],
  ["banners/promo-1.jpg", "photo-1586023492125-27b2c045efd7", 1400, 1000],
  // Categories
  ["categories/electronics.jpg", "photo-1550009158-9ebf69173e03", 800, 600],
  ["categories/home-kitchen.jpg", "photo-1556911220-e15b29be8c8f", 800, 600],
  ["categories/bathroom.jpg", "photo-1552321554-5fefe8c9ef14", 800, 600],
  ["categories/beauty.jpg", "photo-1596462502278-27bfdc403348", 800, 600],
  ["categories/office-supplies.jpg", "photo-1593062096039-9a26b09da705", 800, 600],
  ["categories/baby-products.jpg", "photo-1515488042361-ee00e5178171", 800, 600],
  ["categories/sports-outdoors.jpg", "photo-1571019614242-c5c5dee9f50b", 800, 600],
  ["categories/outdoor.jpg", "photo-1441974231531-c6227db76b6e", 800, 600],
  ["categories/travel.jpg", "photo-1488646953014-85cb44e25828", 800, 600],
  ["categories/pet-supplies.jpg", "photo-1583511655852-d21ac8a622af", 800, 600],
  ["categories/toys-games.jpg", "photo-1566576912321-d58ddd7a6088", 800, 600],
  ["categories/health-wellness.jpg", "photo-1544367567-0f2fcb009e0b", 800, 600],
  // Reused products — refresh secondary angles where helpful (keep primary if desired)
  ["products/bath-towel-set-1.jpg", "photo-1631889992164-882aae16d807", 900, 1125],
  ["products/bath-towel-set-2.jpg", "photo-1620626011764-996317b8d101", 900, 1125],
  ["products/coffee-grinder-1.jpg", "photo-1517668808822-9ebb02f2a0e6", 900, 1125],
  ["products/coffee-grinder-2.jpg", "photo-1495474472287-4d71bcdd2085", 900, 1125],
  ["products/dog-bed-1.jpg", "photo-1583511655852-d21ac8a622af", 900, 1125],
  ["products/dog-bed-2.jpg", "photo-1548199973-03cce0cfb87f", 900, 1125],
  ["products/soft-plush-blanket-1.jpg", "photo-1522771739844-6a9f6d5f14af", 900, 1125],
  ["products/soft-plush-blanket-2.jpg", "photo-1515488042361-ee00e5178171", 900, 1125],
  ["products/building-blocks-set-1.jpg", "photo-1587654780291-39c9404d746b", 900, 1125],
  ["products/building-blocks-set-2.jpg", "photo-1566576912321-d58ddd7a6088", 900, 1125],
  // New products (~80%)
  ["products/framed-digital-display-1.jpg", "photo-1558618666-fcd25c85cd64", 900, 1125],
  ["products/framed-digital-display-2.jpg", "photo-1586023492125-27b2c045efd7", 900, 1125],
  ["products/ceramic-wireless-charger-1.jpg", "photo-1583394838336-acd9777362a6", 900, 1125],
  ["products/ceramic-wireless-charger-2.jpg", "photo-1608043152269-423dbba4e7e1", 900, 1125],
  ["products/stoneware-pour-over-set-1.jpg", "photo-1495474472287-4d71bcdd2085", 900, 1125],
  ["products/stoneware-pour-over-set-2.jpg", "photo-1511920170033-f8396924c348", 900, 1125],
  ["products/enameled-dutch-oven-1.jpg", "photo-1556910103-1c02745aae4d", 900, 1125],
  ["products/enameled-dutch-oven-2.jpg", "photo-1556909114-f6e7ad7d5046", 900, 1125],
  ["products/teak-bath-bench-1.jpg", "photo-1600566753190-17fedebaa088", 900, 1125],
  ["products/teak-bath-bench-2.jpg", "photo-1584622650111-993a426fbf0a", 900, 1125],
  ["products/desert-clay-mask-kit-1.jpg", "photo-1570172619644-df0cb7bf0a08", 900, 1125],
  ["products/desert-clay-mask-kit-2.jpg", "photo-1556228720-195a672e8a03", 900, 1125],
  ["products/silk-pillowcase-set-1.jpg", "photo-1631049307264-da0ec9d70304", 900, 1125],
  ["products/silk-pillowcase-set-2.jpg", "photo-1522771739844-6a9f6d5f14af", 900, 1125],
  ["products/brass-task-lamp-1.jpg", "photo-1507473885765-e6ed057f782c", 900, 1125],
  ["products/brass-task-lamp-2.jpg", "photo-1513506003901-1e6a229e2d15", 900, 1125],
  ["products/linen-desk-blotter-1.jpg", "photo-1486312338219-ce68d2c6f44d", 900, 1125],
  ["products/linen-desk-blotter-2.jpg", "photo-1524758631624-e2822e304c36", 900, 1125],
  ["products/muslin-swaddle-trio-1.jpg", "photo-1515488042361-ee00e5178171", 900, 1125],
  ["products/muslin-swaddle-trio-2.jpg", "photo-1522771739844-6a9f6d5f14af", 900, 1125],
  ["products/cork-yoga-block-set-1.jpg", "photo-1544367567-0f2fcb009e0b", 900, 1125],
  ["products/cork-yoga-block-set-2.jpg", "photo-1592432670736-3299669ea351", 900, 1125],
  ["products/adjustable-jump-rope-1.jpg", "photo-1517836357463-d25dfeac3438", 900, 1125],
  ["products/adjustable-jump-rope-2.jpg", "photo-1571019614242-c5c5dee9f50b", 900, 1125],
  ["products/solar-garden-lantern-1.jpg", "photo-1504280390367-361c6d9f38f4", 900, 1125],
  ["products/solar-garden-lantern-2.jpg", "photo-1441974231531-c6227db76b6e", 900, 1125],
  ["products/linen-picnic-blanket-1.jpg", "photo-1506905925346-21bda4d32df4", 900, 1125],
  ["products/linen-picnic-blanket-2.jpg", "photo-1478131143081-80f7f84ac88a", 900, 1125],
  ["products/structured-canvas-tote-1.jpg", "photo-1590874103328-eac38a683ce7", 900, 1125],
  ["products/structured-canvas-tote-2.jpg", "photo-1553062407-98eeb64c6a62", 900, 1125],
  ["products/compression-packing-cubes-1.jpg", "photo-1553531384-411a5807c1b5", 900, 1125],
  ["products/compression-packing-cubes-2.jpg", "photo-1488646953014-85cb44e25828", 900, 1125],
  ["products/leather-passport-sleeve-1.jpg", "photo-1553062407-98eeb64c6a62", 900, 1125],
  ["products/leather-passport-sleeve-2.jpg", "photo-1548036328-c9fa89d128fa", 900, 1125],
  ["products/elevated-ceramic-bowls-1.jpg", "photo-1589924691995-400dc9ecc119", 900, 1125],
  ["products/elevated-ceramic-bowls-2.jpg", "photo-1450778869180-41d0601e046e", 900, 1125],
  ["products/walnut-chess-set-1.jpg", "photo-1529699211952-734e80c4d42b", 900, 1125],
  ["products/walnut-chess-set-2.jpg", "photo-1560174038-da43ac74f01b", 900, 1125],
  ["products/linen-weighted-eye-mask-1.jpg", "photo-1540555700478-4be289fbecef", 900, 1125],
  ["products/linen-weighted-eye-mask-2.jpg", "photo-1515377905703-c4788e51af15", 900, 1125],
  ["products/acacia-massage-roller-1.jpg", "photo-1544367567-0f2fcb009e0b", 900, 1125],
  ["products/acacia-massage-roller-2.jpg", "photo-1576678927484-cc907957088c", 900, 1125],
];

async function download(rel, photoId, w, h) {
  const dest = path.join(PUBLIC, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const url = `https://images.unsplash.com/${photoId}?w=${w}&h=${h}&fit=crop&q=80`;
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${rel}: ${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
  console.log("ok", rel, buf.length);
}

async function main() {
  for (const row of DOWNLOADS) {
    try {
      await download(...row);
    } catch (e) {
      console.error("fail", row[0], e.message);
    }
  }
}

main();
