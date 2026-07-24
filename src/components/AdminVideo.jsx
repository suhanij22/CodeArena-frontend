import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import { Trash2,Upload } from "lucide-react";
import { NavLink } from "react-router";

function AdminVideo() {
  const [problem, setProblem] = useState([]);

  useEffect(() => {
    fetchProblems();
  }, []);

  async function fetchProblems() {
    try {
      const response = await axiosClient.get("/problem/getAllProblem");
      setProblem(response.data);
    } catch (err) {
      console.error(err);
    }
  }

  async function deleteProblem(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this problem?"
    );

    if (!confirmDelete) return;

    try {
      await axiosClient.delete(`/video/delete/${id}`);

      setProblem((prev) => prev.filter((problem) => problem._id !== id));

      alert("Problem deleted successfully");
    } catch (err) {
      console.log(err);
      alert("Failed to delete problem");
    }
  }

  return (
    <div className="min-h-screen bg-[#111827] text-white px-10 py-10">
      <h1 className="text-4xl font-bold text-center">
        Delete Problems
      </h1>

      <p className="text-center text-gray-400 mt-2">
        Select a problem to remove from the platform.
      </p>

      <div className="mt-10 space-y-5">
        {problem.length === 0 ? (
          <p className="text-center text-gray-400">
            No problems found.
          </p>
        ) : (
          problem.map((problem) => (
            <div
              key={problem._id}
              className="bg-[#1F2937] rounded-xl p-5 flex justify-between items-center shadow-md"
            >
              <div>
                <h2 className="text-xl font-semibold">
                  {problem.title}
                </h2>

                <div className="flex gap-3 mt-2">
                  <span
                    className={`px-3 py-1 rounded-full text-sm
                      ${
                        problem.difficulty === "Easy"
                          ? "bg-green-500"
                          : problem.difficulty === "Medium"
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }`}
                  >
                    {problem.difficulty}
                  </span>

                  <div className="flex gap-2">
                    {problem.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-gray-700 px-2 py-1 rounded text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
                <div className="flex items-center gap-3">
               <NavLink to={`/admin/upload/${problem._id}`} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg">
               <Upload size={18} />
                Upload
            </NavLink>
              <button
                onClick={() => deleteProblem(problem._id)}
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg"
              >
                <Trash2 size={18} />
                Delete
              </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AdminVideo;