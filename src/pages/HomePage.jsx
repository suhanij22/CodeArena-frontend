import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axiosClient from "../utils/axiosClient";
import { logoutUser } from "../authSlice";
import { NavLink,useNavigate } from "react-router";

function HomePage()
{
    const dispatch= useDispatch();
    const navigate= useNavigate();
    
    const {user}= useSelector((state)=>state.auth);  //we'll take out user from the global store 
    const [problems ,setProblems]= useState([]);
    const [solvedProblems,setSolvedProblems]= useState([]);
    const [filters,setFilters]= useState({
        difficulty: 'all',
        tag: 'all',
        status:'all',
    });

    useEffect(()=>{
        const fetchProblems= async()=>{
            try{
                const {data} =await axiosClient.get('/problem/getAllProblem');
                setProblems(data);
            }
            catch(err)
            {
                console.error('error fetching problems:',err);
            }
        };

        const fetchSolvedProblems= async()=>{
            try{
                const {data}= await axiosClient.get(`/problem/problemSolvedByUser/${user._id}`);
                setSolvedProblems(data);
            }
            catch(err)
            {
                console.error('error fetching solved problems:',err);
            }
        };

        fetchProblems();
        if(user)  //if user exists tab hi uski solved problems ayengi 
        {
            fetchSolvedProblems();
        }
    },[user]);

    const handleLogout= ()=>{
        dispatch(logoutUser());
        setSolvedProblems([]); //as logout will happen hence user didnt solved any problems now
    };

    const filteredProblems= problems.filter((problem)=>{
    const difficultyMatch= filters.difficulty==='all'||problem.difficulty===filters.difficulty;
    const tagMatch =filters.tag === 'all' ||(Array.isArray(problem.tags) && problem.tags.includes(filters.tag));
    const statusMatch= filters.status==='all'|| solvedProblems.some(sp=>sp._id===problem._id);

        return difficultyMatch&&tagMatch&&statusMatch;
    });

    return(
        <>
        <div className="min-h-screen bg-base-200">
            <nav className="navbar bg-base-100 shadow-lg px-4">
                <div className="flex-1">
                    <NavLink to='/' className="btn btn-ghost text-xl">LeetCode</NavLink>
                </div>

                <div className="flex-none gap-4">
                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} className="btn btn-ghost">{user?.firstName}</div>
                        <ul className="mt-3 p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52">
                            <li><button onClick={handleLogout}>Logout</button></li>
                            {user.role=='admin'&&<li><NavLink to="/admin">Admin</NavLink></li>}
                        </ul>
                    </div>
                </div>
            </nav>  

            <div className="container mx-auto p-4">
                <div className="flex flex-wrap gap-4 mb-6">
                    <select className="select select-bordered" value={filters.status} onChange={(e)=>setFilters({...filters,status:e.target.value})}>
                        <option value="all">All Problems</option>
                        <option value="solved">Solved Problems</option>
                    </select>

                    <select className="select select-bordered" value={filters.difficulty} onChange={(e)=>setFilters({...filters,difficulty: e.target.value})}>
                        <option value="all">All Difficulty</option>
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                    </select>

                    <select className="select select-bordered" value={filters.tag} onChange={(e)=>setFilters({...filters,tag: e.target.value})}>
                        <option value="all">All Tags</option>
                        <option value="arrays">Arrays</option>
                        <option value="linkedlist">LinkedList</option>
                        <option value="graph">Graph</option>
                        <option value="dp">DP</option>
                    </select>
                </div>  

                <div className="grid gap-4">
                    {filteredProblems.map(problem=>{
                        return(
                        <div key={problem._id} className="card bg-base-100 shadow-xl cursor-pointer hover:shadow-2xl transition" onClick={() => navigate(`/problem/${problem._id}`)}>
                            <div className="card-body">
                                <div className="flex items-center justify-between">
                                    <h2 className="card-title">{problem.title}</h2>
                                    {solvedProblems.some((sp) => sp._id === problem._id) && (<div className="badge badge-success">Solved</div>)}
                                </div>

                                <div className="flex gap-2 mt-2">
                                <div className={`badge ${problem.difficulty==="easy"?"badge-success": problem.difficulty === "medium"?"badge-warning":"badge-error"}`}>
                                {problem.difficulty}</div>

                                {Array.isArray(problem.tags)?problem.tags.map((tag) => (<div key={tag}className="badge badge-info">{tag}</div>)): (<div className="badge badge-info">{problem.tags}</div>)}
                              </div>
                            </div>
                        </div>
                    )})}    
                </div>  
            </div>          
        </div>
        </>
    )
}

export default HomePage;
