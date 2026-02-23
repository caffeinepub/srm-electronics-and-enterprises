# Specification

## Summary
**Goal:** Build a mobile-first e-commerce website for SRM Electronics and Enterprises selling electronics across 10 categories with shopping cart, Stripe checkout, admin product/order management, and Internet Identity authentication.

**Planned changes:**
- Create backend data models for products (with 10 fixed categories: LED TVs, Refrigerators, Washing Machines, Mobile Phones, Laptops & Tablets, Kitchen Appliances, Audio & Home Theater, Fans & Coolers, Inverters & Batteries, Accessories & Cables), orders, and shopping cart
- Implement CRUD operations for products, orders, and cart management
- Build home page with top bar (hamburger menu, logo, cart badge), search bar, banner slider (4 slides), category grid (2 columns), deals section (horizontal scroll), benefits section, and bottom navigation (5 items)
- Create category product list page with grid layout, filters/sorting, and product cards showing specs, price, EMI badge, and add-to-cart button
- Build shopping cart page with quantity controls, remove items, and checkout button
- Implement checkout flow with customer info form and Stripe payment integration
- Create contact/store info page displaying store banner, map, rating (4.4★ with 89 reviews), call/WhatsApp/directions buttons, address (2W2Q+727, Nehru Extension, Malur, Karnataka 563130), phone (074060 66669), hours (Open · Closes 8 pm), and three sample reviews
- Build admin panel with Internet Identity auth for product management (add/edit/delete with image upload), order viewing/status updates, and inventory management
- Create user account page showing order history with delivery tracking
- Apply mobile-first responsive design with white background, yellow accents, dark gray text, rounded cards with shadows, and large tap targets

**User-visible outcome:** Customers can browse electronics by category, search products, view deals, add items to cart, checkout with Stripe payment, view order history, and contact the store. Admins can manage products, orders, and inventory through an authenticated admin panel.
