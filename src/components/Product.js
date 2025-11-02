import { IoMdHeartEmpty } from "react-icons/io";
import './Product.css'

const productsList = [
  {
    "id": 1,
    "name": "Modern Fabric Sofa",
    "image_url": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7"
  },
  {
    "id": 2,
    "name": "Wooden Lounge Chair",
    "image_url": "https://images.unsplash.com/photo-1540574163026-643ea20ade25"
  },
  {
    "id": 3,
    "name": "Minimalist Table Lamp",
    "image_url": "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
  },
  {
    "id": 4,
    "name": "Leather Wrist Watch",
    "image_url": "https://images.unsplash.com/photo-1519741497674-611481863552"
  },
  {
    "id": 5,
    "name": "Outdoor Travel Backpack",
    "image_url": "https://images.unsplash.com/photo-1505238680356-667803448bb6"
  },
  {
    "id": 6,
    "name": "Sports Running Shoes",
    "image_url": "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  },
  {
    "id": 7,
    "name": "Wireless Over-Ear Headphones",
    "image_url": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7"
  },
  {
    "id": 8,
    "name": "Slim Business Laptop",
    "image_url": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
  },
  {
    "id": 9,
    "name": "Electric Kitchen Blender",
    "image_url": "https://images.unsplash.com/photo-1540574163026-643ea20ade25"
  },
  {
    "id": 10,
    "name": "Coffee Maker Machine",
    "image_url": "https://images.unsplash.com/photo-1519741497674-611481863552"
  },
  {
    "id": 11,
    "name": "Modern Work Desk",
    "image_url": "https://images.unsplash.com/photo-1519710164239-da123dc03ef4"
  },
  {
    "id": 12,
    "name": "Ergonomic Gaming Chair",
    "image_url": "https://images.unsplash.com/photo-1505238680356-667803448bb6"
  },
  {
    "id": 13,
    "name": "Stylish Sunglasses",
    "image_url": "https://images.unsplash.com/photo-1540574163026-643ea20ade25"
  },
  {
    "id": 14,
    "name": "Luxury Women's Perfume",
    "image_url": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7"
  },
  {
    "id": 15,
    "name": "Designer Leather Handbag",
    "image_url": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
  },
  {
    "id": 16,
    "name": "Winter Denim Jacket",
    "image_url": "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
  },
  {
    "id": 17,
    "name": "Professional DSLR Camera",
    "image_url": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7"
  },
  {
    "id": 18,
    "name": "Portable Bluetooth Speaker",
    "image_url": "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
  },
  {
    "id": 19,
    "name": "55-inch Smart LED TV",
    "image_url": "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  },
  {
    "id": 20,
    "name": "Foldable Treadmill",
    "image_url": "https://images.unsplash.com/photo-1519741497674-611481863552"
  }
]



const Product = () => {
    return(
        <div className="products-container">
            {productsList.map(eachProduct => (
                <div className="product-list">
                    <img src={eachProduct.image_url} className="product-image" />
                    <div className="product-name-cart">
                        <p className="name">{eachProduct.name}</p>
                        <IoMdHeartEmpty className="love-icon" />
                    </div>
                    <p className="p-text">Sign in or Create an account to see pricing</p>
                </div>
            ))}
        </div>
    )
}

export default Product