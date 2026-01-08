const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  await prisma.product.createMany({
    data: [
      {
        product_title: "iPhone 15 Pro",
        product_description: "Apple iPhone 15 Pro with A17 Bionic chip",
        product_price: "129999",
        proudct_discount_percentage: "10%",
        product_rating: "4.8",
        proudct_thumbnail: "https://example.com/iphone15.jpg",
        product_brand: "Apple",
        product_tags: ["mobile", "apple", "ios"],
        product_images: [
          "https://example.com/iphone15-1.jpg",
          "https://example.com/iphone15-2.jpg",
        ],
      },
      {
        product_title: "Samsung Galaxy S24",
        product_description: "Samsung flagship phone with AMOLED display",
        product_price: "89999",
        proudct_discount_percentage: "15%",
        product_rating: "4.6",
        proudct_thumbnail: "https://example.com/s24.jpg",
        product_brand: "Samsung",
        product_tags: ["mobile", "android", "samsung"],
        product_images: [
          "https://example.com/s24-1.jpg",
          "https://example.com/s24-2.jpg",
        ],
      },
      {
        product_title: "MacBook Air M2",
        product_description: "Apple MacBook Air with M2 chip",
        product_price: "114999",
        proudct_discount_percentage: "12%",
        product_rating: "4.9",
        proudct_thumbnail: "https://example.com/macbook.jpg",
        product_brand: "Apple",
        product_tags: ["laptop", "apple", "macos"],
        product_images: [
          "https://example.com/mac-1.jpg",
          "https://example.com/mac-2.jpg",
        ],
      },
      {
        product_title: "Dell XPS 15",
        product_description: "Premium Windows laptop from Dell",
        product_price: "149999",
        proudct_discount_percentage: "8%",
        product_rating: "4.7",
        proudct_thumbnail: "https://example.com/dell.jpg",
        product_brand: "Dell",
        product_tags: ["laptop", "windows", "dell"],
        product_images: [
          "https://example.com/dell-1.jpg",
          "https://example.com/dell-2.jpg",
        ],
      },
      {
        product_title: "Sony WH-1000XM5",
        product_description: "Noise cancelling wireless headphones",
        product_price: "34999",
        proudct_discount_percentage: "20%",
        product_rating: "4.8",
        proudct_thumbnail: "https://example.com/sony.jpg",
        product_brand: "Sony",
        product_tags: ["headphones", "audio", "sony"],
        product_images: [
          "https://example.com/sony-1.jpg",
          "https://example.com/sony-2.jpg",
        ],
      },
      {
        product_title: "Boat Rockerz 450",
        product_description: "Affordable wireless headphones",
        product_price: "1499",
        proudct_discount_percentage: "30%",
        product_rating: "4.2",
        proudct_thumbnail: "https://example.com/boat.jpg",
        product_brand: "Boat",
        product_tags: ["headphones", "budget", "boat"],
        product_images: [
          "https://example.com/boat-1.jpg",
          "https://example.com/boat-2.jpg",
        ],
      },
      {
        product_title: "Apple Watch Series 9",
        product_description: "Smartwatch with fitness tracking",
        product_price: "41999",
        proudct_discount_percentage: "10%",
        product_rating: "4.7",
        proudct_thumbnail: "https://example.com/watch.jpg",
        product_brand: "Apple",
        product_tags: ["watch", "fitness", "apple"],
        product_images: [
          "https://example.com/watch-1.jpg",
          "https://example.com/watch-2.jpg",
        ],
      },
      {
        product_title: "Canon EOS R50",
        product_description: "Mirrorless camera for content creators",
        product_price: "65999",
        proudct_discount_percentage: "18%",
        product_rating: "4.6",
        proudct_thumbnail: "https://example.com/canon.jpg",
        product_brand: "Canon",
        product_tags: ["camera", "photography", "canon"],
        product_images: [
          "https://example.com/canon-1.jpg",
          "https://example.com/canon-2.jpg",
        ],
      },
      {
        product_title: "JBL Flip 6",
        product_description: "Portable Bluetooth speaker",
        product_price: "11999",
        proudct_discount_percentage: "25%",
        product_rating: "4.5",
        proudct_thumbnail: "https://example.com/jbl.jpg",
        product_brand: "JBL",
        product_tags: ["speaker", "audio", "jbl"],
        product_images: [
          "https://example.com/jbl-1.jpg",
          "https://example.com/jbl-2.jpg",
        ],
      },
      {
        product_title: "Logitech MX Master 3S",
        product_description: "Advanced wireless mouse for professionals",
        product_price: "9999",
        proudct_discount_percentage: "15%",
        product_rating: "4.9",
        proudct_thumbnail: "https://example.com/mouse.jpg",
        product_brand: "Logitech",
        product_tags: ["mouse", "accessories", "logitech"],
        product_images: [
          "https://example.com/mouse-1.jpg",
          "https://example.com/mouse-2.jpg",
        ],
      },
    ],
  });

  console.log("✅ 10 products seeded successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
