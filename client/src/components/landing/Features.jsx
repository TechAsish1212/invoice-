// import React from "react";
// import features from "../../utils/data.js";
// import { FaLongArrowAltRight } from "react-icons/fa";

// const Features = () => {
//     return (
//         <section id='features' className="py-20 lg:py-28 bg-gray-50">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20">
//                 <div className="text-center mb-16">
//                     <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Powerfull Features to run Your Business</h2>
//                     <p>Everthing you need to manage your Invoicing and get paid</p>
//                 </div>
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//                     {features.map((feature, index) => {
//                         const Icon = feature.icon;
//                         return (
//                             <div
//                                 key={index}
//                                 className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
//                             >
//                                 <div className="flex justify-center mb-6 items-center w-16 h-16 bg-gray-100 rounded-2xl">
//                                     <Icon className="text-4xl text-[#3E9E8C]" />
//                                 </div>
//                                 <h3 className="text-xl font-semibold font-display mb-2 text-[#3E9E8C]">
//                                     {feature.title}
//                                 </h3>
//                                 <p className="text-gray-800 text-sm font-outfit">{feature.description}</p>
//                                 <a href="" className="inline-flex items-center justify-center text-blue-900 font-medium mt-4 hover:text-black transition-colors duration-200">Learn More <FaLongArrowAltRight className="w-4 h-4 ml-2" /> </a>
//                             </div>
//                         );
//                     })}
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Features;


import React from "react";
import { features } from "../../utils/data.js";
import { FaLongArrowAltRight } from "react-icons/fa";

const Features = () => {
    return (
        <section id="features" className="py-20 lg:py-28 dark:bg-slate-900 bg-slate-900 ">
            {/* Section Heading */}
            <div className="max-w-6xl mx-auto px-6 text-center mb-12 py-5">
                <h2 className="text-3xl md:text-4xl font-bold font-display text-[#3E9E8C] mb-3">
                    Powerful Features to Run Your Business
                </h2>
                <p className="text-gray-400 dark:text-gray-300 font-outfit text-base">
                    Everything you need to manage your invoicing and get paid faster.
                </p>
            </div>

            {/* Features Grid */}
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                        <div
                            key={index}
                            className=" dark:bg-slate-800 bg-slate-800 p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                        >
                            {/* Icon */}
                            <div className="flex justify-center mb-6 items-center transition-transform duration-300">
                                <Icon className="text-4xl text-[#3E9E8C]" />
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-semibold font-display mb-2 text-[#3E9E8C]">
                                {feature.title}
                            </h3>

                            {/* Description */}
                            <p className="text-gray-300 dark:text-gray-300 text-sm font-outfit">
                                {feature.description}
                            </p>

                            {/* Learn More Link */}
                            <a
                                href="#"
                                aria-label={`Learn more about ${feature.title}`}
                                className="inline-flex items-center justify-center text-blue-900 dark:text-blue-400 font-medium mt-6 hover:text-black dark:hover:text-white transition-colors duration-200 group"
                            >
                                Learn More
                                <FaLongArrowAltRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" />
                            </a>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default Features;
