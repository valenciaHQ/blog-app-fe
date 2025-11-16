/** @format */

export default function Newsletter() {
  return (
    <div className="bg-gradient-to-br from-[#8b6bb7] to-[#a78bca] rounded-lg p-10 text-center mt-4 font-space-grotesk">
      <div className="flex justify-around items-center gap-5">
        <p className="text-[27px] leading-[121%] text-white">
          Sign up for our newsletter{" "}
          <span className="font-semibold">and get daily updates</span>
        </p>
        <button className="bg-[#d4ff00] text-black px-8 py-3 rounded font-semibold text-base hover:bg-[#e5ff33] hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(212,255,0,0.3)] transition-all">
          Subscribe
        </button>
      </div>
    </div>
  );
}
