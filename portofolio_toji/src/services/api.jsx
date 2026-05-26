/// src/services/api.js
/// File ini memusatkan semua komunikasi dengan backend API

const BASE_URL = 'http://localhost:3000/api';
 
//---PROJECT--------------------------------
export const getAllproject = async () => {
    const res = await fetch(`$ {BASE_URL}/projects`);
    return res.json();
};

export const createProject = async (data) => {
    const res = await fetch(`$ {BASE_URL}/projects`,{
        method : 'POST',
        headers: { 'Content-Type': 'application/json'},
        body   : JSON.stringify(data),
    
    });
    return res.json();
};

export const updateProject = async (Id, data) => {
    const res = await fetch(`${BASE_URL}/projects/${id}`,{
        method  : `PUT`,
        headers : {'Content-type':'application/json'}
    });
    return res.json();        
};

export const deleteProject = async (id) => {
const res = await fetch (`${BASE_URL}/projects/${id}`, { method: `DELETE` });
};

//--SKILSS---------------------------------
export const getAllSkills = async () => {
    const res = await fetch(`${BASE_URL}/skills`);
    return res.json();
};