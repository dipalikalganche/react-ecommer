🛒 React E-Commerce Application

A simple E-commerce web application built using React + Vite.
This project demonstrates product listing, cart management, and total price calculation using real API data.

🚀 Features

Fetch products from Fake Store API

Display products in card layout

Add products to cart

Cart icon with dynamic item count

Cart popup (drawer) from navbar

Display cart items with total amount

Close/open cart functionality

Fast development using Vite

🧰 Tech Stack

React (Functional Components)

Vite

JavaScript (ES6+)

HTML5 & CSS3

Fake Store API

🌐 API Used
https://fakestoreapi.com/products

This API provides:

Product title

Image

Price

Category

📁 Project Structure
src/
├── App.jsx
├── Navbar.jsx
├── Home.jsx
├── CartPopup.jsx
├── index.css
├── main.jsx

⚙️ Installation & Setup
1️⃣ Clone the repository
git clone <your-repo-url>

2️⃣ Install dependencies
npm install

3️⃣ Start the application
npm start

OR

npm run dev

The app will run on:

http://localhost:5173

🧠 How It Works

Products are fetched using fetch() inside useEffect

Cart state is managed in App.jsx

Cart count is passed to Navbar as props

Clicking the cart icon opens a popup

Total price is calculated using Array.reduce()

🛒 Cart Logic

Add items → stored in cart state

Cart count updates automatically

Total amount is calculated dynamically

Cart popup can be opened/closed

📌 Future Improvements

Remove item from cart

Quantity increment/decrement

Product filtering & sorting

Search functionality

Save cart in LocalStorage

Responsive design

Checkout page

👩‍💻 Author

Dipali Kalganche
Frontend Developer (React)

⭐ Acknowledgements

Fake Store API

React Documentation

Vite Documentation
