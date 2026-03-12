const express = require('express');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

const menuItems = [
  { id: 1, category: 'hot', name: 'Espresso', description: 'Rich and bold single shot', price: 2.50, icon: '☕' },
  { id: 2, category: 'hot', name: 'Cappuccino', description: 'Espresso with steamed milk foam', price: 4.00, icon: '☕' },
  { id: 3, category: 'hot', name: 'Latte', description: 'Smooth espresso with steamed milk', price: 4.50, icon: '☕' },
  { id: 4, category: 'hot', name: 'Americano', description: 'Espresso diluted with hot water', price: 3.00, icon: '☕' },
  { id: 5, category: 'hot', name: 'Flat White', description: 'Double ristretto with velvety milk', price: 4.25, icon: '☕' },
  { id: 6, category: 'cold', name: 'Iced Latte', description: 'Espresso over ice with cold milk', price: 5.00, icon: '🧊' },
  { id: 7, category: 'cold', name: 'Cold Brew', description: '12-hour slow-steeped coffee', price: 4.75, icon: '🧊' },
  { id: 8, category: 'cold', name: 'Frappuccino', description: 'Blended iced coffee with cream', price: 5.50, icon: '🧊' },
  { id: 9, category: 'food', name: 'Croissant', description: 'Buttery, flaky French pastry', price: 3.50, icon: '🥐' },
  { id: 10, category: 'food', name: 'Avocado Toast', description: 'Toasted sourdough with smashed avocado', price: 7.00, icon: '🥑' },
  { id: 11, category: 'food', name: 'Blueberry Muffin', description: 'Fresh-baked with wild blueberries', price: 3.00, icon: '🧁' },
  { id: 12, category: 'food', name: 'Banana Bread', description: 'Moist homemade slice', price: 3.25, icon: '🍞' },
];

app.get('/api/menu', (req, res) => {
  res.json(menuItems);
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`QCafe server running on port ${PORT}`);
});
