"use client";

import { Heart } from "lucide-react";
import { useState } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviews: number;
  image: string;
  freeDelivery: boolean;
}

const products: Product[] = [
  {
    id: 1,
    name: "Women's Kurta Set with Dupatta",
    price: 399,
    originalPrice: 1999,
    discount: 80,
    rating: 4.2,
    reviews: 1234,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=500&fit=crop",
    freeDelivery: true,
  },
  {
    id: 2,
    name: "Cotton Printed Saree",
    price: 449,
    originalPrice: 2499,
    discount: 82,
    rating: 4.3,
    reviews: 856,
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&h=500&fit=crop",
    freeDelivery: true,
  },
  {
    id: 3,
    name: "Designer Anarkali Dress",
    price: 599,
    originalPrice: 2999,
    discount: 80,
    rating: 4.1,
    reviews: 2341,
    image: "https://images.unsplash.com/photo-1591361178327-1c8c8c0c6e9f?w=400&h=500&fit=crop",
    freeDelivery: true,
  },
  {
    id: 4,
    name: "Casual Denim Jeans",
    price: 349,
    originalPrice: 1499,
    discount: 77,
    rating: 4.0,
    reviews: 678,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop",
    freeDelivery: false,
  },
  {
    id: 5,
    name: "Formal Shirt for Men",
    price: 299,
    originalPrice: 1299,
    discount: 77,
    rating: 4.4,
    reviews: 1567,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=500&fit=crop",
    freeDelivery: true,
  },
  {
    id: 6,
    name: "Women's Western Top",
    price: 279,
    originalPrice: 999,
    discount: 72,
    rating: 4.2,
    reviews: 945,
    image: "https://images.unsplash.com/photo-1564257577774-093892e45f3f?w=400&h=500&fit=crop",
    freeDelivery: true,
  },
  {
    id: 7,
    name: "Kids Ethnic Wear Set",
    price: 399,
    originalPrice: 1799,
    discount: 78,
    rating: 4.5,
    reviews: 423,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&h=500&fit=crop",
    freeDelivery: true,
  },
  {
    id: 8,
    name: "Designer Earrings Set",
    price: 149,
    originalPrice: 599,
    discount: 75,
    rating: 4.3,
    reviews: 1876,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=500&fit=crop",
    freeDelivery: false,
  },
  {
    id: 9,
    name: "Women's Handbag",
    price: 499,
    originalPrice: 2499,
    discount: 80,
    rating: 4.1,
    reviews: 734,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=500&fit=crop",
    freeDelivery: true,
  },
  {
    id: 10,
    name: "Sports Shoes for Men",
    price: 549,
    originalPrice: 2999,
    discount: 82,
    rating: 4.4,
    reviews: 2134,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop",
    freeDelivery: true,
  },
  {
    id: 11,
    name: "Printed Palazzo Set",
    price: 329,
    originalPrice: 1499,
    discount: 78,
    rating: 4.0,
    reviews: 567,
    image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=400&h=500&fit=crop",
    freeDelivery: true,
  },
  {
    id: 12,
    name: "Kitchen Appliance Set",
    price: 799,
    originalPrice: 3999,
    discount: 80,
    rating: 4.5,
    reviews: 1245,
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=400&h=500&fit=crop",
    freeDelivery: true,
  },
];

export default function ProductGrid() {
  const [favorites, setFavorites] = useState<Set<number>>(new Set());

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
      } else {
        newFavorites.add(id);
      }
      return newFavorites;
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Products For You</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow cursor-pointer"
          >
            <div className="relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 md:h-64 object-cover"
              />
              <button
                onClick={(e) => {
                  e.preventDefault();
                  toggleFavorite(product.id);
                }}
                className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md hover:scale-110 transition-transform"
              >
                <Heart
                  className={`w-5 h-5 ${
                    favorites.has(product.id)
                      ? "fill-red-500 text-red-500"
                      : "text-gray-400"
                  }`}
                />
              </button>
              {product.discount > 0 && (
                <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-semibold">
                  {product.discount}% OFF
                </div>
              )}
            </div>
            <div className="p-3">
              <h3 className="text-sm font-medium text-gray-800 mb-1 line-clamp-2 h-10">
                {product.name}
              </h3>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg font-bold text-gray-900">
                  ₹{product.price}
                </span>
                <span className="text-sm text-gray-500 line-through">
                  ₹{product.originalPrice}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                <span className="bg-green-600 text-white px-1.5 py-0.5 rounded flex items-center gap-1">
                  {product.rating} ★
                </span>
                <span>{product.reviews} Reviews</span>
              </div>
              {product.freeDelivery && (
                <div className="text-xs text-green-600 font-medium">
                  Free Delivery
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
