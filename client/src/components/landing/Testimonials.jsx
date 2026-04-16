import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { testimonials } from "../../utils/data.js";

const Testimonials = () => {
 return (
    <section id="testimonials" className="py-20 lg:py-28 bg-slate-900  dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-6 text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-display text-[#3E9E8C] mb-3">
          What Our Users Say
        </h2>
        <p className="text-gray-300 dark:text-gray-300 font-outfit text-base">
          Hear from customers who have transformed their invoicing workflow
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="relative bg-slate-800 dark:bg-slate-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            {/* Quote Icon */}
            <div className="absolute -top-4 left-4 w-10 h-10 bg-[#3E9E8C] rounded-full flex items-center justify-center">
              <span className="text-white text-2xl font-bold">“</span>
            </div>

            {/* Quote */}
            <p className="text-gray-200 dark:text-gray-200 font-outfit mb-6">{testimonial.quote}</p>

            {/* Author */}
            <div className="flex items-center space-x-4">
              <img
                src={testimonial.avatar}
                alt={testimonial.author}
                className="w-12 h-12 rounded-full object-cover border-2 border-[#3E9E8C]"
              />
              <div className="text-left">
                <p className="font-semibold text-gray-200 dark:text-gray-200">{testimonial.author}</p>
                <p className="text-gray-400 dark:text-gray-400 text-sm">{testimonial.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Testimonials;
