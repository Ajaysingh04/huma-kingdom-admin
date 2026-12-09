import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate, useLocation, useOutletContext } from 'react-router-dom';
import PremiumHero from '../../components/home/PremiumHero.jsx';
import { useDispatch, useSelector } from 'react-redux';
import { Star, Clock, ChevronRight, ChevronLeft, MapPin, Search, SlidersHorizontal, X, Check, Bike, UtensilsCrossed, Crown } from 'lucide-react';
import API from '../../services/api.js';

const INSPIRATION_ITEMS = [
  { id: 'pizza', name: 'Pizza', filterTag: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&h=200&fit=crop' },
  { id: 'burger', name: 'Burger', filterTag: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop' },
  { id: 'biryani', name: 'Biryani', filterTag: 'Biryani', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&h=200&fit=crop' },
  { id: 'chicken', name: 'Chicken', filterTag: 'Mughlai', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200&h=200&fit=crop' },
  { id: 'rolls', name: 'Rolls', filterTag: 'Rolls', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=200&h=200&fit=crop' },
  { id: 'healthy', name: 'Healthy', filterTag: 'Healthy', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200&h=200&fit=crop' },
  { id: 'thali', name: 'Thali', filterTag: 'North Indian', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&h=200&fit=crop' },
  { id: 'south_indian', name: 'South Indian', filterTag: 'South Indian', image: 'https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?w=200&h=200&fit=crop' },
  { id: 'noodles', name: 'Noodles', filterTag: 'Chinese', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=200&h=200&fit=crop' },
  { id: 'dessert', name: 'Dessert', filterTag: 'Desserts', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=200&h=200&fit=crop' },
  { id: 'cake', name: 'Cake', filterTag: 'Bakery', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&h=200&fit=crop' },
  { id: 'sandwich', name: 'Sandwich', filterTag: 'Sandwich', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=200&h=200&fit=crop' },
];

const TOP_BRANDS = [
  { id: 'mcd', name: 'McDonald\'s', filterTag: 'Burgers', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=200&h=200&fit=crop', time: '25 min' },
  { id: 'dominos', name: 'Domino\'s Pizza', filterTag: 'Pizza', image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=200&h=200&fit=crop', time: '30 min' },
  { id: 'kfc', name: 'KFC', filterTag: 'American', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=200&h=200&fit=crop', time: '20 min' },
  { id: 'bk', name: 'Burger King', filterTag: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop', time: '35 min' },
  { id: 'subway', name: 'Subway', filterTag: 'Healthy', image: 'https://images.unsplash.com/photo-1619881589316-56c7f9e6b587?w=200&h=200&fit=crop', time: '15 min' },
  { id: 'pizzahut', name: 'Pizza Hut', filterTag: 'Pizza', image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=200&h=200&fit=crop', time: '30 min' },
  { id: 'haldirams', name: 'Haldiram\'s', filterTag: 'North Indian', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200&h=200&fit=crop', time: '25 min' },
  { id: 'baskin', name: 'Baskin Robbins', filterTag: 'Ice Cream', image: 'https://images.unsplash.com/photo-1563805042-7684c8e9e533?w=200&h=200&fit=crop', time: '15 min' },
  { id: 'starbucks', name: 'Starbucks', filterTag: 'Coffee', image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=200&h=200&fit=crop', time: '20 min' },
  { id: 'tacobell', name: 'Taco Bell', filterTag: 'Mexican', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=200&h=200&fit=crop', time: '25 min' },
];

export const RESTAURANTS = [
  { id: '6a378d3075182d5a15108fb2', name: `The Burger Craft & Co.`, rating: 4.8, costForTwo: 500, cuisineTypes: ["Burgers", "Fast Food", "Beverages"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/urzj1d1587670726.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a378d3075182d5a15108fb4', name: `La Piazza Woodfired`, rating: 4.7, costForTwo: 800, cuisineTypes: ["Pizza", "Italian", "Pasta", "Desserts"], deliveryTime: 35, image: 'https://www.themealdb.com/images/media/meals/wf49qs1763075222.jpg', offer: '', isVeg: true },
  { id: '6a378d3075182d5a15108fb6', name: `Ninja Roll & Asian House`, rating: 4.9, costForTwo: 900, cuisineTypes: ["Sushi", "Asian", "Healthy", "Chinese"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/grhn401765687086.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a378d3075182d5a15108fb8', name: `Royal Zaika & Kebabs`, rating: 4.6, costForTwo: 700, cuisineTypes: ["Indian", "Biryani", "Rolls & Wraps"], deliveryTime: 40, image: 'https://www.themealdb.com/images/media/meals/snmtd61763426568.jpg', offer: '', isVeg: false },
  { id: '6a378d3075182d5a15108fba', name: `The Green Bowl Co.`, rating: 4.7, costForTwo: 550, cuisineTypes: ["Salads & Healthy", "Healthy", "Beverages"], deliveryTime: 20, image: 'https://www.themealdb.com/images/media/meals/bqx8mc1782684286.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a378d3075182d5a15108fbc', name: `Velvet Crust Patisserie`, rating: 4.8, costForTwo: 400, cuisineTypes: ["Desserts", "Coffee", "Beverages"], deliveryTime: 22, image: 'https://www.themealdb.com/images/media/meals/yqqqwu1511816912.jpg', offer: '₹100 OFF', isVeg: true },
  { id: '6a3985742dda42cff01c316f', name: `Midnight Munchies (24/7)`, rating: 4.8, costForTwo: 400, cuisineTypes: ["Burgers", "Pizza", "Beverages", "Desserts"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/hbte551782770868.jpg', offer: '₹100 OFF', isVeg: true },
  { id: '6a3985752dda42cff01c3170', name: `The 24x7 Sushi Bar`, rating: 4.9, costForTwo: 1200, cuisineTypes: ["Sushi", "Chinese", "Asian"], deliveryTime: 35, image: 'https://www.themealdb.com/images/media/meals/se5vhk1764114880.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a3985752dda42cff01c3171', name: `Awadh Express (24/7)`, rating: 4.7, costForTwo: 600, cuisineTypes: ["Biryani", "Indian", "Rolls"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/o2cd4r1764113576.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6ae769abe3c3124215a468', name: `Midnight Munchies (24/7)`, rating: 4.8, costForTwo: 400, cuisineTypes: ["Burgers", "Pizza", "Beverages", "Desserts"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/44bzep1761848278.jpg', offer: '', isVeg: true },
  { id: '6a6ae769abe3c3124215a469', name: `The 24x7 Sushi Bar`, rating: 4.9, costForTwo: 1200, cuisineTypes: ["Sushi", "Chinese", "Asian"], deliveryTime: 35, image: 'https://www.themealdb.com/images/media/meals/8rfd4q1764112993.jpg', offer: '', isVeg: false },
  { id: '6a6ae769abe3c3124215a46a', name: `Awadh Express (24/7)`, rating: 4.7, costForTwo: 600, cuisineTypes: ["Biryani", "Indian", "Rolls"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/ymk7gt1783803106.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4faa', name: `Apna Sweets`, rating: 4.4, costForTwo: 300, cuisineTypes: ["North Indian", "Street Food", "South Indian", "Chinese", "Pizza", "Fast Food", "Desserts", "Beverages"], deliveryTime: 18, image: 'https://www.themealdb.com/images/media/meals/diuub11782687570.jpg', offer: '', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac4fab', name: `Hotel Shreemaya`, rating: 4.4, costForTwo: 1000, cuisineTypes: ["North Indian", "Mughlai", "Chinese", "Continental", "Desserts", "Beverages"], deliveryTime: 43, image: 'https://www.themealdb.com/images/media/meals/jvjnoh1780086318.jpg', offer: '₹100 OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac4fac', name: `KFC`, rating: 4.1, costForTwo: 400, cuisineTypes: ["Burger", "Fast Food", "Rolls"], deliveryTime: 23, image: 'https://www.themealdb.com/images/media/meals/k420tj1585565244.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fad', name: `Chai Thikana`, rating: 4.2, costForTwo: 200, cuisineTypes: ["Tea", "Coffee", "Shake", "Beverages", "Sandwich", "Fast Food", "Street Food"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/adxcbq1619787919.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fae', name: `McDonald's`, rating: 4.1, costForTwo: 400, cuisineTypes: ["Burger", "Fast Food", "Beverages"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/hbte551782770868.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4faf', name: `Jain Mithai Bhandar`, rating: 4.2, costForTwo: 200, cuisineTypes: ["Mithai", "Street Food", "Sandwich"], deliveryTime: 20, image: 'https://www.themealdb.com/images/media/meals/c0gmo31766594751.jpg', offer: '₹100 OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac4fb0', name: `Natural Ice Cream`, rating: 4.5, costForTwo: 200, cuisineTypes: ["Ice Cream"], deliveryTime: 15, image: 'https://www.themealdb.com/images/media/meals/wxywrq1468235067.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac4fb1', name: `Top N Town Ice Cream`, rating: 4.2, costForTwo: 80, cuisineTypes: ["Ice Cream", "Kulfi"], deliveryTime: 15, image: 'https://www.themealdb.com/images/media/meals/stnxzp1784835840.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac4fb2', name: `Janta Kachori - SGSITS Wale`, rating: 4.1, costForTwo: 200, cuisineTypes: ["Street Food", "Sandwich", "Pizza", "Fast Food", "Shake", "Beverages"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/ax643t1784731109.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fb3', name: `Saify Hotel`, rating: 3.9, costForTwo: 400, cuisineTypes: ["North Indian"], deliveryTime: 18, image: 'https://www.themealdb.com/images/media/meals/pa03n41777540582.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fb4', name: `La Pino'z Pizza`, rating: 4.2, costForTwo: 400, cuisineTypes: ["Pizza", "Italian", "Fast Food", "Mexican", "Pasta"], deliveryTime: 28, image: 'https://www.themealdb.com/images/media/meals/wf49qs1763075222.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fb5', name: `Domino's Pizza`, rating: 4.1, costForTwo: 400, cuisineTypes: ["Pizza", "Italian", "Pasta", "Fast Food"], deliveryTime: 33, image: 'https://www.themealdb.com/images/media/meals/x0lk931587671540.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fb6', name: `Tinku's`, rating: 4.2, costForTwo: 400, cuisineTypes: ["Wraps", "Sandwich", "Pizza", "Pasta", "Fast Food", "Coffee", "Shake", "Juices"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/jyylmo1763790808.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fb7', name: `Burger King`, rating: 4, costForTwo: 400, cuisineTypes: ["Burger"], deliveryTime: 20, image: 'https://www.themealdb.com/images/media/meals/kpiu4t1782242131.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fb8', name: `Gurukripa Restaurant`, rating: 4.1, costForTwo: 800, cuisineTypes: ["North Indian", "Chinese", "Desserts", "Beverages", "Biryani"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/y4t9zg1777628842.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac4fb9', name: `Pizza Hut`, rating: 4.2, costForTwo: 400, cuisineTypes: ["Pizza", "Fast Food", "Italian"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/lrfdwz1764438393.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fba', name: `The pizza Vodka`, rating: 3.8, costForTwo: 400, cuisineTypes: ["Pizza"], deliveryTime: 28, image: 'https://www.themealdb.com/images/media/meals/wf49qs1763075222.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fbb', name: `The Belgian Waffle Co.`, rating: 4.3, costForTwo: 300, cuisineTypes: ["Waffle", "Pancake", "Ice Cream", "Desserts", "Beverages"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/jc6oub1763196663.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac4fbc', name: `99 Rotiwala`, rating: 3.5, costForTwo: 300, cuisineTypes: ["North Indian", "Chinese", "Kebab", "Biryani", "Beverages"], deliveryTime: 35, image: 'https://www.themealdb.com/images/media/meals/jp09191782856005.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fbd', name: `Sam's Momos`, rating: 4.1, costForTwo: 400, cuisineTypes: ["Street Food", "Chinese", "Rolls", "Momos", "Shawarma", "Beverages"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/kgfh3q1763075438.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fbe', name: `Nafees Restaurant`, rating: 4.2, costForTwo: 800, cuisineTypes: ["North Indian", "Mughlai", "Chinese", "Kebab", "Seafood", "Biryani", "Desserts", "Beverages"], deliveryTime: 43, image: 'https://www.themealdb.com/images/media/meals/zub3s91764110535.jpg', offer: '₹100 OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac4fbf', name: `MBA Thaliwalaa`, rating: 3.8, costForTwo: 300, cuisineTypes: ["Waffle", "North Indian", "Chinese"], deliveryTime: 28, image: 'https://www.themealdb.com/images/media/meals/02s6gc1763799560.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fc0', name: `Burger Farm`, rating: 4.2, costForTwo: 300, cuisineTypes: ["Fast Food", "Beverages"], deliveryTime: 29, image: 'https://www.themealdb.com/images/media/meals/44bzep1761848278.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fc1', name: `Rajhans Dal Bafle - Since 1975`, rating: 4.3, costForTwo: 400, cuisineTypes: ["North Indian"], deliveryTime: 15, image: 'https://www.themealdb.com/images/media/meals/5pmn0g1779813285.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fc2', name: `Oye24`, rating: 3.9, costForTwo: 400, cuisineTypes: ["North Indian", "Street Food", "Chinese", "Fast Food", "Pizza"], deliveryTime: 23, image: 'https://www.themealdb.com/images/media/meals/yk78uc1763075719.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fc3', name: `Karnawat Bhojan Prasadi`, rating: 4.1, costForTwo: 300, cuisineTypes: ["North Indian", "South Indian", "Chinese", "Sandwich", "Pizza", "Fast Food", "Shake", "Beverages"], deliveryTime: 24, image: 'https://www.themealdb.com/images/media/meals/flrajf1762341295.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fc4', name: `Shreemaya Celebration`, rating: 4.3, costForTwo: 700, cuisineTypes: ["North Indian", "South Indian", "Chinese", "Continental", "Fast Food", "Beverages", "Burger"], deliveryTime: 35, image: 'https://www.themealdb.com/images/media/meals/020z181619788503.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fc5', name: `Shree Leela Kitchen`, rating: 4.1, costForTwo: 600, cuisineTypes: ["North Indian", "Chinese", "Biryani", "Desserts", "Beverages"], deliveryTime: 24, image: 'https://www.themealdb.com/images/media/meals/dlmh401760524897.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac4fc6', name: `Hyderabadi Chicken Biryani Point`, rating: 3.8, costForTwo: 400, cuisineTypes: ["Biryani", "North Indian", "Fast Food"], deliveryTime: 20, image: 'https://www.themealdb.com/images/media/meals/bjtjyl1779552068.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fc7', name: `JMB`, rating: 4.5, costForTwo: 300, cuisineTypes: ["Mithai", "North Indian", "Chinese", "Fast Food", "Street Food"], deliveryTime: 23, image: 'https://www.themealdb.com/images/media/meals/e2kcut1782591669.jpg', offer: '', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac4fc8', name: `Vijay Shree Sandwich And Juice Center`, rating: 4.2, costForTwo: 300, cuisineTypes: ["Fast Food", "Sandwich", "Beverages", "Shake", "Pizza", "Sichuan"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/f0cdwk1782688162.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fc9', name: `Apna Ghar`, rating: 3.8, costForTwo: 800, cuisineTypes: ["North Indian", "Street Food", "Beverages"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/urtpqw1487341253.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fca', name: `Namo Sandwich`, rating: 4.1, costForTwo: 400, cuisineTypes: ["Sandwich", "Burger", "Ice Cream", "Beverages"], deliveryTime: 35, image: 'https://www.themealdb.com/images/media/meals/jyylmo1763790808.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac4fcb', name: `Dutt Guru Kripa`, rating: 4.3, costForTwo: 700, cuisineTypes: ["North Indian", "Chinese", "Fast Food", "Desserts", "Beverages"], deliveryTime: 29, image: 'https://www.themealdb.com/images/media/meals/5vhbzt1782239221.jpg', offer: '', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac4fcc', name: `Pandit Food Service`, rating: 3.8, costForTwo: 200, cuisineTypes: ["North Indian", "Chinese", "Rajasthani"], deliveryTime: 35, image: 'https://www.themealdb.com/images/media/meals/fg7d641784666908.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fcd', name: `Thali Company`, rating: 3.6, costForTwo: 300, cuisineTypes: ["North Indian"], deliveryTime: 34, image: 'https://www.themealdb.com/images/media/meals/1548772327.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fce', name: `Chai Sutta Bar`, rating: 3.7, costForTwo: 300, cuisineTypes: ["Chinese", "Burger", "Coffee", "Fast Food", "Sandwich", "Street Food"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/j223gc1784579841.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fcf', name: `Nanaksar Dhaba`, rating: 4, costForTwo: 300, cuisineTypes: ["North Indian"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/dxs5t71782678369.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fd0', name: `Vijay Chaat House`, rating: 4.5, costForTwo: 200, cuisineTypes: ["Street Food", "Mithai", "Beverages"], deliveryTime: 15, image: 'https://www.themealdb.com/images/media/meals/iuws3q1783801530.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac4fd1', name: `Jain Momos`, rating: 4.3, costForTwo: 200, cuisineTypes: ["Momos"], deliveryTime: 28, image: 'https://www.themealdb.com/images/media/meals/04axct1763793018.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fd2', name: `Dev's Bakery`, rating: 4.3, costForTwo: 300, cuisineTypes: ["Bakery"], deliveryTime: 20, image: 'https://www.themealdb.com/images/media/meals/grhn401765687086.jpg', offer: '₹100 OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac4fd3', name: `Hatims Kebabs And Biryani Corner`, rating: 4, costForTwo: 300, cuisineTypes: ["North Indian", "Biryani", "Kebab", "Shawarma"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/3m8yae1763257951.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fd4', name: `Kolkata Roll Chinese Chaska 56 Dukan`, rating: 4.2, costForTwo: 200, cuisineTypes: ["Rolls", "Fast Food", "Chinese", "Sichuan"], deliveryTime: 28, image: 'https://www.themealdb.com/images/media/meals/jyylmo1763790808.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fd5', name: `Yummy Shree Sandwich`, rating: 4.2, costForTwo: 200, cuisineTypes: ["Fast Food", "Street Food", "Beverages", "Sandwich", "Sichuan"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/5jdtie1763289302.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fd6', name: `Pizza Nest`, rating: 4.2, costForTwo: 200, cuisineTypes: ["Pizza", "Burger", "Sandwich", "Fast Food"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/x0lk931587671540.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fd7', name: `Mota Bhaii Indian Kitchen`, rating: 4.3, costForTwo: 400, cuisineTypes: ["North Indian", "Chinese", "Street Food"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/se5vhk1764114880.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fd8', name: `RollsKing`, rating: 4.2, costForTwo: 300, cuisineTypes: ["Rolls", "Fast Food"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/swo87v1763595282.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fd9', name: `HTL Cafe - Hum Tum Aur Lamhe`, rating: 4, costForTwo: 500, cuisineTypes: ["Burger", "Cafe", "Coffee", "Fast Food", "Pasta", "Pizza", "Sandwich"], deliveryTime: 43, image: 'https://www.themealdb.com/images/media/meals/44bzep1761848278.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fda', name: `Johny Hot Dog`, rating: 4.4, costForTwo: 200, cuisineTypes: ["Fast Food", "Hot dogs", "Street Food"], deliveryTime: 23, image: 'https://www.themealdb.com/images/media/meals/8rfd4q1764112993.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fdb', name: `Dr. Joos Cafe`, rating: 4.1, costForTwo: 400, cuisineTypes: ["Wraps", "Street Food", "Sandwich", "Juices", "Burger", "Momos"], deliveryTime: 29, image: 'https://www.themealdb.com/images/media/meals/j80gmw1764372176.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fdc', name: `DB Chinese`, rating: 3.8, costForTwo: 200, cuisineTypes: ["Chinese", "South Indian", "Fast Food"], deliveryTime: 24, image: 'https://www.themealdb.com/images/media/meals/diuub11782687570.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fdd', name: `Theobroma`, rating: 4.3, costForTwo: 400, cuisineTypes: ["Bakery"], deliveryTime: 18, image: 'https://www.themealdb.com/images/media/meals/jvjnoh1780086318.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac4fde', name: `Sams Momos And Rolls`, rating: 3.9, costForTwo: 300, cuisineTypes: ["Street Food", "Sandwich", "Chinese"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/q47rkb1762324620.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fdf', name: `Shiva Chinese Wok`, rating: 4.1, costForTwo: 400, cuisineTypes: ["Chinese", "Fast Food", "Pasta", "Thai", "Indo-Chinese"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/adxcbq1619787919.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fe0', name: `Tea Bar Pocket Cafe`, rating: 4, costForTwo: 300, cuisineTypes: ["Tea", "Chinese", "Burger", "Sandwich", "Pizza", "Momos", "Street Food", "Shake"], deliveryTime: 33, image: 'https://www.themealdb.com/images/media/meals/xvsurr1511719182.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fe1', name: `Ice Balls & Slice Square`, rating: 4.3, costForTwo: 200, cuisineTypes: ["Sandwich", "Fast Food"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/wooxjq1784663522.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fe2', name: `Vijayshree Sandwich`, rating: 4.3, costForTwo: 200, cuisineTypes: ["Sandwich", "Pizza", "Burger", "Fast Food", "Street Food", "Juices", "Shake", "Beverages"], deliveryTime: 24, image: 'https://www.themealdb.com/images/media/meals/swo87v1763595282.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fe3', name: `Martino'z Pizza`, rating: 4, costForTwo: 400, cuisineTypes: ["Pizza", "Fast Food", "Mexican"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/lrfdwz1764438393.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fe4', name: `Om Namkeen`, rating: 4.5, costForTwo: 200, cuisineTypes: ["Street Food"], deliveryTime: 20, image: 'https://www.themealdb.com/images/media/meals/ax643t1784731109.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fe5', name: `The Waffle Co.`, rating: 3.6, costForTwo: 600, cuisineTypes: ["Waffle"], deliveryTime: 35, image: 'https://www.themealdb.com/images/media/meals/pa03n41777540582.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fe6', name: `The Pizza Project By Oven Story`, rating: 4.1, costForTwo: 200, cuisineTypes: ["Pizza"], deliveryTime: 35, image: 'https://www.themealdb.com/images/media/meals/lrfdwz1764438393.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fe7', name: `Keventers - Milkshakes & Waffles`, rating: 4, costForTwo: 400, cuisineTypes: ["Shake", "Beverages", "Desserts"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/ejht7k1780092390.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac4fe8', name: `Pijjo`, rating: 4, costForTwo: 200, cuisineTypes: ["Pizza", "Burger", "Sandwich", "Street Food", "Waffle", "Beverages"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/x0lk931587671540.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fe9', name: `Pishori Restaurant`, rating: 4.2, costForTwo: 800, cuisineTypes: ["North Indian", "Mughlai", "Kebab", "Biryani", "Chinese", "Seafood"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/jgl9qq1764437635.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fea', name: `Fantasy Bakery & Cafe`, rating: 4.3, costForTwo: 800, cuisineTypes: ["Cafe", "Coffee", "Beverages", "Fast Food", "Continental", "North Indian", "Chinese", "Bakery"], deliveryTime: 28, image: 'https://www.themealdb.com/images/media/meals/y4t9zg1777628842.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac4feb', name: `Behrouz Biryani`, rating: 4.3, costForTwo: 600, cuisineTypes: ["Biryani", "Kebab", "North Indian"], deliveryTime: 28, image: 'https://www.themealdb.com/images/media/meals/dokbyt1779645030.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fec', name: `Subway`, rating: 3.9, costForTwo: 400, cuisineTypes: ["Healthy Food", "Sandwich", "Fast Food", "Wraps", "Salad", "Beverages"], deliveryTime: 23, image: 'https://www.themealdb.com/images/media/meals/dbazbg1763779999.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fed', name: `Biryani On Wheels`, rating: 3.4, costForTwo: 300, cuisineTypes: ["Biryani", "North Indian", "Mughlai"], deliveryTime: 20, image: 'https://www.themealdb.com/images/media/meals/jc6oub1763196663.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fee', name: `Granny's Thaliwala`, rating: 3.7, costForTwo: 400, cuisineTypes: ["North Indian", "Street Food", "Chinese"], deliveryTime: 28, image: 'https://www.themealdb.com/images/media/meals/jp09191782856005.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fef', name: `Frullato`, rating: 4.3, costForTwo: 300, cuisineTypes: ["Shake", "Beverages"], deliveryTime: 24, image: 'https://www.themealdb.com/images/media/meals/kgfh3q1763075438.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4ff0', name: `JMB - Jain Mithai Bhandar`, rating: 4, costForTwo: 400, cuisineTypes: ["Mithai", "North Indian", "South Indian", "Chinese", "Sandwich", "Fast Food", "Street Food", "Beverages"], deliveryTime: 20, image: 'https://www.themealdb.com/images/media/meals/zub3s91764110535.jpg', offer: '', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac4ff1', name: `Bhartiya Dal Bafala`, rating: 4, costForTwo: 200, cuisineTypes: ["North Indian"], deliveryTime: 15, image: 'https://www.themealdb.com/images/media/meals/02s6gc1763799560.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4ff2', name: `Guru Ji Khalsa Dhaba`, rating: 3.6, costForTwo: 200, cuisineTypes: ["North Indian", "Chinese"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/44bzep1761848278.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4ff3', name: `The Coffee Concept`, rating: 4.1, costForTwo: 600, cuisineTypes: ["Cafe", "Coffee", "North Indian", "Fast Food", "Sandwich", "Chinese", "Shake", "Beverages"], deliveryTime: 23, image: 'https://www.themealdb.com/images/media/meals/5pmn0g1779813285.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4ff4', name: `The Krishnam Cafe`, rating: 3.8, costForTwo: 300, cuisineTypes: ["South Indian", "Chinese", "Sandwich", "Pizza", "Burger", "Shake", "Momos", "Beverages"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/yk78uc1763075719.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4ff5', name: `Frutful`, rating: 4.3, costForTwo: 400, cuisineTypes: ["Healthy Food", "Salad", "Juices"], deliveryTime: 33, image: 'https://www.themealdb.com/images/media/meals/6cskio1763338156.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4ff6', name: `Dream Pizza`, rating: 3.5, costForTwo: 200, cuisineTypes: ["Pizza", "Fast Food", "Street Food", "Shake"], deliveryTime: 46, image: 'https://www.themealdb.com/images/media/meals/wf49qs1763075222.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4ff7', name: `99 Rotiwala LIG`, rating: 4, costForTwo: 400, cuisineTypes: ["North Indian"], deliveryTime: 35, image: 'https://www.themealdb.com/images/media/meals/dlmh401760524897.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4ff8', name: `BJT Ke Samose Restaurant`, rating: 4.2, costForTwo: 200, cuisineTypes: ["North Indian", "Burger", "Sandwich", "Beverages", "Pasta", "Pizza", "Street Food", "Fast Food"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/bjtjyl1779552068.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4ff9', name: `Faasos - Wraps, Rolls & Shawarma`, rating: 4.2, costForTwo: 400, cuisineTypes: ["Rolls", "Wraps", "Shawarma"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/j80gmw1764372176.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4ffa', name: `Maharaja Kachori Corner`, rating: 4.2, costForTwo: 80, cuisineTypes: ["Street Food"], deliveryTime: 15, image: 'https://www.themealdb.com/images/media/meals/f0cdwk1782688162.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4ffb', name: `Shawarma Grill & Momo Station`, rating: 3.9, costForTwo: 300, cuisineTypes: ["Shawarma", "Fast Food", "Momos", "Lebanese", "Rolls", "Beverages"], deliveryTime: 45, image: 'https://www.themealdb.com/images/media/meals/urtpqw1487341253.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4ffc', name: `Vinay Hotel`, rating: 3.9, costForTwo: 400, cuisineTypes: ["North Indian", "Mughlai", "Seafood"], deliveryTime: 18, image: 'https://www.themealdb.com/images/media/meals/sr7chd1780264758.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4ffd', name: `Dawar Restaurant`, rating: 3.5, costForTwo: 300, cuisineTypes: ["North Indian", "Chinese"], deliveryTime: 28, image: 'https://www.themealdb.com/images/media/meals/5vhbzt1782239221.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4ffe', name: `WOW! Momo`, rating: 4, costForTwo: 300, cuisineTypes: ["Momos", "Chinese", "Fast Food", "Asian", "Beverages"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/fg7d641784666908.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac4fff', name: `TeaFlix - The Mood Changer`, rating: 4, costForTwo: 200, cuisineTypes: ["Beverages", "Cafe", "Fast Food", "Tea", "American", "Chinese", "Italian", "Street Food"], deliveryTime: 41, image: 'https://www.themealdb.com/images/media/meals/1548772327.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5000', name: `Pizza History`, rating: 3.9, costForTwo: 300, cuisineTypes: ["Pizza", "Fast Food", "Chinese"], deliveryTime: 35, image: 'https://www.themealdb.com/images/media/meals/x0lk931587671540.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5001', name: `Baskin Robbins - Ice Cream Desserts`, rating: 4.2, costForTwo: 400, cuisineTypes: ["Ice Cream", "Desserts", "Shake", "Beverages"], deliveryTime: 19, image: 'https://www.themealdb.com/images/media/meals/dxs5t71782678369.jpg', offer: '₹100 OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac5002', name: `Mumbai Vada Pav`, rating: 4.2, costForTwo: 200, cuisineTypes: ["Street Food"], deliveryTime: 23, image: 'https://www.themealdb.com/images/media/meals/iuws3q1783801530.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5003', name: `Mahadev Restaurant`, rating: 4.3, costForTwo: 300, cuisineTypes: ["North Indian", "Chinese", "Street Food", "Desserts"], deliveryTime: 14, image: 'https://www.themealdb.com/images/media/meals/04axct1763793018.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac5004', name: `Nema Kulfi and Gajak 56 Dukan`, rating: 4.2, costForTwo: 80, cuisineTypes: ["Ice Cream", "Desserts", "Shake", "North Indian", "South Indian"], deliveryTime: 23, image: 'https://www.themealdb.com/images/media/meals/grhn401765687086.jpg', offer: '', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac5005', name: `Olio - The Wood Fired Pizzeria`, rating: 4.1, costForTwo: 200, cuisineTypes: ["Pizza"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/wf49qs1763075222.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5006', name: `Shree Nakoda Dham Bhojnalay`, rating: 4.4, costForTwo: 200, cuisineTypes: ["North Indian"], deliveryTime: 20, image: 'https://www.themealdb.com/images/media/meals/jyvy8u1783800448.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5007', name: `The New York Pizza`, rating: 3.7, costForTwo: 400, cuisineTypes: ["Pizza", "Burger", "Fast Food", "Beverages", "Waffle"], deliveryTime: 35, image: 'https://www.themealdb.com/images/media/meals/lrfdwz1764438393.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5008', name: `Indian Coffee House`, rating: 4.3, costForTwo: 400, cuisineTypes: ["South Indian", "North Indian", "Chinese", "Beverages"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/a4kgf21763075288.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5009', name: `New Agrawal Sweets`, rating: 4.1, costForTwo: 300, cuisineTypes: ["Street Food"], deliveryTime: 20, image: 'https://www.themealdb.com/images/media/meals/se5vhk1764114880.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac500a', name: `Thalaiva Biryani`, rating: 4.2, costForTwo: 300, cuisineTypes: ["Biryani"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/o2cd4r1764113576.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac500b', name: `Mumbai Vada Pav`, rating: 4.1, costForTwo: 200, cuisineTypes: ["Maharashtrian", "Street Food", "Fast Food", "Beverages"], deliveryTime: 19, image: 'https://www.themealdb.com/images/media/meals/tbj1bs1764118062.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac500c', name: `Eibaa's Kitchen`, rating: 4.1, costForTwo: 500, cuisineTypes: ["North Indian", "Mughlai", "Biryani", "Seafood"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/8rfd4q1764112993.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac500d', name: `Agrawal Sweets`, rating: 4.4, costForTwo: 200, cuisineTypes: ["Mithai", "Desserts"], deliveryTime: 13, image: 'https://www.themealdb.com/images/media/meals/ymk7gt1783803106.jpg', offer: '₹100 OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac500e', name: `Chick-N-Serve`, rating: 4.1, costForTwo: 400, cuisineTypes: ["Fast Food", "Lebanese", "Arabic"], deliveryTime: 24, image: 'https://www.themealdb.com/images/media/meals/diuub11782687570.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac500f', name: `Chai Story`, rating: 4, costForTwo: 200, cuisineTypes: ["Tea", "Fast Food", "Indo-Chinese"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/jvjnoh1780086318.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5010', name: `G9 Dhaba And Restaurant`, rating: 3.7, costForTwo: 300, cuisineTypes: ["Street Food", "North Indian"], deliveryTime: 39, image: 'https://www.themealdb.com/images/media/meals/q47rkb1762324620.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5011', name: `Oven Story Pizza`, rating: 4.4, costForTwo: 500, cuisineTypes: ["Pizza", "Italian", "Pasta"], deliveryTime: 39, image: 'https://www.themealdb.com/images/media/meals/wf49qs1763075222.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5012', name: `Chinese King`, rating: 3.8, costForTwo: 300, cuisineTypes: ["Chinese", "South Indian"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/xvsurr1511719182.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5013', name: `Chinese History`, rating: 4, costForTwo: 300, cuisineTypes: ["Chinese", "Sichuan"], deliveryTime: 40, image: 'https://www.themealdb.com/images/media/meals/c0gmo31766594751.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5014', name: `Pizzashot`, rating: 3.7, costForTwo: 300, cuisineTypes: ["Burger", "Fast Food", "Pasta", "Pizza", "Beverages", "Street Food"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/tqd3ac1763786065.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5015', name: `Bapu Ki Kutia`, rating: 4, costForTwo: 800, cuisineTypes: ["North Indian", "Street Food"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/stnxzp1784835840.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5016', name: `Rasgulla House`, rating: 4.4, costForTwo: 80, cuisineTypes: ["Mithai"], deliveryTime: 20, image: 'https://www.themealdb.com/images/media/meals/ax643t1784731109.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac5017', name: `Idli Hut`, rating: 4.2, costForTwo: 400, cuisineTypes: ["South Indian", "Chinese", "Fast Food", "Street Food", "Shake", "Beverages"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/pa03n41777540582.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5018', name: `Hungry Den`, rating: 4.1, costForTwo: 200, cuisineTypes: ["Sandwich", "Fast Food", "Momos", "Street Food", "Shake"], deliveryTime: 40, image: 'https://www.themealdb.com/images/media/meals/djdg8l1784578885.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5019', name: `Shreemaya Bakery`, rating: 4.5, costForTwo: 300, cuisineTypes: ["Bakery", "Desserts"], deliveryTime: 19, image: 'https://www.themealdb.com/images/media/meals/ejht7k1780092390.jpg', offer: '₹100 OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac501a', name: `NBC - Nothing Before Coffee`, rating: 4.1, costForTwo: 400, cuisineTypes: ["Cafe", "Coffee", "Beverages", "Street Food", "Desserts"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/13fg4j1764441982.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac501b', name: `Shree RajaRam Dhaba`, rating: 4.2, costForTwo: 200, cuisineTypes: ["North Indian"], deliveryTime: 24, image: 'https://www.themealdb.com/images/media/meals/jgl9qq1764437635.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac501c', name: `Ashirwad Hotel`, rating: 4, costForTwo: 300, cuisineTypes: ["North Indian"], deliveryTime: 41, image: 'https://www.themealdb.com/images/media/meals/y4t9zg1777628842.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac501d', name: `Sweet Truth - Cake and Desserts`, rating: 4.3, costForTwo: 500, cuisineTypes: ["Desserts", "Bakery", "Ice Cream"], deliveryTime: 24, image: 'https://www.themealdb.com/images/media/meals/uuxwvq1483907861.jpg', offer: '', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac501e', name: `Ravi Alpahar`, rating: 4.3, costForTwo: 300, cuisineTypes: ["Street Food", "Fast Food"], deliveryTime: 14, image: 'https://www.themealdb.com/images/media/meals/qt4i0n1763256454.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac501f', name: `La Berry Patisserie`, rating: 4.2, costForTwo: 500, cuisineTypes: ["Bakery", "Desserts"], deliveryTime: 19, image: 'https://www.themealdb.com/images/media/meals/jc6oub1763196663.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac5020', name: `Shyam Sandwich`, rating: 4, costForTwo: 300, cuisineTypes: ["North Indian", "Street Food", "Fast Food", "Beverages"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/jp09191782856005.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5021', name: `Upper Deck Cafe`, rating: 3.7, costForTwo: 300, cuisineTypes: ["Chinese", "Pizza", "Sandwich"], deliveryTime: 33, image: 'https://www.themealdb.com/images/media/meals/kgfh3q1763075438.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5022', name: `WOW! Chicken by WOW! Momo`, rating: 3.8, costForTwo: 400, cuisineTypes: ["Burger", "American", "Fast Food"], deliveryTime: 29, image: 'https://www.themealdb.com/images/media/meals/xutquv1505330523.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5023', name: `Four Buddies Cafe`, rating: 4.1, costForTwo: 200, cuisineTypes: ["Pizza", "Burger", "Fast Food", "Street Food"], deliveryTime: 35, image: 'https://www.themealdb.com/images/media/meals/wf49qs1763075222.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5024', name: `Dabba & Co`, rating: 4, costForTwo: 300, cuisineTypes: ["North Indian"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/44bzep1761848278.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5025', name: `Cafe Udipi`, rating: 4.2, costForTwo: 400, cuisineTypes: ["South Indian"], deliveryTime: 20, image: 'https://www.themealdb.com/images/media/meals/5pmn0g1779813285.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5026', name: `Shree Leela Hotdog`, rating: 4.4, costForTwo: 200, cuisineTypes: ["Street Food", "Sandwich"], deliveryTime: 18, image: 'https://www.themealdb.com/images/media/meals/yk78uc1763075719.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5027', name: `Cafe J3 - Jain Jinvani Junction`, rating: 3.6, costForTwo: 400, cuisineTypes: ["Pizza", "Sandwich", "Burger", "Fast Food", "Street Food", "Coffee", "Shake", "Beverages"], deliveryTime: 43, image: 'https://www.themealdb.com/images/media/meals/x0lk931587671540.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5028', name: `99 Chickenwala`, rating: 3.5, costForTwo: 200, cuisineTypes: ["North Indian"], deliveryTime: 23, image: 'https://www.themealdb.com/images/media/meals/020z181619788503.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5029', name: `Shyam Sandwich`, rating: 4.1, costForTwo: 400, cuisineTypes: ["Sandwich", "Pizza", "Burger", "Fast Food", "Street Food", "Chinese", "Beverages"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/qqpwsy1511796276.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac502a', name: `Bholenath Vadapav`, rating: 4.3, costForTwo: 200, cuisineTypes: ["Street Food"], deliveryTime: 24, image: 'https://www.themealdb.com/images/media/meals/bjtjyl1779552068.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac502b', name: `Gulzar Restaurant`, rating: 4.2, costForTwo: 400, cuisineTypes: ["North Indian", "Mughlai"], deliveryTime: 23, image: 'https://www.themealdb.com/images/media/meals/e2kcut1782591669.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac502c', name: `House Of Biryani`, rating: 3.6, costForTwo: 600, cuisineTypes: ["Biryani", "North Indian", "Kebab"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/f0cdwk1782688162.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac502d', name: `Kabhi B - Bakery & Cafe`, rating: 4.1, costForTwo: 700, cuisineTypes: ["Bakery", "Desserts", "Fast Food", "Street Food", "Beverages"], deliveryTime: 24, image: 'https://www.themealdb.com/images/media/meals/urtpqw1487341253.jpg', offer: '', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac502e', name: `MH Burger House`, rating: 3.8, costForTwo: 300, cuisineTypes: ["Burger", "Fast Food"], deliveryTime: 29, image: 'https://www.themealdb.com/images/media/meals/k420tj1585565244.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac502f', name: `South Udupi`, rating: 4.1, costForTwo: 200, cuisineTypes: ["South Indian", "Pizza", "Sandwich", "Street Food", "Beverages"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/5vhbzt1782239221.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5030', name: `The Biryani Life`, rating: 4.1, costForTwo: 400, cuisineTypes: ["Biryani", "Mughlai"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/fg7d641784666908.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5031', name: `Frullato`, rating: 4.3, costForTwo: 200, cuisineTypes: ["Shake"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/1548772327.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5032', name: `Cakes 365`, rating: 4.1, costForTwo: 300, cuisineTypes: ["Bakery", "Fast Food", "Street Food", "Shake", "Coffee"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/j223gc1784579841.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac5033', name: `Mahakal Chat Corner`, rating: 4, costForTwo: 80, cuisineTypes: ["Street Food"], deliveryTime: 15, image: 'https://www.themealdb.com/images/media/meals/dxs5t71782678369.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5034', name: `Veg Legacy`, rating: 3.9, costForTwo: 300, cuisineTypes: ["North Indian", "Chinese", "Fast Food"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/iuws3q1783801530.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5035', name: `Monu Gyaniji Ka Dhaba`, rating: 4, costForTwo: 300, cuisineTypes: ["North Indian", "Chinese", "Fast Food", "Desserts", "Beverages"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/04axct1763793018.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac5036', name: `Top N Town Ice Cream`, rating: 4.3, costForTwo: 300, cuisineTypes: ["Ice Cream", "Desserts"], deliveryTime: 20, image: 'https://www.themealdb.com/images/media/meals/grhn401765687086.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac5037', name: `99 Parathas`, rating: 3.6, costForTwo: 200, cuisineTypes: ["North Indian", "Biryani", "Chinese", "Sandwich", "Street Food"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/3m8yae1763257951.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5038', name: `Zuby's Fast 'N' Foodious`, rating: 4.3, costForTwo: 400, cuisineTypes: ["Fast Food", "Burger", "Sandwich", "Beverages"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/jyvy8u1783800448.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5039', name: `Cakes N Craft`, rating: 4.2, costForTwo: 400, cuisineTypes: ["Bakery", "Desserts"], deliveryTime: 20, image: 'https://www.themealdb.com/images/media/meals/5jdtie1763289302.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac503a', name: `Shahi Khaman - Jalaram Farsan`, rating: 4.3, costForTwo: 200, cuisineTypes: ["Street Food", "Gujarati"], deliveryTime: 15, image: 'https://www.themealdb.com/images/media/meals/a4kgf21763075288.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac503b', name: `Prashant Nashta Corner`, rating: 4.2, costForTwo: 200, cuisineTypes: ["North Indian", "South Indian", "Street Food", "Desserts", "Beverages"], deliveryTime: 20, image: 'https://www.themealdb.com/images/media/meals/se5vhk1764114880.jpg', offer: '₹100 OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac503c', name: `Just Paratha`, rating: 4.1, costForTwo: 300, cuisineTypes: ["North Indian", "Fast Food", "Shake"], deliveryTime: 35, image: 'https://www.themealdb.com/images/media/meals/o2cd4r1764113576.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac503d', name: `Tealogy`, rating: 4, costForTwo: 200, cuisineTypes: ["Tea", "Coffee", "Shake", "Beverages", "Sandwich", "Pizza", "Burger", "Cafe"], deliveryTime: 35, image: 'https://www.themealdb.com/images/media/meals/tbj1bs1764118062.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac503e', name: `Kolkata Roll - Chiniese Food`, rating: 4, costForTwo: 300, cuisineTypes: ["Rolls", "Chinese", "Biryani", "Shawarma", "Sichuan", "Momos", "Fast Food"], deliveryTime: 28, image: 'https://www.themealdb.com/images/media/meals/sbx7n71587673021.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac503f', name: `Burger Maker World`, rating: 4, costForTwo: 400, cuisineTypes: ["Burger", "Fast Food", "Sandwich", "Chinese", "North Indian", "Pizza", "Bakery", "Beverages"], deliveryTime: 43, image: 'https://www.themealdb.com/images/media/meals/qrqywr1503066605.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac5040', name: `Young Tarang`, rating: 3.9, costForTwo: 300, cuisineTypes: ["North Indian", "Street Food", "Chinese", "Pizza", "Sandwich", "Fast Food", "Ice Cream"], deliveryTime: 28, image: 'https://www.themealdb.com/images/media/meals/diuub11782687570.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac5041', name: `Guru Restaurant`, rating: 3.7, costForTwo: 200, cuisineTypes: ["North Indian"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/jvjnoh1780086318.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5042', name: `The Pizza Paradise`, rating: 4.2, costForTwo: 300, cuisineTypes: ["Pizza"], deliveryTime: 34, image: 'https://www.themealdb.com/images/media/meals/x0lk931587671540.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5043', name: `Royal Thaliwala`, rating: 3.7, costForTwo: 400, cuisineTypes: ["North Indian", "Chinese"], deliveryTime: 23, image: 'https://www.themealdb.com/images/media/meals/adxcbq1619787919.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5044', name: `Cafe Aroma White`, rating: 3.8, costForTwo: 800, cuisineTypes: ["Street Food", "Pizza", "Cafe", "Coffee", "Sandwich", "Fast Food", "Desserts"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/xvsurr1511719182.jpg', offer: '', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac5045', name: `Hungry Den Restaurant`, rating: 4, costForTwo: 300, cuisineTypes: ["Sandwich", "Burger", "Fast Food", "Street Food", "Momos", "Shake"], deliveryTime: 41, image: 'https://www.themealdb.com/images/media/meals/wooxjq1784663522.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5046', name: `Jain Shree Sweets`, rating: 3.9, costForTwo: 200, cuisineTypes: ["Mithai", "North Indian", "Street Food"], deliveryTime: 20, image: 'https://www.themealdb.com/images/media/meals/wxywrq1468235067.jpg', offer: '', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac5047', name: `Bansuriwala`, rating: 3.6, costForTwo: 300, cuisineTypes: ["North Indian", "Chinese", "Fast Food"], deliveryTime: 29, image: 'https://www.themealdb.com/images/media/meals/stnxzp1784835840.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5048', name: `Bombay Chinese Family Restaurant`, rating: 4.2, costForTwo: 300, cuisineTypes: ["Chinese", "Sichuan", "Momos", "Pasta", "Street Food"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/ax643t1784731109.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5049', name: `Hotel Apna Avenue`, rating: 4.2, costForTwo: 800, cuisineTypes: ["North Indian", "South Indian", "Chinese", "Fast Food", "Desserts", "Beverages"], deliveryTime: 20, image: 'https://www.themealdb.com/images/media/meals/pa03n41777540582.jpg', offer: '50% OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac504a', name: `OVENLY By Khurana's - Since 1991`, rating: 4.2, costForTwo: 400, cuisineTypes: ["Bakery", "Desserts", "Sandwich", "Pizza", "Fast Food", "Shake"], deliveryTime: 20, image: 'https://www.themealdb.com/images/media/meals/p277uc1764109195.jpg', offer: '₹100 OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac504b', name: `Raju Hotel`, rating: 3.8, costForTwo: 200, cuisineTypes: ["North Indian"], deliveryTime: 28, image: 'https://www.themealdb.com/images/media/meals/ejht7k1780092390.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac504c', name: `Veer Ji Malai Chaap Wale`, rating: 4.1, costForTwo: 500, cuisineTypes: ["North Indian", "Biryani", "Chinese", "Burger", "Rolls", "Momos", "Shake", "Beverages"], deliveryTime: 34, image: 'https://www.themealdb.com/images/media/meals/13fg4j1764441982.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac504d', name: `Chaileela`, rating: 4.2, costForTwo: 300, cuisineTypes: ["Chinese", "Tea", "Beverages", "North Indian", "Sandwich", "Pizza", "Fast Food", "Burger"], deliveryTime: 35, image: 'https://www.themealdb.com/images/media/meals/jgl9qq1764437635.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac504e', name: `3 Mom's Kitchen`, rating: 4.2, costForTwo: 200, cuisineTypes: ["North Indian"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/y4t9zg1777628842.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac504f', name: `Dal Bati Surma`, rating: 4.2, costForTwo: 500, cuisineTypes: ["Rajasthani"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/dokbyt1779645030.jpg', offer: '₹100 OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5050', name: `Sanwariya Falhari And Classic Sandwich`, rating: 4, costForTwo: 200, cuisineTypes: ["Fast Food", "Sandwich", "Street Food"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/qt4i0n1763256454.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5051', name: `Shanu Sandwich And Shakes`, rating: 4, costForTwo: 200, cuisineTypes: ["Sandwich", "Shake"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/qqpwsy1511796276.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5052', name: `Ramesh South Indian`, rating: 4.1, costForTwo: 300, cuisineTypes: ["South Indian"], deliveryTime: 25, image: 'https://www.themealdb.com/images/media/meals/jp09191782856005.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5053', name: `Jhansi Darbar`, rating: 3.8, costForTwo: 200, cuisineTypes: ["Biryani", "North Indian", "Street Food"], deliveryTime: 40, image: 'https://www.themealdb.com/images/media/meals/kgfh3q1763075438.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5054', name: `Upvaas`, rating: 4.1, costForTwo: 200, cuisineTypes: ["Desserts", "North Indian", "Street Food"], deliveryTime: 23, image: 'https://www.themealdb.com/images/media/meals/rxvxrr1511797671.jpg', offer: '₹100 OFF', isVeg: true },
  { id: '6a6b28a94aa9c5cbf3ac5055', name: `Lunchbox - Meals & Thalis`, rating: 4.2, costForTwo: 300, cuisineTypes: ["North Indian", "Biryani", "Mughlai"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/02s6gc1763799560.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5056', name: `Pizza 99`, rating: 3.5, costForTwo: 400, cuisineTypes: ["Burger", "Pizza", "Pasta"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/k420tj1585565244.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5057', name: `Atithi Pure Veg Restaurant`, rating: 3.6, costForTwo: 400, cuisineTypes: ["North Indian", "Chinese", "Fast Food", "Street Food", "Sandwich", "Shake"], deliveryTime: 34, image: 'https://www.themealdb.com/images/media/meals/5pmn0g1779813285.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5058', name: `Karnawat Pan Bhojan Prasadi Chat Chaupati`, rating: 4.3, costForTwo: 300, cuisineTypes: ["North Indian", "Chinese", "South Indian"], deliveryTime: 20, image: 'https://www.themealdb.com/images/media/meals/yk78uc1763075719.jpg', offer: '', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac5059', name: `The Vada Pav House`, rating: 4.1, costForTwo: 80, cuisineTypes: ["Street Food", "Beverages"], deliveryTime: 20, image: 'https://www.themealdb.com/images/media/meals/flrajf1762341295.jpg', offer: '50% OFF', isVeg: false },
  { id: '6a6b28a94aa9c5cbf3ac505a', name: `Chai Biskut Cafe`, rating: 3.8, costForTwo: 200, cuisineTypes: ["Street Food", "Fast Food", "Beverages"], deliveryTime: 30, image: 'https://www.themealdb.com/images/media/meals/020z181619788503.jpg', offer: '', isVeg: false },
];

export const MOCK_DISHES = {
  'Pizza': [
    { id: 'd1', name: 'Margherita Pizza', price: 299, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop', res: 'La Piazza Woodfired', rating: 4.5 },
    { id: 'd2', name: 'Farmhouse Pizza', price: 399, image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=400&h=300&fit=crop', res: 'Pizza Hut', rating: 4.2 },
    { id: 'd3', name: 'Pepperoni Pizza', price: 449, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop', res: 'Oven Story Pizza', rating: 4.8 },
    { id: 'd4', name: 'Cheese Burst Pizza', price: 499, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop', res: "Domino's Pizza", rating: 4.6 },
    { id: 'd5', name: 'Paneer Tikka Pizza', price: 349, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop', res: 'Tossin Pizza', rating: 4.4 }
  ],
  'Burgers': [
    { id: 'd6', name: 'Classic Chicken Burger', price: 199, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop', res: 'The Burger Craft & Co.', rating: 4.5 },
    { id: 'd7', name: 'Whopper', price: 179, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop', res: 'Burger King', rating: 4.3 },
    { id: 'd8', name: 'McAloo Tikki', price: 59, image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop', res: "McDonald's", rating: 4.1 },
    { id: 'd9', name: 'Spicy Paneer Burger', price: 149, image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop', res: "Wendy's Burgers", rating: 4.0 },
    { id: 'd10', name: 'Monster Burger', price: 299, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop', res: 'Louis Burger', rating: 4.7 }
  ],
  'Biryani': [
    { id: 'd11', name: 'Hyderabadi Chicken Biryani', price: 349, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop', res: 'Royal Zaika & Kebabs', rating: 4.6 },
    { id: 'd12', name: 'Mutton Dum Biryani', price: 449, image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400&h=300&fit=crop', res: 'Behrouz Biryani', rating: 4.8 },
    { id: 'd13', name: 'Lucknowi Biryani', price: 399, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop', res: 'Awadh Express', rating: 4.4 },
    { id: 'd14', name: 'Paneer Biryani', price: 299, image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=400&h=300&fit=crop', res: 'Biryani Blues', rating: 4.2 },
    { id: 'd15', name: 'Kolkata Chicken Biryani', price: 329, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop', res: "Kareem's", rating: 4.7 }
  ],
  'Mughlai': [
    { id: 'd16', name: 'Butter Chicken', price: 399, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=300&fit=crop', res: 'Royal Zaika & Kebabs', rating: 4.8 },
    { id: 'd17', name: 'Chicken Tikka Masala', price: 349, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop', res: "Kareem's", rating: 4.6 },
    { id: 'd18', name: 'Mutton Rogan Josh', price: 499, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop', res: 'Awadh Express', rating: 4.5 },
    { id: 'd19', name: 'Kadai Chicken', price: 349, image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400&h=300&fit=crop', res: 'Behrouz Biryani', rating: 4.3 },
    { id: 'd20', name: 'Tandoori Chicken', price: 299, image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=400&h=300&fit=crop', res: 'Royal Zaika', rating: 4.7 }
  ],
  'Rolls': [
    { id: 'd21', name: 'Chicken Egg Roll', price: 149, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop', res: 'Kati Roll Shop', rating: 4.5 },
    { id: 'd22', name: 'Paneer Tikka Roll', price: 129, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop', res: 'Faasos', rating: 4.2 },
    { id: 'd23', name: 'Mutton Seekh Roll', price: 199, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop', res: 'Rolls King', rating: 4.6 },
    { id: 'd24', name: 'Double Egg Roll', price: 99, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop', res: 'Kati Roll Shop', rating: 4.1 },
    { id: 'd25', name: 'Soya Chaap Roll', price: 119, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop', res: 'Faasos', rating: 4.3 }
  ],
  'Healthy': [
    { id: 'd26', name: 'Quinoa Salad', price: 249, image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop', res: 'The Green Bowl Co.', rating: 4.8 },
    { id: 'd27', name: 'Grilled Chicken Salad', price: 299, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop', res: 'Salad Days', rating: 4.7 },
    { id: 'd28', name: 'Oatmeal Bowl', price: 199, image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop', res: 'EatFit', rating: 4.4 },
    { id: 'd29', name: 'Avocado Toast', price: 229, image: 'https://images.unsplash.com/photo-1619881589316-56c7f9e6b587?w=400&h=300&fit=crop', res: 'Subway', rating: 4.2 },
    { id: 'd30', name: 'Tofu Sushi', price: 349, image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop', res: 'Ninja Roll & Asian House', rating: 4.9 }
  ]
};

const DINING_COLLECTIONS = [
  { id: 'col-1', title: 'Nearest Cafes & Restaurants', places: 14, image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=400&fit=crop' },
  { id: 'col-2', title: 'Top Trending Spots', places: 22, image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=400&fit=crop' },
  { id: 'col-3', title: 'Best Rooftop Places', places: 18, image: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=400&h=400&fit=crop' },
  { id: 'col-4', title: 'Romantic Dining', places: 12, image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=400&fit=crop' },
  { id: 'col-5', title: 'Live Sports Screening', places: 25, image: 'https://images.unsplash.com/photo-1508344928928-7165b67de128?w=400&h=400&fit=crop' },
  { id: 'col-6', title: 'Microbreweries', places: 16, image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=400&fit=crop' },
  { id: 'col-7', title: 'Pet Friendly', places: 11, image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=400&h=400&fit=crop' },
  { id: 'col-8', title: 'Great Buffets', places: 19, image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=400&fit=crop' },
  { id: 'col-9', title: 'Newly Opened', places: 8, image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=400&fit=crop' },
  { id: 'col-10', title: 'Luxury Dining', places: 15, image: 'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=400&h=400&fit=crop' },
];

export const DINING_RESTAURANTS = [
  { id: 'dine-1', name: 'The Big Chill Cafe', rating: 4.8, location: 'Khan Market, New Delhi', distance: '4.2 km', costForTwo: 1500, cuisineTypes: ['Italian', 'Continental', 'Desserts'], image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&h=500&fit=crop', offer: 'Flat 15% OFF on Walk-in', isGold: true, hasOutdoorSeating: false, servesAlcohol: false, isOpenNow: true },
  { id: 'dine-2', name: 'Social', rating: 4.4, location: 'Hauz Khas Village, New Delhi', distance: '7.8 km', costForTwo: 1200, cuisineTypes: ['North Indian', 'Chinese', 'Fast Food'], image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=500&fit=crop', offer: 'Happy Hours 4pm-8pm', isGold: true, hasOutdoorSeating: true, servesAlcohol: true, isOpenNow: true },
  { id: 'dine-3', name: 'Olive Bar & Kitchen', rating: 4.9, location: 'Mehrauli, New Delhi', distance: '12.5 km', costForTwo: 3500, cuisineTypes: ['Italian', 'European', 'Mediterranean'], image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&h=500&fit=crop', offer: 'Complimentary Dessert', isGold: true, hasOutdoorSeating: true, servesAlcohol: true, isOpenNow: true },
  { id: 'dine-4', name: 'Farzi Cafe', rating: 4.5, location: 'Connaught Place, New Delhi', distance: '1.2 km', costForTwo: 2200, cuisineTypes: ['Modern Indian'], image: 'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=800&h=500&fit=crop', offer: 'Pro Flat 25% OFF', isGold: true, hasOutdoorSeating: true, servesAlcohol: true, isOpenNow: true },
  { id: 'dine-5', name: 'Plum by Bent Chair', rating: 4.6, location: 'Aerocity, New Delhi', distance: '15.0 km', costForTwo: 2000, cuisineTypes: ['Asian', 'Chinese', 'Thai'], image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&h=500&fit=crop', offer: '1+1 on Sushi', isGold: true, hasOutdoorSeating: false, servesAlcohol: true, isOpenNow: true },
  { id: 'dine-6', name: 'Diggin', rating: 4.3, location: 'Chanakyapuri, New Delhi', distance: '5.5 km', costForTwo: 1400, cuisineTypes: ['Italian', 'Continental', 'Beverages'], image: 'https://images.unsplash.com/photo-1525610553991-2bede1a236e2?w=800&h=500&fit=crop', offer: 'Free Coffee with Pizza', isGold: false, hasOutdoorSeating: true, servesAlcohol: false, isOpenNow: true },
  { id: 'dine-7', name: 'PCO - Cocktail Bar', rating: 4.7, location: 'Vasant Vihar, New Delhi', distance: '9.0 km', costForTwo: 2500, cuisineTypes: ['Cocktails', 'Finger Food', 'European'], image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&h=500&fit=crop', offer: 'Pro Extra 20% OFF', isGold: true, hasOutdoorSeating: true, servesAlcohol: true, isOpenNow: true },
  { id: 'dine-8', name: 'The Piano Man Jazz Club', rating: 4.8, location: 'Safdarjung Enclave, New Delhi', distance: '8.2 km', costForTwo: 1800, cuisineTypes: ['Continental', 'American', 'Cocktails'], image: 'https://images.unsplash.com/photo-1485686531765-ba63b07845a7?w=800&h=500&fit=crop', offer: 'Flat 10% OFF on Gold', isGold: true, hasOutdoorSeating: false, servesAlcohol: true, isOpenNow: true },
  { id: 'dine-9', name: 'Cafe Lota', rating: 4.6, location: 'Pragati Maidan, New Delhi', distance: '3.5 km', costForTwo: 1000, cuisineTypes: ['Contemporary Indian', 'Healthy'], image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=800&h=500&fit=crop', offer: 'Complimentary Beverage', isGold: false, hasOutdoorSeating: true, servesAlcohol: false, isOpenNow: true },
  { id: 'dine-10', name: 'Cyber Hub Social', rating: 4.5, location: 'DLF Cyber City, Gurgaon', distance: '22.0 km', costForTwo: 1500, cuisineTypes: ['North Indian', 'Fast Food', 'Cocktails'], image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&h=500&fit=crop', offer: 'Buy 2 Get 1 Free drinks', isGold: true, hasOutdoorSeating: true, servesAlcohol: true, isOpenNow: true },
  { id: 'dine-11', name: 'Warehouse Cafe', rating: 4.2, location: 'Connaught Place, New Delhi', distance: '1.0 km', costForTwo: 2000, cuisineTypes: ['North Indian', 'Finger Food', 'Chinese'], image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=500&fit=crop', offer: '15% OFF on Alcohol', isGold: false, hasOutdoorSeating: true, servesAlcohol: true, isOpenNow: false },
  { id: 'dine-12', name: 'Lodi - The Garden Restaurant', rating: 4.6, location: 'Lodhi Road, New Delhi', distance: '6.0 km', costForTwo: 2600, cuisineTypes: ['European', 'Mediterranean'], image: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=800&h=500&fit=crop', offer: 'Walk-in Gold discount', isGold: true, hasOutdoorSeating: true, servesAlcohol: true, isOpenNow: false }
];

const Home = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isMobileMenuOpen, searchQuery: contextSearchQuery = '', setSearchQuery: setContextSearchQuery } = useOutletContext() || {};
  const [localSearch, setLocalSearch] = useState('');
  
  const searchQuery = contextSearchQuery || localSearch;
  const setSearchQuery = setContextSearchQuery || setLocalSearch;

  const [dbRestaurants, setDbRestaurants] = useState([]);
  const [loadingRestaurants, setLoadingRestaurants] = useState(true);

  const inspirationRef = useRef(null);
  const brandsRef = useRef(null);
  const collectionsRef = useRef(null);

  const [showInspirationLeft, setShowInspirationLeft] = useState(false);
  const [showInspirationRight, setShowInspirationRight] = useState(true);
  const [showBrandsLeft, setShowBrandsLeft] = useState(false);
  const [showBrandsRight, setShowBrandsRight] = useState(true);

  const [showCollectionsLeft, setShowCollectionsLeft] = useState(false);
  const [showCollectionsRight, setShowCollectionsRight] = useState(true);

  const handleScroll = (ref, setLeft, setRight) => {
    if (ref.current) {
      const { scrollLeft, scrollWidth, clientWidth } = ref.current;
      setLeft(scrollLeft > 2);
      setRight(scrollLeft < scrollWidth - clientWidth - 2);
    }
  };

  const scrollContainer = (ref, direction) => {
    if (ref.current) {
      const scrollAmount = ref.current.clientWidth * 0.8;
      ref.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  // Fetch live restaurants from API
  useEffect(() => {
    const fetchLiveRestaurants = async () => {
      try {
        const res = await API.get('/restaurants');
        if (res.data && Array.isArray(res.data) && res.data.length > 0) {
          const mapped = res.data.map(r => ({
            id: r._id || r.id,
            _id: r._id || r.id,
            name: r.name,
            rating: r.rating || 4.8,
            costForTwo: r.costForTwo || 400,
            cuisineTypes: Array.isArray(r.cuisineTypes) ? r.cuisineTypes : ['North Indian', 'Fast Food'],
            deliveryTime: r.deliveryTime || 25,
            image: r.bannerImage || r.image || 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1200&q=80',
            offer: r.offer || '50% OFF',
            isVeg: !!r.isVeg,
            description: r.description || '',
            address: typeof r.address === 'string' ? r.address : (r.address?.city || 'Indore, MP'),
            isDining: !!r.isDining,
            isGold: !!r.isGold,
            hasOutdoorSeating: !!r.hasOutdoorSeating,
            servesAlcohol: !!r.servesAlcohol,
            isOpenNow: r.isOpenNow !== false
          }));
          setDbRestaurants(mapped);
        }
      } catch (err) {
        console.warn('Failed to fetch live restaurants, using fallback list:', err);
      } finally {
        setLoadingRestaurants(false);
      }
    };
    fetchLiveRestaurants();
  }, []);

  // Merge live DB restaurants at front (newly added first), remove duplicate names/IDs
  const allDeliveryRestaurants = useMemo(() => {
    const seen = new Set();
    const list = [];
    dbRestaurants.forEach(r => {
      const key = (r.name || '').toLowerCase().trim();
      if (!seen.has(r.id) && !seen.has(key)) {
        seen.add(r.id);
        seen.add(key);
        list.push(r);
      }
    });
    RESTAURANTS.forEach(r => {
      const key = (r.name || '').toLowerCase().trim();
      if (!seen.has(r.id) && !seen.has(key)) {
        seen.add(r.id);
        seen.add(key);
        list.push(r);
      }
    });
    return list;
  }, [dbRestaurants]);

  useEffect(() => {
    // Force reset on mount to override browser back-button native scroll restoration
    const forceResetScroll = () => {
      if (inspirationRef.current) inspirationRef.current.scrollLeft = 0;
      if (brandsRef.current) brandsRef.current.scrollLeft = 0;
    };
    forceResetScroll();
    const resetTimeout = setTimeout(forceResetScroll, 50);

    const checkScrollPosition = () => {
      if (inspirationRef.current) {
        handleScroll(inspirationRef, setShowInspirationLeft, setShowInspirationRight);
      }
      if (brandsRef.current) {
        handleScroll(brandsRef, setShowBrandsLeft, setShowBrandsRight);
      }
    };

    checkScrollPosition();
    const intervalId = setInterval(checkScrollPosition, 150);
    const timeoutId = setTimeout(() => clearInterval(intervalId), 1500);

    return () => {
      clearTimeout(resetTimeout);
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, []);

  const [activeTab, setActiveTab] = useState('delivery');
  const [activeFilter, setActiveFilter] = useState('');
  const [activeCollection, setActiveCollection] = useState('');
  const [ratingFilter, setRatingFilter] = useState(false);
  const [vegFilter, setVegFilter] = useState(false);

  const [showCuisinesModal, setShowCuisinesModal] = useState(false);
  const [selectedCuisines, setSelectedCuisines] = useState([]);

  const [showSortModal, setShowSortModal] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');

  // Dining Out Filters
  const [diningGoldFilter, setDiningGoldFilter] = useState(false);
  const [diningOutdoorFilter, setDiningOutdoorFilter] = useState(false);
  const [diningAlcoholFilter, setDiningAlcoholFilter] = useState(false);
  const [diningOpenNowFilter, setDiningOpenNowFilter] = useState(false);

  // Reset carousel arrow states when they remount (e.g. when clearing a filter or switching tabs)
  useEffect(() => {
    if (activeTab === 'delivery' && !activeFilter && !searchQuery) {
      setShowInspirationLeft(false);
      setShowInspirationRight(true);
      setShowBrandsLeft(false);
      setShowBrandsRight(true);

      if (inspirationRef.current) inspirationRef.current.scrollLeft = 0;
      if (brandsRef.current) brandsRef.current.scrollLeft = 0;
    }
    if (activeTab === 'dining-out' && !activeCollection) {
      setShowCollectionsLeft(false);
      setShowCollectionsRight(true);
      if (collectionsRef.current) collectionsRef.current.scrollLeft = 0;
    }
  }, [activeTab, activeFilter, activeCollection, searchQuery]);

  const allCuisines = useMemo(() => {
    return Array.from(new Set(allDeliveryRestaurants.flatMap(res => res.cuisineTypes || []))).sort();
  }, [allDeliveryRestaurants]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const filterParam = params.get('filter');
    const sortParam = params.get('sort');
    const cuisineParam = params.get('cuisine');
    const searchParam = params.get('search');

    if (searchParam !== null) {
      setSearchQuery(searchParam);
    }

    if (filterParam === 'featured' || filterParam === 'offers') {
      setActiveFilter('');
      setSortBy('relevance');
    }

    if (sortParam === 'rating') {
      setSortBy('rating');
    }

    if (cuisineParam) {
      const capCuisine = cuisineParam.charAt(0).toUpperCase() + cuisineParam.slice(1).toLowerCase();
      if (allCuisines.includes(capCuisine)) {
        setSelectedCuisines([capCuisine]);
      }
    }

    if (filterParam || sortParam || cuisineParam || searchParam) {
      setTimeout(() => {
        const el = document.getElementById('restaurant-grid');
        if (el) {
          window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
        }
      }, 300);
    }
  }, [location.search, allCuisines]);

  const handleCuisineToggle = (cuisine) => {
    setSelectedCuisines(prev =>
      prev.includes(cuisine) ? prev.filter(c => c !== cuisine) : [...prev, cuisine]
    );
  };

  const filteredRestaurants = allDeliveryRestaurants.filter(res => {
    let pass = true;

    // Search query filter (Restaurant name, cuisines, description)
    if (searchQuery && searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      const matchName = (res.name || '').toLowerCase().includes(q);
      const matchCuisine = (res.cuisineTypes || []).some(c => (c || '').toLowerCase().includes(q));
      const matchDesc = (res.description || '').toLowerCase().includes(q);
      if (!matchName && !matchCuisine && !matchDesc) {
        pass = false;
      }
    }

    if (activeFilter && !(res.cuisineTypes || []).includes(activeFilter)) pass = false;
    if (ratingFilter && (res.rating || 0) < 4.0) pass = false;
    if (vegFilter && !res.isVeg) pass = false;
    if (selectedCuisines.length > 0 && !(res.cuisineTypes || []).some(c => selectedCuisines.includes(c))) pass = false;
    return pass;
  }).sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'costLowHigh') return a.costForTwo - b.costForTwo;
    if (sortBy === 'costHighLow') return b.costForTwo - a.costForTwo;
    return 0;
  });

  const filteredDiningRestaurants = DINING_RESTAURANTS.filter(res => {
    if (searchQuery && searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      const matchName = (res.name || '').toLowerCase().includes(q);
      const matchCuisine = (res.cuisineTypes || []).some(c => (c || '').toLowerCase().includes(q));
      if (!matchName && !matchCuisine) return false;
    }
    if (activeCollection === 'Nearest Cafes & Restaurants') {
      if (parseFloat(res.distance) > 5) return false;
    } else if (activeCollection === 'Top Trending Spots') {
      if (res.rating < 4.5) return false;
    } else if (activeCollection === 'Best Rooftop Places' || activeCollection === 'Romantic Dining') {
      if (!res.hasOutdoorSeating) return false;
    }

    if (diningGoldFilter && !res.isGold) return false;
    if (diningOutdoorFilter && !res.hasOutdoorSeating) return false;
    if (diningAlcoholFilter && !res.servesAlcohol) return false;
    if (diningOpenNowFilter && !res.isOpenNow) return false;
    return true;
  }).sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'costLowHigh') return a.costForTwo - b.costForTwo;
    if (sortBy === 'costHighLow') return b.costForTwo - a.costForTwo;
    return 0;
  });

  const getFilterHeadingText = () => {
    if (searchQuery && searchQuery.trim() !== '') {
      return `Search results for "${searchQuery}" (${filteredRestaurants.length} found)`;
    }
    if (!activeFilter) return 'Delivery Restaurants in Connaught Place';
    if (activeFilter === 'Pizza') return 'Restaurants serving pizza in Connaught Place';
    if (activeFilter === 'Burgers') return 'Restaurants serving Burger in Connaught Place';
    if (activeFilter === 'Biryani') return 'Restaurants serving Biryani in Connaught Place';
    if (activeFilter === 'Mughlai') return 'Restaurants serving chicken in Connaught Place';
    if (activeFilter === 'Rolls') return 'Restaurants serving rolles in Connaught Place';
    return `Restaurants serving ${activeFilter} in Connaught Place`;
  };

  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen text-slate-800 dark:text-slate-200">

      {/* Breadcrumbs 
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-xs text-slate-400 flex items-center gap-2">
        <Link to="/" className="hover:text-slate-600 dark:hover:text-slate-300">Home</Link>
        <span>/</span>
        <Link to="/" className="hover:text-slate-600 dark:hover:text-slate-300">India</Link>
        <span>/</span>
        <span className="text-slate-500 dark:text-slate-400">Delhi NCR Restaurants</span>
      </div>*/}

      {/* Tabs (Delivery, Dining Out, Nightlife) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-200 dark:border-slate-800 flex gap-8 mb-6 mt-6">
        <button
          onClick={() => setActiveTab('delivery')}
          className={`pb-4 flex items-center gap-3 border-b-2 transition-colors ${activeTab === 'delivery' ? 'border-brand-500 text-brand-500' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
        >
          <div className={`p-3 rounded-full ${activeTab === 'delivery' ? 'bg-brand-500/10 text-brand-500' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
            <Bike className="w-6 h-6" />
          </div>
          <span className="font-bold text-lg">Delivery</span>
        </button>
        <button
          onClick={() => setActiveTab('dining')}
          className={`pb-4 flex items-center gap-3 border-b-2 transition-colors ${activeTab === 'dining' ? 'border-brand-500 text-brand-500' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
        >
          <div className={`p-3 rounded-full ${activeTab === 'dining' ? 'bg-brand-500/10 text-brand-500' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
            <UtensilsCrossed className="w-6 h-6" />
          </div>
          <span className="font-bold text-lg">Dining Out</span>
        </button>
      </div>

      {activeTab === 'delivery' ? (
        <>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
            <PremiumHero />
          </div>
          {/* Delivery Filters Sticky Bar */}
          <div className="sticky top-16 z-30 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 py-3">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex gap-3 overflow-x-auto scrollbar-hide items-center">
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="flex shrink-0 items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors shadow-sm border-brand-500 bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400"
                  >
                    <Search className="w-3.5 h-3.5" />
                    "{searchQuery}"
                    <span className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-[10px] text-white font-bold">&times;</span>
                  </button>
                )}
                {activeFilter && (
                  <button
                    onClick={() => setActiveFilter('')}
                    className="flex shrink-0 items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors shadow-sm border-brand-500 bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400"
                  >
                    {activeFilter}
                    <span className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-[10px] text-white font-bold">&times;</span>
                  </button>
                )}
                <button
                  onClick={() => setShowSortModal(true)}
                  className={`flex shrink-0 items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors shadow-sm ${sortBy !== 'relevance' ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400' : 'border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  {sortBy === 'relevance' ? 'Filters' : 'Sorted'}
                  {sortBy !== 'relevance' && <span className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-[10px] text-white font-bold">&times;</span>}
                </button>
                <button
                  onClick={() => setRatingFilter(!ratingFilter)}
                  className={`flex shrink-0 items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors shadow-sm ${ratingFilter ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400' : 'border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                >
                  Rating: 4.0+
                  {ratingFilter && <span className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-[10px] text-white font-bold">&times;</span>}
                </button>
                <button
                  onClick={() => setVegFilter(!vegFilter)}
                  className={`flex shrink-0 items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors shadow-sm ${vegFilter ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400' : 'border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                >
                  Pure Veg
                  {vegFilter && <span className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-[10px] text-white font-bold">&times;</span>}
                </button>
                <button
                  onClick={() => setShowCuisinesModal(true)}
                  className={`flex shrink-0 items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors shadow-sm ${selectedCuisines.length > 0 ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400' : 'border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                >
                  Cuisines {selectedCuisines.length > 0 && `(${selectedCuisines.length})`} <ChevronRight className="w-4 h-4 rotate-90" />
                </button>
              </div>
            </div>
          </div>

          {!activeFilter && (
            <div className="bg-slate-50 dark:bg-slate-900/50 pt-8 pb-12 border-b border-slate-200 dark:border-slate-800">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Inspiration Section */}
                <div className="mb-12 relative group/section">
                  <h2 className="text-2xl md:text-3xl font-bold mb-6 text-slate-900 dark:text-white">Inspiration for your first order</h2>
                  <div className="relative">
                    <button
                      onClick={() => scrollContainer(inspirationRef, 'left')}
                      className={`absolute left-0 top-1/2 -translate-y-1/2 -ml-4 z-10 p-2 rounded-full bg-white dark:bg-slate-800 shadow-[0_3px_10px_rgba(0,0,0,0.1)] border border-slate-100 dark:border-slate-700 transition-all duration-300 hidden md:flex items-center justify-center ${!showInspirationLeft ? 'opacity-0 scale-90 pointer-events-none' : 'opacity-100 scale-100'}`}
                    >
                      <ChevronLeft className="w-6 h-6 text-slate-600 dark:text-slate-300" />
                    </button>
                    <button
                      onClick={() => scrollContainer(inspirationRef, 'right')}
                      className={`absolute right-0 top-1/2 -translate-y-1/2 -mr-4 z-10 p-2 rounded-full bg-white dark:bg-slate-800 shadow-[0_3px_10px_rgba(0,0,0,0.1)] border border-slate-100 dark:border-slate-700 transition-all duration-300 hidden md:flex items-center justify-center ${!showInspirationRight ? 'opacity-0 scale-90 pointer-events-none' : 'opacity-100 scale-100'}`}
                    >
                      <ChevronRight className="w-6 h-6 text-slate-600 dark:text-slate-300" />
                    </button>

                    <div
                      ref={inspirationRef}
                      onScroll={() => handleScroll(inspirationRef, setShowInspirationLeft, setShowInspirationRight)}
                      className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide scroll-smooth snap-x snap-mandatory -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
                      style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
                    >
                      {INSPIRATION_ITEMS.map((item, index) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, scale: 0.5, y: 40 }}
                          whileInView={{ opacity: 1, scale: 1, y: 0 }}
                          viewport={{ once: true, margin: "0px" }}
                          transition={{ type: "spring", stiffness: 260, damping: 20, delay: index * 0.05 }}
                          onClick={() => {
                            setActiveFilter(activeFilter === item.filterTag ? '' : item.filterTag);
                            window.scrollTo({ top: document.getElementById('restaurant-grid')?.offsetTop - 80, behavior: 'smooth' });
                          }}
                          className="flex flex-col items-center gap-3 min-w-[120px] cursor-pointer group shrink-0 snap-start"
                        >
                          <div className={`w-24 h-24 md:w-36 md:h-36 rounded-full overflow-hidden shadow-md group-hover:shadow-lg transition-all ${activeFilter === item.filterTag ? 'ring-4 ring-brand-500 scale-105' : ''}`}>
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                          </div>
                          <span className={`font-semibold text-lg ${activeFilter === item.filterTag ? 'text-brand-500' : 'text-slate-700 dark:text-slate-300'}`}>{item.name}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Top Brands Section */}
                <div className="relative group/section">
                  <h2 className="text-2xl md:text-3xl font-bold mb-6 text-slate-900 dark:text-white">Top brands for you</h2>
                  <div className="relative">
                    <button
                      onClick={() => scrollContainer(brandsRef, 'left')}
                      className={`absolute left-0 top-1/2 -translate-y-1/2 -ml-4 z-10 p-2 rounded-full bg-white dark:bg-slate-800 shadow-[0_3px_10px_rgba(0,0,0,0.1)] border border-slate-100 dark:border-slate-700 transition-all duration-300 hidden md:flex items-center justify-center ${!showBrandsLeft ? 'opacity-0 scale-90 pointer-events-none' : 'opacity-100 scale-100'}`}
                    >
                      <ChevronLeft className="w-6 h-6 text-slate-600 dark:text-slate-300" />
                    </button>
                    <button
                      onClick={() => scrollContainer(brandsRef, 'right')}
                      className={`absolute right-0 top-1/2 -translate-y-1/2 -mr-4 z-10 p-2 rounded-full bg-white dark:bg-slate-800 shadow-[0_3px_10px_rgba(0,0,0,0.1)] border border-slate-100 dark:border-slate-700 transition-all duration-300 hidden md:flex items-center justify-center ${!showBrandsRight ? 'opacity-0 scale-90 pointer-events-none' : 'opacity-100 scale-100'}`}
                    >
                      <ChevronRight className="w-6 h-6 text-slate-600 dark:text-slate-300" />
                    </button>

                    <div
                      ref={brandsRef}
                      onScroll={() => handleScroll(brandsRef, setShowBrandsLeft, setShowBrandsRight)}
                      className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide scroll-smooth snap-x snap-mandatory -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
                      style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
                    >
                      {TOP_BRANDS.map((brand, index) => (
                        <motion.div
                          key={brand.id}
                          initial={{ opacity: 0, scale: 0.5, y: 40 }}
                          whileInView={{ opacity: 1, scale: 1, y: 0 }}
                          viewport={{ once: true, margin: "0px" }}
                          transition={{ type: "spring", stiffness: 260, damping: 20, delay: index * 0.05 }}
                          onClick={() => {
                            setActiveFilter(activeFilter === brand.filterTag ? '' : brand.filterTag);
                            window.scrollTo({ top: document.getElementById('restaurant-grid')?.offsetTop - 80, behavior: 'smooth' });
                          }}
                          className="flex flex-col items-center gap-3 min-w-[120px] cursor-pointer group shrink-0 snap-start"
                        >
                          <div className={`w-20 h-20 md:w-32 md:h-32 rounded-full overflow-hidden shadow-sm group-hover:shadow-md transition-all ${activeFilter === brand.filterTag ? 'ring-4 ring-brand-500 scale-105' : 'border border-slate-100 dark:border-slate-700'}`}>
                            <img src={brand.image} alt={brand.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                          </div>
                          <div className="text-center">
                            <span className={`font-semibold text-sm block truncate w-24 ${activeFilter === brand.filterTag ? 'text-brand-500' : 'text-slate-900 dark:text-white'}`}>{brand.name}</span>
                            <span className="text-xs text-slate-500 font-medium">{brand.time}</span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">


            {activeFilter && MOCK_DISHES[activeFilter] && (
              <div className="mb-10">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-slate-900 dark:text-white">
                  Top {activeFilter === 'Burgers' ? 'Burger' : activeFilter} Dishes Near You
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {MOCK_DISHES[activeFilter].map((dish, index) => (
                    <motion.div
                      key={dish.id}
                      initial={{ opacity: 0, scale: 0.8, y: 30 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ type: "spring", stiffness: 200, damping: 20, delay: (index % 5) * 0.05 }}
                      className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-lg transition-all duration-300 group"
                    >
                      <div className="relative w-full h-32 overflow-hidden bg-slate-100">
                        <img src={dish.image} alt={dish.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                        <div className="absolute top-2 right-2 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-1.5 py-0.5 rounded text-[10px] font-bold shadow-sm flex items-center gap-1">
                          {dish.rating} <Star className="w-2.5 h-2.5 fill-green-600 text-green-600" />
                        </div>
                      </div>
                      <div className="p-3">
                        <h3 className="font-bold text-[13px] text-slate-900 dark:text-white line-clamp-1 mb-0.5">{dish.name}</h3>
                        <p className="text-[10px] text-slate-500 line-clamp-1 mb-2">By {dish.res}</p>
                        <div className="flex items-center justify-between">
                          <span className="font-extrabold text-sm text-slate-900 dark:text-white">₹{dish.price}</span>
                          <button className="bg-brand-50 hover:bg-brand-500 hover:text-white dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 px-3 py-1 rounded-lg text-xs font-bold transition-all shadow-sm">
                            Add
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Delivery Restaurant Grid */}
            <div id="restaurant-grid" className="scroll-mt-24">
              <h2 className="text-2xl md:text-3xl font-bold mt-4 mb-6 text-slate-900 dark:text-white">
                {getFilterHeadingText()}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredRestaurants.length > 0 ? filteredRestaurants.map((res, index) => {
                  const recommendedDish = MOCK_DISHES[activeFilter]?.find(d => d.res === res.name) || MOCK_DISHES[activeFilter]?.[0];

                  return (
                    <motion.div
                      key={res.id}
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ type: "spring", stiffness: 200, damping: 25, delay: (index % 3) * 0.1 }}
                    >
                      <Link to={`/restaurant/${res.id}`} className="group flex flex-col gap-3 rounded-2xl hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] hover:border-slate-200 p-3 -m-3 transition-all border border-transparent">
                        <div className="relative w-full h-64 rounded-2xl overflow-hidden bg-slate-100">
                          <img src={res.image} alt={res.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                          <div className="absolute top-3 left-3 flex gap-2">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-500 text-white uppercase tracking-wider">Promoted</span>
                          </div>
                          {res.offer && (
                            <div className="absolute bottom-4 left-0 bg-blue-600 text-white px-3 py-1 rounded-r-lg shadow-md font-bold text-sm flex items-center gap-1.5">
                              <span className="w-4 h-4 bg-white/20 rounded-full flex items-center justify-center text-[10px]">%</span>
                              {res.offer}
                            </div>
                          )}
                          <div className="absolute bottom-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-2 py-1 rounded text-xs font-bold shadow-sm">
                            {res.deliveryTime} min
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between items-start mb-1">
                            <h3 className="font-bold text-lg text-slate-900 dark:text-white truncate max-w-[75%]">{res.name}</h3>
                            <div className="flex items-center gap-1 bg-green-700 text-white px-1.5 py-0.5 rounded shadow-sm">
                              <span className="text-xs font-bold">{res.rating}</span>
                              <Star className="w-3 h-3 fill-white" />
                            </div>
                          </div>

                          <div className="flex justify-between items-center text-slate-500 text-[13px]">
                            <span className="truncate max-w-[65%]">{res.cuisineTypes.join(', ')}</span>
                            <span>₹{res.costForTwo} for two</span>
                          </div>
                          <div className="mt-2 border-t border-slate-100 dark:border-slate-800 pt-2 flex items-center gap-2 text-slate-400 text-[11px]">
                            <img src="https://b.zmtcdn.com/data/o2_assets/4bf016f32f05d26242cea342f30d47a31595763089.png" className="h-4" alt="saftey" />
                            <span>Follows all Max Safety measures to ensure your food is safe</span>
                          </div>

                          {activeFilter && (
                            <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
                              <img
                                src={recommendedDish?.image || INSPIRATION_ITEMS.find(i => i.filterTag === activeFilter)?.image || TOP_BRANDS.find(i => i.filterTag === activeFilter)?.image || res.image}
                                className="w-12 h-12 rounded-xl object-cover shadow-sm"
                                alt={recommendedDish?.name || activeFilter}
                              />
                              <div className="flex-1">
                                <p className="text-sm font-bold text-slate-800 dark:text-slate-200 line-clamp-1">{recommendedDish?.name || `Special ${activeFilter}`}</p>
                                <p className="text-xs text-slate-500 line-clamp-1">Highly recommended here</p>
                              </div>
                              <div className="bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 px-3 py-1 rounded-lg text-xs font-bold shadow-sm border border-brand-200 dark:border-brand-800 hover:bg-brand-100 transition-colors">
                                Add
                              </div>
                            </div>
                          )}
                        </div>
                      </Link>
                    </motion.div>
                  );
                }) : (
                  <div className="col-span-full py-12 text-center">
                    <img src="https://b.zmtcdn.com/web/assets/kitchen_food.svg" alt="no food" className="w-32 mx-auto mb-4 opacity-50" />
                    <h3 className="text-xl font-bold text-slate-500">
                      No restaurants found {searchQuery ? `for "${searchQuery}"` : activeFilter ? `for "${activeFilter}"` : 'matching the selected filters'}
                    </h3>
                    <button
                      onClick={() => {
                        setActiveFilter('');
                        setVegFilter(false);
                        setRatingFilter(false);
                        setSelectedCuisines([]);
                        setSearchQuery('');
                      }}
                      className="mt-4 px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-sm font-semibold transition-all shadow-sm"
                    >
                      Clear All Filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* DINING OUT CONTENT */}
          <div className="bg-slate-50 dark:bg-slate-900/50 pt-8 pb-12 border-b border-slate-200 dark:border-slate-800">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-bold mb-2 text-slate-900 dark:text-white">Collections</h2>
                <div className="flex justify-between items-end mb-6 text-slate-600 dark:text-slate-400">
                  <p className="text-base">Explore curated lists of top restaurants, cafes, pubs, and bars in Delhi NCR, based on trends</p>
                  <span className="text-brand-500 font-semibold text-sm cursor-pointer hover:underline hidden md:block">All collections in Delhi NCR <ChevronRight className="w-4 h-4 inline" /></span>
                </div>

                <div className="relative group">
                  {showCollectionsLeft && (
                    <button
                      onClick={() => scrollContainer(collectionsRef, 'left')}
                      className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-10 h-10 bg-white dark:bg-slate-800 rounded-full shadow-lg flex items-center justify-center z-10 text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 transition-all opacity-0 group-hover:opacity-100 hidden md:flex"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                  )}

                  {showCollectionsRight && (
                    <button
                      onClick={() => scrollContainer(collectionsRef, 'right')}
                      className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-10 h-10 bg-white dark:bg-slate-800 rounded-full shadow-lg flex items-center justify-center z-10 text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 transition-all opacity-0 group-hover:opacity-100 hidden md:flex"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  )}

                  <div
                    ref={collectionsRef}
                    onScroll={() => handleScroll(collectionsRef, setShowCollectionsLeft, setShowCollectionsRight)}
                    className="flex gap-4 overflow-x-auto scrollbar-hide py-4 px-2 -mx-2 snap-x snap-mandatory scroll-smooth select-none"
                  >
                    {DINING_COLLECTIONS.map((col) => (
                      <div
                        key={col.id}
                        onClick={() => {
                          setActiveCollection(activeCollection === col.title ? '' : col.title);
                          window.scrollTo({ top: document.getElementById('dining-grid')?.offsetTop - 80, behavior: 'smooth' });
                        }}
                        className={`relative min-w-[260px] h-[320px] snap-start rounded-xl overflow-hidden cursor-pointer group/card shadow-md flex-shrink-0 select-none touch-pan-x ${activeCollection === col.title ? 'ring-4 ring-brand-500' : ''}`}
                      >
                        <img src={col.image} alt={col.title} className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
                        <div className="absolute bottom-4 left-4 right-4 text-white">
                          <h3 className="font-bold text-lg mb-1">{col.title}</h3>
                          <p className="text-sm font-medium flex items-center justify-between">
                            {col.places} Places <ChevronRight className="w-4 h-4" />
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Dining Filters */}
            <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide sticky top-16 z-30 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md py-2 -mx-4 px-4 sm:mx-0 sm:px-0">
              <button
                onClick={() => setShowSortModal(true)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors shadow-sm ${sortBy !== 'relevance'
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 font-semibold'
                    : 'border-slate-300 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
              >
                <SlidersHorizontal className="w-4 h-4" /> {sortBy === 'relevance' ? 'Filters' : 'Sorted'}
                {sortBy !== 'relevance' && (
                  <span className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-[10px] text-white font-bold">&times;</span>
                )}
              </button>

              <button
                onClick={() => setDiningGoldFilter(!diningGoldFilter)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium transition-all shadow-sm ${diningGoldFilter
                    ? 'border-amber-500 bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold'
                    : 'border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/10 text-amber-700 dark:text-amber-400 hover:bg-amber-100 font-medium'
                  }`}
              >
                <Crown className="w-4 h-4" /> Gold
                {diningGoldFilter && <span className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[10px] text-white font-bold">&times;</span>}
              </button>

              <button
                onClick={() => setDiningOutdoorFilter(!diningOutdoorFilter)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium transition-all shadow-sm ${diningOutdoorFilter
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 font-semibold'
                    : 'border-slate-300 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
              >
                Outdoor Seating
                {diningOutdoorFilter && <span className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-[10px] text-white font-bold">&times;</span>}
              </button>

              <button
                onClick={() => setDiningAlcoholFilter(!diningAlcoholFilter)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium transition-all shadow-sm ${diningAlcoholFilter
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 font-semibold'
                    : 'border-slate-300 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
              >
                Serves Alcohol
                {diningAlcoholFilter && <span className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-[10px] text-white font-bold">&times;</span>}
              </button>

              <button
                onClick={() => setDiningOpenNowFilter(!diningOpenNowFilter)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium transition-all shadow-sm ${diningOpenNowFilter
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 font-semibold'
                    : 'border-slate-300 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
              >
                Open Now
                {diningOpenNowFilter && <span className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-[10px] text-white font-bold">&times;</span>}
              </button>
            </div>

            {/* Dining Restaurant Grid */}
            <div id="dining-grid" className="scroll-mt-24">
              <div className="flex items-center justify-between mt-4 mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
                  {activeCollection ? `${activeCollection} in Connaught Place` : 'Trending dining restaurants in Connaught Place'}
                </h2>
                {activeCollection && (
                  <button
                    onClick={() => setActiveCollection('')}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors shadow-sm border-brand-500 bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400"
                  >
                    Clear {activeCollection}
                    <span className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-[10px] text-white font-bold">&times;</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredDiningRestaurants.length > 0 ? (
                  filteredDiningRestaurants.map((res) => (
                    <Link to={`/restaurant/${res.id}`} key={res.id} className="group flex flex-col gap-3 rounded-2xl hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] hover:border-slate-200 p-3 -m-3 transition-all border border-transparent">
                      <div className="relative w-full h-64 rounded-2xl overflow-hidden bg-slate-100">
                        <img src={res.image} alt={res.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-500 text-white uppercase tracking-wider">Promoted</span>
                          {res.isGold && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500 text-white uppercase tracking-wider flex items-center gap-0.5 shadow-sm">
                              <Crown className="w-2.5 h-2.5 fill-white" /> Gold
                            </span>
                          )}
                        </div>
                        {res.offer && (
                          <div className="absolute bottom-4 left-0 bg-amber-500 text-white px-3 py-1 rounded-r-lg shadow-md font-bold text-sm flex items-center gap-1.5">
                            <span className="w-4 h-4 bg-white/20 rounded-full flex items-center justify-center text-[10px]">%</span>
                            {res.offer}
                          </div>
                        )}
                        <div className="absolute bottom-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-2 py-1 rounded text-xs font-bold shadow-sm">
                          {res.distance}
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="font-bold text-lg text-slate-900 dark:text-white truncate max-w-[75%]">{res.name}</h3>
                          <div className="flex items-center gap-1 bg-green-700 text-white px-1.5 py-0.5 rounded shadow-sm">
                            <span className="text-xs font-bold">{res.rating}</span>
                            <Star className="w-3 h-3 fill-white" />
                          </div>
                        </div>

                        <div className="flex justify-between items-center text-slate-500 text-[13px]">
                          <span className="truncate max-w-[65%]">{res.cuisineTypes.join(', ')}</span>
                          <span>₹{res.costForTwo} for two</span>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {res.hasOutdoorSeating && (
                            <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] text-slate-600 dark:text-slate-400 font-medium">Outdoor Seating</span>
                          )}
                          {res.servesAlcohol && (
                            <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] text-slate-600 dark:text-slate-400 font-medium">Serves Alcohol</span>
                          )}
                          <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${res.isOpenNow ? 'bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400' : 'bg-rose-50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-400'}`}>
                            {res.isOpenNow ? 'Open Now' : 'Closed'}
                          </span>
                        </div>

                        <div className="mt-2 pt-2 text-slate-400 text-[11px] border-t border-slate-100 dark:border-slate-800 truncate">
                          {res.location}
                        </div>
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="col-span-full py-12 text-center">
                    <img src="https://b.zmtcdn.com/web/assets/kitchen_food.svg" alt="no food" className="w-32 mx-auto mb-4 opacity-50" />
                    <h3 className="text-xl font-bold text-slate-500 dark:text-slate-400">No dining restaurants found matching the selected filters</h3>
                    <button
                      onClick={() => {
                        setDiningGoldFilter(false);
                        setDiningOutdoorFilter(false);
                        setDiningAlcoholFilter(false);
                        setDiningOpenNowFilter(false);
                      }}
                      className="mt-4 text-brand-500 font-semibold hover:underline"
                    >
                      Reset Filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* NIGHTLIFE CONTENT - Placeholder for now */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Nightlife Coming Soon</h2>
        <p className="text-slate-500 max-w-lg mx-auto">Explore the best bars, pubs and nightlife events around you. We're currently curating the top experiences.</p>
      </div>

      {/* Cuisines Modal */}
      {showCuisinesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowCuisinesModal(false)} />
          <div className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-xl w-full max-w-md max-h-[80vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Select Cuisines</h3>
              <button onClick={() => setShowCuisinesModal(false)} className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {allCuisines.map(cuisine => (
                <label key={cuisine} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors">
                  <span className="font-medium text-slate-700 dark:text-slate-200">{cuisine}</span>
                  <div className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${selectedCuisines.includes(cuisine) ? 'bg-brand-500 text-white' : 'border-2 border-slate-300 dark:border-slate-600'}`}>
                    {selectedCuisines.includes(cuisine) && <Check className="w-3.5 h-3.5" />}
                  </div>
                  <input type="checkbox" className="hidden" checked={selectedCuisines.includes(cuisine)} onChange={() => handleCuisineToggle(cuisine)} />
                </label>
              ))}
            </div>
            <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex gap-3">
              <button onClick={() => setSelectedCuisines([])} className="flex-1 py-3 text-slate-500 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors">Clear</button>
              <button onClick={() => setShowCuisinesModal(false)} className="flex-1 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl transition-colors shadow-lg shadow-brand-500/20">Apply</button>
            </div>
          </div>
        </div>
      )}

      {/* Sort/Filters Modal */}
      {showSortModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowSortModal(false)} />
          <div className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-xl w-full max-w-md flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Sort & Filter</h3>
              <button onClick={() => setShowSortModal(false)} className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 space-y-3">
              <h4 className="font-semibold text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Sort By</h4>
              {[
                { id: 'relevance', label: 'Relevance (Default)' },
                { id: 'rating', label: 'Rating: High to Low' },
                { id: 'costLowHigh', label: 'Cost: Low to High' },
                { id: 'costHighLow', label: 'Cost: High to Low' },
              ].map(sortOption => (
                <label key={sortOption.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-800">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${sortBy === sortOption.id ? 'border-[6px] border-brand-500' : 'border-2 border-slate-300 dark:border-slate-600'}`}>
                  </div>
                  <span className={`font-medium ${sortBy === sortOption.id ? 'text-brand-500' : 'text-slate-700 dark:text-slate-200'}`}>{sortOption.label}</span>
                  <input type="radio" name="sortBy" className="hidden" checked={sortBy === sortOption.id} onChange={() => setSortBy(sortOption.id)} />
                </label>
              ))}
            </div>
            <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex gap-3">
              <button onClick={() => setSortBy('relevance')} className="flex-1 py-3 text-slate-500 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors">Reset</button>
              <button onClick={() => setShowSortModal(false)} className="flex-1 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl transition-colors shadow-lg shadow-brand-500/20">Apply</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Home;
