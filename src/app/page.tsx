"use client";

const Home = () => {
  return (
    <section className="grid md:grid-cols-3 gap-6 items-center">
      {/* Left Side Picture */}
      <div className="md:col-span-1 flex justify-center">
        <img
          src="/3.jpg"
          alt="Profile"
          className="rounded-full border-4 border-gray-300 shadow-lg w-100 h-100 object-cover"
        />
      </div>

      {/* Right Side Info */}
      <div className="md:col-span-2 space-y-4">
        <h1 className="text-3xl font-bold text-green-600">Rizwan Hassan</h1>
        <p className="text-lg text-gray-600">
          Full Stack Developer | Next.js | Tailwind CSS
        </p>
        <p>
          Passionate developer with 5+ years of experience in building scalable
          web applications. Skilled in React, TypeScript, and backend systems.
        </p>
      </div>
    </section>
  );
};

export default Home;
