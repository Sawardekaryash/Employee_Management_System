import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddNew()
{
    const [id,setId]=useState();
     const [name,setName]=useState();
      const [salary,setSalary]=useState();
       const [email,setEmail]=useState();

       const updateId=(e)=>{
        setId(e.target.value);
       }

       const updateName=(e)=>{
        setName(e.target.value);
       }

      const updateSalary=(e)=>{
        setSalary(e.target.value);
       }

      const updateEmail=(e)=>{
        setEmail(e.target.value);
       }

       const nav=useNavigate();

    const createEmp=(e)=>{
        e.preventDefault();

        let emp={
            "id":id,
            "name":name,
            "salary":salary,
            "email":email
        }
        console.log(emp)

        axios.post("http://localhost:3000/Employee",emp)
        .then((res)=>{
            console.log(res)
            console.log("Saved");
            nav("/")
        })
        .catch(err=>console.log(err))
    }

    return<>
    <h1>add Employee</h1>
    <form>
        <table align="center" border="1px" cellPadding="5px" cellSpacing="10px">
            <tr>
                <td>ID</td>
                <td><input type="text" onChange={updateId}></input></td>
            </tr>
            <tr>
                <td>NAMe</td>
                <td><input type="text" onChange={updateName}></input></td>
            </tr>
            <tr>
                <td>Salary</td>
                <td><input type="text" onChange={updateSalary}></input></td>
            </tr>
            <tr>
                <td>Email</td>
                <td><input type="text" onChange={updateEmail}></input></td>
            </tr>
            <tr>
                <td><input type="reset" className="btn btn-secondary"></input></td>
                <td><input type="submit" value="Create" className="btn btn-success" onClick={createEmp}></input></td>
            </tr>


        </table>

 

    </form>
    </>
}