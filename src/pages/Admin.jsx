import { Plus, Pencil, Trash2,Video } from "lucide-react";
import AdminPanel from "../components/AdminPanel";
import { NavLink, useNavigate } from "react-router";

function Admin() {
  const cards = [
    {
      title: "Create Problem",
      path: '/admin/createproblem',
      description: "Add a new coding problem to the platform",
      icon: Plus,
      iconBg: "bg-green-900/40",
      iconColor: "text-green-400",
      button: "Create Problem",
      buttonColor: "bg-green-500 hover:bg-green-600",
    },
    {
      title: "Update Problem",
      path: '/admin/updateproblem',
      description: "Edit existing problems and their details",
      icon: Pencil,
      iconBg: "bg-yellow-900/40",
      iconColor: "text-yellow-400",
      button: "Update Problem",
      buttonColor: "bg-yellow-500 hover:bg-yellow-600",
    },
    {
      title: "Delete Problem",
      path:'/admin/deleteproblem',
      description: "Remove problems from the platform",
      icon: Trash2,
      iconBg: "bg-pink-900/40",
      iconColor: "text-pink-400",
      button: "Delete Problem",
      buttonColor: "bg-pink-500 hover:bg-pink-600",
    },
    {
      title: "Video Problem",
      path:'/admin/video',
      description: "Upload and Delete videos for the problems",
      icon: Video,
      iconBg: "bg-blue-900/40",
      iconColor: "text-blue-400",
      button: "Upload and Delete Problem",
      buttonColor: "bg-blue-500 hover:bg-blue-600",
    }
  ];
  const navigate= useNavigate();

  return (
    <div className="min-h-screen bg-[#111827] text-white px-8 py-14">
      {/* Heading */}
      <div className="text-center">
        <h1 className="text-5xl font-bold">Admin Panel</h1>

        <p className="mt-3 inline-block bg-slate-700 px-3 py-1 rounded text-gray-300">
          Manage coding problems on your platform
        </p>
      </div>

      {/* Cards */}
      <div className="mt-16 grid md:grid-cols-3 gap-10">
        {cards.map((card, index) => {
          const Icon = card.icon;

          return (
            <div
              key={index}
              className="bg-[#1F2937] rounded-xl p-8 text-center shadow-lg hover:scale-105 transition"
            >
              {/* Icon */}
              <div
                className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center ${card.iconBg}`}
              >
                <Icon className={`w-8 h-8 ${card.iconColor}`} />
              </div>

              {/* Title */}
              <h2 className="text-2xl font-semibold mt-6">
                {card.title}
              </h2>

              {/* Description */}
              <p className="text-gray-400 mt-3">
                {card.description}
              </p>

              {/* Button */}
              <button onClick={()=>navigate(card.path)}
                className={`mt-8 px-6 py-2 rounded font-semibold text-black transition ${card.buttonColor}`}
              >
                {card.button}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Admin;