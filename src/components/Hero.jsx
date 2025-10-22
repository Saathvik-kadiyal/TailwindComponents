import React from "react";

const Hero = () => {
  return (
    <div className="my-20 flex w-full flex-col items-center justify-center">
      <h1 className="bg-linear-to-b max-w-2xl from-neutral-50 to-neutral-500 bg-clip-text text-center text-7xl font-bold leading-tight tracking-tight text-transparent">
        Unleash the power of intuitive finance
      </h1>
      <p className="mx-auto mt-10 max-w-3xl text-center text-xl text-neutral-500">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique
        placeat suscipit quam laudantium nam accusamus, nobis illum quas
        perspiciatis sequi, assumenda quibusdam tempora ipsam pariatur deserunt
        earum. Dolor, corrupti magnam!
      </p>
      <div className="mt-8 flex justify-center">
        <button className="relative cursor-pointer rounded-xl border border-neutral-700 px-4 py-2 text-white">
          <div className="bg-linear-to-r absolute inset-x-0 -bottom-px h-px w-full from-transparent via-sky-600 to-transparent"></div>
          <span>Join Waitlist</span>
        </button>
      </div>
    </div>
  );
};

export default Hero;
