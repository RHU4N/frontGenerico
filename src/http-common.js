import Axios from 'axios';

const createAxios = Axios.create({
    baseURL: "https://localhost:7058/"
});

export default createAxios;