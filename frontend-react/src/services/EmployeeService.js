import axios from "axios";

const API_URL = "http://localhost:7067/api/employee"; // use http if your API uses http

const getAll = () => axios.get(API_URL);
const getById = (id) => axios.get(`${API_URL}/${id}`);
const create = (employee) => axios.post(API_URL, employee);
const update = (id, employee) => axios.put(`${API_URL}/${id}`, employee);
const remove = (id) => axios.delete(`${API_URL}/${id}`);

export default { getAll, getById, create, update, remove };
