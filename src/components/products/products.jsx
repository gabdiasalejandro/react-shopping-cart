import './products.css'
import { AddToCartIcon } from '../icons'

export function Products({products}){


    return(
        <main className='products'>
            <ul className='products-list'>
                {
                products.map(product => {
                    return(
                        <li key={product.id} className='product'>
                            <img src={product.thumbnail} alt={product.title}></img>
                            <div>
                                <strong>{product.title}</strong> - ${product.price}
                            </div>
                            <div>
                                <button>
                                    <AddToCartIcon/>
                                </button>
                            </div>
                        </li>
                    )
                })
                }
            </ul>
        </main>
    )
}