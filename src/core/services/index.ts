import axios from 'axios';

const apiService = axios.create({
  baseURL: 'http://185.141.105.223:5010', // api base_url
  timeout: 120000, // request timeout,
});

apiService.interceptors.request.use(
  req => {
    // req.headers['Authorization'] ='Bearer ' + store.state.user.user_token;
    return req
  },
  error => {
    // Do something with request error
    return Promise.reject(error)
  }
);

export default apiService