import React from 'react';

export default function About(props) {
  // Setting style based on the mode prop
  const getBackgroundColor = () => {
    switch (props.mode) {
      case 'dark':
        return '#333';
      case 'primary':
        return '#0d6efd';
      case 'danger':
        return '#dc3545';
      case 'warning':
        return '#ffc107';
      case 'success':
        return '#198754';
      case 'white':
        return 'white';
      default:
        return 'white';
    }
  };

  const getColor = () => {
    switch (props.mode) {
      case 'dark':
        return 'white';
      case 'primary':
      case 'danger':
      case 'warning':
      case 'success':
        return 'white';
      case 'white':
        return 'black';
      default:
        return 'black';
    }
  };

  const style = {
    color: getColor(),
    backgroundColor: getBackgroundColor(),
  };

  return (
    <div className='container' >
      <h1 className='my-3'>About TextUtils</h1>
      <div className="accordion" id="accordionExample">
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingOne">
            <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne" style={style}>
              Analyze Your Text
            </button>
          </h2>
          <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
            <div className="accordion-body" style={style}>
              <strong>TextUtils helps you analyze your text quickly and efficiently.</strong> Whether you need to count words, characters, or simply need some quick statistics, TextUtils has you covered. Our easy-to-use interface ensures you get the information you need with just a few clicks.
            </div>
          </div>
        </div>
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingTwo">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo" style={style}>
              Free to Use
            </button>
          </h2>
          <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
            <div className="accordion-body" style={style}>
              <strong>TextUtils is a free character counter tool that provides instant statistics for a given text.</strong> It reports the number of words and characters, making it suitable for writing text with word or character limits, such as essays, blog posts, or tweets.
            </div>
          </div>
        </div>
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingThree">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree" style={style}>
              Browser Compatible
            </button>
          </h2>
          <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
            <div className="accordion-body" style={style}>
              <strong>This word counter software works in any web browser such as Chrome, Firefox, Safari, Opera.</strong> It suits to count characters in various formats including documents, essays, blogs, Excel sheets, and PDF files.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
