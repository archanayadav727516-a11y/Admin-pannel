
import "./list.css"
import React from 'react'
// import './single.css';
// import './list.css';
import Navbar from '../../component/navbar/navbar'
import Sidebar from '../../component/sidebar/Sidebar'
import Datatable from '../../component/datatable/Datatable'

const List = () => {
  return ( 

    <div className='list'>
      <Sidebar/>
      <div className='listContainer'>
        <Navbar/>
        <Datatable/>
        
      </div>
    </div>
    
  )
}
export default List;
