import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {  insertIntoDb } from "../../pages/fetch-task/fetch-data/fetch-data";


export const fetchApi= createAsyncThunk("task/fetch",async(payload)=>{
    console.log("its called ",payload)
    return await insertIntoDb(payload)
})

const taskSlicer = createSlice({
    name:"task-slice",
    initialState:{list:[]},
    reducers:{
        addTask:(state:any,action:any)=>{
            console.log("state",state,"action",action)
            state.list.push(action.payload)
        }//action
    },
    extraReducers:(builder)=>{
        builder.addCase(fetchApi.pending,(state:any)=>{
            console.log("state in pending",state)
            state.status= "loading"
        }).addCase(fetchApi.fulfilled,(state:any,action:any)=>{
            console.log("state in fullfilled",state)
            state.status = "Fullfilled"
            state.list.push(action.payload)
        }).addCase(fetchApi.rejected,(state)=>{
            console.log("state in rejected",state)
        })
    }

})

export const {addTask}=taskSlicer.actions;

export default taskSlicer.reducer;