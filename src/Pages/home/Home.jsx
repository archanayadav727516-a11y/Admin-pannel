import React from 'react'
import './home.css';
import Sidebar from '../../component/sidebar/Sidebar';
import Navbar from '../../component/navbar/navbar';
import Widget from '../../component/widget/Widget';
import Featured from '../../component/featured/Featured';
import Chart from '../../component/chart/Chart';
import Table from '../../component/table/Table';

const Home = () => {
  return (
    <div className='home'>
      <Sidebar />
      <div className='homeContainer'>
        <Navbar />
        <div className='widgets'>
          <Widget type="user" />
          <Widget type="order" />
          <Widget type="erarning" />
          <Widget type="blance" />
        </div>
        <div className='charts'>
          <Featured />
          <Chart title="Last 6 months(Revenue)" />
        </div>
        <div className='singleContainer'>
          <div className='singleTitle'>Latest Transactions</div>
          <Table />
        </div>
      </div>
    </div>
  ); 
};
export default Home;
