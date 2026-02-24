import React, { useState } from 'react';

export default function TextForm(props) {
    const [text, setText] = useState("");

    const handleOnChange = (event) => {
        setText(event.target.value);
    }

    const handleUpClick = () => {
        setText(text.toUpperCase());
        props.showAlert("Text Converted Successfully", "success");
    }

    const handleLowClick = () => {
        setText(text.toLowerCase());
        props.showAlert("Text Converted Successfully", "success");
    }

    const handleClearClick = () => {
        setText("");
        props.showAlert("Text Cleared Successfully", "success");
    }

    const handleClearSpaceClick = () => {
        setText(text.replace(/\s+/g, ' ').trim());
        props.showAlert("Extra Spaces Removed Successfully", "success");
    }

    const handleCopyClick = () => {
        navigator.clipboard.writeText(text);
        props.showAlert("Text Copied to Clipboard", "success");
    }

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

    const getButtonClass = () => {
        switch (props.mode) {
            case 'dark':
                return 'btn-dark';
            case 'primary':
                return 'btn-primary';
            case 'danger':
                return 'btn-danger';
            case 'warning':
                return 'btn-warning';
            case 'success':
                return 'btn-success';
            case 'white':
                return 'btn-light';
            default:
                return 'btn-primary';
        }
    };

    return (
        <>
            <div className='container my-2' style={{ color: getColor() }}>
                <div className="mb-3">
                    <h1 className='my-3'>Enter Your Text</h1>
                    <textarea
                        value={text}
                        className='form-control'
                        onChange={handleOnChange}
                        rows="4"
                        style={{
                            backgroundColor: getBackgroundColor(),
                            color: getColor()
                        }}
                    ></textarea>
                </div>
                <button disabled={text.length === 0} onClick={handleUpClick} className={`btn ${getButtonClass()} my-3 mx-2`}>Upper Text</button>
                <button disabled={text.length === 0} onClick={handleLowClick} className={`btn ${getButtonClass()} my-3 mx-2`}>Lower Text</button>
                <button disabled={text.length === 0} onClick={handleClearClick} className={`btn ${getButtonClass()} my-3 mx-2`}>Clear Text</button>
                <button disabled={text.length === 0} onClick={handleClearSpaceClick} className={`btn ${getButtonClass()} my-3 mx-2`}>Clear Spaces</button>
                <button disabled={text.length === 0} onClick={handleCopyClick} className={`btn ${getButtonClass()} my-3 mx-2`}>Copy Text</button>
            </div>
            <div className="container my-1" style={{ color: getColor() }}>
                <h1>Your Text Summary</h1>
                <p>{text.split(/\s+/).filter((word) => word.length > 0).length} Words & {text.length} Characters</p>
                <p>{0.008 * text.split(/\s+/).filter((word) => word.length > 0).length} Minutes Read</p>
                <h3>Preview</h3>
                <p>{text.length > 0 ? text : "Enter your text to preview it here"}</p>
            </div>
        </>
    );
}
