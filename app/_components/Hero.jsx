import React from 'react'
import Image from "next/image"

function Hero() {
  return (
<section className="bg-gray-50 flex items-center flex-col">
  <div className="mx-auto w-screen max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
    <div className="mx-auto max-w-prose text-center">
      <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
      Manage Your Expenses 
        <strong className="text-primary"> Control Your Money </strong>
      </h1>

      <p className="mt-4 text-base text-pretty text-gray-700 sm:text-lg/relaxed">
      Track your spending, optimize your budget, and reach your goals faster.      </p>

      <div className="mt-4 flex justify-center gap-4 sm:mt-6">
        <a className="inline-block rounded border border-primary bg-primary px-5 py-3 font-medium text-white shadow-sm transition-colors hover:bg-green-800" href="/sign-in">
          Get Started
        </a>

      </div>
    </div>
  </div>
  <img src="./TemporaryDashboard.png " alt="dashboard" 
  width={1000}
  height={700}
  className="mt-5 rounded-xl border-2"
  />
</section>
  );
}

export default Hero;