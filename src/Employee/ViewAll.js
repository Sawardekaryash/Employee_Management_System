import { useState,useEffect } from "react";
import axios from "axios";

export default function ViewAll()
{

    const [allEmp,setAllEmp]=useState([
        {"id":1,"name":"yashi","salary":1111, "email":"a@"},
        {"id":2,"name":"rajsyashi","salary":2221 ,"email":"b@"}
    ])

    const getAllEmp=()=>{
        axios.get("http://localhost:3000/Employee")
        .then((res)=>{
            console.log("Connected")
            // console.log(res)

            console.log(res.data)
            setAllEmp(res.data)
        }
    
    )
    .catch((err)=>{console.log(err)});
    }

    useEffect(()=>{
        getAllEmp()
    },[])
    return<>
    <h1>All Employee</h1>
    <table className="table">
        <thead>
            <tr>
                <th>ID</th>
                 <th>Name</th>
                  <th>Salary</th>
                   <th>Email</th>
            </tr>
        </thead>
        <tbody>
            {
                allEmp.map((emp,index)=>(
                    <tr>
                        <td>{emp.id}</td>
                         <td>{emp.name}</td>
                          <td>{emp.salary}</td>
                           <td>{emp.email}</td>
                    </tr>
                ))
            }
        </tbody>

    </table>
    </>
}