import React from 'react';
import { useNavigate } from 'react-router-dom';

const Table = ({ data }) => {
    const navigate = useNavigate()

    const viewUserData = (id) => {
        navigate(`view/${id}`)
    }

    const editUserData = (id) => {
        navigate(`edit/${id}`)
    }


    return (
        <div className="p-4 max-w-full mx-auto text-center">
            <table className="w-full border border-gray-300 text-center">

                <thead>
                    <tr>
                        <th className="p-2 border font-medium">Name</th>
                        <th className="p-2 border font-medium">Email</th>
                        <th className="p-2 border font-medium">Password</th>
                        <th className="p-2 border font-medium ">Actions</th>
                    </tr>
                </thead>
                <tbody>

                    {data?.map((item) => (
                        <tr>
                            <td className="p-2 border">{item.name}</td>

                            <td className="p-2 border">{item.email}</td>

                            <td className="p-2 border">{item.password}</td>

                            <td className="flex gap-10 p-2 border">
                                <button type="button" className="bg-yellow-400 p-2 rounded-md" onClick={() => viewUserData(item._id)}>View</button>
                                <button type="button" className="bg-orange-400 p-2 rounded-md" onClick={() => editUserData(item._id)}>Edit</button>
                                <button type="button" className="bg-red-400 p-2 rounded-md">Delete</button>
                            </td>
                        </tr>
                    ))}

                </tbody>
            </table>
        </div>
    );
};

export default Table;
