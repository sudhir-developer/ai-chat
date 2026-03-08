"use client";
import { useState,useEffect } from "react";
import { IoSend } from "react-icons/io5";
import Markdown from "react-markdown";
export default function HomeClient() {
    const [message,setMessage] = useState("");
    const [chat,setChat] = useState<{ role: string; text: string }[]>([]);
    const [loading, setLoading] = useState(false);
    const sendMessage = async () => {
        if (!message.trim()) return;
        const userMsg = { role: "user", text: message };
        setMessage("");
        setLoading(true);
        setChat((prev) => [...prev, userMsg]);
        const res = await fetch("/api/chat",{
          method:"POST",
          headers:{
            "Content-Type":"application/json"
          },
          body:JSON.stringify({message})
        });
        const data = await res.json();
            setChat((prev) => [
                ...prev,
                { role: "ai", text: data.reply }
            ]);
        
        setLoading(false);
        
      };

      useEffect(() => {
        const savedChat = localStorage.getItem("chatHistory");
        if (savedChat) {
          setChat(JSON.parse(savedChat));
        }
      }, [])

      useEffect(() => {
        localStorage.setItem("chatHistory", JSON.stringify(chat));
      }, [chat]);

      
      

  return (
    <div className="chatBox">
<div className="grid grid-cols-1 md:grid-cols-[25%_75%] min-h-screen">
  <div className="bg-gray-100 p-6">
   <p className="logo animated-text">Sudhir Kumar Patel</p>
   <p className="designation">Front End Engineer</p>
  </div>

  <div className="p-6">
    <h1 className="text-xl font-bold mb-4">Chat with AI</h1>
      {chat.map((msg, i) => (
          <div key={i} className={`p-3 rounded-lg  w-fit mb-3 ${
            msg.role === "user"
              ? "bg-gray-100 ml-auto"
              : "bg-white"
          }`}>
           <Markdown
                components={{
                    code({ inline, children }: any) {
                    return inline ? (
                        <code className="bg-gray-200 px-1 rounded">
                        {children}
                        </code>
                    ) : (
                        <code className="block bg-gray-900 text-green-300 p-4 my-3 rounded-lg overflow-x-auto">
                        {children}
                        </code>
                    );
                    }
                }}
                >
                {msg.text}
                </Markdown>
          </div>
      ))}
       
       {loading && (
        <div className="bg-white p-3 flex gap-2 items-center rounded-lg w-fit mb-2 text-blue-700">
            AI is thinking <span className="animate-bounce">.</span>
            <span className="animate-bounce [animation-delay:0.2s]">.</span>
            <span className="animate-bounce [animation-delay:0.4s]">.</span>
        </div>
        )}
      <div className="text-right button_box">
      <input value={message}  onKeyDown={(e) => {
        if (e.key === "Enter") {
          sendMessage();
        }
      }}
      onChange={(e)=>setMessage(e.target.value)} placeholder="Ask something..."
      className="bg-gray-100 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-100 mb-3 mt-3" />
      <button onClick={sendMessage} disabled={!message}
       className="bg-green-500 font-bold flex gap-2 items-center text-white px-4 py-2 rounded-lg hover:bg-green-600 cursor-pointer disabled:bg-gray-400"> Send <IoSend/> </button>
      </div>
  </div>
</div>
</div>
  );
}