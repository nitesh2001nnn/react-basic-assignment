import { useDispatch } from "react-redux";
import "./fetch-task.scss"
import { useEffect } from "react";
import { fetchApi } from "../../redux/task-slicer/task-slicer";

const Fetchtask = () => {
    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch(fetchApi())
    },[dispatch])
  return (
    <div>
        Hey , fetch task
      
    </div>
  );
}

export default Fetchtask;
