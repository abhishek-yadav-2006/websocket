import { useEffect, useRef, useState } from "react";

export function ChatBox() {
  const [messages, setMessages] = useState(["hi"]);
  const wsRef = useRef();
  const inputRef = useRef(null);

  useEffect(() => {
    //@ts-ignore
    
    const ws = new WebSocket("ws://localhost:8080")
    ws.onmessage = (event) => {
      setMessages((m) => [...m, event.data]);
    };
     ws.onopen = ()=>{
      ws.send(JSON.stringify({
        type: "join",
        payload: {
          roomId: "red"
        }
      }))
     }
    wsRef.current = ws;
  }, []);

  return (
    <div className="h-screen flex items-center justify-center bg-gray-400">
      <div className="bg-white p-6 rounded-md shadow-md w-96 h-[90vh] flex flex-col justify-between">
       
        <div className="flex-1 overflow-y-auto space-y-2">
          {messages.map((message, index) => (
            <div
              key={index}
              className="bg-gray-200 text-black p-2 rounded max-w-full"
            >
              {message}
            </div>
          ))}
        </div>

  
        <div className="flex gap-2 mt-4">
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a message..."
            className="flex-1 p-2 border border-gray-300 rounded"
          />
          <button
            onClick={() => {
                //@ts-ignore
              const message = inputRef.current?.value;
              console.log(message)
              wsRef.current.send(
                JSON.stringify({
                  type: "chat",
                  payload: { message: message },
                })
              );
              inputRef.current.value = "";
            }}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
