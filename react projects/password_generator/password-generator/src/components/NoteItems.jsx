import {memo} from "react";
function NoteItems({note , handleDelete}){

  console.log("Rendering",note.text)
  
  return <><span><li>{note.text}</li></span><button onClick= {() => handleDelete(note.key)}>Delete</button></>
}

export default memo(NoteItems);