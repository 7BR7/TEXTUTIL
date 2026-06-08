import React,{useState} from 'react'
export default function TextForm(props) {
    const [text,newtext]=useState("");
    const handlechange=(e)=>{
        newtext(e.target.value);
    }
  return (
  <>
    <div className="mb-3">
        <h3>Enter the text to analyze:</h3>
        <label for="exampleFormControlTextarea1" className="form-label"></label>
        <textarea className="form-control" style={props.mode==='dark'?{backgroundColor:'#383868',color:'white'}:{backgroundColor:'white',color:'#1a1a4e'}} onChange={handlechange} value={text} id="exampleFormControlTextarea1" rows="8"></textarea>
        <div className="my-3 d-flex gap-2 flex-wrap">
            <button type="button" onClick={() => {newtext(text.toUpperCase());props.showAlert("success","Uppercase is clicked");}} className="btn btn-primary"> Convert to Uppercase </button>
            <button  type="button"  onClick={() => {newtext(text.toLowerCase());props.showAlert("success","Lowercase is clicked");}} className="btn btn-primary"> Convert to Lowercase </button>
            <button type="button" onClick={() => {newtext("");props.showAlert("success","Text is cleared");}} className="btn btn-primary">Clear Text</button>
            <button type="button" onClick={() => {navigator.clipboard.writeText(text);props.showAlert("success","Text is copied");}}  className="btn btn-primary">Copy Text</button>
            <button type="button" onClick={()=>{newtext(text.split(/\s+/).join(" "));props.showAlert("success","Extra Space is removed");}}  className="btn btn-primary">Remove Extra Spaces</button>
        </div>
        <div className="my-5">
            <h3>Preview<h4><i>{text.length} characters and {text.length===0?0:text.split(/\s+/).length} words</i></h4></h3>
            <p>{text}</p>
        </div>
    </div>
  </>
  )
}
