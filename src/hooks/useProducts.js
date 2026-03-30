import {useState, useEffect } from "react";

export function useProducts(){
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(false)
    
    async function getProducts() {
        try{
            setLoading(true)
            const res = await fetch('https://dummyjson.com/products/?limit=40')

            if(!res.ok) throw new Error(res.error)
            const json = await res.json()
            setProducts(json.products)
        } catch(e){
            throw new Error(e.message)
        } finally{
            setLoading(false)
        }
    }

    useEffect(() =>{getProducts()}, [])

    return {products, getProducts, loading}
}