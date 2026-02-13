import React, { useState } from 'react'

const BgChanger = () => {
    const [color, setColor] = useState();
    return (
        <div>
            <>
                <div className=" w-full h-screen" style={{ backgroundColor: color }}>
                    <div className="fixed flex flex-wrap rounded-2xl p-4 bottom-12 inset-x-0 justify-center">
                        <div className="flex flex-wrap justify-center gap-4 shadow bg-amber-50 px-2 py-3 rounded-2xl text-white">
                            <button
                                onClick={() => { setColor("red") }}
                                className='outline-none px-4 rounded-2xl shadow-2xl text-2xl cursor-pointer '
                                style={{ backgroundColor: "red" }}
                            >Red</button>
                            <button
                                onClick={() => { setColor("green") }}
                                className='outline-none px-4 rounded-2xl shadow-2xl text-2xl cursor-pointer '
                                style={{ backgroundColor: "green" }}
                            >Green</button>
                            <button
                                onClick={() => { setColor("blue") }}
                                className='outline-none px-4 rounded-2xl shadow-2xl text-2xl cursor-pointer '
                                style={{ backgroundColor: "blue" }}
                            >Blue</button>
                            <button
                                onClick={() => { setColor("black") }}
                                className='outline-none px-4 rounded-2xl shadow-2xl text-2xl cursor-pointer '
                                style={{ backgroundColor: "black" }}
                            >Black</button>
                            <button
                                onClick={() => { setColor("gray") }}
                                className='outline-none px-4 rounded-2xl shadow-2xl text-2xl cursor-pointer '
                                style={{ backgroundColor: "gray" }}
                            >Gray</button>
                            <button
                                onClick={() => { setColor("yellow") }}
                                className='outline-none px-4 rounded-2xl shadow-2xl text-2xl cursor-pointer '
                                style={{ backgroundColor: "yellow" }}
                            >Yellow</button>
                            <button
                                onClick={() => { setColor("orange") }}
                                className='outline-none px-4 rounded-2xl shadow-2xl text-2xl cursor-pointer '
                                style={{ backgroundColor: "orange" }}
                            >Orange</button>
                            <button
                                onClick={() => { setColor("pink") }}
                                className='outline-none px-4 rounded-2xl shadow-2xl text-2xl cursor-pointer '
                                style={{ backgroundColor: "pink" }}
                            >Pink</button>
                        </div>
                    </div>
                </div>
            </>
        </div>
    )
}

export default BgChanger