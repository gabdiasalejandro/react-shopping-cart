import './filters.css'

export function Filters({setFilters}){

    function handleMaxPrice(event){
        const newMaxPrice = parseInt(event.target.value)

        setFilters(prevState => ({
            ...prevState,
            maxPrice: newMaxPrice
        }))
    }

    function handleCategory(event){
        const newCategory = event.target.value

        setFilters(prevState => ({
            ...prevState,
            category: newCategory
        }))
    }


    return(
        <section className="filters">
            <div>
                <label htmlFor="price">Precio max</label>
                <select id='price' onChange={handleMaxPrice}>
                    <option value='10000'>Todos</option>
                    <option value='20'>$20</option>
                    <option value='50'>$50</option>
                    <option value='100'>$100</option>
                    <option value='300'>$300</option>
                    <option value='1000'>$1000</option>
                    <option value='10000'>Más de $1000</option>
                </select>
            </div>

            <div>
                <label htmlFor='category'>Categoría</label>
                <select id="category" onChange={handleCategory}>
                    <option value='all'>Todas</option>
                    <option value="beauty">Belleza</option>
                    <option value="fragrances">Fragancias</option>
                    <option value="furniture">Muebles</option>
                    <option value="groceries">Comestibles</option>
                    <option value="home-decoration">Decoración del hogar</option>
                    <option value="kitchen-accessories">Accesorios de cocina</option>
                    <option value="laptops">Laptops</option>
                    <option value="mens-shirts">Camisas para hombre</option>
                    <option value="mens-shoes">Zapatos para hombre</option>
                    <option value="mens-watches">Relojes para hombre</option>
                    <option value="mobile-accessories">Accesorios móviles</option>
                    <option value="motorcycle">Motocicletas</option>
                    <option value="skin-care">Cuidado de la piel</option>
                    <option value="smartphones">Smartphones</option>
                    <option value="sports-accessories">Accesorios deportivos</option>
                    <option value="sunglasses">Gafas de sol</option>
                    <option value="tablets">Tablets</option>
                    <option value="tops">Tops</option>
                    <option value="vehicle">Vehículos</option>
                    <option value="womens-bags">Bolsas para mujer</option>
                    <option value="womens-dresses">Vestidos para mujer</option>
                    <option value="womens-jewellery">Joyería para mujer</option>
                    <option value="womens-shoes">Zapatos para mujer</option>
                    <option value="womens-watches">Relojes para mujer</option>
                </select>
            </div>

        </section>
    )
}