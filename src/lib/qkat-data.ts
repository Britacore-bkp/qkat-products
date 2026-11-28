import { BarChart3, Boxes, Building2, CreditCard, MapPin, PackageSearch, Search, ShieldCheck, ShoppingBag, Store, Truck, Users } from "lucide-react";
import { qkatBrand } from "@/lib/qkat-brand";

export const navigation = [
  { label: "Sell on Qkat", to: "/sell" },
  { label: "How It Works", to: "/#how-it-works" },
  { label: "Features", to: "/features" },
  { label: "Seller Store", to: "/#storefront" },
  { label: "Pricing", to: "/pricing" },
  { label: "FAQs", to: "/faq" },
] as const;

export const benefits = [
  { title: "Reach nearby customers", copy: "Help customers around your location discover what you sell.", icon: MapPin },
  { title: "Your own store", copy: "Build a professional storefront inside the Qkat marketplace.", icon: Store },
  { title: "Manage everything", copy: "Products, orders, inventory and customers in one dashboard.", icon: Boxes },
  { title: "Grow your sales", copy: "Turn searches into real customer orders.", icon: BarChart3 },
];

export const steps = [
  ["01", "Register your business", "Register your business and complete verification to earn a verified badge."],
  ["02", "Add your products", "Upload products, prices, images, variants and stock."],
  ["03", "Get discovered", "Customers searching Qkat can discover your store and products."],
  ["04", "Receive enquiries", "Connect directly with customers during early access. Marketplace checkout and payments are planned."],
];

export const products = [
  { name: "iPhone 15 128GB", price: "Example price: KSh 125,000", store: "Example Electronics Shop", badge: "Illustrative listing", stock: 12, image: "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-1.jpg" },
  { name: "iPhone 15 Pro", price: "Illustrative listing", store: "Example Electronics Shop", badge: "Demo product", stock: 8, image: "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-pro-1.jpg" },
  { name: "iPhone 15 Plus", price: "Illustrative listing", store: "Example Electronics Shop", badge: "Demo product", stock: 4, image: "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-plus-1.jpg" },
];

export const sellerTypes = [
  ["Small Businesses", "Take your physical shop online.", Store],
  ["Online Sellers", "Give your products a marketplace storefront.", ShoppingBag],
  ["Brands", "Build an official branded presence on Qkat.", ShieldCheck],
  ["Distributors", "Reach more customers and businesses.", Truck],
  ["Multi-Branch Stores", "Manage availability across locations.", Building2],
  ["Retailers", "Bring your physical catalogue online.", PackageSearch],
] as const;

export const categories = ["Phones & Tablets", "Electronics", "Computing", "Fashion", "Beauty", "Groceries", "Home & Living", "Furniture", "Automotive", "Baby & Kids", "Sports", "Health", "Office Supplies", "Hardware", "Other"];

export const featureGroups = [
  { title: "Catalogue", copy: "Add products, categories, prices, variants, images, SKUs and brands.", icon: PackageSearch },
  { title: "Orders", copy: "Keep new, processing, pickup, shipped and delivered orders together.", icon: ShoppingBag },
  { title: "Inventory", copy: "See stock levels, availability and products that need attention.", icon: Boxes },
  { title: "Customers", copy: "Build useful customer context around every order.", icon: Users },
  { title: "Payments", copy: "Track M-Pesa, card and other supported customer transactions.", icon: CreditCard },
  { title: "Discovery", copy: "Appear in relevant searches for products, stores, brands and categories.", icon: Search },
];

export const pricing = [
  {
    "name": "Free",
    "monthly": "0",
    "annual": "0",
    "description": "Get your business discovered.",
    "features": [
      "Dedicated storefront",
      "Product and service listings",
      "Direct customer enquiries",
      "Standard marketplace commission to be confirmed"
    ],
    "cta": "Get started",
    "featured": false
  },
  {
    "name": "Connect",
    "monthly": "299",
    "annual": "2,990",
    "description": "For businesses building customer connections.",
    "features": [
      "Everything in Free",
      "Customer connection tools",
      "Standard marketplace commission to be confirmed"
    ],
    "cta": "Join early access",
    "featured": false
  },
  {
    "name": "Pro",
    "monthly": "999",
    "annual": "9,990",
    "description": "For growing businesses.",
    "features": [
      "KES 200,000 commission-free GMV, then 2%",
      "AI tools",
      "Self-managed Meta billing"
    ],
    "cta": "Join early access",
    "featured": true
  },
  {
    "name": "Growth",
    "monthly": "2,499",
    "annual": "24,990",
    "description": "For businesses ready to scale.",
    "features": [
      "KES 500,000 commission-free GMV, then 1%",
      "AI allowance",
      "Qkat-managed Meta billing"
    ],
    "cta": "Join early access",
    "featured": false
  },
  {
    "name": "Enterprise",
    "monthly": null,
    "annual": null,
    "description": "For established businesses with custom needs.",
    "features": [
      "Negotiated pricing and commission terms",
      "Tailored business requirements"
    ],
    "cta": "Contact Qkat",
    "featured": false
  }
];

export const faqs = [
  ["What is Qkat?", qkatBrand.description],
  ["Who can sell products on Qkat?", "Retailers, brands, distributors, manufacturers, online sellers and physical stores can apply. Verification is available; not every listed business is verified."],
  ["Do I need a physical shop?", "No. Online-only businesses can apply and can complete business verification. Physical stores can also use their location to help nearby customers discover them."],
  ["Does my business get its own Qkat Store?", "Yes. Published sellers get a dedicated storefront where customers can browse products, learn about the business and see its verification status."],
  ["Can customers search for my business and products?", "Yes. Qkat search is designed around products, stores, brands and categories, helping customers find sellers they may not already know."],
  ["How does location work?", "Location helps customers discover relevant nearby products, stores, delivery areas, pickup options and local stock."],
  ["Can customers click my store name from a product?", "Yes. Seller identity stays visible with the product, and the business name links to its complete Qkat Store."],
  ["Can I manage inventory and branches?", "Qkat provides inventory tools, while capabilities for multiple stock locations can expand as the platform develops."],
  ["How do delivery and payments work?", "Sellers can define supported pickup and delivery options and track supported customer payment transactions in the business dashboard."],
  ["Are all providers verified?", qkatBrand.verification.copy],
  ["How do seller verification badges work?", "A verified badge indicates completed business verification. Additional badges, such as Official Store, depend on Qkat eligibility requirements and are not automatic."],
  ["Can I sell both products and services?", "Yes. Product selling is supported here, while Qkat provides dedicated tools for service businesses through grow.qkat.app."],
] as const;
