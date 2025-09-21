import axios from "axios";



export async function fetchData(){
    const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
    return response.data 
}

export async function insertIntoDb(payload){
   const response = await axios.post("http://localhost:2777/user",payload);
   return response
}