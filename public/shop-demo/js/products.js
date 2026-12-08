/* Adwoa Beads — demo catalogue
   ------------------------------------------------------------------
   Edit the shop here.

   Products and prices
     Change the PRODUCTS array. `price` is in Ghana cedis (whole cedis).
     `image` is a path relative to this shop, e.g. "img/sika.jpg".
     Photos live in public/shop-demo/img/.

   WhatsApp number
     Replace WHATSAPP_NUMBER with the shop's real number.
     International format, digits only: no plus, spaces, or dashes.
     Ghana example: 233244000000
     The value below is a fake placeholder so the button is safe to press.

   Delivery fees
     Change the DELIVERY array. `price` is added at checkout.
   ------------------------------------------------------------------ */

// Replace with the shop's real WhatsApp number (digits only, no +).
const WHATSAPP_NUMBER = "233000000000";

const COLLECTIONS = [
  {
    id: "waist",
    name: "Waist & Ankle Beads",
    image: "img/kofi.jpg",
    alt: "Rows of colourful seed-bead waist strands with gold-thread crosses.",
  },
  {
    id: "beaded",
    name: "Beaded Bracelets",
    image: "img/krobo.jpg",
    alt: "Coils of patterned Krobo powder-glass beads in many colours.",
  },
  {
    id: "gold",
    name: "Gold & Charm",
    image: "img/sika.jpg",
    alt: "Two woven gold cuffs on a wrist, resting on pale stone.",
  },
  {
    id: "mens",
    name: "Men's",
    image: "img/onyx.jpg",
    alt: "A black beaded bracelet with copper beads and a small crown charm.",
  },
  {
    id: "couple",
    name: "Couple Sets",
    image: "img/coral.jpg",
    alt: "A coral-red strand with brass beads, laid on linen.",
  },
];

