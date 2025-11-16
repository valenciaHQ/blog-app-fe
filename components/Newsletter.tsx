/** @format */

export default function Newsletter() {
  return (
    <div className="bg-gradient-purple rounded-lg p-10 text-center mt-4 font-space-grotesk">
      <div className="flex justify-around items-center gap-5">
        <p className="text-[27px] leading-[121%] text-white">
          Sign up for our newsletter{" "}
          <span className="font-semibold">and get daily updates</span>
        </p>
        <button className="bg-litebox-green text-black px-8 py-3 rounded font-semibold text-base hover:brightness-110 hover:-translate-y-0.5 hover:shadow-lg transition-all">
          Subscribe
        </button>
      </div>
    </div>
  );
}
