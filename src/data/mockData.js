import { Component, Car, Home, Smartphone, Shirt, Bike, Armchair, Monitor } from 'lucide-react';

export const categories = [
    { id: '1', name: 'Cars & Vehicles', slug: 'cars', icon: Car, color: '#FF7043' },
    { id: '2', name: 'Real Estate', slug: 'real-estate', icon: Home, color: '#42A5F5' },
    { id: '3', name: 'Mobiles & Tech', slug: 'electronics', icon: Smartphone, color: '#AB47BC' },
    { id: '4', name: 'Clothing', slug: 'clothing', icon: Shirt, color: '#EF5350' },
    { id: '5', name: 'Bicycles', slug: 'bikes', icon: Bike, color: '#26A69A' },
    { id: '6', name: 'Furniture', slug: 'furniture', icon: Armchair, color: '#FFCA28' },
    { id: '7', name: 'Computers', slug: 'computers', icon: Monitor, color: '#5C6BC0' },
    { id: '8', name: 'Services', slug: 'services', icon: Component, color: '#78909C' },
];

export const products = [
    {
        id: '101',
        title: 'Vintage Leather Sofa - Great Condition',
        description: 'Beautiful brown leather sofa, 3-seater. Minor wear on left armrest otherwise perfect condition.',
        price: 350,
        currency: '€',
        location: '10115 Berlin',
        date: 'Today, 14:30',
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        category: 'furniture',
        seller: 'Markus S.'
    },
    {
        id: '102',
        title: 'Apple MacBook Pro M1 2020',
        description: 'MacBook Pro 13 inch with M1 chip. 16GB RAM, 512GB SSD. Like new.',
        price: 850,
        currency: '€',
        location: '20359 Hamburg',
        date: 'Yesterday, 19:15',
        image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        category: 'computers',
        seller: 'Lena K.'
    },
    {
        id: '103',
        title: 'Canon EOS R6 Camera Body',
        description: 'Selling my R6 body. Shutter count < 5000. Comes with original packaging.',
        price: 1800,
        currency: '€',
        location: '80331 Munich',
        date: 'Today, 11:00',
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        category: 'electronics',
        seller: 'PhotoFan99'
    },
    {
        id: '104',
        title: 'Mountain Bike Cube Reaction',
        description: 'Cube Reaction Pro, 29 inch wheels, frame size L. Recently serviced.',
        price: 950,
        currency: '€',
        location: '50667 Cologne',
        date: '2 days ago',
        image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        category: 'bikes',
        seller: 'BikeRider'
    },
    {
        id: '105',
        title: 'Wooden Dining Table + 4 Chairs',
        description: 'Solid oak table 160x90cm. Need to pick up. Heavy.',
        price: 120,
        currency: '€',
        location: '10243 Berlin',
        date: 'Just now',
        image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        category: 'furniture',
        seller: 'Anna B.'
    },
    {
        id: '106',
        title: 'iPhone 13 Mini 128GB Midnight',
        description: 'Good condition, battery 88%. Screen protector installed since day 1.',
        price: 400,
        currency: '€',
        location: '60311 Frankfurt',
        date: 'Today, 09:45',
        image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        category: 'electronics',
        seller: 'Tom W.'
    }
];
