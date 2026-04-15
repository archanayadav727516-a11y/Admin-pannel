import React, { useState } from 'react';
import "./new.css";
import Sidebar from '../../component/sidebar/Sidebar';
import Navbar from '../../component/navbar/navbar';
import DriveFolderUploadIcon from '@mui/icons-material/DriveFolderUpload';

const New = ({inputs,title}) => {
  const [file,setFile] =useState("");
  console.log(file)
  return (
    <div className='new'>
      <Sidebar />
      <div className='newContainer'>
        <Navbar />
        <div className='top'>
          <h1>{title}</h1>
        </div>
        <div className='bottom'>
          <div className='left'>
            <img src={
              file
              ? URL.createObjectURL(file)
              : "https://m.media-amazon.com/images/I/71f3BmjCwtL._SY625_.jpg "
            } 
            alt='' />
          </div>
          <div className='right'>
            <from>

              <div className='formInput'>
                <label htmlFor='file'>
                  Image<DriveFolderUploadIcon className='icon' />
                </label>
                <input 
                type='file'
                 id='file'
                  onChange={e=>setFile(e.target.files[0])} 
                  style={{ display: "none" }} />
              </div>
             {inputs.map((input)=>(
              <div className='formInput' key={input.id}>
                <label>{input.label}</label>
                <input type={input.type} placeholder={input.placeholder}/>
              </div>
             ))}

              <button>Send</button>
            </from>
          </div>
        </div>
      </div>
    </div>
  )
}
export default New;