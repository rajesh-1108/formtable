import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Form from './components/form'
import Table from './components/Table'

function App() {
  const initialform ={
    name:"",
    email:""
  };
  const [formdata,setformdata]=useState(initialform);
  const [tableData,settabledata]=useState([]);
  const[edit,editindex]=useState(null);
  const handleformdata=(k,val)=>{
    
   
    setformdata({
      ...formdata,
      [k]:val,
      

    });
     //console.log({k,val});
     //console.log(formdata);
  };
  const handledelete=(index)=>{

    tableData.splice(index,1);
    settabledata([...tableData]);
  };
  const handlesubmit = (e)=>{
   e.preventDefault();
   if(edit==null){
     settabledata(
      [...tableData,formdata]

    );
    setformdata(initialform);

   }
   else{
    tableData[edit]=formdata;
    setformdata(initialform);
    settabledata(tableData);
    editindex(null);
   }

   
    //console.log("formdata",{formdata,tableData});

  };
 const handleedit= (index)=>{
  const clicked = tableData[index];

  setformdata(clicked);
  editindex(index);

 }

  return (
    
    <div className='p-6  mx-auto max-w-2xl'>
        <Form handleformdata={handleformdata} handlesubmit={handlesubmit} formdata={formdata} edit={edit}/>
         <Table tableData={tableData} handleedit={handleedit} handledelete={handledelete}/>
     </div>
          
           

     
    
  );
}

export default App
