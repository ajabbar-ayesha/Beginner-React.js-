import React, { useState } from "react";

function ToggleText() {
  const [isVisible, setIsVisible] = useState(true);
  const toggle = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div>
      <button onClick={toggle}>
        {isVisible ? "Hide Text" : "Show Text"}
      </button>
      
      {isVisible && (
        <p>This is the paragraph. You can toggle me!</p>
      )}
    </div>
  );
}

export default ToggleText;
