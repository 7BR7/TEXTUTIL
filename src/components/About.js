
export default function About(props) {
    const mystyle = {
    backgroundColor: props.mode === 'dark' ? '#383868' : 'white',
    color: props.mode === 'dark' ? 'white' : '#1a1a4e'
  };
  const mstyle = {
    backgroundColor: props.mode === 'dark' ? '#353b70' : 'white',
    color: props.mode === 'dark' ? 'white' : '#1a1a4e'
  };
  return (
    <>
        <h3>About</h3>
        <div className="accordion" id="accordionExample">
            <div className="accordion-item">
                <h2 className="accordion-header">
                <button style={mystyle} className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                    Analyze Your Text
                </button>
                </h2>
                <div style={mstyle} id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                    <div   className="accordion-body">
                        <strong>Analyze Your Text</strong> TextUtils provides powerful text analysis features that help users understand and improve their content. You can count words, characters, sentences, and estimate reading time instantly.
                    </div>
                </div>
            </div>
            <div className="accordion-item">
                <h2 className="accordion-header">
                <button style={mystyle} className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                    Text Modification Tools
                </button>
                </h2>
                <div style={mstyle} id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                    <div  className="accordion-body">
                    <strong>Modify Text Easily</strong> With TextUtils, you can convert text to uppercase or lowercase, remove extra spaces, and copy the processed text with a single click. These tools make text editing faster and more efficient.
                    </div>
                </div>
            </div>
            <div className="accordion-item">
                <h2 className="accordion-header">
                <button style={mystyle} className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                    Fast, Secure & User-Friendly
                </button>
                </h2>
                <div style={mstyle} id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                    <div  className="accordion-body">
                    <strong>Fast and User-Friendly</strong> TextUtils is designed with a clean and responsive interface, ensuring a smooth experience on both desktop and mobile devices. All text processing is performed instantly in your browser, keeping your data private and secure.
                    </div>
                </div>
            </div>
    </div>
    </>
  );
}
