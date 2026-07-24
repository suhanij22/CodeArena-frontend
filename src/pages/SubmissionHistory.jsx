import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";

function SubmissionHistory({ problemId }) {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    async function fetchSubmissions() {
      try {
        setLoading(true);

        const response = await axiosClient.get(`/problem/submittedProblem/${problemId}`);
        setSubmissions(response.data || []);
        setError(null);
      } catch (err) {
        console.error(err);

        // If backend returns 404 for no submissions
        if (err.response?.status === 404) {
          setSubmissions([]);
          setError(null);
        } else {
          setError("Failed to fetch submission history");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchSubmissions();
  }, [problemId]);

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "accepted":
        return "badge-success";

      case "wrong answer":
        return "badge-error";

      case "runtime error":
      case "compile error":
        return "badge-warning";

      case "pending":
        return "badge-info";

      default:
        return "badge-neutral";
    }
  };

  const formatMemory = (memory) => {
    if (memory == null) return "--";
    return `${memory} KB`;
  };

  const formatRuntime = (runtime) => {
    if (runtime == null) return "--";
    return `${runtime} sec`;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-60">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-error text-lg mt-10">
        {error}
      </div>
    );
  }

  return (
    <div className="w-full p-6 bg-base-200 rounded-xl">
      <h1 className="text-3xl font-bold mb-6">My Submissions</h1>

      {submissions.length === 0 ? (
        <div className="text-center py-10 text-gray-400 text-lg">
          No submissions found.
        </div>
      ) : (
        <>
          <div className="overflow-x-auto rounded-xl border border-base-300">
            <table className="table table-zebra">
              <thead>
                <tr>
                  <th>Status</th>
                  <th>Runtime</th>
                  <th>Memory</th>
                  <th>Test Cases</th>
                  <th>Submitted</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {submissions.map((submission) => (
                  <tr key={submission._id}>
                    <td>
                      <span
                        className={`badge ${getStatusColor(
                          submission.status
                        )}`}
                      >
                        {submission.status}
                      </span>
                    </td>

                    <td>{formatRuntime(submission.runtime)}</td>

                    <td>{formatMemory(submission.memory)}</td>

                    <td>
                      {submission.testCasesPassed}/
                      {submission.testCasesTotal}
                    </td>

                    <td>
                      {new Date(
                        submission.createdAt
                      ).toLocaleString()}
                    </td>

                    <td>
                      <button
                        className="btn btn-sm btn-outline btn-primary"
                        onClick={() => {
                          setSelectedSubmission(submission);
                          setShowModal(true);
                        }}
                      >
                        Code
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Code Modal- code showing window */}
          {showModal && selectedSubmission && (
            <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
              <div className="bg-base-100 rounded-xl shadow-xl w-11/12 md:w-3/4 lg:w-2/3 max-h-[80vh] overflow-hidden">

                <div className="flex justify-between items-center border-b p-4">
                  <h2 className="text-xl font-bold">
                    Submitted Code
                  </h2>

                  <button
                    className="btn btn-sm btn-circle"
                    onClick={() => {
                      setShowModal(false);
                      setSelectedSubmission(null);
                    }}
                  >
                    ✕
                  </button>
                </div>

                <div className="p-4 overflow-auto max-h-[70vh]">
                  <pre className="bg-black text-green-400 rounded-lg p-4">
                    <code>{selectedSubmission.code}</code>
                  </pre>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default SubmissionHistory;