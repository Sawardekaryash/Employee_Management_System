import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function DeleteById()
{

     const [id,setId]=useState();
        const nav=useNavigate();
        const deleteEmp=(e)=>{
            e.preventDefault();
            axios.delete("http://localhost:3000/Employee/"+id)
            .then(()=>{
                console.log("deleted")
                nav("/")
            })
            .catch(err=>console.log(err))
        }





    return<>
    <h1>Delete Employee By ID</h1>

    <form onClick={deleteEmp}>
        ID <input type="text" onChange={(e)=>{setId(e.target.value)}}></input>
        <button className="btn btn-danger">Delete</button>

    </form>
    </>
}