import { useDispatch, useSelector } from "react-redux";
import "./form.scss";
import { addTask, fetchApi } from "../../../redux/task-slicer/task-slicer";
import useFormHandler from "../../../hooks/useFormHandler";
import { useEffect } from "react";
import { insertIntoDb } from "../../fetch-task/fetch-data/fetch-data";

const Form = () => {
  const dispatch = useDispatch();
  const selector  = useSelector((state:any)=>console.log("states",state))
  const { formData, handleChange } = useFormHandler();
  useEffect(()=>{
    console.log("seelctor",selector)
  },[selector])

  const addData = async()=>{

  }
  

  const handleSubmit = (e: any) => {
    e.preventDefault();
    // dispatch(
    //   addTask({
    //     id: 1,
    //     name: formData.task.value,
    //     status: "active",
    //     createdAt: new Date().toLocaleString(),
    //   })
    // );
    dispatch(fetchApi({
       
        name: formData.task.value,
        status: "active",
        createdAt: new Date().toLocaleString(),
      }))
  };

  return (
    <>
      <form>
        <label>Task</label>
        <textarea
          name={"task"}
          onChange={handleChange}
          value={formData.task.value}
        ></textarea>
        <button onClick={handleSubmit}>Submit</button>
      </form>
    </>
  );
};

export default Form;
