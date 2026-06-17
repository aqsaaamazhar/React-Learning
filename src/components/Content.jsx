import React from 'react';
import bgImg from '../assets/images/FH.webp';
function Content(){
  return (

    //section banner
    <>
    <section
             className="w-full min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center bg-black/90"
              style={{
                backgroundImage: `url(${bgImg})`,
             }}
            >
            <div className="max-w-[1400px] mx-auto px-6">
                <div className="max-w-4xl">
                
                <h1 className="text-[70px] leading-[1.1] font-[Oswal, sans-serif]  text-white mb-6 text-center">
                    AFFORDABLE LUXURY AT NEW HEIGHTS
                </h1>

                <p className="text-[18px]  text-white mb-8 text-center ">
                    Experience refined urban living with premium amenities including a
                    Gymnasium, Kids' Playarea, Café, Prayer Hall, Multipurpose Hall,
                    Theater, Grocery Store, Roof Garden, Dedicated Parking, Dedicated
                    Elevators, and 24/7 CCTV Surveillance.
                </p>

                <button className="block mx-auto w-[150px] h-[50px] font-bold  bg-[#C29F7B] text-white p-[10px] text-white  font-[Oswal, sans-serif] text-[18px] hover:bg-[transparent] border-2 border-[#C29F7B] text-black ">
                    Discover More
                </button>

                </div>
            </div>
</section>


<section className="py-20">
  <div className="max-w-[1400px] mx-auto px-6">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      
      {/* Left Image */}
      <div>
       <img className="h-120 " src={bgImg} alt="Logo" />
      </div>

      {/* Right Content */}
      <div>
        <span className="text-[#C29F7B] text-lg font-medium uppercase tracking-wider">
          About Us
        </span>

        <h2 className="text-[60px] font-[Oswal, sans-serif] font-normal leading-tight font-bold text-[#5b705c] mt-4 mb-6 ">
          FAISAL HEIGHTS ISLAMABAD OVERVIEW
        </h2>

        <p className="text-gray-600 text-lg leading-8">
          Faisal Heights Islamabad offers a perfect blend of luxury,
          convenience, and modern living. Designed with premium amenities
          and contemporary architecture, the project provides residents
          with a comfortable lifestyle in a prime location. From dedicated
          parking and elevators to recreational facilities and 24/7 CCTV
          surveillance, every detail has been carefully planned to enhance
          the living experience.
        </p>
            <button className=" mt-4 mb-6 w-[150px] h-[50px] font-bold  bg-[#C29F7B] text-white p-[10px] text-white  font-[Oswal, sans-serif] text-[18px] hover:bg-[transparent] border-2 border-[#C29F7B] text-black ">
            About Us
          </button>
      </div>
    </div>
  </div>
</section>




<section className="w-full bg-[#5b705c] py-24">
  <div className="max-w-[1400px] mx-auto px-4">
    
    {/* Heading */}
    <h2 className="text-white text-center leading-tight mb-16 font-[Oswal, sans-serif] text-[50px]">
      CHOOSE THE BEST REAL WORLD AMENITIES
    </h2>

    {/* Amenities Container */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      
      {/* Item 1 */}
      <div className=" rounded-lg p-10 text-center">
        <div className="text-6xl mb-6">
          🏢
        </div>
        <h3 className="text-[48px] font-bold text-[#5b705c] text-white">
          25+
        </h3>
        <p className="mt-2 text-gray-600 text-white">
          Modern Facilities
        </p>
      </div>

      {/* Item 2 */}
      <div className=" rounded-lg p-10 text-center">
        <div className="text-6xl mb-6">
          🌳
        </div>
        <h3 className="text-[48px] font-bold text-[#5b705c] text-white">
          15+
        </h3>
        <p className="mt-2 text-gray-600 text-white">
          Green Parks
        </p>
      </div>

      {/* Item 3 */}
      <div className=" rounded-lg p-10 text-center">
        <div className="text-6xl mb-6">
          🛡️
        </div>
        <h3 className="text-[48px] font-bold text-[#5b705c] text-white">
          24/7
        </h3>
        <p className="mt-2 text-gray-600 text-white">
          Security Service
        </p>
      </div>

    </div>
  </div>
</section>



<section className="w-full py-24 bg-white">
  <div className="max-w-[1400px] mx-auto px-4">

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

      {/* Left Section */}
      <div>
        <span className="text-[#C29F7B] text-lg font-medium uppercase">
          Our Solutions
        </span>

        <h2 className="text-[50px] leading-[1.1] text-[#5b705c] mt-4 mb-6 font-[Oswal, sans-serif]">
          APARTMENT PLANS
        </h2>

        <p className="text-gray-600 text-lg leading-relaxed mb-8">
          Maximize style in our intelligently designed studio residences.
          These compact yet luxurious homes feature space-saving innovations,
          high-end kitchenettes, and designer bathrooms, offering everything
          you need in a refined, efficient package ideal for urban professionals.
        </p>

        <button className="bg-[#5b705c] text-white px-8 py-4 rounded-md">
          View Detail
        </button>
      </div>

      {/* Right Section */}
      <div className="grid grid-cols-2 gap-6">

        {/* Box 1 */}
        <div className="bg-[#5b705c] p-8 rounded-xl">
          <div className="w-16 h-16 bg-[#5b705c] rounded-full mb-5"></div>

          <h3 className="text-2xl font-semibold mb-3 text-white">
            1 Bed
          </h3>

          <p className="text-gray-600 text-white">
            24/7 CCTV security surveillance system provides continuous monitoring to help ensure safety and peace of mind.
          </p>
        </div>

        {/* Box 2 */}
        <div className="bg-[#5b705c] p-8 rounded-xl">
          <div className="w-16 h-16 bg-[#5b705c] rounded-full mb-5"></div>

          <h3 className="text-2xl font-semibold mb-3 text-white">
            2 Bath
          </h3>

          <p className="text-gray-600 text-white">
            24/7 CCTV security surveillance system provides continuous monitoring to help ensure safety and peace of mind.
          </p>
        </div>

        {/* Box 3 */}
        <div className="bg-[#5b705c] p-8 rounded-xl">
          <div className="w-16 h-16 bg-[#5b705c] rounded-full mb-5"></div>

          <h3 className="text-2xl font-semibold mb-3 text-white">
            Kitchen
          </h3>

          <p className="text-gray-600 text-white">
            24/7 CCTV security surveillance system provides continuous monitoring to help ensure safety and peace of mind.
          </p>
        </div>

        {/* Box 4 */}
        <div className="bg-[#5b705c] p-8 rounded-xl">
          <div className="w-16 h-16 bg-[#5b705c] rounded-full mb-5"></div>

          <h3 className="text-2xl font-semibold mb-3 text-white">
            Security
          </h3>

          <p className="text-gray-600 text-white">
            24/7 CCTV security surveillance system provides continuous monitoring to help ensure safety and peace of mind.
          </p>
        </div>

      </div>

    </div>

  </div>
</section>

</>

  );
}
export default Content;
