// import React, { useState } from 'react'
// import { faqs } from '../../utils/data';
// import { FaChevronDown } from 'react-icons/fa';

// const Faqs = () => {
//     const [openIndex, setOpenIndex] = useState(null);

//   const toggleFaq = (index) => {
//     setOpenIndex(openIndex === index ? null : index);
//   };

//   return (
//     <section id="faqs" className="py-20 lg:py-28 bg-gray-50 dark:bg-slate-900">
//       <div className="max-w-5xl mx-auto px-6 text-center mb-12">
//         <h2 className="text-3xl md:text-4xl font-bold font-display text-[#3E9E8C] mb-3">
//           Frequently Asked Questions
//         </h2>
//         <p className="text-gray-700 dark:text-gray-300 font-outfit text-base">
//           Find answers to the most common questions about AI Invoice.
//         </p>
//       </div>

//       <div className="max-w-4xl mx-auto px-6 space-y-4">
//         {faqs.map((faq, index) => (
//           <div
//             key={index}
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-md transition-all duration-300 overflow-hidden"
//           >
//             {/* Question Header */}
//             <button
//               onClick={() => toggleFaq(index)}
//               className="w-full flex justify-between items-center px-6 py-4 text-left font-medium text-gray-800 dark:text-gray-200 hover:text-[#3E9E8C] transition-colors duration-200"
//             >
//               <span>{faq.question}</span>
//               <FaChevronDown
//                 className={`w-5 h-5 transform transition-transform duration-300 ${
//                   openIndex === index ? "rotate-180 text-[#3E9E8C]" : ""
//                 }`}
//               />
//             </button>

//             {/* Answer */}
//             <div
//               className={`px-6 pb-4 text-gray-700 dark:text-gray-300 font-outfit text-sm transition-all duration-300 ${
//                 openIndex === index ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
//               } overflow-hidden`}
//             >
//               {faq.answer}
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };


// export default Faqs

import React from 'react'
import { faqs } from '../../utils/data';
import { FaQuestionCircle } from 'react-icons/fa';

const Faqs = () => {
    return (
        <section id="faqs" className="py-20 lg:py-28 dark:bg-slate-900 bg-slate-900 ">
            <div className="max-w-6xl mx-auto px-6 text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold font-display text-[#3E9E8C] mb-3">
                    Frequently Asked Questions
                </h2>
                <p className="text-gray-600 dark:text-gray-400 font-outfit text-base">
                    Have a question? We’ve got you covered.
                </p>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
                {faqs.map((faq, index) => (
                    <div
                        key={index}
                        className="bg-slate-800 dark:bg-slate-800 border border-gray-700 dark:border-slate-700 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 group"
                    >
                        <div className="flex items-center mb-4">
                            <div className="w-10 h-10 flex items-center justify-center bg-[#E0F4EF] rounded-xl group-hover:bg-[#3E9E8C] transition-colors duration-300">
                                <FaQuestionCircle className="text-[#3E9E8C] group-hover:text-white text-xl" />
                            </div>
                            <h3 className="ml-3 text-lg font-semibold text-gray-100 dark:text-gray-100 group-hover:text-[#3E9E8C] transition-colors duration-300">
                                {faq.question}
                            </h3>
                        </div>

                        <p className="text-gray-300 dark:text-gray-300 text-sm leading-relaxed font-outfit">
                            {faq.answer}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Faqs