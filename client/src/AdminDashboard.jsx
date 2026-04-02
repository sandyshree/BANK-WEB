import React from 'react';
import './App.css';
import { useState, useEffect } from 'react';
import Axios from 'axios';
import { Link } from "react-router-dom";

function AdminDashboard() {

    const [viewData, setViewData] = useState([]);
   const [editId, setEditId] = useState(null);
const [editAmount, setEditAmount] = useState("");



    useEffect(() => {
        Axios.get("http://127.0.0.1:8001/read").then((response) => {
            setViewData(response.data);
        })
    }, []);

    // DELETE FUNCTION
    const deleteUser = (id) => {
        Axios.delete(`http://127.0.0.1:8001/delete/${id}`)
            .then(() => {
                alert("Deleted Successfully");
                window.location.reload();
            });
    };

    // UPDATE FUNCTION
    const updateUser = (id) => {
        Axios.put(`http://127.0.0.1:8001/update/${id}`, {
             initialAmount: editAmount
        }).then(() => {
            alert("Updated Successfully");
            window.location.reload();
        });
    };

    return (
        <div className="second">
            <div className="secc">
                <h2>Admin Dashboard</h2>
                <nav>
                    <Link to="/login">LOGOUT</Link>
                </nav>
            </div>

            <table border="1">
                <thead>
                    <tr>
                        <th>FullName</th>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>Account Number</th>
                        <th>AccountType</th>
                        <th>Location</th>
                        <th>InitialAmount</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>

                <tbody>
                    {viewData.map((val) => {
                        return (
                            <tr key={val._id}>
                                <td>{val.fullname}</td>
                                <td>{val.username}</td>
                                <td>{val.email}</td>
                                <td>{val.mobile}</td>
                                <td>{val.accountNumber}</td>
                                <td>{val.accounttype}</td>
                                <td>{val.location}</td>

                               <td onClick={() => {
    setEditId(val._id);
    setEditAmount(val.initialAmount);
}}>
    {editId === val._id ? (
        <input
            type="number"
            value={editAmount}
            onChange={(e) => setEditAmount(e.target.value)}
            onBlur={() => {
                updateUser(val._id);
                setEditId(null);
            }}
            autoFocus
        />
    ) : (
        val.initialAmount
    )}
</td>


                                <td>
                                   <i class="fa fa-pencil-square-o edi" aria-hidden="true" onClick={() => updateUser(val._id)}></i>
                                </td>

                                <td>
                                    <i class="fa fa-trash-o dele" aria-hidden="true" onClick={() => deleteUser(val._id)}></i>
                                      
                                    
                                </td>

                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}

export default AdminDashboard;
