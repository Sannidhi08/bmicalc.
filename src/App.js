import React,{useState} from 'react';
function App(){
  const [weight,setWeight]=useState('');
  const [height,setHeight]=useState('');
  const [bmi,setBmi]=useState(null);
  const calculateBmi=()=>{
    if (weight&&height){
      const heightInMeters=height/100;
      const bmiValue=(weight/(heightInMeters**2)).toFixed(2);
      setBmi(bmiValue);
    }
  };
  return(
    <div className="App">
      <h1>BMI CALCULATOR APP</h1>
      <input
      type="number"
      placeholder="Weight(kg)"
      value={weight}
      onChange={e=>setWeight(e.target.value)}
      />
      <input
      type="number"
      placeholder="Height(kg)"
      value={height}
      onChange={e=>setHeight(e.target.value)}
      />
      <button onClick={calculateBmi}>calculate bmi</button>
      {bmi && <p>your bmi value is: {bmi}</p>}
    </div>
  );
}
export default App;