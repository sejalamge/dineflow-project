# Database Design

## Main Entities

- User
- MenuItem
- RestaurantTable
- Order
- OrderItem
- Bill

## Relationships

User (1) -------- (M) Order

RestaurantTable (1) -------- (M) Order

Order (1) -------- (M) OrderItem

MenuItem (1) -------- (M) OrderItem

Order (1) -------- (1) Bill