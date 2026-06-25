import chai from "../assets/images/chai.jpg";
import coffee from "../assets/images/coffee.jpg";
import vadapav from "../assets/images/vadapav.jpg";
import sandwich from "../assets/images/sandwich.jpg";
import pizza from "../assets/images/pizza.jpg";
import coldcoffee from "../assets/images/coldcoffee.jpg";
import greentea from "../assets/images/greentea.jpg";
import juice from "../assets/images/juice.jpg";
import mojito from "../assets/images/mojito.jpg";
import MargheritaPizza from "../assets/images/MargheritaPizza.jpg";
import paneerpizza from "../assets/images/paneerpizza.jpg";
import cornpizza from "../assets/images/cornpizza.jpg";
import clubsandwich from "../assets/images/clubsandwich.jpg";
import pannersandwich from "../assets/images/pannersandwich.jpg";
import latte from "../assets/images/latte.jpg";
import mocha from "../assets/images/mocha.jpg";
import blackcoffee from "../assets/images/blackcoffee.jpg";
import samosa from "../assets/images/samosa.jpg";
import fries from "../assets/images/fries.jpg";
import pavbhaji from "../assets/images/pavbhaji.jpg";



const menuData = [
  // ☕ Beverages
  { id: 1, category: "Beverages", name: "Masala Chai", description: "Spiced Indian tea", price: 40, image: chai },
  { id: 2, category: "Beverages", name: "Cold Coffee", description: "Chilled blended coffee", price: 80, image: coldcoffee },
  { id: 3, category: "Beverages", name: "juice", description: "fresh juice", price: 60, image: juice },
  { id: 4, category: "Beverages", name: "Green Tea", description: "Light and refreshing", price: 70, image: greentea },
  { id: 5, category: "Beverages", name: "mojito", description: " refreshing", price: 120, image: mojito },

  // 🍕 Pizza
  { id: 6, category: "Pizza", name: "Margherita Pizza", description: "Classic tomato & cheese", price: 140, image: MargheritaPizza },
  { id: 7, category: "Pizza", name: "Paneer Pizza", description: "Spicy paneer topping", price: 260, image: paneerpizza },
  { id: 8, category: "Pizza", name: "Farm Fresh Pizza", description: "Loaded with veggies", price: 240, image: pizza },
 { id: 9, category: "Pizza", name: "corn cheess Pizza", description: "Loaded with veggies", price: 180, image: cornpizza },
  
  // 🥪 Sandwiches
  { id: 10, category: "Sandwiches", name: "Veg Grilled Sandwich", description: "Toasted with veggies & cheese", price: 100, image: sandwich },
  { id: 11, category: "Sandwiches", name: "Paneer Sandwich", description: "Spiced paneer filling", price: 120, image: pannersandwich },
  { id: 12, category: "Sandwiches", name: "Club Sandwich", description: "Triple layered classic", price: 140, image: clubsandwich },

  // ☕ Coffee
  { id: 13, category: "Coffee", name: "Espresso", description: "Strong and bold shot", price: 90, image: coffee },
  { id: 14, category: "Coffee", name: "Latte", description: "Smooth milk & espresso", price: 130, image: latte },
  { id: 15, category: "Coffee", name: "Mocha", description: "Chocolate meets coffee", price: 150, image: mocha },
  { id: 16, category: "Coffee", name: "Black coffee", description: "strong coffee", price: 70, image: blackcoffee },

  // 🍟 Snacks
  { id: 17, category: "Snacks", name: "Vada Pav", description: "Mumbai street style", price: 30, image: vadapav },
  { id: 18, category: "Snacks", name: "French Fries", description: "Crispy golden fries", price: 80, image: fries },
  { id: 19, category: "Snacks", name: "Samosa", description: "Crispy stuffed snack", price: 20, image:samosa  },
  { id: 20, category: "Snacks", name: "Pav Bhaji", description: "Spicy bhaji with butter pav", price: 120, image:pavbhaji},
];

export default menuData;