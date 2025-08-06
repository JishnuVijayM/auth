import React, { useEffect, useState } from 'react'
import Table from '../components/Table'
import { useNavigate } from 'react-router-dom'
import { getAllUsers } from '../api/api';

function Home() {
    const navigate = useNavigate()
    const [data, setData] = useState([])
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {

        const getUserData = async () => {

            setIsLoading(true)
            try {
                const res = await getAllUsers();

                if (res.status === 200) {
                    setData(res.data.data)
                }

            } catch (error) {
                console.log(error);
            } finally {
                setIsLoading(false)
            }
        }

        getUserData()
    }, [])



    return (
        <div>

            <button
                onClick={() => navigate('create-user')}
                type="submit"
                className="bg-blue-600 text-white px-4 m-5 py-2 rounded hover:bg-blue-700"
            >
                Create User
            </button>

            {isLoading ? (
                <h1>Loading ...</h1>
            ) : (
                <Table data={data} />
            )}



        </div>
    )
}

export default Home