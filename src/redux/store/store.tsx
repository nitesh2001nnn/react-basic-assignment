import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "../task-slicer/task-slicer";

const Store = configureStore({
    reducer:{task:taskReducer}
})
export default Store;