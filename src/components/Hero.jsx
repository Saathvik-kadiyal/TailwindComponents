import React from "react";

const Hero = () => {
  return (
    <>
      <div className="bg-linear-to-b from-yellow-200 to-white px-24 py-24">
        <div className="hero-top flex flex-row flex-wrap">
          <div className="hro-top-left flex max-w-1/2 flex-col">
            <div className="heading m-0">
              <h2 className="text-6xl tracking-tight">
                All your qualitative data. One place. Instant answers.
              </h2>
            </div>
            <div className="listings px-6 py-8 text-xl">
              <ul className="list-disc space-y-1">
                <li>
                  <span className="font-bold">Fast.</span> Deep, comprehensive
                  answers in seconds.
                </li>
                <li>
                  <span className="font-bold">Accurate.</span> Built to minimise
                  errors/hallucination.
                </li>
                <li>
                  <span className="font-bold">Trustworthy</span> Always backed
                  by evidence.
                </li>
                <li>
                  <span className="font-bold">Scalable.</span>Analyse hours of
                  conversations in one go.
                </li>
              </ul>
            </div>
            <div className="CTA">
              <button className="
  relative z-0 cursor-pointer overflow-hidden rounded-3xl 
  bg-gray-800 px-8 py-4 text-2xl text-yellow-200 
  transition duration-150
  after:absolute after:inset-0 after:top-0 after:-left-full 
  after:z-5 after:h-full after:w-full after:rounded-3xl 
  after:border-2 after:bg-yellow-200 after:antialiased 
  after:transition-all after:duration-150 after:content-[''] after:ease-in
  hover:text-gray-800 hover:after:left-0 active:scale-[1.02]
"> {" "}
                <span className="relative z-10">
                  Start 14-days free trial
                </span>{" "}
              </button>
            </div>

            <div className="group relative my-8 inline-block w-fit overflow-hidden rounded-3xl">
              <button className="w-full cursor-pointer rounded-3xl bg-gray-800 px-8 py-4 transition-all duration-300 ease-out group-hover:-translate-y-20 group-hover:rotate-4">
                <span className="text-2xl text-yellow-200 subpixel-antialiased">
                  Start 14-days free trial
                </span>
              </button>
              <button className="absolute top-full left-0 flex w-full cursor-pointer items-center justify-center rounded-3xl border border-gray-800 bg-yellow-200 px-8 py-4 text-2xl text-gray-800 transition-all duration-300 ease-out group-hover:-translate-y-16.5 group-hover:rotate-0">
                <span className="subpixel-antialiased">Explore Features</span>
              </button>
            </div>
          </div>
          <div className="hero-top-right">{/* <img src="" alt="" /> */}</div>
        </div>
      </div>
    </>
  );
};

export default Hero;
