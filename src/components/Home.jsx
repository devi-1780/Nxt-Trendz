import Navbar from "./Navbar";

export default function Home() {
  return (
    <div>
      <Navbar />
      <div className="flex justify-between font-[Roboto] p-4">
        <div className="w-[45%] flex flex-col justify-center">
          <h1 className="text-3xl text-blue-950 font-serif font-semibold">
            Clothes That Get YOU Noticed
          </h1>
          <p className="text-gray-400 text-[12px] my-4">
            Fashion is part of the daily air and does not quite help that it
            changes all the time. Clothes have always been a marker of the era
            and we are in a revolution. Your fashion makes you been seen and
            heard that way you are. So, celebrate the seasons new and exciting
            fashion in your own way.
          </p>
          <button className="bg-blue-700 text-white px-4 py-2 rounded my-4 w-fit">
            Show Now
          </button>
        </div>
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-home-img.png"
            alt="clothes"
          />
        </div>
      </div>
    </div>
  );
}