const PRODUCTS = [
  {
    id: "sika-weave",
    name: "Sika Weave Cuffs",
    collection: "gold",
    price: 245,
    badge: "Bestseller",
    image: "img/sika.jpg",
    alt: "Two openwork gold cuffs stacked on a wrist.",
    summary: "Sold as a pair, both cuffs the same size. The lattice is open, so they sit comfortably stacked.",
    colours: [{ id: "gold", name: "Gold" }],
    sizes: [
      { id: "15", name: "15 cm" },
      { id: "17", name: "17 cm" },
      { id: "19", name: "19 cm" },
    ],
  },
  {
    id: "krobo-coil",
    name: "Krobo Coil",
    collection: "beaded",
    price: 135,
    badge: "Bestseller",
    image: "img/krobo.jpg",
    alt: "A heap of patterned Krobo powder-glass bead coils.",
    summary: "Powder-glass from the bead villages east of Accra. Strung for the wrist, or left long as a tie-on strand.",
    colours: [
      { id: "mix", name: "Market mix" },
      { id: "green", name: "Green and gold" },
      { id: "blue", name: "Blue and white" },
    ],
    sizes: [
      { id: "17", name: "Wrist, 17 cm" },
      { id: "19", name: "Wrist, 19 cm" },
      { id: "tie", name: "Tie-on strand" },
    ],
  },
  {
    id: "kofi-tie",
    name: "Kɔfi Tie-On",
    collection: "waist",
    price: 48,
    badge: "New",
    image: "img/kofi.jpg",
    alt: "Hanging waist-bead strands in pink, gold, green, and purple.",
    summary: "Seed beads with gold-thread crosses, in the Kɔfi pattern. Tie one at the waist, or shorten it for the ankle. Strung to order in the colour you choose.",
    colours: [
      { id: "jewel", name: "Jewel mix" },
      { id: "purple", name: "Purple and gold" },
      { id: "brown", name: "Brown and gold" },
    ],
    sizes: [
      { id: "waist", name: "Waist, tie-on" },
      { id: "ankle", name: "Ankle, tie-on" },
      { id: "custom", name: "Custom length" },
    ],
  },
  {
    id: "lapis-point",
    name: "Lapis Point Stack",
    collection: "gold",
    price: 185,
    badge: "New",
    image: "img/lapis.jpg",
    alt: "A stack of gold and deep-blue bracelets on a wrist.",
    summary: "Three slim strands worn together: diamond-cut gold, a row of lapis bars, and a cord you tie yourself.",
    colours: [
      { id: "lapis", name: "Gold and lapis" },
      { id: "gold", name: "Gold" },
    ],
    sizes: [
      { id: "15", name: "15 cm" },
      { id: "17", name: "17 cm" },
      { id: "19", name: "19 cm" },
    ],
  },
  {
    id: "coral-night",
    name: "Coral & Night Duo",
    collection: "couple",
    price: 220,
    badge: null,
    image: "img/coral.jpg",
    alt: "Coral-red discs and brass beads on a linen cloth.",
    summary: "Two strands, sold as a pair: coral-red discs with brass, and black discs with the same brass. The photograph shows the coral strand. Tell us both wrist sizes if you choose custom lengths.",
    colours: [{ id: "pair", name: "Coral and black" }],
    sizes: [
      { id: "standard", name: "The pair, 16 cm and 19 cm" },
      { id: "custom", name: "The pair, custom lengths" },
    ],
  },
  {
    id: "bauxite",
    name: "Bauxite Strand",
    collection: "waist",
    price: 65,
    badge: null,
    image: "img/bauxite.jpg",
    alt: "Terracotta bauxite heishi beads piled on cream cloth.",
    summary: "Ground bauxite heishi in terracotta and cream — a classic Ghana waist bead — on a tie cord. It also wears short, as an anklet.",
    colours: [{ id: "terra", name: "Terracotta" }],
    sizes: [
      { id: "waist", name: "Waist, tie-on" },
      { id: "ankle", name: "Ankle, tie-on" },
      { id: "custom", name: "Custom length" },
    ],
  },
  {
    id: "onyx-crown",
    name: "Onyx Crown",
    collection: "mens",
    price: 95,
    badge: null,
    image: "img/onyx.jpg",
    alt: "Black faceted beads with a rose-gold crown charm.",
    summary: "Faceted black beads, two copper rounds, and a small crown charm, on an adjustable cord.",
    colours: [
      { id: "copper", name: "Black and copper" },
      { id: "black", name: "All black" },
    ],
    sizes: [{ id: "adj", name: "Adjustable cord" }],
  },
  {
    id: "powder-blue",
    name: "Powder Blue Krobo",
    collection: "beaded",
    price: 110,
    badge: null,
    image: "img/powder.jpg",
    alt: "Powder-blue glass beads beside striped white trade beads.",
    summary: "Soft blue powder-glass beside older striped beads. A quiet wrist, or one long strand for the waist.",
    colours: [
      { id: "blue", name: "Powder blue" },
      { id: "stripe", name: "Striped" },
    ],
    sizes: [
      { id: "17", name: "Wrist, 17 cm" },
      { id: "19", name: "Wrist, 19 cm" },
      { id: "tie", name: "Tie-on strand" },
    ],
  },
  {
    id: "clover-chain",
    name: "Clover Chain",
    collection: "gold",
    price: 155,
    badge: null,
    image: "img/clover.jpg",
    alt: "A fine gold bracelet of tiny clover links on a wrist.",
    summary: "A fine gold chain of tiny clover links. Light enough for every day.",
    colours: [{ id: "gold", name: "Gold" }],
    sizes: [
      { id: "15", name: "15 cm" },
      { id: "17", name: "17 cm" },
      { id: "19", name: "19 cm" },
    ],
  },
  {
    id: "wood-onyx",
    name: "Wood & Onyx",
    collection: "mens",
    price: 85,
    badge: null,
    image: "img/wood.jpg",
    alt: "Close view of warm wood beads alternating with black onyx.",
    summary: "Warm wood rounds and black onyx. A plain men's bracelet, sized to the wrist.",
    colours: [{ id: "wood", name: "Wood and black" }],
    sizes: [
      { id: "17", name: "17 cm" },
      { id: "19", name: "19 cm" },
      { id: "21", name: "21 cm" },
    ],
  },
];

const DELIVERY = [
  {
    id: "accra",
    name: "Accra rider",
    detail: "Inside Accra. Usually the same day, or the next morning.",
    price: 30,
  },
  {
    id: "outside",
    name: "Outside Accra",
    detail: "By bus or courier. About two to five days.",
    price: 50,
  },
  {
    id: "pickup",
    name: "Studio pickup",
    detail: "Osu. Free. Arrange a time on WhatsApp.",
    price: 0,
  },
];

window.ADWOA = {
  WHATSAPP_NUMBER,
  COLLECTIONS,
  PRODUCTS,
  DELIVERY,
};
