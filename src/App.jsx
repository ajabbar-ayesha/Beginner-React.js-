import React from "react";
import Message from "./Message";
import Header from "./Header";
import Footer from "./Footer";
import Greeding from "./Greeding";
import Counter from "./Counter";
import ToggleText from "./ToggleText";
import InputField from "./InputField";
import FruitList from "./FruitList";
import InputButton from "./InputButton"
import Form from "./Form"


function App(){
   return(
    <div>
      <Message />
      <Header />
      <Greeding name="Tasbiha"/>
      <Counter />
      <ToggleText />
       <FruitList/>
      <InputButton/>
      <Form/>
      <InputField />
      <Footer />
     
    </div>
   );
}


export default App;
