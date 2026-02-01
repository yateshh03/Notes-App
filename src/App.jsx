import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");

  const [task, setTask] = useState([]);

  function submitHandler(e) {
    e.preventDefault();

    const copyTask = [...task];
    copyTask.push({ title, detail });
    setTask(copyTask);

    setTitle("");
    setDetail("");
  }

  const deleteNote = (idx) => {
    const copyTask = [...task]

    copyTask.splice(idx, 1)

    setTask(copyTask)
  }

  return (
    <div className="h-screen w-full bg-black ">
      <div className=" lg:flex h-full w-full  gap-4 ">
        <form
          className=" lg:w-1/2  p-4 flex flex-col gap-4 text-white"
          onSubmit={(e) => {
            submitHandler(e);
          }}
        >
          <h1 className="text-white text-4xl font-medium">Add Notes</h1>
          <input
            type="text"
            placeholder="Enter Title"
            className="border-2 lg:w-[80%] border-white placeholder-gray-400 rounded-xl px-3 py-2 h-16"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
          />
          <textarea
            placeholder="Enter details"
            className="border-2 lg:w-[80%] border-white placeholder-gray-400 rounded-xl px-3 h-32 py-2 "
            value={detail}
            onChange={(e) => {
              setDetail(e.target.value);
            }}
          >
            Enter Title
          </textarea>
          <button className="border-2 px-3 lg:w-[80%] py-2 rounded-2xl active:scale-95 bg-blue-600 text-white">
            Make Note
          </button>
        </form>

        <div className="text-white lg:w-1/2 h-full lg:border-l-4 p-4 border-b-blue-950 flex flex-col">
          <h1 className="text-white font-bold text-3xl">Notes Cards</h1>

          <div className=" mt-4 flex flex-wrap gap-8 overflow-y-auto p-2">
            {task.map(function (elem, idx) {
              return (
                <div
                  key={idx}
                  className="h-60 w-48 flex flex-col justify-between py-4 bg-[url(https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png)] bg-cover bg-center rounded-2xl text-black p-3"
                >
                  <div>
                    <h3 className="font-bold text-2xl mt-7 ">{elem.title}</h3>
                    <h4 className="text-gray-700 mt-2">{elem.detail}</h4>
                  </div>
                  <button
                    onClick={(idx) => {
                      deleteNote(idx)
                    }}
                    className=" rounded-full cursor-pointer py-1 bg-red-500 font-bold text-white active:scale-95"
                  >
                    Delete
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
