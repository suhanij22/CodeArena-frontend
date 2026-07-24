import { Route,Routes,Navigate } from "react-router";
import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { checkAuth } from "./authSlice";
import { useDispatch,useSelector } from "react-redux";
import { useEffect } from "react";
import AdminPanel from "./components/AdminPanel";
import CodePage from "./pages/CodePage";
import Admin from "./pages/Admin";
import AdminDelete from "./components/AdminDelete";
import AdminUpdate from "./components/AdminUpdate";
import AdminVideo from "./components/AdminVideo";
import AdminUpload from "./components/AdminUpload";

function App(){
   //see if a user is coming and it already had token so the user will have homepage open but if not then directly login/signup page
  const {isAuthenticated,loading,user}=useSelector((state)=>state.auth);
  const dispatch= useDispatch();
  useEffect(()=>{
    
    dispatch(checkAuth());
  },[dispatch]);

  if(loading)
  {
    return <div className="min-h-screen flex items-center justify-center ">
      <span className="loading loading-spinner loading-lg "></span>
    </div>;
  }
  

  return(
    <>
    <Routes>
      <Route path="/" element={isAuthenticated?<HomePage></HomePage>:<Navigate to="/signup"/>}></Route>
      <Route path="/login" element={isAuthenticated?<Navigate to="/"/>:<Login></Login>}></Route>
      <Route path="/signup" element={isAuthenticated?<Navigate to="/"/>:<Signup></Signup>}></Route>  
      <Route path="/admin" element={isAuthenticated&&user.role==='admin'?<Admin></Admin>:<Navigate to='/'></Navigate>}></Route>
      <Route path="/admin/createproblem" element={isAuthenticated&&user.role==='admin'?<AdminPanel></AdminPanel>:<Navigate to='/'></Navigate>}></Route>
      <Route path="/admin/updateproblem" element={isAuthenticated&&user.role==='admin'?<AdminUpdate></AdminUpdate>:<Navigate to='/'></Navigate>}></Route>
      <Route path="/admin/video" element={isAuthenticated&&user.role==='admin'?<AdminVideo></AdminVideo>:<Navigate to='/'></Navigate>}></Route>
      <Route path="/admin/upload/:problemId" element={isAuthenticated&&user.role==='admin'?<AdminUpload></AdminUpload>:<Navigate to='/'></Navigate>}></Route>
      <Route path="/admin/deleteproblem" element={isAuthenticated&&user.role==='admin'?<AdminDelete></AdminDelete>:<Navigate to='/'></Navigate>}></Route>
      <Route path="/problem/:problemId" element={<CodePage></CodePage>}></Route>
    </Routes>
    </>
  )
} 

export default App;