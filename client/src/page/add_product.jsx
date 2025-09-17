import axios from 'axios'
import React from 'react'
axios

function Add_product() {
    const [name,setName] = React.useState('')
    const [description,setDescription] = React.useState('')
    const [price,setPrice] = React.useState(0)

    const handlingSubmit = async(e) =>{
        e.preventDefault()
         try {
        const data = {
            name,
            description,
            price
        }

        console.log(data)

       
            const response = await axios.post('http://localhost:8000/api/products/',data)
            console.log(response.data)
            if(response.status === 200){
                alert('Product added successfully')
                setTimeout(() => {
                    window.location.href = '/'
                }, 2000);
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div>
            <div>
                Add Product
            </div>
            <div>
                <form className='flex flex-col gap-5' method='POST'>
                    <input type="text" placeholder='Name' className='border p-2 rounded' value={name} onChange={(e)=>setName(e.target.value)} />
                    <input type="text" placeholder='Description' className='border p-2 rounded' value={description} onChange={(e)=>setDescription(e.target.value)} />
                    <input type="number" placeholder='Price' className='border p-2 rounded' value={price} onChange={(e)=>setPrice(e.target.value)} />
                    <button className='border p-2 rounded bg-blue-500 text-white' onClick={(e)=>handlingSubmit(e)}>Add Product</button>
                    {/* <button className='border p-2 rounded bg-blue-500 text-white' type='submit' onClick={}>Add Product</button> */}
                </form> 
        </div>
        </div>
    )
}

export default Add_product
