import axios from 'axios'; 

const URL = 'http://localhost:5000'

export const createUser = async (data) => {
    try {
        const res = await axios.post(`${URL}/api/create-user`, data, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return res;
    } catch (error) {
        return error;   
    }
};

export const getAllUsers = async ()=>{
    try {
        const res = await axios.get(`${URL}/api/get-all-user`)
        return res;
    } catch (error) {
        return error
    }
}

export const getUser = async (id)=>{
    try {
        const res = await axios.get(`${URL}/api/get-user/${id}`)
        return res;
    } catch (error) {
        return error
    }
}


export const updateUser = async (id,data) => {
    try {
        const res = await axios.put(`${URL}/api/update-user/${id}`, data, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return res;
    } catch (error) {
        return error;   
    }
};