import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function UpdateById()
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

        const viewEmpById=(e)=>{
            e.preventDefault();
            console.log("view "+id)
            axios.get("http://localhost:3000/Employee/"+id)
            .then((res)=>{
                console.log(res.data)
                setName(res.data.name)
                setSalary(res.data.salary)
                setEmail(res.data.email);
            }
            )
            .catch(err=>console.log(err))
        }
        const nav=useNavigate();
           const updateEmp=(e)=>{
            e.preventDefault();

            axios.put("http://localhost:3000/Employee/"+id,{"name":name,"salary":salary,"email":email})
            .then((res)=>{
                console.log(res.data)
                console.log("updated")
                nav("/")
            })
            .catch(err=>console.log(err))
           }





    return<>
    <h1>Update Employee</h1>

     <form>
        <table align="center" border="1px" cellPadding="5px" cellSpacing="10px">
            <tr>
                <td>ID</td>
                <td><input type="text" onChange={updateId}></input></td>
            </tr>
            <tr>
                <td></td>
                <td>
                    <input type="button" value="show" className="btn btn-success" onClick={viewEmpById}></input>
                </td>
            </tr>
            <tr>
                <td>NAME</td>
                <td><input type="text" onChange={updateName} value={name}></input></td>
            </tr>
            <tr>
                <td>Salary</td>
                <td><input type="text" onChange={updateSalary} value={salary}></input></td>
            </tr>
            <tr>
                <td>Email</td>
                <td><input type="text" onChange={updateEmail} value={email}></input></td>
            </tr>
            <tr>
                <td><input type="reset" className="btn btn-secondary"></input></td>
                <td><input type="submit" value="Create" className="btn btn-success" onClick={updateEmp}></input></td>
            </tr>


        </table>

 

    </form>
    </>
}