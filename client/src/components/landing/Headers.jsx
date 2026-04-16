// import React, { useEffect, useState } from 'react'
// import { FaFileCode } from "react-icons/fa";
// import { RiCloseLargeFill } from "react-icons/ri";
// import { TbMenu2 } from "react-icons/tb";
// import { Link, useNavigate } from 'react-router-dom';
// import ProfileDropDown from '../layout/ProfileDropDown';
// import Button from '../ui/Button';

// const Headers = () => {

//     const [isScrolled, setIsScrolled] = useState(false);
//     const [isMenuOpen, setIsMenuOpen] = useState(false);
//     const [profileDropdownopen, setprofileDropdownopen] = useState(false);

//     const isAuthenticated = false;
//     const user = {
//         name: "Asish",
//         email: "berarebati767@gmail.com"
//     }
//     const logout = {};

//     const navigate=useNavigate()

//     useEffect(() => {
//         const handleScroll = () => {
//             setIsScrolled(window.scrollY > 10);
//         }
//         window.addEventListener('scroll', handleScroll);
//         return () => removeEventListener('scroll', handleScroll);
//     }, [])



//     return (
//         <header className={`fixed top-0 w-full z-50 transition-all duration-300  ${isScrolled ? 'dark:bg-slate-900 backdrop-blur-sm shadow-lg' : ""}`}>

//             <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-20'>
//                 <div className='flex items-center justify-between h-16 lg:h-20'>
//                     <div className='flex items-center space-x-2'>
//                         <div className='w-8 h-8 bg-[#3E9E8C] rounded-md flex items-center justify-center'>
//                             <FaFileCode className='w-4 h-4 text-white' />
//                         </div>
//                         <span className='font-bold text-xl text-gray-800'>AI Invoice</span>
//                     </div>
//                     <div className='hidden lg:flex lg:space-x-8 lg:items-center'>
//                         <a href="#features" className='text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#3E9E8C] after:transition-all hover:after:w-full'>Features</a>
//                         <a href="#testimonials" className='text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#3E9E8C] after:transition-all hover:after:w-full'>Testimonials</a>
//                         <a href="#faqs" className='text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#3E9E8C] after:transition-all hover:after:w-full'>FAQs</a>
//                     </div>
//                     <div className='hidden lg:flex items-center space-x-4'>
//                         {
//                             isAuthenticated ?
//                                 <ProfileDropDown
//                                     isOpen={profileDropdownopen}
//                                     onToggle={(e) => {
//                                         e.stopPropagation();
//                                         setprofileDropdownopen(!profileDropdownopen);
//                                     }}
//                                     avatar={user?.avatar || ""}
//                                     companyName={user?.name || ""}
//                                     email={user?.email || ""}
//                                     onLogout={logout}
//                                 />
//                                 :
//                                 <>
//                                     <Link to='/login' className='text-black hover:text-gray-900 font-medium transition-colors duration-200'>Login</Link>
//                                     <Link to='/signup' className='bg-gradient-to-r from-[#3E99B8] to-[#3EA360] text-white px-6 py-2.5 rounded-full transition-all duration-200 font-medium hover:shadow-lg'>Register</Link>
//                                 </>
//                         }
//                     </div>
//                     <div className='lg:hidden'>
//                         <button onClick={() => setIsMenuOpen(!isMenuOpen)} className='p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors duration-200'>
//                             {
//                                 isMenuOpen ? (
//                                     <RiCloseLargeFill className='w-6 h-6' />
//                                 ) :
//                                     (
//                                         <TbMenu2 className='w-6 h-6' />
//                                     )
//                             }
//                         </button>
//                     </div>
//                 </div>
//             </div>

//             {
//                 isMenuOpen && (
//                     <div className='lg:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-lg'>
//                         <div className='px-2 pt-2 pb-3 space-y-1 sm:px-3'>
//                             <a href="#features" className='block px-4 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-50 font-medium transition-colors duration-200'>Features</a>
//                             <a href="#testimonials" className='block px-4 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-50 font-medium transition-colors duration-200'>Testimonials</a>
//                             <a href="#faqs" className='block px-4 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-50 font-medium transition-colors duration-200'>FAQs</a>
//                             <div className='border-t border-gray-200 my-2'></div>
//                             {
//                                 isAuthenticated ? (
//                                     <div className='p-4'>
//                                         <Button onClick={() => navigate('/dashboard')} className='w-full'>
//                                             Go to Dashboard
//                                         </Button>
//                                     </div>
//                                 )
//                                 :
//                                 (
//                                     <>
//                                         <Link to='/login' className='block px-4 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-50 font-medium transition-colors duration-200'>Login</Link>
//                                         <Link to='/signup' className='block w-full text-left bg-[#3E9E8C] hover:bg-[#0c5144] text-white px-4 py-3 rounded-lg font-medium transition-all duration-200'>Register</Link>
//                                     </>
//                                 )
//                             }
//                         </div>
//                     </div>
//                 )
//             }
//         </header>
//     )
// }

// export default Headers

