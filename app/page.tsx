export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-800">

      
      {/* Hero Section */}
      <section className="text-center py-16 px-6 bg-gray-50">
        <h1 className="text-5xl font-bold mb-4">TaskFlow</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
          A simple and clean task manager to help you stay organized and productive every day.
        </p>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700">
          Get Started
        </button>
      </section>



      {/* Features Section */}
<section className="py-10 px-6 bg-white text-center">
  <h2 className="text-3xl font-bold mb-12">Features</h2>

  <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">
    
    <div className="p-6 border rounded-2xl shadow-sm hover:shadow-md transition">
      <h3 className="text-xl font-semibold mb-3">Organize Tasks</h3>
      <p className="text-gray-600">
        Create, edit, and manage your daily tasks with a clean and simple interface designed for clarity.
      </p>
    </div>

    <div className="p-6 border rounded-2xl shadow-sm hover:shadow-md transition">
      <h3 className="text-xl font-semibold mb-3">Track Progress</h3>
      <p className="text-gray-600">
        See your completed tasks and monitor your productivity to stay motivated throughout the day.
      </p>
    </div>

    <div className="p-6 border rounded-2xl shadow-sm hover:shadow-md transition">
      <h3 className="text-xl font-semibold mb-3">Stay Productive</h3>
      <p className="text-gray-600">
        Focus on what matters using a minimal layout that reduces distractions and improves workflow.
      </p>
    </div>

  </div>
</section>



{/* Testimonials Section */}
<section className="py-10 px-6 bg-gray-50 text-center">
  <h2 className="text-3xl font-bold mb-12">What Our Users Say</h2>

  <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">
    
    <div className="p-6 bg-white rounded-2xl shadow-sm border">
      <p className="text-gray-700 italic mb-4">
        “TaskFlow helped me organize my day so easily. The clean interface keeps me focused!”
      </p>
      <h4 className="font-semibold text-gray-800">— Riya Sharma</h4>
    </div>

    <div className="p-6 bg-white rounded-2xl shadow-sm border">
      <p className="text-gray-700 italic mb-4">
        “I love how simple and lightweight it is. Perfect for students and beginners.”
      </p>
      <h4 className="font-semibold text-gray-800">— Arjun Patel</h4>
    </div>

    <div className="p-6 bg-white rounded-2xl shadow-sm border">
      <p className="text-gray-700 italic mb-4">
        “It helps me keep track of my daily goals without any distractions. Highly recommended!”
      </p>
      <h4 className="font-semibold text-gray-800">— Priya Desai</h4>
    </div>

  </div>
</section>


{/* Contact Section */}
<section className="py-14 px-6 bg-white text-center">
  <h2 className="text-3xl font-bold mb-8">Contact Us</h2>
  <p className="text-gray-600 max-w-xl mx-auto mb-10">
    Have any questions or want to learn more about TaskFlow? Feel free to reach out to us.
  </p>

  <form className="max-w-xl mx-auto space-y-4">
    <input 
      type="text" 
      placeholder="Your Name" 
      className="w-full border p-3 rounded-lg" 
    />

    <input 
      type="email" 
      placeholder="Your Email" 
      className="w-full border p-3 rounded-lg"
    />

    <textarea 
      placeholder="Your Message" 
      rows={4} 
      className="w-full border p-3 rounded-lg"
    ></textarea>

    <button 
      type="submit" 
      className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
    >
      Send Message
    </button>
  </form>
</section>


{/* Footer */}
<footer className="py-6 bg-gray-900 text-center text-white">
  © 2025 TaskFlow. All rights reserved.
</footer>


    </main>
  );
}



