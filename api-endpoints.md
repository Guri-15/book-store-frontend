# BookChimp API Endpoints

## Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/profile` - Get user profile

## Books
- `GET /api/books` - Get all books (with pagination, filters)
- `GET /api/books/:id` - Get single book
- `GET /api/books/category/:categoryId` - Get books by category
- `GET /api/books/search?q=query` - Search books

## Categories
- `GET /api/categories` - Get all categories

## Cart
- `GET /api/cart` - Get user cart items
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:id` - Update cart item quantity
- `DELETE /api/cart/:id` - Remove item from cart
- `DELETE /api/cart` - Clear entire cart

## Orders
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id/status` - Update order status

## Contact
- `POST /api/contacts` - Submit contact form
- `GET /api/contacts` - Get all contacts (admin only)

## Reviews
- `GET /api/books/:id/reviews` - Get book reviews
- `POST /api/books/:id/reviews` - Add book review
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review

## Sample Request/Response

### POST /api/contacts
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I need help with my order."
}
```

### GET /api/books
```json
{
  "books": [
    {
      "id": 1,
      "title": "The Psychology of Money",
      "author": "Morgan Housel",
      "price": 24.99,
      "original_price": 34.99,
      "rating": 4.8,
      "reviews_count": 128,
      "image_url": "https://example.com/image.jpg",
      "category": {
        "id": 2,
        "name": "Business"
      }
    }
  ],
  "total": 50,
  "page": 1,
  "limit": 10
}
```

### POST /api/cart
```json
{
  "book_id": 1,
  "quantity": 2
}
```