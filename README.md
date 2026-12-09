# 🥕 Fruit & Veg Filter App 🍎

A fully functional, real-time filtering web application for discovering and filtering fresh produce. Built with vanilla HTML, CSS, and JavaScript—no dependencies required!

## ✨ Features

- **Real-Time Search**: Instantly filter fruits and vegetables by name
- **Type Filtering**: Filter by Fruit or Vegetable categories
- **Color Filtering**: Find produce by color (Red, Green, Yellow, Orange, Purple, White, Brown)
- **Price Filtering**: Interactive price range slider (up to at least $5, or the highest product price rounded up to the next $0.50)
- **Clear Filters**: One-click button to reset all filters
- **Live Results Counter**: See how many items match your filters
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Smooth Animations**: Beautiful slide-in effects for product cards
- **Nutritional Info**: Displays calories and vitamin C content for each item

## 📋 What's Included

### Files
- **index.html** - Main structure and markup
- **styles.css** - Complete styling with responsive design
- **app.js** - Real-time filtering logic using ES6 classes
- **data.js** - Database of 35 fresh produce items
- **README.md** - Documentation

### Product Database
35 unique items including:
- **Fruits**: Apple, Strawberry, Watermelon, Banana, Orange, Grape, and more
- **Vegetables**: Broccoli, Spinach, Carrot, Tomato, Mushroom, and more

Each item includes:
- Name
- Type (Fruit/Vegetable)
- Color
- Emoji representation
- Price
- Calories
- Vitamin C content (mg)

## 🚀 Quick Start

1. **Clone or Download** this repository
2. **Open `index.html`** in your web browser
3. **Start filtering!** Use search, dropdowns, and price slider

## 🧪 Tests

Run `node --test` with Node.js 18 or later. No dependencies or build step are needed.

## 🎯 How to Use

### Search
- Type any produce name in the search box
- Results filter in real-time as you type

### Filter by Type
- Select "Fruit" or "Vegetable" from the Type dropdown
- Leave blank to show all items

### Filter by Color
- Choose a color from the Color dropdown
- Visual color badge shown on each product card

### Filter by Price
- Use the range slider to set maximum price
- Display updates instantly as you drag

### Clear All Filters
- Click the "Clear Filters" button to reset everything

## 💻 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid and Flexbox
- **JavaScript (ES6+)** - Class-based architecture with real-time filtering
- **No Dependencies** - Pure vanilla implementation

## 🎨 Design Highlights

- **Color Scheme**: Green (#2ecc71) and Red (#e74c3c) accents
- **Gradient Background**: Purple-to-purple gradient
- **Grid Layout**: Responsive auto-fill grid (280px minimum)
- **Hover Effects**: Smooth card elevation and color transitions
- **Accessibility**: Labeled controls, visible keyboard focus, and live result updates

## 📱 Responsive Breakpoints

- **Desktop**: Full 4-column grid
- **Tablet (768px)**: Auto-fit responsive columns
- **Mobile (480px)**: Single column layout

## 🔧 Customization

### Add More Products
Edit `data.js` and add items to the `PRODUCTS_DATA` array:

```javascript
{
    name: 'Your Fruit/Veg',
    type: 'Fruit' or 'Vegetable',
    color: 'Red' | 'Green' | 'Yellow' | 'Orange' | 'Purple' | 'White' | 'Brown',
    emoji: '🥒',
    price: 1.99,
    calories: 16,
    vitaminC: 2.8
}
```

### Change Colors
Update CSS variables in `styles.css`:
```css
:root {
    --primary-color: #2ecc71;
    --secondary-color: #e74c3c;
    /* ... */
}
```

## 📊 Sample Data

```
🍎 Apple | Fruit | Red | $0.99
🥕 Carrot | Vegetable | Orange | $1.29
🥦 Broccoli | Vegetable | Green | $2.49
🍌 Banana | Fruit | Yellow | $0.59
🍇 Grape | Fruit | Purple | $2.99
```

## 🌟 Performance

- **Instant Search**: Filters applied on every keystroke
- **No Server Needed**: Runs entirely in the browser
- **Lightweight**: < 20KB total file size
- **Fast Load**: All assets are local

## 🎓 Learning Outcomes

This project demonstrates:
- Event-driven programming
- DOM manipulation
- ES6 class syntax
- Array filtering and methods
- CSS Grid and Flexbox
- Responsive web design
- Real-time user interactions

## 📄 License

Licensed under the GNU General Public License v3.0; see [LICENSE](LICENSE).

## 🙌 Credits

Built with ❤️ using vanilla web technologies.

---

**Happy Filtering! 🥬🍎🥕**