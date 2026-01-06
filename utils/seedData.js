const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');
const connectDB = require('../config/db');

dotenv.config();

// Connect to database
connectDB();

// Sample categories with slugs
const categories = [
  {
    name: "Men's Clothing",
    slug: "men-s-clothing",
    description: "Stylish and comfortable clothing for men",
    image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800"
  },
  {
    name: "Women's Clothing",
    slug: "women-s-clothing",
    description: "Elegant and trendy clothing for women",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800"
  },
  {
    name: "Accessories",
    slug: "accessories",
    description: "Complete your look with our accessories",
    image: "https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?w=800"
  },
  {
    name: "Shoes",
    slug: "shoes",
    description: "Footwear for every occasion",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800"
  },
  {
    name: "Activewear",
    slug: "activewear",
    description: "Performance clothing for active lifestyles",
    image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800"
  }
];

// Sample products with slugs
const createProducts = (categoryIds) => [
  // Men's Clothing (4 products)
  {
    name: "Classic Fit Dress Shirt",
    slug: "classic-fit-dress-shirt",
    description: "Premium cotton dress shirt perfect for office or formal occasions. Features a classic fit with long sleeves and button-down collar.",
    price: 49.99,
    comparePrice: 69.99,
    category: categoryIds[0],
    images: [{ url: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800" }],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'White', code: '#FFFFFF' }, 
      { name: 'Blue', code: '#0066CC' },
      { name: 'Light Blue', code: '#ADD8E6' }
    ],
    stock: 50,
    brand: "Velvet Vogue",
    material: "100% Cotton",
    rating: 4.5,
    numReviews: 28,
    isFeatured: true,
    tags: ['formal', 'office', 'classic', 'shirt']
  },
  {
    name: "Slim Fit Chinos",
    slug: "slim-fit-chinos",
    description: "Comfortable and stylish chinos for everyday wear. Slim fit design with modern cut and premium fabric.",
    price: 59.99,
    comparePrice: 79.99,
    category: categoryIds[0],
    images: [{ url: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800" }],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Khaki', code: '#C3B091' }, 
      { name: 'Navy', code: '#000080' },
      { name: 'Black', code: '#000000' }
    ],
    stock: 45,
    brand: "Velvet Vogue",
    material: "Cotton Blend",
    rating: 4.3,
    numReviews: 15,
    tags: ['casual', 'pants', 'chinos']
  },
  {
    name: "Leather Jacket",
    slug: "mens-leather-jacket",
    description: "Premium leather jacket with timeless style. Features zip closure, multiple pockets, and comfortable inner lining.",
    price: 199.99,
    comparePrice: 299.99,
    category: categoryIds[0],
    images: [{ url: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800" }],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Black', code: '#000000' }, 
      { name: 'Brown', code: '#654321' }
    ],
    stock: 20,
    brand: "Velvet Vogue Premium",
    material: "Genuine Leather",
    rating: 4.8,
    numReviews: 42,
    isFeatured: true,
    tags: ['jacket', 'leather', 'premium', 'winter']
  },
  {
    name: "Cotton Polo Shirt",
    slug: "cotton-polo-shirt",
    description: "Casual polo shirt for weekend outings. Made from soft cotton with classic collar and short sleeves.",
    price: 39.99,
    category: categoryIds[0],
    images: [{ url: "https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=800" }],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Navy', code: '#000080' }, 
      { name: 'White', code: '#FFFFFF' },
      { name: 'Red', code: '#FF0000' }
    ],
    stock: 60,
    brand: "Velvet Vogue",
    material: "Cotton",
    rating: 4.2,
    numReviews: 12,
    tags: ['casual', 'polo', 'shirt']
  },

  // Women's Clothing (4 products)
  {
    name: "Floral Summer Dress",
    slug: "floral-summer-dress",
    description: "Beautiful floral print dress perfect for summer days. Lightweight fabric with elegant flowy design.",
    price: 79.99,
    comparePrice: 99.99,
    category: categoryIds[1],
    images: [{ url: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800" }],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Floral Blue', code: '#4682B4' }, 
      { name: 'Floral Pink', code: '#FFB6C1' }
    ],
    stock: 35,
    brand: "Velvet Vogue",
    material: "Polyester Blend",
    rating: 4.6,
    numReviews: 34,
    isFeatured: true,
    tags: ['dress', 'summer', 'floral', 'casual']
  },
  {
    name: "High-Waisted Jeans",
    slug: "high-waisted-jeans",
    description: "Trendy high-waisted denim jeans with comfortable fit. Perfect for everyday casual wear.",
    price: 69.99,
    category: categoryIds[1],
    images: [{ url: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800" }],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Dark Blue', code: '#00008B' }, 
      { name: 'Light Blue', code: '#ADD8E6' },
      { name: 'Black', code: '#000000' }
    ],
    stock: 48,
    brand: "Velvet Vogue",
    material: "Denim",
    rating: 4.4,
    numReviews: 21,
    tags: ['jeans', 'denim', 'casual']
  },
  {
    name: "Silk Blouse",
    slug: "silk-blouse",
    description: "Elegant silk blouse for professional settings. Luxurious feel with sophisticated design.",
    price: 89.99,
    comparePrice: 119.99,
    category: categoryIds[1],
    images: [{ url: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800" }],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Ivory', code: '#FFFFF0' }, 
      { name: 'Black', code: '#000000' },
      { name: 'Navy', code: '#000080' }
    ],
    stock: 30,
    brand: "Velvet Vogue Premium",
    material: "100% Silk",
    rating: 4.7,
    numReviews: 18,
    tags: ['blouse', 'formal', 'silk', 'office']
  },
  {
    name: "Maxi Skirt",
    slug: "maxi-skirt",
    description: "Flowing maxi skirt for a bohemian look. Comfortable and stylish for any occasion.",
    price: 54.99,
    category: categoryIds[1],
    images: [{ url: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=800" }],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', code: '#000000' }, 
      { name: 'Burgundy', code: '#800020' },
      { name: 'Navy', code: '#000080' }
    ],
    stock: 40,
    brand: "Velvet Vogue",
    material: "Cotton",
    rating: 4.3,
    numReviews: 16,
    tags: ['skirt', 'maxi', 'casual', 'bohemian']
  },

  // Accessories (4 products)
  {
    name: "Leather Belt",
    slug: "leather-belt",
    description: "Classic leather belt with metal buckle. Essential accessory for any wardrobe.",
    price: 34.99,
    category: categoryIds[2],
    images: [{ url: "https://images.unsplash.com/photo-1553704571-ab952f369936?w=800" }],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', code: '#000000' }, 
      { name: 'Brown', code: '#654321' }
    ],
    stock: 75,
    brand: "Velvet Vogue",
    material: "Genuine Leather",
    rating: 4.5,
    numReviews: 45,
    tags: ['belt', 'leather', 'accessory']
  },
  {
    name: "Designer Sunglasses",
    slug: "designer-sunglasses",
    description: "Trendy sunglasses with UV protection. Stylish frames with premium lenses.",
    price: 129.99,
    comparePrice: 179.99,
    category: categoryIds[2],
    images: [{ url: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800" }],
    sizes: ['One Size'],
    colors: [
      { name: 'Black', code: '#000000' }, 
      { name: 'Tortoise', code: '#8B4513' }
    ],
    stock: 55,
    brand: "Velvet Vogue Luxury",
    material: "Acetate",
    rating: 4.7,
    numReviews: 38,
    isFeatured: true,
    tags: ['sunglasses', 'eyewear', 'luxury']
  },
  {
    name: "Wool Scarf",
    slug: "wool-scarf",
    description: "Soft and warm wool scarf. Perfect for cold weather and adds style to any outfit.",
    price: 44.99,
    category: categoryIds[2],
    images: [{ url: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=800" }],
    sizes: ['One Size'],
    colors: [
      { name: 'Gray', code: '#808080' }, 
      { name: 'Red', code: '#FF0000' },
      { name: 'Navy', code: '#000080' }
    ],
    stock: 80,
    brand: "Velvet Vogue",
    material: "Wool",
    rating: 4.4,
    numReviews: 22,
    tags: ['scarf', 'winter', 'warm']
  },
  {
    name: "Leather Wallet",
    slug: "leather-wallet",
    description: "Slim leather wallet with multiple card slots. Compact design with premium craftsmanship.",
    price: 49.99,
    category: categoryIds[2],
    images: [{ url: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800" }],
    sizes: ['One Size'],
    colors: [
      { name: 'Black', code: '#000000' }, 
      { name: 'Brown', code: '#654321' }
    ],
    stock: 90,
    brand: "Velvet Vogue",
    material: "Genuine Leather",
    rating: 4.6,
    numReviews: 56,
    tags: ['wallet', 'leather', 'accessory']
  },

  // Shoes (4 products)
  {
    name: "Oxford Dress Shoes",
    slug: "oxford-dress-shoes",
    description: "Classic leather oxford shoes for formal occasions. Timeless design with superior comfort.",
    price: 119.99,
    comparePrice: 159.99,
    category: categoryIds[3],
    images: [{ url: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800" }],
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: [
      { name: 'Black', code: '#000000' }, 
      { name: 'Brown', code: '#654321' }
    ],
    stock: 42,
    brand: "Velvet Vogue",
    material: "Leather",
    rating: 4.7,
    numReviews: 31,
    tags: ['shoes', 'formal', 'oxford', 'dress']
  },
  {
    name: "Running Sneakers",
    slug: "running-sneakers",
    description: "Comfortable sneakers for running and athletics. Lightweight with excellent cushioning.",
    price: 89.99,
    category: categoryIds[3],
    images: [{ url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800" }],
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: [
      { name: 'White', code: '#FFFFFF' }, 
      { name: 'Black', code: '#000000' },
      { name: 'Gray', code: '#808080' }
    ],
    stock: 65,
    brand: "Velvet Vogue Sport",
    material: "Mesh/Synthetic",
    rating: 4.5,
    numReviews: 48,
    isFeatured: true,
    tags: ['sneakers', 'running', 'sport', 'athletic']
  },
  {
    name: "Ankle Boots",
    slug: "ankle-boots",
    description: "Stylish ankle boots for fall and winter. Versatile design perfect for various outfits.",
    price: 139.99,
    comparePrice: 179.99,
    category: categoryIds[3],
    images: [{ url: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800" }],
    sizes: ['6', '7', '8', '9', '10'],
    colors: [
      { name: 'Black', code: '#000000' }, 
      { name: 'Tan', code: '#D2B48C' }
    ],
    stock: 38,
    brand: "Velvet Vogue",
    material: "Leather",
    rating: 4.6,
    numReviews: 27,
    tags: ['boots', 'ankle', 'winter', 'leather']
  },
  {
    name: "Canvas Slip-Ons",
    slug: "canvas-slip-ons",
    description: "Casual canvas slip-on shoes. Easy to wear with comfortable fit for everyday use.",
    price: 44.99,
    category: categoryIds[3],
    images: [{ url: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800" }],
    sizes: ['7', '8', '9', '10', '11'],
    colors: [
      { name: 'Navy', code: '#000080' }, 
      { name: 'Gray', code: '#808080' },
      { name: 'Black', code: '#000000' }
    ],
    stock: 70,
    brand: "Velvet Vogue",
    material: "Canvas",
    rating: 4.3,
    numReviews: 19,
    tags: ['shoes', 'casual', 'slip-on', 'canvas']
  },

  // Activewear (4 products)
  {
    name: "Performance Leggings",
    slug: "performance-leggings",
    description: "High-performance leggings for yoga and gym. Moisture-wicking fabric with four-way stretch.",
    price: 54.99,
    category: categoryIds[4],
    images: [{ url: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800" }],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', code: '#000000' }, 
      { name: 'Purple', code: '#800080' },
      { name: 'Navy', code: '#000080' }
    ],
    stock: 85,
    brand: "Velvet Vogue Active",
    material: "Spandex/Polyester",
    rating: 4.8,
    numReviews: 62,
    isFeatured: true,
    tags: ['leggings', 'yoga', 'gym', 'activewear']
  },
  {
    name: "Sports Bra",
    slug: "sports-bra",
    description: "Supportive sports bra for high-impact activities. Comfortable with excellent support.",
    price: 39.99,
    category: categoryIds[4],
    images: [{ url: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800" }],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Black', code: '#000000' }, 
      { name: 'Pink', code: '#FFC0CB' },
      { name: 'White', code: '#FFFFFF' }
    ],
    stock: 95,
    brand: "Velvet Vogue Active",
    material: "Spandex",
    rating: 4.6,
    numReviews: 44,
    tags: ['sports-bra', 'workout', 'activewear']
  },
  {
    name: "Training Shorts",
    slug: "training-shorts",
    description: "Lightweight shorts for running and training. Quick-dry fabric with comfortable fit.",
    price: 34.99,
    category: categoryIds[4],
    images: [{ url: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800" }],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', code: '#000000' }, 
      { name: 'Blue', code: '#0000FF' },
      { name: 'Gray', code: '#808080' }
    ],
    stock: 78,
    brand: "Velvet Vogue Active",
    material: "Polyester",
    rating: 4.4,
    numReviews: 33,
    tags: ['shorts', 'training', 'running', 'activewear']
  },
  {
    name: "Zip-Up Hoodie",
    slug: "zip-up-hoodie",
    description: "Comfortable hoodie for warmups and casual wear. Soft fabric with full zip closure.",
    price: 64.99,
    category: categoryIds[4],
    images: [{ url: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800" }],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Gray', code: '#808080' }, 
      { name: 'Black', code: '#000000' },
      { name: 'Navy', code: '#000080' }
    ],
    stock: 58,
    brand: "Velvet Vogue Active",
    material: "Cotton/Polyester",
    rating: 4.5,
    numReviews: 29,
    tags: ['hoodie', 'casual', 'activewear', 'warmup']
  }
];

// Import data
const importData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Category.deleteMany();
    await Product.deleteMany();

    console.log('Data Destroyed!');

    // Create admin user
    await User.create({
      name: 'Admin',
      email: process.env.ADMIN_EMAIL || 'admin@velvetvogue.com',
      password: process.env.ADMIN_PASSWORD || 'Admin123',
      role: 'admin'
    });

    console.log('Admin User Created!');

    // Create sample user
    await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      phone: '+1234567890',
      address: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA'
      }
    });

    console.log('Sample User Created!');

    // Create categories
    const createdCategories = await Category.insertMany(categories);
    const categoryIds = createdCategories.map(cat => cat._id);

    console.log('Categories Created!');

    // Create products
    const products = createProducts(categoryIds);
    await Product.insertMany(products);

    console.log('Products Created!');
    console.log('Data Imported Successfully!');
    console.log('');
    console.log('==============================================');
    console.log('You can now login with:');
    console.log('Admin: admin@velvetvogue.com / Admin123');
    console.log('User: john@example.com / password123');
    console.log('==============================================');
    
    process.exit();
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
};

// Destroy data
const destroyData = async () => {
  try {
    await User.deleteMany();
    await Category.deleteMany();
    await Product.deleteMany();

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
};

// Run based on command line argument
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}