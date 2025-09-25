import axios, { AxiosRequestConfig } from "axios";
import { useToast } from "react-native-toast-notifications";

const API_URL = `https://sheets.googleapis.com/v4/spreadsheets/${process.env.EXPO_PUBLIC_SPREADSHEET_ID}`

export const axiosInstance = axios.create({
    baseURL: API_URL,
    paramsSerializer: {
        indexes: null
    }
});

axiosInstance.interceptors.request.use(function (config) {
    console.log(config)
    return config;
  }
);

const get = <T extends unknown>(endpoint: string, params: any = {}) => 
    axiosInstance.get<T>(endpoint + `?key=${process.env.EXPO_PUBLIC_API_KEY}`, {params});

const post = <T extends unknown>(endpoint: string, params: any = {}, config: AxiosRequestConfig<any> = {}) => 
    axiosInstance.post<T>(API_URL + endpoint + `?key=${process.env.EXPO_PUBLIC_API_KEY}` , params, config);

const put = <T extends unknown>(endpoint: string, params: any = {}, config: AxiosRequestConfig<any> = {}) => 
    axiosInstance.put<T>(API_URL + endpoint + `?key=${process.env.EXPO_PUBLIC_API_KEY}`, params, config);

const deletar = <T extends unknown>(endpoint: string, params: any = {}) => 
    axiosInstance.delete<T>(API_URL + endpoint + `?key=${process.env.EXPO_PUBLIC_API_KEY}`, {params});

const patch = <T extends unknown>(endpoint: string, params: any = {}) => 
    axiosInstance.patch<T>(API_URL + endpoint + `?key=${process.env.EXPO_PUBLIC_API_KEY}`, params);


const errorHandler = (error: any, message?: string) => {
    const toast = useToast();
    toast.show(message ?? error.message, {type: "error"});
    console.log(error)
}


export { deletar, errorHandler, get, patch, post, put };

