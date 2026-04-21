import React, { useState } from "react";
import {Link, NavLink, useNavigate} from 'react-router-dom'
import { assets } from "../../assets/Use";
export default function Header() {
    const taketo = useNavigate()
    const [showMenu , setshowMenu] = useState(false)
    const [token , setToken] = useState(true)
    const [showIcon , setshowIcon] = useState(false)
    return (
        <header className="shadow sticky z-50 top-0">
            <nav className="bg-white border-gray-200 px-4 lg:px-6 py-2.5">
                <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
                    <Link to="/" className="flex items-center">
                        <img
                            src={assets.Logo2}
                            className="mr-3 h-12"
                            alt="Logo"
                        />
                    </Link>
                    <div className="flex items-center lg:order-2">
                      
                        {token ? <div className="flex items-center gap-2 cursor-pointer group relative" >
                            <img className="w-8 rounded full" src={assets.profile} alt="" />
                            <img className="w-2.5"src={assets.Dropdown} alt="" />
                            <div className="absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block">
                                <div className="min w-48 bg-stone-100 rounded flex flex-col gap-4 p-4">
                                    <p onClick={()=>taketo("/profile")} className="hover:text-black cursor-pointer">My Profile</p>
                                    <p onClick={()=>taketo("/Appointments")} className="hover:text-black cursor-pointer">Appointments</p>
                                    <p onClick={() => setToken(false)} className="hover:text-black cursor-pointer">Logout</p>
                                </div>
                            </div>
                            </div> : <div> <button onClick={()=>taketo('/login')}
                            className="text-white bg-orange-700 hover:bg-orange-800 focus:ring-4 focus:ring-orange-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 focus:outline-none"
                        >
                            Create Account
                        </button>
                        </div>
                        }
                        {/*for mobile view*/}
                         <img onClick={() => setshowIcon(true)} src={assets.MenuIcon} alt=""  className="w-8 h-8 cursor-pointer lg:hidden"  />
                         <div className={`${showIcon?"fixed w-full":"h-0 w-0"} lg:hidden top-0 right-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}>
                            <div className="flex items-center justify-between px-5 py-6">
                                <img className="w-36" src={assets.Logo2} alt="" />
                                <img className="w-7" onClick ={()=>setshowIcon(false)} src={assets.cross} alt="" />
                                </div>

                                <ul className="flex flex-col items-center justify-center h-[70vh] gap-6 text-lg font-medium">
                                    <NavLink  onClick = {()=>{setshowIcon(false)}} to = "/" className={({isActive}) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${isActive? "text-orange-700":"text-gray-700" } border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                                    }>Home</NavLink>
                                    <NavLink onClick = {()=>{setshowIcon(false)}} to = "allprofessors" className={({isActive}) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${isActive? "text-orange-700":"text-gray-700" } border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                                    }>All Professors</NavLink>
                                    <NavLink onClick = {()=>{setshowIcon(false)}} to = "about" className={({isActive}) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${isActive? "text-orange-700":"text-gray-700" } border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                                    }>About</NavLink>
                                </ul>
                            
                         </div>
                        
                       
                    </div>
                    {/* For PC view */}
                    <div
                        className="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1"
                        id="mobile-menu-2"
                    >
                        <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
                            <li>
                                <NavLink to="/"
                                    className={({isActive}) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${isActive? "text-orange-700":"text-gray-700" } border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                                    }
                                >
                                    Home
                                </NavLink>
                            </li>
                              <li>
                                <NavLink to ="about"
                                    className={({isActive}) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${isActive? "text-orange-700":"text-gray-700" } border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                                    }
                                >
                                    About
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to ="allprofessors"
                                    className={({isActive}) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${isActive? "text-orange-700":"text-gray-700" } border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                                    }
                                >
                                    All Professors
                                </NavLink>
                            </li>
                            
                            
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
        
    );
}

