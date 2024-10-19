import React, { useState } from 'react';
import styles from './../styles/binary.module.css';

export const Binary = () => {
    const [inputValue, setInputValue] = useState("");
    const [conversionSteps, setConversionSteps] = useState([]);
    const [decimalOutput, setDecimalOutput] = useState(null);
    const [errorMessage, setErrorMessage] = useState("");
    const [showSteps, setShowSteps] = useState(true);  // Toggle step_cont visibility
    const [showValues, setShowValues] = useState(true); // Toggle stepvalue visibility
    const [selectedBase, setSelectedBase] = useState("0b");  // To handle the dropdown

    const handleInputChange = (e) => {
        const input = e.target.value;
        setInputValue(input);
    };

    const handleBaseChange = (e) => {
        setSelectedBase(e.target.value);
        // Clear the input and results whenever the base is changed
        setInputValue("");
        setDecimalOutput(null);
        setConversionSteps([]);
        setErrorMessage("");
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            convertToDecimal();
        }
    };

    const getBase = () => {
        switch (selectedBase) {
            case '0b':
                return 2;
            case '0o':
                return 8;
            case '0x':
                return 16;
            default:
                return 10;
        }
    };

    const convertToDecimal = () => {
        const base = getBase();  // Get the base from the selected dropdown

        // Use the selected base without needing the user to input the prefix
        const numStr = inputValue;

        // Check if the input is valid based on the selected base
        const validRegex = base === 2 ? /^[01]+$/ : base === 8 ? /^[0-7]+$/ : /^[0-9a-fA-F]+$/;
        if (!validRegex.test(numStr)) {
            setErrorMessage(`Input valid digits for the ${base}-based system.`);
            return;
        }

        let decimal = 0;
        let steps = [];

        // Loop to calculate the decimal equivalent based on the selected base
        for (let i = 0; i < numStr.length; i++) {
            const digit = parseInt(numStr[numStr.length - 1 - i], base);
            const value = digit * Math.pow(base, i);
            steps.push({ bit: numStr[numStr.length - 1 - i], power: i, value });
            decimal += value;
        }

        setDecimalOutput(decimal);
        setConversionSteps(steps);
        setErrorMessage("");
    };

    const base = getBase();  // Get the base before rendering

    return (
        <div className={styles.binary_main_container}>
            <h2>Converter  <br></br> ({selectedBase} to Integer Value)</h2>
            
            {/* Dropdown for selecting base */}
            <select value={selectedBase} onChange={handleBaseChange}>
                <option value="0b">Binary (Base 2)</option>
                <option value="0o">Octal (Base 8)</option>
                <option value="0x">Hexadecimal (Base 16)</option>
            </select>

            <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown} // Check for Enter key
                placeholder={`Enter the number`}
            />
           <div className={styles.controls}>
               <button onClick={convertToDecimal}>Convert</button>
               <button onClick={() => setShowSteps(!showSteps)}>{showSteps ? "Hide Steps" : "Show Steps"}</button>
               <button onClick={() => setShowValues(!showValues)}>{showValues ? "Hide Values" : "Show Values"}</button>
           </div>

            {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}

            {decimalOutput !== null && (
                <div className={styles.result_container}>
                    <h3>Integer Value: <a>{decimalOutput}</a></h3>

                    {/* Step-by-step conversion */}
                    {showSteps && (
                        <div className={styles.steps_Main_container}>
                            <h4>Conversion Steps:</h4>
                            <div className={styles.step_cont}>
                                {conversionSteps.map((step, index) => (
                                    <div key={index} className={styles.step_holder}>
                                        (<a className={styles.bit}>{step.bit}</a> x
                                        <span className={styles.power_hold}>
                                            <a className={styles.baseValue}>{base}</a>
                                            <a className={styles.power}>{step.power}</a>
                                        </span> = <a className={styles.value}>{step.value}</a>)
                                        {index < conversionSteps.length - 1 && <p>+</p>}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Display final values */}
                    {showValues && (
                        <div className={styles.stepvalue}>
                            <h4>Step Values:</h4> 
                            {conversionSteps.map((step, index) => (
                                <div key={index} className={styles.step_holderx}>
                                    <a className={styles.value}>{step.value}</a>
                                    {index < conversionSteps.length - 1 && <p>+</p>}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}



{/* <h6>Srinivash</h6> */}

        </div>
    );
};
