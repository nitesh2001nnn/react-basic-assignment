import { useState } from "react";

const useFormHandler = () => {
    const [formData, setTask] = useState({
        task:{ value: "", isTouched: false, isValid: false, error: ""}
       
    });

    const handleChange = (e: any) => {
        console.log("name",e.target.name,"value",e.target.value)
        setTask((prev: any) => ({

            ...prev,
            [e.target.name]: {
                ...prev[e.target.name],
                value: e.target.value,

            }


        }))
    }
   

    return { formData, handleChange }
}

export default useFormHandler;