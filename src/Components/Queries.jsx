import React, { useState, useEffect } from "react";
import "./Queries.css";

const Queries = () => {
  const [input, setInput] = useState("");
  const [list, setList] = useState([]);
  const [error, setError] = useState(false);

  const [editIndex, setEditIndex] = useState(null); 
  const [input1, setInput1] = useState("");         

  useEffect(() => {
    const storedList = JSON.parse(localStorage.getItem("queries")) || [];
    setList(storedList);
  }, []);

  useEffect(() => {
    localStorage.setItem("queries", JSON.stringify(list));
  }, [list]);

  return (
    <>
      <h1 className="query">Drop your comments
         below</h1>

      <div className="mainquery">

        <div className="input">
          <input
            type="text"
            placeholder="Drop comment"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button
            className="inputbtn"
            onClick={() => {
              if (input.trim() !== "") {
                setList([...list, input]);
                setInput("");
                setError(false);
              } else {
                setError(true);
              }
            }}
          >
            Send
          </button>

          {error && <p style={{ color: "red" }}>Enter query</p>}
        </div>

        {list.map((q, i) => (
          <div className="output" key={i}>

            {editIndex === i ? (
              <input
                className="query-output"
                value={input1}
                onChange={(e) => setInput1(e.target.value)}
              />
            ) : (
              <p className="query-output">{q}</p>
            )}

            <button
              onClick={() => {
                const newList = list.filter((_, index) => index !== i);
                setList(newList);
                if (editIndex === i) setEditIndex(null);
              }}
            >
              Delete
            </button>

            <button
              onClick={() => {
                setEditIndex(i);
                setInput1(list[i]);
              }}
            >
              Edit
            </button>

            {editIndex === i && (
              <button
                onClick={() => {
                  if (input1.trim() !== "") {
                    const newList = [...list];
                    newList[editIndex] = input1;
                    setList(newList);
                    setEditIndex(null);
                    setInput1("");
                  }
                }}
              >
                Save
              </button>
            )}
          </div>
        ))}

      </div>
    </>
  );
};

export default Queries;
