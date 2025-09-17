import axios from 'axios'
import React from 'react'
import { Link } from 'react-router'

function Home() {
    const [product, setProduct] = React.useState([])

    const handlingProduct = async () =>{
        try {
        const response = await axios.get('http://localhost:8000/api/products/')
        setProduct(response.data.data)
        console.log(response.data)
        } catch (error) {
            console.log(error)
        }
      
    }

    React.useEffect(() => {
        handlingProduct()
    }, [])


    // delete function

    const handlingDeleteProduct = async(id) =>{
        console.log(id)
        try{
            const response = await axios.delete(`http://localhost:8000/api/products/${id}/`)
            if(response.status === 200){
                alert('Product deleted successfully')
                handlingProduct()
            }

        }catch(error){
            console.log(error)
        }
    }


    console.log(product)

    return (
        <div className='p-5 flex-column gap-5 '>
            <div className='flex justify-between items-center mb-5'>
                <span className='' > Product List</span>
                <Link to={'/add-product'}>
                <button className='border rounded'>Add Product</button>
                </Link>
            </div>
            <div>
                {/* create table fro product with name and description,price  */}
                <table className='w-full border'>
                    <thead>
                        <tr className='border'>
                            <th className=''>Name</th>
                            <th>Description</th>
                            <th>Price</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            product.map((item) => (
                                <tr key={item.id} className='border'>
                                    <td>{item.name}</td>
                                    <td>{item.description}</td>
                                    <td>${item.price}</td>
                                    <td>
                                        <button className=''>Edit</button>
                                        <button onClick={()=>handlingDeleteProduct(item.id)}>Delete</button>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Home
