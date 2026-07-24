import axiosClient from "./utils/axiosClient";
import { createAsyncThunk,createSlice } from "@reduxjs/toolkit";

export const registerUser= createAsyncThunk(
    'auth/register', //this is location for redux to store 
    async (userData,{rejectWithValue})=>{
        try{
            const response= await axiosClient.post('/user/register',userData);  //calls the backend api 
            return response.data.user;
        }
        catch(err)
        {
            return rejectWithValue(err);
        }
    }
);

export const loginUser= createAsyncThunk(
    'auth/login',
    async (credentials,{rejectWithValue})=>{
        try{
            const response= await axiosClient.post('/user/login',credentials);
            return response.data.user;
        }
        catch(err)
        {
            return rejectWithValue(err);
        }
    }
);

export const checkAuth= createAsyncThunk(
    'auth/check',
    async (_,{rejectWithValue})=>{
        try{
            const response= await axiosClient.get('/user/check');
            return response.data.user;
        }
        catch(err)
        {
            return rejectWithValue(
                err.response?.data?.message || err.message
            );
        }
    }
);

export const logoutUser= createAsyncThunk(
    'auth/logout',
    async (_,{rejectWithValue})=>{
        try{
            await axiosClient.post('/user/logout');
            return null;
        }
        catch(err)
        {
            return rejectWithValue(err);
        }
    }
);

const authSlice= createSlice({
    name:'auth',
    initialState:{
        user:null,
        isAuthenticated:false,
        loading:false,
        error:null
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder
        //register user cases
        .addCase(registerUser.pending,(state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(registerUser.fulfilled,(state,action)=>{
            state.loading=false;
            state.isAuthenticated= !!action.payload;  //see if the user info comes than it will become true else if no info of user come ie null than it becomes false
            state.user= action.payload;
        })
        .addCase(registerUser.rejected,(state,action)=>{
            state.loading=false;
            state.error= action.payload?.message||'Something went wrong';
            state.isAuthenticated=false;
            state.user=null;
        })

        //login user cases
        .addCase(loginUser.pending,(state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(loginUser.fulfilled,(state,action)=>{
            state.loading=false;
            state.isAuthenticated= !!action.payload;
            state.user= action.payload;
        })
        .addCase(loginUser.rejected,(state,action)=>{
            state.loading= false;
            state.error= action.payload?.message||'Something went wrong';
            state.isAuthenticated=false;
            state.user=null;
        })

        //check auth cases
        .addCase(checkAuth.pending,(state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(checkAuth.fulfilled,(state,action)=>{
            state.loading=false;
            state.isAuthenticated= !!action.payload;
            state.user= action.payload;
        })
        .addCase(checkAuth.rejected,(state,action)=>{
            state.loading= false;
            state.error= action.payload?.message||'Something went wrong';
            state.isAuthenticated=false;
            state.user=null;
        })

        //logout user cases
        .addCase(logoutUser.pending,(state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(logoutUser.fulfilled,(state,action)=>{
            state.loading=false;
            state.isAuthenticated= !!action.payload;
            state.user= action.payload;
        })
        .addCase(logoutUser.rejected,(state,action)=>{
            state.loading= false;
            state.error= action.payload?.message||'Something went wrong';
            state.isAuthenticated=false;
            state.user=null;
        });

    }
});

export default authSlice.reducer;