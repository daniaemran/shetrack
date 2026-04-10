import React from 'react';   
import Cardblog from './Cardblog';
import { useState } from 'react';
import "./Blognav.css"
import Skincare from './skincare';
import Mentalhealth from './Mentalhealth';
import Mensturalhealth from './Mensturalhealth';

const Blognav = () => { 
    const [skin,setSkin]=useState(false)
    const[mental,setMental]=useState(false)
    const [menstural,setMenstural]=useState(false)
    return (
       <>
        <nav className='Blognav'>
          <ul>
            <li>
              <a href="#" onClick={()=>{
                setSkin(true)
                setMental(false)
                setMenstural(false)
              }}>Skincare</a>
            </li>

            <li>
              <a href="#" onClick={()=>{
                setMental(true)
                setSkin(false)
                setMenstural(false)
              }}>Mental Health</a>
            </li>

            <li>
              <a href="#" onClick={()=>{
                setMenstural(true)
                setMental(false)
                setSkin(false)
              }}>Menstrual Health</a>
            </li>
          </ul>
        </nav>

        {
            skin && <Skincare/>
        }
        {
            mental && <Mentalhealth/>
        }
        {
            menstural && <Mensturalhealth/>
        }
       </>
    )
}

export default Blognav;
