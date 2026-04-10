import React, { useState } from "react";
import Addskinblog from "./Addskinblog";
import Addmensturalblog from "./Addmensturalblog";
import Addmentalblog from "./Addmentalblog";

const Addblognav = () => {
    const [skin, setSkin] = useState(false)
    const [mental, setMental] = useState(false)
    const [menstural, setMenstural] = useState(false)

    return (
        <>
            <nav className='Blognav'>
                <ul>
                    <li>
                        <a href="#" onClick={() => {
                            setSkin(true)
                            setMental(false)
                            setMenstural(false)
                        }}>Skincare</a>
                    </li>
                    <li>
                        <a href="#" onClick={() => {
                            setMental(true)
                            setSkin(false)
                            setMenstural(false)
                        }}>Mental Health</a>
                    </li>
                    <li>
                        <a href="#" onClick={() => {
                            setMenstural(true)
                            setMental(false)
                            setSkin(false)
                        }}>Menstrual Health</a>
                    </li>
                </ul>
            </nav>

            {
            skin && <Addskinblog />
            }
            {
            mental && <Addmentalblog />
            }
            {
            menstural && <Addmensturalblog />
            }
        </>
    )
}

export default Addblognav
