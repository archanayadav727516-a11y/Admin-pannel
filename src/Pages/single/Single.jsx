import React from 'react'
import './single.css';
// import './list.css';
import Navbar from '../../component/navbar/navbar'
import Sidebar from '../../component/sidebar/Sidebar'

import Chart from '../../component/chart/Chart';
import List from '../../component/table/Table';

const Single = () => {
  return (

    <div className='single'>
      <Sidebar />
      <div className='singleContainer'>
        <Navbar />
        <div className='top'>
          
          <div className='left'>
            {/* <div className='editButton'>Edit</div> */}
            <h1 className='title'>Information</h1>
            <div className='item'>
              <img src="data:image/jpeg;base64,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"
                className='itemImg'
              />
              <div className='details'>
                <hi classNameitemTitle>Jane Doe</hi>
                <div className='detailItem'>
                  <span className='itemKey'>Email:</span>
                  <span className='itemValue'>Janede@gmail.com</span>
                </div>
                <div className='detailItem'>
                  <span className='itemKey'>Phone:</span>
                  <span className='itemValue'>+1 231345 67 89</span>
                </div>
                <div className='detailItem'>
                  <span className='itemKey'>Address:</span>
                  <span className='itemValue'>Elton St. 234 Garden Yd. NewYork</span>
                </div>
                <div className='detailItem'>
                  <span className='itemKey'>Country:</span>
                  <span className='itemValue'>USA</span>
                </div>
              </div>
            </div>
          </div>
          <div className='right'>
            <Chart aspect={3 / 1} title="User Spending (last Months)" />
          </div>
        </div>
        <div className='bottom'>
          <div className='title'>Last Transaction</div>
          <List />
        </div>
      </div>

    </div>

  )
}
export default Single;