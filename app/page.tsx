export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Header */}
      <header className="flex justify-between items-center p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold">Philosophy Designs</h1>
        <nav className="hidden md:flex space-x-6">
          <a href="#about" className="hover:text-gray-600">About</a>
          <a href="#services" className="hover:text-gray-600">Services</a>
          <a href="#contact" className="hover:text-gray-600">Contact</a>
        </nav>
        <div className="text-sm">
          <p>330-952-3072</p>
          <p>philosophydesigns@gmail.com</p>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-4">Crafting Timeless Logos & Brands</h2>
        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Elevate your business with professional logo design and branding solutions that resonate and endure.
        </p>
        <a href="#contact" className="bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 transition">
          Get Started
        </a>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">About Philosophy Designs</h3>
          <p className="text-lg text-gray-700 leading-relaxed">
            At Philosophy Designs, we believe that a great logo is more than just an image—it's the foundation of your brand identity.
            With years of experience in graphic design, we specialize in creating logos and branding that tell your story and connect with your audience.
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">Our Services</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <h4 className="text-xl font-semibold mb-4">Logo Design</h4>
              <p className="text-gray-600">Custom logos that capture your brand's essence and stand out in any medium.</p>
            </div>
            <div className="text-center">
              <h4 className="text-xl font-semibold mb-4">Brand Identity</h4>
              <p className="text-gray-600">Complete branding packages including color schemes, typography, and style guides.</p>
            </div>
            <div className="text-center">
              <h4 className="text-xl font-semibold mb-4">Print & Digital Design</h4>
              <p className="text-gray-600">Business cards, websites, social media graphics, and more to maintain brand consistency.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-20 px-6 bg-gray-50">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-8">Get In Touch</h3>
          <form action="/api/contact" method="post" className="space-y-6">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium">Full Name *</label>
              <input type="text" id="fullName" name="fullName" required className="w-full p-3 border border-gray-300 rounded" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium">Email *</label>
              <input type="email" id="email" name="email" required className="w-full p-3 border border-gray-300 rounded" />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium">Phone</label>
              <input type="tel" id="phone" name="phone" className="w-full p-3 border border-gray-300 rounded" />
            </div>
            <div>
              <label htmlFor="company" className="block text-sm font-medium">Company/Business Name</label>
              <input type="text" id="company" name="company" className="w-full p-3 border border-gray-300 rounded" />
            </div>
            <div>
              <label htmlFor="projectType" className="block text-sm font-medium">Project Type</label>
              <select id="projectType" name="projectType" className="w-full p-3 border border-gray-300 rounded">
                <option value="">Select...</option>
                <option value="Logo Design">Logo Design</option>
                <option value="Brand Identity">Brand Identity</option>
                <option value="Print Design">Print Design</option>
                <option value="Digital Design">Digital Design</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="budget" className="block text-sm font-medium">Budget Range</label>
              <select id="budget" name="budget" className="w-full p-3 border border-gray-300 rounded">
                <option value="">Select...</option>
                <option value="Under $500">Under $500</option>
                <option value="$500 - $1,000">$500 - $1,000</option>
                <option value="$1,000 - $2,500">$1,000 - $2,500</option>
                <option value="$2,500 - $5,000">$2,500 - $5,000</option>
                <option value="Over $5,000">Over $5,000</option>
              </select>
            </div>
            <div>
              <label htmlFor="timeline" className="block text-sm font-medium">Timeline</label>
              <select id="timeline" name="timeline" className="w-full p-3 border border-gray-300 rounded">
                <option value="">Select...</option>
                <option value="ASAP">ASAP</option>
                <option value="1-2 weeks">1-2 weeks</option>
                <option value="1 month">1 month</option>
                <option value="2-3 months">2-3 months</option>
                <option value="No rush">No rush</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium">Message *</label>
              <textarea id="message" name="message" required rows={5} className="w-full p-3 border border-gray-300 rounded"></textarea>
            </div>
            {/* Honeypot for anti-spam */}
            <div style={{ display: 'none' }}>
              <label htmlFor="honeypot">Leave this field empty</label>
              <input type="text" id="honeypot" name="honeypot" />
            </div>
            <button type="submit" className="w-full bg-black text-white py-3 rounded-full hover:bg-gray-800 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 bg-black text-white text-center">
        <p>&copy; 2026 Philosophy Designs. All rights reserved.</p>
        <p>Phone: 330-952-3072 | Email: philosophydesigns@gmail.com</p>
      </footer>
    </div>
  );
}
