import { useState } from 'react'
import { type IFilters } from '../services/apiService';

import Cards from "./Cards";


function Home(){
    const [filters, setFilters] = useState<IFilters>({});

    return(

        <Cards 
            filters={filters}
        />

    );
}

export default Home;
