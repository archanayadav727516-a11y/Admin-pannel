import React from 'react'
import './datatable.css'
import { userColumns, userRows } from "../../datatablecourse";
import { Link } from "react-router-dom"
import { DataGrid,} from '@mui/x-data-grid';
import { renderCell } from '@testing-library/react';


const Datatable = () => {
 const actionColumn = [
  {
    field: "action",
    headerName: "Action",
    width: 200,
    renderCell: () => (
      <div className="cellAction">
         <Link to="/'users/test'" style={{ textDecoration: "none" }}>
</Link>
        <div className="viewButton">View </div>
        <div className="deleteButton">Delete</div>
      </div>
    ),
  },
];
  return (
    <div className='datatable'>
      <div className='datatableTitle'>
        Add New User 
        <Link to="/users/new" style={{textDecoration: "none"}} className='link'>
        Add New
        </Link>
      </div>
      <DataGrid 
      className='datagrid'
        rows={userRows}
        columns={userColumns.concat(actionColumn)}
       pageSize={5}
       rowPerPageOption={[5]}
        checkboxSelection />
       </div> 
  )
  
}

export default Datatable;

  