import React, { useEffect, useState } from 'react'
import { FaFileCode } from "react-icons/fa";
import { RiCloseLargeFill } from "react-icons/ri";
import { TbMenu2 } from "react-icons/tb";
import { Link, useNavigate } from 'react-router-dom';
import ProfileDropDown from '../layout/ProfileDropDown';
import Button from '../ui/Button';

const Headers = () => {

    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [profileDropdownopen, setprofileDropdownopen] = useState(false);

    const isAuthenticated = false;
    const user = {
        name: "Asish",
        email: "berarebati767@gmail.com"
    }
    const logout = {};

    const navigate = useNavigate()

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        }
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [])

    return (
        <header className={`fixed top-0 w-full z-50 transition-all duration-300  ${isScrolled ? ' dark:bg-slate-900 bg-slate-900  backdrop-blur-sm shadow-lg' : ""}`}>

            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-20'>
                <div className='flex items-center justify-between h-16 lg:h-20'>
                    <div className='flex items-center space-x-2 cursor-pointer' onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} >
                        <div className='w-8 h-8 bg-[#3E9E8C] rounded-md flex items-center justify-center'>
                            <FaFileCode className='w-4 h-4 text-white' />
                        </div>
                        <span className='font-bold text-xl text-white dark:text-white'>AI Invoice</span>
                    </div>

                    {/* Desktop Menu */}
                    <div className='hidden lg:flex lg:space-x-8 lg:items-center'>
                        <a href="#features" className='text-gray-700 dark:text-gray-300 hover:text-[#3E9E8C] font-medium transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#3E9E8C] after:transition-all hover:after:w-full'>Features</a>

                        <a href="#testimonials" className='text-gray-700 dark:text-gray-300 hover:text-[#3E9E8C] font-medium transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#3E9E8C] after:transition-all hover:after:w-full'>Testimonials</a>

                        <a href="#faqs" className='text-gray-700 dark:text-gray-300 hover:text-[#3E9E8C] font-medium transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#3E9E8C] after:transition-all hover:after:w-full'>FAQs</a>
                    </div>

                    {/* Desktop Auth Buttons */}
                    <div className='hidden lg:flex items-center space-x-4'>
                        {
                            isAuthenticated ?
                                <ProfileDropDown
                                    isOpen={profileDropdownopen}
                                    onToggle={(e) => {
                                        e.stopPropagation();
                                        setprofileDropdownopen(!profileDropdownopen);
                                    }}
                                    avatar={user?.avatar || ""}
                                    companyName={user?.name || ""}
                                    email={user?.email || ""}
                                    onLogout={logout}
                                />
                                :
                                <>
                                    <Link to='/login' className='text-gray-700 dark:text-gray-300 hover:text-[#3E9E8C] font-medium transition-colors duration-200'>Login</Link>
                                    <Link to='/signup' className='bg-[#3E9E8C] hover:bg-[#0c5144] text-white px-6 py-2.5 rounded-full transition-all duration-200 font-medium'>Register</Link>
                                </>
                        }
                    </div>

                    {/* Mobile Menu Button */}
                    <div className='lg:hidden'>
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className='p-2 rounded-lg text-white dark:text-gray-300 hover:text-[#3E9E8C] hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors duration-200'>
                            {isMenuOpen ? <RiCloseLargeFill className='w-6 h-6' /> : <TbMenu2 className='w-6 h-6' />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className='lg:hidden absolute top-full left-0 right-0 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 shadow-lg'>
                    <div className='px-2 pt-2 pb-3 space-y-1 sm:px-3'>
                        <a href="#features" className='block px-4 py-3 text-gray-700 dark:text-gray-300 hover:text-[#3E9E8C] hover:bg-gray-50 dark:hover:bg-slate-700 font-medium transition-colors duration-200'>Features</a>
                        <a href="#testimonials" className='block px-4 py-3 text-gray-700 dark:text-gray-300 hover:text-[#3E9E8C] hover:bg-gray-50 dark:hover:bg-slate-700 font-medium transition-colors duration-200'>Testimonials</a>
                        <a href="#faqs" className='block px-4 py-3 text-gray-700 dark:text-gray-300 hover:text-[#3E9E8C] hover:bg-gray-50 dark:hover:bg-slate-700 font-medium transition-colors duration-200'>FAQs</a>
                        <div className='border-t border-gray-200 dark:border-slate-700 my-2'></div>
                        {isAuthenticated ? (
                            <div className='p-4'>
                                <Button onClick={() => navigate('/dashboard')} className='w-full'>
                                    Go to Dashboard
                                </Button>
                            </div>
                        ) : (
                            <>
                                <Link to='/login' className='block px-4 py-3 text-gray-700 dark:text-gray-300 hover:text-[#3E9E8C] hover:bg-gray-50 dark:hover:bg-slate-700 font-medium transition-colors duration-200'>Login</Link>
                                <Link to='/signup' className='block w-full text-left bg-[#3E9E8C] hover:bg-[#0c5144] text-white px-4 py-3 rounded-lg font-medium transition-all duration-200'>Register</Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </header>
    )
}

export default Headers
