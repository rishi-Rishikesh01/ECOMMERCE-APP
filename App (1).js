import { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "./screens/HomeScreen";
import CartScreen from "./screens/CartScreen";
import WishlistScreen from "./screens/WishlistScreen";
import ProfileScreen from "./screens/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function App() {

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const addToWishlist = (product) => {
    setWishlist([...wishlist, product]);
  };

  return (
    <NavigationContainer>
      <Tab.Navigator>

        <Tab.Screen name="Home">
          {() => (
            <HomeScreen
              addToCart={addToCart}
              addToWishlist={addToWishlist}
            />
          )}
        </Tab.Screen>

        <Tab.Screen name="Cart">
          {() => <CartScreen cart={cart} />}
        </Tab.Screen>

        <Tab.Screen name="Wishlist">
          {() => <WishlistScreen wishlist={wishlist} />}
        </Tab.Screen>

        <Tab.Screen name="Profile" component={ProfileScreen} />

      </Tab.Navigator>
    </NavigationContainer>
  );
}