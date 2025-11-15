import { useState } from "react";
import "./Calculator.css";

const Calculator = () => {
  const [value, setValue] = useState("");

  const appendNNumber = (e) => {
    setValue(value + e.target.value);
  };

  const deleteNumber = () => {
    setValue(value.slice(0, -1));
  };

  const clearDisplay = () => {
    setValue("");
  };

  const calculatedValue = () => {
    setValue(eval(value));
  };

  return (
    <div className="container">
      <div className="calculator">
        <form action="">
          <div className="display">
            <input type="text" value={value} />
          </div>
          <div>
            <input type="button" value="AC" onClick={clearDisplay} />
            <input type="button" value="DE" onClick={deleteNumber} />
            <input type="button" value="." onClick={appendNNumber} />
            <input type="button" value="/" onClick={appendNNumber} />
          </div>
          <div>
            <input type="button" value="7" onClick={appendNNumber} />
            <input type="button" value="8" onClick={appendNNumber} />
            <input type="button" value="9" onClick={appendNNumber} />
            <input type="button" value="*" onClick={appendNNumber} />
          </div>
          <div>
            <input type="button" value="4" onClick={appendNNumber} />
            <input type="button" value="5" onClick={appendNNumber} />
            <input type="button" value="6" onClick={appendNNumber} />
            <input type="button" value="+" onClick={appendNNumber} />
          </div>
          <div>
            <input type="button" value="1" onClick={appendNNumber} />
            <input type="button" value="2" onClick={appendNNumber} />
            <input type="button" value="3" onClick={appendNNumber} />
            <input type="button" value="-" onClick={appendNNumber} />
          </div>
          <div>
            <input type="button" value="00" onClick={appendNNumber} />
            <input type="button" value="0" onClick={appendNNumber} />
            <input
              type="button"
              value="="
              className="equal"
              onClick={calculatedValue}
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default Calculator;
