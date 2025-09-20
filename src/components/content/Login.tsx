"use client";

export default function Login() {
  return (
    <section className="py-12 px-4 max-w-md mx-auto">
      <h1 className="text-3xl font-bold text-purple-700 mb-6">Login</h1>
      <form className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-700"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-700"
        />
        <button
          type="submit"
          className="w-full bg-purple-700 text-white py-2 rounded-lg hover:bg-purple-800 transition-colors"
        >
          Sign In
        </button>
      </form>
    </section>
  );
}
