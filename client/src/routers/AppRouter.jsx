import React from 'react'
import { Routes ,Route} from 'react-router'
import Home from '../page/home'
import Add_product from '../page/add_product'
import Edit_product from '../page/edit_product'

function AppRouter() {
    return (
        <>
        <Routes>    
            <Route path=''  element={<Home />} />
            <Route path='/add-product' element={<Add_product />} />
            <Route path='/edit-product/:id' element={<Add_product />} />
        </Routes>
        </>
    )
}

export default AppRouter
