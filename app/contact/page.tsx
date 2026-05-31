// app/contact/page.tsx

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-100 via-blue-100 to-purple-100 py-8 px-2">
      <main className="max-w-2xl mx-auto bg-white/80 rounded-2xl shadow-2xl p-8 border border-blue-200">
        <h1 className="text-4xl font-bold text-blue-700">Contact Us</h1>
        <p className="mt-4 text-gray-700">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=crissunray@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-600 hover:text-blue-600 underline"
          >
            crissunray@gmail.com
          </a>
        </p>
      </main>
    </div>
  );
}