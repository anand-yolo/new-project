import React, { useState, useRef, useEffect } from 'react';
import { FaBars, FaTimes, FaRegUser } from 'react-icons/fa';
import { Link, useNavigate } from "react-router-dom";
import logo from './images/logo.png';
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import "./Navbar.css";
import Success from '../../utils/Success';
import Error from '../../utils/Error';

import { RiDashboardFill } from "react-icons/ri";
import { MdOutlineMonitor } from "react-icons/md";
import { CiDiscount1 } from "react-icons/ci";
import { FaBus } from 'react-icons/fa';
import { apiCall } from '../../api/Api';
import config from '../../config';

const menuItems = [
    { label: "DashBoard", icon: <RiDashboardFill />, path: "/" },
    { label: "Assignment", icon: <MdOutlineMonitor />, comingSoon: true },
    { label: "NPS", icon: <FaBus />, comingSoon: true },
    { label: "Rating", icon: <CiDiscount1 />, comingSoon: true },
];
const Navbar = () => {
    const name = localStorage.getItem("name") || "User";
    const navigate = useNavigate();
    const sidebarRef = useRef(null);
    const userDropdownRef = useRef(null);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [userDropdownOpen, setUserDropdownOpen] = useState(false);

    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [dataSuccessMessage, setDataSuccessMessage] = useState(false);
    const [dataErrorMessage, setDataErrorMessage] = useState(false);
    const storedRoles = localStorage.getItem("userRoles");
    const role = storedRoles ? JSON.parse(storedRoles) : [];


    const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

    useEffect(() => {
        const checkAuthToken = () => {
            setIsAuthenticated(!!localStorage.getItem("userid"));
        };
        checkAuthToken();
        window.addEventListener("storage", checkAuthToken);
        const interval = setInterval(checkAuthToken, 50);

        return () => {
            window.removeEventListener("storage", checkAuthToken);
            clearInterval(interval);
        };
    }, []);


    const handleNavigation = (path) => {
        navigate(path);
        setSidebarOpen(false);
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
                setSidebarOpen(false);
            }
        };

        if (sidebarOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        } else {
            document.removeEventListener("mousedown", handleClickOutside);
        }

        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [sidebarOpen]);

    const toggleUserDropdown = () => {
        setUserDropdownOpen((prev) => !prev);
    };

    const handleLogout = async () => {
        try {
            const payload = {
                host: config.apiEndpoints.logout.host,
                url: config.apiEndpoints.logout.url,
                method: "POST",
                credentials: "include",
            };
            const response = await apiCall(payload);
            if (response.status.http_status_code === 201) {
                setUserDropdownOpen(false);
                localStorage.removeItem("userid");
                localStorage.removeItem('userRoles');
                localStorage.removeItem("name");
                localStorage.removeItem("token");
                navigate("/login", { replace: true });
                setDataSuccessMessage(true);
                setSuccessMessage("Logout successfully");

                setTimeout(() => {
                    setSuccessMessage('');
                    setDataSuccessMessage(false);
                }, 1000);
            }
            else {
                const errorMessage = `Logout failed: ${response.statusText}` || "Something Went Wrong";
                setDataErrorMessage(true)
                setErrorMessage(errorMessage);

                setTimeout(() => {
                    setErrorMessage('');
                    setDataErrorMessage(false);
                }, 1000);
            }
        } catch (error) {
            setDataErrorMessage(true);
            setErrorMessage("Something went wrong", error);

            setTimeout(() => {
                setErrorMessage('');
                setDataErrorMessage(false);
            }, 1000);
        }
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
                setSidebarOpen(false);
            }
            if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
                setUserDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <>
            {
                isAuthenticated && (
                    <div>
                        <nav className="navbar">
                            <div className="logo">
                                <button className="menu-btn cursor-pointer" onClick={toggleSidebar}>
                                    {sidebarOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                                </button>
                                <Link to="/" onClick={() => handleNavigation('/')} style={{ height: "31px", paddingTop: "2px" }}>
                                    <img src={logo} alt='logo' style={{ width: "120px", borderRadius: "5px", cursor: "pointer" }} />
                                </Link>
                            </div>
                            <div className="relative" ref={userDropdownRef}>
                                <button className="flex items-center gap-2 cursor-pointer" onClick={toggleUserDropdown}>
                                    <FaRegUser size={16} />
                                    <span>{name}</span>
                                    {userDropdownOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
                                </button>

                                {userDropdownOpen && (
                                    <div className="absolute right-0 z-10 mt-2 w-40 bg-white shadow-md rounded-md p-2">
                                        <p className='p-3 py-1 text-black'>Roles</p>
                                        {
                                            role.map((role) => {
                                                return (
                                                    <p key={role} className="px-3 py-[0px] cursor-pointer text-[13px] text-zinc-500 font-bold">- {role}</p>
                                                )
                                            })
                                        }
                                        <p className="px-3 py-2 text-red-500 cursor-pointer" onClick={handleLogout}>Logout</p>
                                    </div>
                                )}
                            </div>
                        </nav>

                        <div ref={sidebarRef} className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
                            {menuItems.map((item, index) => (
                                <div key={index} className=''>
                                    {/* Single Link */}
                                    <Link to={item.path}
                                        onClick={() => handleNavigation(item.path)} className="nav_link ">
                                        {item.icon}
                                        <span className="nav_name">{item.label}</span>
                                        {item.comingSoon && <span className="bg-green-500 text-white text-[8px] px-[4px] py-[6px]
                                            rounded-[5px] ml-[2px] font-bold uppercase">Coming Soon</span>}

                                    </Link>
                                </div>
                            ))}
                        </div>
                        <>
                            {
                                dataSuccessMessage ? (
                                    <div style={{ position: "fixed", bottom: "5%", right: "0%", width: "100%", zIndex: "969895" }}>
                                        <Success msg={successMessage} />
                                    </div>
                                ) : null
                            }
                            {
                                dataErrorMessage ? (
                                    <div style={{ position: "fixed", bottom: "5%", right: "0%", width: "100%", zIndex: "969895" }}>
                                        <Error msg={errorMessage} />
                                    </div>
                                ) : null
                            }
                        </>
                    </div>
                )
            }
        </>

    );
};

export default Navbar;
