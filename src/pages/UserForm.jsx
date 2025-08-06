import React, { useEffect, useState } from 'react';
import { createUser, getUser, updateUser } from '../api/api';
import { useNavigate, useParams } from 'react-router-dom';

const UserForm = () => {
    const [user, setUser] = useState({
        name: '',
        email: '',
        password: '',
    });

    const [file, setFile] = useState(null)
    const [profile, setProfile] = useState(null)

    const navigate = useNavigate()
    const { mode, id } = useParams()

    const handleChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (!user.email || !user.name || !user.password) {
                alert("please fill the form")
                return
            }

            const formData = new FormData();

            formData.append('name', user.name);
            formData.append('email', user.email);
            formData.append('password', user.password);
            formData.append('profile', file);


            const res = await createUser(formData)

            if (res.status == 409) {
                return alert('Email already in use , try another')
            }

            if (res.status == 201) {
                alert('success')
                navigate('/')
                return
            }

        } catch (error) {
            console.log(error);
            alert('register failed')
        }
    };

    const handleUpdate = async () => {
        try {

            if (!user.email || !user.name || !user.password) {
                alert("please fill the form")
                return
            }

            const res = await updateUser(id, user)

            if (res.status === 200) {
                alert('updated')
                navigate('/')
                return
            }

            if (res.status === 400 || res.status === 404) {
                alert('user not found')
                navigate('/')
                return
            }

        } catch (error) {
            console.log(error);
        }
    }


    useEffect(() => {

        if (!id) {
            return
        }

        const getUserData = async () => {
            try {
                const res = await getUser(id)

                if (res.status === 200) {

                    const { email, name, password, profile } = res?.data.data
                    setUser({
                        email,
                        name,
                        password
                    })
                    setProfile(`http://localhost:5000${profile}`)

                    return
                }

                if (res.status === 400 || res.status === 404) {
                    alert('User not found')
                    navigate('/')
                }

            } catch (error) {
                console.log("user data failed", error);
                alert('User not found')
            }
        }

        getUserData()

    }, [])


    return (
        <div className="max-w-md mx-auto p-4">
            <h2 className="text-2xl font-bold mb-4">User Form</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    disabled={mode === 'view'}
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={user.name}
                    onChange={handleChange}
                    className="w-full border px-3 py-2 rounded"
                // required
                />
                <input
                    disabled={mode === 'view'}
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={user.email}
                    onChange={handleChange}
                    className="w-full border px-3 py-2 rounded"
                    required
                />
                <input
                    disabled={mode === 'view'}
                    type="text"
                    name="password"
                    placeholder="Password"
                    value={user.password}
                    onChange={handleChange}
                    className="w-full border px-3 py-2 rounded"
                    required
                />

                {mode !== 'view' && (
                    <input type="file" onChange={(e) => setFile(e.target.files[0])} />
                )}


                <img src={profile} alt="" />

                {mode === 'view' ? (
                    <></>
                ) : (
                    <>
                        <button
                            type="submit"
                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                        >
                            Submit
                        </button>


                        <button
                            onClick={handleUpdate}
                            type="button"
                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                        >
                            Update
                        </button>

                    </>
                )}

            </form>
        </div>
    );
};

export default UserForm;
