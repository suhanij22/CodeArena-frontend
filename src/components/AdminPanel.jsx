import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { z } from "zod";
import axiosClient from "../utils/axiosClient";

//zod schema matching the problem schema
const problemSchema= z.object({
    title: z.string().min(1,'Title is required'),
    description: z.string().min(1,'Description is required'),
    difficulty: z.enum(['easy','medium','hard']),
    tags: z.enum(['arrays','linkedlist','graph','dp']),
    visibleTestCases: z.array(
        z.object({
            input: z.string().min(1,'input is required'),
            output: z.string().min(1,'output is required'),
            explanation: z.string().min(1,'explanation is required')
        })
    ).min(1,'atleast one visible test case required'),
    hiddenTestCases: z.array(
        z.object({
            input: z.string().min(1,'input is required'),
            output: z.string().min(1,'output is required')
        })
    ).min(1,'at least one hidden test cases is required'),
    startCode: z.array(
        z.object({
            language: z.enum(['C++','Java','JavaScript']),
            initialCode: z.string().min(1,'initial code is required')
        })
    ).length(3,'all three are required'),
    referenceSolution: z.array(
        z.object({
            language: z.enum(['C++','Java','JavaScript']),
            completeCode: z.string().min(1,'reference code is required')
        })
    ).length(3,'all three are required')
});

function AdminPanel(){
    const navigate= useNavigate();
    const {register,control,handleSubmit,formState: { errors },} = useForm({resolver: zodResolver(problemSchema),
      defaultValues: {
        visibleTestCases: [
        {
            input: "",
            output: "",
            explanation: "",
        },
        ],

        hiddenTestCases: [
        {
            input: "",
            output: "",
        },
        ],

        startCode: [
        {
            language: "C++",
            initialCode: "",
        },
        {
            language: "Java",
            initialCode: "",
        },
        {
            language: "JavaScript",
            initialCode: "",
        },
        ],

        referenceSolution: [
        {
            language: "C++",
            completeCode: "",
        },
        {
            language: "Java",
            completeCode: "",
        },
        {
            language: "JavaScript",
            completeCode: "",
        },
        ],
    },
});

    const {
        fields: visibleFields,
        append: appendVisible,
        remove: removeVisible,
    }= useFieldArray({
        control,
        name:'visibleTestCases'
    });

    const {
        fields: hiddenFields,
        append: appendHidden,
        remove: removeHidden
    }= useFieldArray({
        control,
        name: 'hiddenTestCases'
    });

    const submittedData= async(data)=>{
        try{
            data.tags = [data.tags];   // convert string to array
            await axiosClient.post('/problem/create',data);
            navigate('/');
        }
        catch(err)
        {
            console.log(err);
        }
    };

return (
  <div className="min-h-screen bg-base-200 p-8">
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Create New Problem</h1>

      <form className="space-y-8" onSubmit={handleSubmit(submittedData)}>

        {/* BASIC INFO */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="font-bold text-xl mb-4">Basic Information</h2>

            <div className="grid grid-cols-2 gap-6">

              <div>
                <label className="label">Title</label>
                <input{...register("title")} className="input input-bordered w-full"/>
              </div>

              <div>
                <label className="label">Difficulty</label>
                <select{...register("difficulty")} className="select select-bordered w-full">
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>

              <div className="col-span-2">
                <label className="label">Description</label>
                <textarea{...register("description")} className="textarea textarea-bordered w-full h-32"/>
              </div>

              <div>
                <label className="label">Tag</label>
                <select{...register("tags")} className="select select-bordered w-full">
                  <option value="arrays">Array</option>
                  <option value="linkedlist">Linked List</option>
                  <option value="graph">Graph</option>
                  <option value="dp">DP</option>
                </select>
              </div>

            </div>
          </div>
        </div>

        {/* VISIBLE TEST CASES */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="font-bold text-xl mb-4">Visible Test Cases</h2>

            {visibleFields.map((field, index) => (
              <div key={field.id} className="border p-4 rounded-lg mb-4">
                <input {...register(`visibleTestCases.${index}.input`)} placeholder="Input" className="input input-bordered w-full mb-2"/>

                <input {...register(`visibleTestCases.${index}.output`)} placeholder="Output" className="input input-bordered w-full mb-2"/>

                <textarea {...register(`visibleTestCases.${index}.explanation`)} placeholder="Explanation" className="textarea textarea-bordered w-full"/>

                <button type="button" className="btn btn-error mt-2" onClick={() => removeVisible(index)}>Remove</button>
              </div>
            ))}

            <button type="button"className="btn btn-primary" onClick={() =>
                appendVisible({
                  input: "",
                  output: "",
                  explanation: "",
                })
              }>Add Visible Test Case</button>
          </div>
        </div>

        {/* HIDDEN TEST CASES */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="font-bold text-xl mb-4">Hidden Test Cases</h2>

            {hiddenFields.map((field, index) => (
              <div key={field.id} className="border p-4 rounded-lg mb-4">
                <input {...register( `hiddenTestCases.${index}.input`)} placeholder="Input" className="input input-bordered w-full mb-2"/>

                <input {...register(`hiddenTestCases.${index}.output`)} placeholder="Output" className="input input-bordered w-full"/>

                <button type="button" className="btn btn-error mt-2"onClick={() => removeHidden(index)}>Remove</button>
              </div>
            ))}

            <button type="button" className="btn btn-primary"
              onClick={() =>
                appendHidden({
                  input: "",
                  output: "",
                })
              }>Add Hidden Test Case</button>
          </div>
        </div>

        {/* CODE TEMPLATES */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="font-bold text-xl mb-4">Code Templates</h2>

            {["C++", "Java", "JavaScript"].map(
              (lang, index) => (
                <div key={lang} className="mb-6">
                  <h3 className="font-semibold">{lang}</h3>

                  <textarea {...register(`startCode.${index}.initialCode`)} className="textarea textarea-bordered w-full h-40" placeholder="Initial Code"/>

                  <input type="hidden" value={lang} {...register(`startCode.${index}.language`)}/></div>
              )
            )}
          </div>
        </div>

        {/* REFERENCE SOLUTIONS */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="font-bold text-xl mb-4">Reference Solutions</h2>

            {["C++", "Java", "JavaScript"].map(
              (lang, index) => (
                <div key={lang} className="mb-6">
                  <h3 className="font-semibold">{lang}</h3>

                  <textarea {...register(`referenceSolution.${index}.completeCode`)} className="textarea textarea-bordered w-full h-40" placeholder="Reference Solution"/>

                  <input type="hidden" value={lang} {...register(`referenceSolution.${index}.language`)}/>
                </div>
              )
            )}
          </div>
        </div>

        <button className="btn btn-primary w-full">Create Problem</button>
      </form>
    </div>
  </div>
);
}

export default AdminPanel;