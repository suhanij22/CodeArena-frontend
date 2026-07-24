import { useForm } from "react-hook-form";
import { Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import axiosClient from "../utils/axiosClient";

function ChatAI({problem}) {
    const [messages,setMessages]= useState([
        {role:'model', parts:[{text:'Hi, How are you?'}]},
        {role:'user', parts:[{text:'I am good'}]}
    ]);
  const { register,reset, handleSubmit } = useForm();
    const messageEndRef= useRef();

    useEffect(()=>{
        messageEndRef.current?.scrollIntoView({behavior: "smooth"});
    },[messages]);

  const onSubmit = async(data) => {
    const newMessages = [
    ...messages,
    { role: "user", parts: [{ text: data.message }] }
  ];
  setMessages(newMessages);
    reset();
    
    try{
        const response= await axiosClient.post("/ai/chat",{
            messages:newMessages ,
            title:problem.title,
            description: problem.description,
            testcases:problem.visibleTestCases,
            startCode: problem.startCode
        });
        setMessages(prev=>[...prev,{
            role:'model',
            parts:[{text:response.data.message}]
        }]);
    }
    catch(err)
    {
        console.error("api error:",err);
        setMessages(prev=>[...prev,{
            role:'model',
            parts:[{text:'Sorry,I encountered an error'}]
        }]);
    }
  };

  return (
    <>
    <div className="flex flex-col h-[80vh]">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg,index)=>(
                <div key={index} className={`chat ${msg.role==='user'?"chat-end":"chat-start"}`}>
                    <div className="chat-bubble bg-base-200 text-base-content">
                        {msg.parts[0].text}
                    </div>
                </div>
            ))}
        <div ref={messageEndRef}/>
        </div>
    

      <form onSubmit={handleSubmit(onSubmit)} className="p-4 border-t bg-base-100">
        <div className="flex items-center">
        <input
          {...register("message", { required: true, minLength: 2 })}
          className="input input-bordered flex-1"
          placeholder="Type your message..."
        />

        <button type="submit" className="btn btn-primary btn-square">
          <Send size={20} />
        </button>
        </div>
      </form>
    </div>
    </>
  );
}

export default ChatAI;