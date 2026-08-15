import { useState, useEffect, useRef , useCallback} from 'react'
import NoteItems from './components/NoteItems';
import './App.css'




function App() {
  const [input, setInput] = useState("");
  const [notes, setNotes] = useState([]);
  const isFirstRender = useRef(true);

  function handleAdd() {
    if (!input.trim()) return;

    const notesObject = {
      key: Date.now(),
      text: input

    }
    setNotes([...notes, notesObject]);
    setInput("");
  }

  const handleDelete = useCallback((key) => {
    setNotes((prevNotes)=>{ return prevNotes.filter((note) => { return note.key !== key})})},[])


    useEffect(() => {
      const data = localStorage.getItem("notes");

      if (data) {
        setNotes(JSON.parse(data))
      }


    }, [])

    useEffect(() => {
      if (isFirstRender.current) {
        isFirstRender.current = false;
        return;
      }
      localStorage.setItem("notes", JSON.stringify(notes));

    }, [notes])





    return (
      <>
        <div className="flex justify-center items-center">
          <main>
            <section>
              <input type="text" placeholder="Enter Notes here" value={input} onChange={(e) => { setInput(e.target.value) }}
                className="bg-amber-300 " />
              <button onClick={handleAdd}
                className="bg-amber-800"

              >Add</button>
            </section>
            <section>
              <ul>
                {notes.map((note) => {
                  return <NoteItems key={note.key} note={note} handleDelete = {handleDelete}></NoteItems>

                })}
              </ul>
            </section>

          </main>
        </div>

      </>
    )
  }


export default App
