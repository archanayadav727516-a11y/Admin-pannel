import React from 'react'
import "./featured.css"
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { CircularProgressbar } from 'react-circular-progressbar';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';




function Featured() {
    return (
        <div className='Featured'>
            <div className='top'>
                <h1 className='title'>Total Revenue</h1>
                <MoreVertIcon fontSize='small' />
            </div>
            <div className='bottom'>
                <div className='featureChart'>


                    <CircularProgressbar
                        value={70}
                        text="70%"
                        strokeWidth={5}
                        styles={{
                            path: { stroke: "green" },
                            text: { fill: "black", fontSize: "16px" },
                            trail: { stroke: "#d6d6d6" },
                        }}
                    />
                </div>
                <p className='title'>Total sales made today</p>
                <p className='amount'>$420</p>
                <p className='desc'>
                    Previous transactions.Last payment may not be included.
                </p>
                <div className='summary'>
                    <div className='item'>
                        <div className='itemTitle'>Target</div>
                        <div className='itemResult negative'>
                            <KeyboardArrowDownIcon fontSize='small' />
                            <div className='resultAmount'>$12.4k</div>
                        </div>
                    </div>
                    <div className='item'>
                        <div className='itemTitle'>Last Week</div>
                        <div className='itemResult positive'>
                            <KeyboardArrowUpIcon fontSize='small' />
                            <div className='resultAmount'>$12.4k</div>
                        </div>
                    </div>
                    <div className='item'>
                        <div className='itemTitle'>Last month</div>
                        <div className='itemResult positive'>
                            <KeyboardArrowUpIcon fontSize='small' />
                            <div className='resultAmount'>$12.4k</div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Featured