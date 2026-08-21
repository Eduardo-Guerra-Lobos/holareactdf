import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { useState } from 'react';

//Functional Component
function App() {
  const [nombre, setnombre] = useState("");
  const handleSaludo = ()=>{
    //setnombre("Edu");
  };
  //let h1 = document.createElement(´h1´);
  //h1.innerTest = "Hola mundo";
  //return h1;
  return <Box 
      className='text-center'
      component="form"
      noValidate
      autoComplete="off"
        >
          <div> 
            <h1>Hola mundo {nombre}</h1>
        </div>
        <div className='mt-3'>
          <TextField variant="standard" value={nombre} onChange={(e)=>setnombre(e.target.value)} />
        </div>
        <div className='mt-3 pt-2'>
          <Button onClick={handleSaludo} variant="contained">Saludame</Button>
        </div>
        </Box>
   
}

export default App
