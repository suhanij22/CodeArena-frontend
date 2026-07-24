import { useEffect, useState } from "react";
import {useParams} from "react-router";
import axiosClient from "../utils/axiosClient";
import Editor from "@monaco-editor/react";
import SubmissionHistory from "./SubmissionHistory";
import ChatAI from "../components/ChatAI";
import Editorial from "../components/Editorial";

const CodePage=()=>{
  const [problem,setProblem]= useState(null);
  const [loading,setLoading]= useState(false);
  const [selectedLang,setSelectedLang]= useState("C++");
  const [code,setCode]=useState("");
  const [running,setRunning]= useState(false);
  const [activeLeftTab, setActiveLeftTab] = useState("description"); // description | editorial | solutions | submissions
  const [activeRightTab, setActiveRightTab] = useState("code"); // code | testcase | result
  const [testResult, setTestResult] = useState(null); // { passed, cases: [...], runtime, memory }
  const [submitResult, setSubmitResult] = useState(null); // { accepted, passedCount, total, runtime, memory }
  const {problemId}= useParams();

  useEffect(()=>{
    
    const fetchProblem= async()=>{
      setLoading(true);
      try{
        const response= await axiosClient.get(`/problem/problemById/${problemId}`);
       
        setProblem(response.data);

        const starter =response.data?.startCode?.find((sc)=>sc.language?.toLowerCase()===selectedLang.toLowerCase());
       
        setCode(starter?.initialCode||"");
      }
      catch(err)
      {
        console.log('internal error:',err);
      } finally{
        setLoading(false);
      }
    };
    fetchProblem();
  },[problemId]);

  const handleLangChange= (lang)=>{
    setSelectedLang(lang);
    const starter=problem?.startCode?.find((sc)=>sc.language?.toLowerCase()===lang.toLowerCase());
    setCode(starter?.initialCode||"");
  };

  const handleRun =async ()=>{
    setRunning(true);
    setActiveRightTab("testcase");
    try{
      const response= await axiosClient.post(`/submission/run/${problemId}`,{code,language:selectedLang});
      
      setTestResult(response.data);
    }catch(err)
    {
      console.error("internal error:",err);
    }finally{
      setRunning(false);
    }
  }

  const handleSubmit=async ()=>{
    setRunning(true);
    setActiveRightTab("result");
    try{
      const response= await axiosClient.post(`/submission/submit/${problemId}`,{code,language:selectedLang});
      setSubmitResult(response.data);
    }catch(err)
    {
      console.error("internal server error:",err)
    }finally{
      setRunning(false);
    }
  };

  if(loading||!problem)
  {
    return (
      <div className="flex items-center justify-center h-screen bg-base-100">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }


      return (
        <div className="flex h-screen bg-base-100 text-base-content">
          {/* LEFT PANEL */}
          <div className="w-1/2 flex flex-col border-r border-base-300">
            <div className="tabs tabs-bordered px-4 pt-2">
              {["description", "editorial", "solutions", "submissions","chatAI"].map((tab) => (
      <a
        key={tab}
        className={`tab ${
          activeLeftTab === tab ? "tab-active font-semibold" : ""
        }`}
        onClick={() => setActiveLeftTab(tab)}
      >
        {tab}
      </a>
    ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {activeLeftTab === "description" && (
            <>
              <div className="flex items-center gap-2 mb-4">
                <h1 className="text-2xl font-bold">{problem.title}</h1>
                <div className={`badge ${DIFFICULTY_COLOR[problem.difficulty?.toLowerCase()] || "badge-neutral"} capitalize`}>
                  {problem.difficulty}
                </div>
                {problem.tags?.map((tag) => (
                <div key={tag} className="badge badge-primary">
                  {tag}
                </div>
))}
              </div>

              <p className="whitespace-pre-wrap mb-6">{problem.description}</p>

              <h2 className="text-lg font-semibold mb-2">Examples:</h2>
              <div className="space-y-4">
                {problem.visibleTestCases?.map((tc, i) => (
                  <div key={i} className="bg-base-200 rounded-lg p-4">
                    <p className="font-semibold mb-1">Example {i + 1}:</p>
                    <p><span className="font-semibold">Input:</span> {tc.input}</p>
                    <p><span className="font-semibold">Output:</span> {tc.output}</p>
                    <p><span className="font-semibold">Explanation:</span> {tc.explanation}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeLeftTab === "editorial" && <Editorial secureUrl={problem.secureUrl} thumbnailUrl={problem.thumbnailUrl} duration={problem.duration}></Editorial>}
          {activeLeftTab === "solutions" && (
            <div className="space-y-6">
    {problem.referenceSolution?.length > 0 ? (
      problem.referenceSolution.map((solution, index) => (
        <div
          key={index}
          className="bg-base-200 rounded-xl border border-base-300 shadow-sm"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-base-300">
            <h3 className="font-semibold text-lg">
              {solution.language}
            </h3>
          </div>

          <pre className="overflow-x-auto p-4 text-sm bg-base-100 rounded-b-xl">
            <code>{solution.completeCode}</code>
          </pre>
        </div>
      ))
    ) : (
      <p className="text-gray-500">No reference solutions available.</p>
    )}
  </div>
)}
          {activeLeftTab === "submissions" && <SubmissionHistory problemId={problemId}></SubmissionHistory>}
          {activeLeftTab === "chatAI" && 
          (
            <div className="prose max-w-none">
              <h2 className="text-xl font-bold mb-4">CHAT with AI</h2>
              <div className="whitespace-pre-wrap text-sm leading-relaxed">
                <ChatAI problem={problem}></ChatAI>
              </div> 
            </div>
          )
          }
        </div>
      </div>
      

      {/* RIGHT PANEL */}
      <div className="w-1/2 flex flex-col">
        <div className="flex items-center justify-between px-4 pt-2 border-b border-base-300">
          <div className="tabs tabs-bordered">
            {["code", "testcase", "result"].map((tab) => (
              
                <a key={tab}
                className={`tab capitalize ${activeRightTab === tab ? "tab-active font-semibold" : ""}`}
                onClick={() => setActiveRightTab(tab)}
              >
                {tab}
              </a>
            ))}
          </div>

          {activeRightTab === "code" && (
            <div className="flex gap-2 pb-2">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang}
                  className={`btn btn-xs ${selectedLang === lang ? "btn-primary" : "btn-ghost"}`}
                  onClick={() => handleLangChange(lang)}
                >
                  {LANG_LABELS[lang]}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 min-h-0">
          {activeRightTab === "code" && (
  <div className="h-full">
    <Editor
      height="100%"
      language={
        selectedLang === "C++"
          ? "cpp"
          : selectedLang === "JavaScript"
          ? "javascript"
          : "java"
      }
      theme="vs-dark"
      value={code}
      onChange={(value) => setCode(value || "")}
      options={{
        minimap: { enabled: false },
        automaticLayout: true,
        fontSize: 18,
      }}
    />
  </div>
)}

    {activeRightTab === "testcase" && (
      <div className="p-4">
        <h2 className="font-semibold mb-3">Test Results</h2>

        {!testResult || testResult.length === 0 ? (
          <p className="text-sm opacity-70">
          Run your code to see test case results.
          </p>
          ) : (
            <div className="space-y-4">
              {testResult.map((tc, index) => (
                <div
                  key={index}
                  className={`rounded-lg p-4 ${
                    tc.status?.description === "Accepted"
                      ? "bg-success/20"
                      : "bg-error/20"
                  }`}
                >
                  <h3 className="font-semibold mb-2">
                    Test Case {index + 1}
                  </h3>

                  <p>
                    <strong>Status:</strong> {tc.status?.description}
                  </p>

                  <p>
                    <strong>Input:</strong> {tc.stdin}
                  </p>

                  <p>
                    <strong>Output:</strong> {tc.stdout}
                  </p>

                  <p>
                    <strong>Runtime:</strong> {tc.time} sec
                  </p>

                  <p>
                    <strong>Memory:</strong> {tc.memory} KB
                  </p>

                  {tc.stderr && (
                    <p className="text-error">
                      <strong>Error:</strong> {tc.stderr}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
  </div>
)}

          {activeRightTab === "result" && (
  <div className="p-4">
    <h2 className="font-semibold mb-3">Submission Result</h2>

    {!submitResult ? (
      <p className="text-sm opacity-70">
        Submit your code to see results.
      </p>
    ) : (
      <div
        className={`rounded-lg p-4 ${
          submitResult.accepted
            ? "bg-success/20"
            : "bg-error/20"
        }`}
      >
        <p className="text-xl font-bold mb-3">
          {submitResult.accepted
            ? "🎉 Accepted"
            : "❌ Wrong Answer"}
        </p>

        <p className="text-sm">
          <strong>Test Cases Passed:</strong>{" "}
          {submitResult.passedTestCases}/
          {submitResult.totalTestCases}
        </p>

        <p className="text-sm mt-2">
          <strong>Runtime:</strong>{" "}
          {submitResult.runtime} sec
        </p>

        <p className="text-sm">
          <strong>Memory:</strong>{" "}
          {submitResult.memory} KB
        </p>
      </div>
    )}
  </div>
)}
        </div>

        {/* CONSOLE / ACTION BAR */}
        <div className="border-t border-base-300 p-3 flex items-center justify-between">
          <span className="text-sm opacity-70">Console</span>
          <div className="flex gap-2">
            <button className="btn btn-sm btn-outline" onClick={handleRun} disabled={running}>
              {running ? "Running..." : "Run"}
            </button>
            <button className="btn btn-sm btn-primary" onClick={handleSubmit} disabled={running}>
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
    )
}

 const DIFFICULTY_COLOR = {
  easy: "badge-success",
  medium: "badge-warning",
  hard: "badge-error",
};

const LANGUAGES = ["C++", "Java", "JavaScript"];

const LANG_LABELS = {
  "C++": "C++",
  Java: "Java",
  JavaScript: "JavaScript",
};

export default CodePage;
