'use client';
import React from 'react'
import ProductCard from '../components/ProductCard'
import Navbar from "../components/Navbar";
import BackButton from '../components/BackButton';
import QtyCounter from '../components/QtyCounter';

export default function page() {
  return (
    <div>
        <Navbar/>
        <ProductCard name="Kopi Arabika" price={45000} stock={20} id="1" />
        <QtyCounter />
        <BackButton className="mt-6"/>
        </div>
  )
}
