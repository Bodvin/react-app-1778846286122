import React, { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="bg-blue-800 text-white">
        <div className="container mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold">Lokal Malerfirma</h1>
          <nav>
            <a href="#home" className="mr-6 hover:underline">Hjem</a>
            <a href="#services" className="mr-6 hover:underline">Tjenester</a>
            <a href="#contact" className="hover:underline">Kontakt</a>
          </nav>
        </div>
      </header>

      <main className="container mx-auto p-6">
        {/* Forside */}
        <section id="home" className="mb-12">
          <h2 className="text-3xl font-semibold mb-4">Velkommen til Lokal Malerfirma</h2>
          <p className="text-lg max-w-xl">
            Vi tilbyr profesjonell maling og oppussing for ditt hjem eller næringsbygg med fokus på kvalitet, presisjon og kundetilfredshet.
          </p>
        </section>

        {/* Tjenester */}
        <section id="services" className="mb-12">
          <h2 className="text-3xl font-semibold mb-6">Våre tjenester</h2>
          <ul className="space-y-4 max-w-xl">
            <li className="bg-white p-6 rounded shadow">
              <h3 className="text-xl font-bold mb-2">Innendørs maling</h3>
              <p>Vi gir hjemmet ditt et nytt liv med kvalitetsmaling på vegger, tak og lister.</p>
            </li>
            <li className="bg-white p-6 rounded shadow">
              <h3 className="text-xl font-bold mb-2">Utendørs maling</h3>
              <p>Beskytt og forskjønn huset eller bygningen din med vår pålitelige utvendige maling.</p>
            </li>
            <li className="bg-white p-6 rounded shadow">
              <h3 className="text-xl font-bold mb-2">Tapetsering</h3>
              <p>Vi tilbyr profesjonell tapetsering med presisjon og kvalitet for et elegant resultat.</p>
            </li>
            <li className="bg-white p-6 rounded shadow">
              <h3 className="text-xl font-bold mb-2">Oppussing og andre tjenester</h3>
              <p>Vi hjelper også med lettere oppussingsarbeid og tilpasninger for et komplett resultat.</p>
            </li>
          </ul>
        </section>

        {/* Kontakt */}
        <section id="contact" className="max-w-xl">
          <h2 className="text-3xl font-semibold mb-6">Kontakt oss</h2>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow">
              <label htmlFor="name" className="block mb-2 font-medium">
                Navn
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full mb-4 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />

              <label htmlFor="email" className="block mb-2 font-medium">
                E-post
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full mb-4 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />

              <label htmlFor="message" className="block mb-2 font-medium">
                Melding
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                required
                value={formData.message}
                onChange={handleChange}
                className="w-full mb-4 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              ></textarea>

              <button
                type="submit"
                className="bg-blue-800 text-white font-semibold px-6 py-2 rounded hover:bg-blue-900 transition"
              >
                Send melding
              </button>
            </form>
          ) : (
            <div className="bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded">
              <p>Takk for at du tok kontakt! Vi svarer deg så snart som mulig.</p>
            </div>
          )}
        </section>
      </main>

      <footer className="bg-blue-800 text-white py-4 mt-16">
        <div className="container mx-auto text-center text-sm">
          &copy; {new Date().getFullYear()} Lokal Malerfirma. Alle rettigheter reservert.
        </div>
      </footer>
    </div>
  );
}

export default App;
