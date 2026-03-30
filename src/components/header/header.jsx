import { Filters } from "../filters/filters"

export function Header({setFilters}){

    return(
        <header>
            <h1>React Shop</h1>
            <Filters setFilters={setFilters}></Filters>
        </header>
    )

}