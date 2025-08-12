/* Pearson AI — Sleek, Modern Funnel Website with Interactive Background, Video Slots, and Reviews */
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const LEAD_WEBHOOK_URL = 'https://example.com/lead-webhook'

export default function PearsonAI() {
  const [modalOpen, setModalOpen] = useState(true)
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [submitting, setSubmitting] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function submitLead(e) {
    e.preventDefault()
    if (!form.name || !form.email || !form.phone) return alert('Please complete all fields')
    setSubmitting(true)
    try {
      await fetch(LEAD_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      setModalOpen(false)
    } catch (err) {
      console.error('Lead submit failed', err)
      alert('Submission failed.')
    } finally {
      setSubmitting(false)
    }
  }

  const backgroundStyle = {
    background: `radial-gradient(circle at ${mousePosition.x / window.innerWidth * 100}% ${mousePosition.y / window.innerHeight * 100}%, rgba(14,165,233,0.2), transparent 40%), linear-gradient(to bottom, #021124, #0b1220)`
  }

  return (
    <div style={backgroundStyle} className="min-h-screen text-white antialiased transition-colors duration-200">
      <nav className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center shadow-xl">
            <span className="font-bold text-black">P</span>
          </div>
          <div>
            <div className="text-lg font-semibold">Pearson AI</div>
            <div className="text-xs text-slate-300">AI for Real Estate • Home Services • Dentistry</div>
          </div>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="bg-gradient-to-r from-cyan-400 to-blue-500 text-black px-4 py-2 rounded-2xl font-semibold shadow-lg"
        >Book a Free Strategy Call</button>
      </nav>

      <header className="max-w-6xl mx-auto px-6 py-12 text-center">
        <motion.h1 initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }} className="text-4xl md:text-5xl font-extrabold leading-tight">
          Revolutionize Your Business with Pearson AI
        </motion.h1>
        <p className="mt-4 text-slate-300 max-w-3xl mx-auto">
          Our AI systems work for you 24/7 — capturing leads, automating follow-ups, and increasing conversions in real estate, home services, and dentistry.
        </p>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="rounded-3xl overflow-hidden border border-white/5 shadow-2xl bg-black/20">
          <video className="w-full h-64 object-cover" controls poster="/video1-thumbnail.jpg"></video>
          <div className="p-4">How Pearson AI benefits your business.</div>
        </div>
        <div className="rounded-3xl overflow-hidden border border-white/5 shadow-2xl bg-black/20">
          <video className="w-full h-64 object-cover" controls poster="/video2-thumbnail.jpg"></video>
          <div className="p-4">Pricing and plans for your needs.</div>
        </div>
        <div className="rounded-3xl overflow-hidden border border-white/5 shadow-2xl bg-black/20">
          <video className="w-full h-64 object-cover" controls poster="/video3-thumbnail.jpg"></video>
          <div className="p-4">How we ensure trust and transparency.</div>
        </div>
      </section>

      <section className="bg-black/30 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10">What Our Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-6 rounded-3xl bg-white/5 border border-white/10 shadow-lg">
                <p className="text-slate-300 mb-4">“Pearson AI completely transformed how we handle leads — our closing rate has doubled!”</p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500"></div>
                  <div>
                    <div className="font-semibold">Client {i}</div>
                    <div className="text-xs text-slate-400">Industry Professional</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={(e) => { if (e.target === e.currentTarget) setModalOpen(false) }}>
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            className="w-full max-w-2xl bg-gradient-to-br from-[#071a2a] to-[#0b1220] p-6 rounded-3xl border border-white/6 shadow-2xl"
          >
            <div className="flex justify-between items-center">
              <h4 className="text-2xl font-bold">Before you continue — tell us who you are</h4>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>
            <form onSubmit={submitLead} className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
              <input name="name" value={form.name} onChange={handleChange} className="p-3 rounded-xl bg-white/5 border border-white/6" placeholder="Full name" />
              <input name="email" value={form.email} onChange={handleChange} className="p-3 rounded-xl bg-white/5 border border-white/6" placeholder="Email" />
              <input name="phone" value={form.phone} onChange={handleChange} className="p-3 rounded-xl bg-white/5 border border-white/6" placeholder="Phone" />
              <div className="md:col-span-3 flex items-center justify-end mt-2">
                <button type="submit" disabled={submitting} className="px-4 py-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-semibold">Continue</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  )
}
