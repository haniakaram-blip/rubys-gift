'use client'

import { useState } from 'react'
import { Upload, Clock, Star, MapPin, CheckCircle } from 'lucide-react'

const guidelines = [
  {
    icon: Star,
    title: 'Handcrafted Quality',
    description: 'All items must be handmade by you. We celebrate the unique character of artisan goods.',
  },
  {
    icon: CheckCircle,
    title: 'Original Work',
    description: 'Your creations should be original designs that reflect your unique artistic vision.',
  },
  {
    icon: Clock,
    title: 'Consistent Supply',
    description: 'Ability to maintain a reliable inventory of your work for our customers.',
  },
  {
    icon: MapPin,
    title: 'Local Artist',
    description: 'Must be a local artist from the Charlotte, NC area or surrounding regions.',
  },
]

const faqs = [
  {
    question: 'What is the consignment split?',
    answer: 'We offer a competitive consignment split that supports our artists while maintaining sustainable operations. Details are discussed during the acceptance process.',
  },
  {
    question: 'How long does the review process take?',
    answer: 'We review submissions weekly and typically respond within 5-7 business days. During busy seasons, it may take up to 2 weeks.',
  },
  {
    question: 'What if I don\'t have a website or portfolio?',
    answer: 'That\'s okay! You can share images of your work directly through the form. We care about the quality and uniqueness of your creations.',
  },
  {
    question: 'Can I sell in other shops too?',
    answer: 'Absolutely! We don\'t require exclusivity. Many of our artists sell at multiple venues and online.',
  },
]

export default function SubmitPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    medium: '',
    portfolio: '',
    description: '',
    availability: '',
    hear: '',
    agree: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    alert('Thank you for your submission! We\'ll be in touch soon.')
  }

  return (
    <>
      {/* Page Header */}
      <header className="page-header">
        <div className="container">
          <span className="label mb-4 block">Join Our Community</span>
          <h1 className="display-lg mb-4">Submit Your Art</h1>
          <p className="body-md text-slate-warm max-w-lg mx-auto">
            We're always looking for talented local artists to join the Ruby's Gift family. Share your work with our community.
          </p>
        </div>
      </header>

      {/* Guidelines Section */}
      <section className="section pt-12">
        <div className="container container-narrow">
          <h2 className="heading-lg mb-12 text-center">What We're Looking For</h2>
          
          <div className="grid sm:grid-cols-2 gap-8">
            {guidelines.map((guideline) => (
              <div key={guideline.title} className="text-center p-8 bg-white border border-border">
                <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center text-amber">
                  <guideline.icon className="w-8 h-8" />
                </div>
                <h3 className="heading-md mb-3">{guideline.title}</h3>
                <p className="body-sm text-slate-warm">{guideline.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submission Form */}
      <section className="section">
        <div className="container container-narrow">
          <div className="bg-white border border-border p-8 md:p-12">
            <h2 className="heading-lg mb-4 text-center">Tell Us About Yourself</h2>
            <p className="body-md text-slate-warm text-center mb-12">
              Fill out the form below and we'll get back to you within 5-7 business days.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="form-group">
                  <label className="form-label" htmlFor="firstName">First Name *</label>
                  <input
                    type="text"
                    id="firstName"
                    className="input"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="lastName">Last Name *</label>
                  <input
                    type="text"
                    id="lastName"
                    className="input"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  />
                </div>
              </div>

              {/* Contact */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    className="input"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    className="input"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              {/* Medium */}
              <div className="form-group">
                <label className="form-label" htmlFor="medium">Primary Medium / Category *</label>
                <select
                  id="medium"
                  className="input"
                  required
                  value={formData.medium}
                  onChange={(e) => setFormData({ ...formData, medium: e.target.value })}
                >
                  <option value="">Select a category...</option>
                  <option value="jewelry">Jewelry</option>
                  <option value="pottery">Pottery & Ceramics</option>
                  <option value="paintings">Paintings & Art</option>
                  <option value="houseware">Houseware (Candles, Soaps, etc.)</option>
                  <option value="textiles">Textiles & Fiber Art</option>
                  <option value="prints">Prints & Cards</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Portfolio */}
              <div className="form-group">
                <label className="form-label" htmlFor="portfolio">Portfolio / Website URL</label>
                <input
                  type="url"
                  id="portfolio"
                  className="input"
                  placeholder="https://your-website.com"
                  value={formData.portfolio}
                  onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                />
                <p className="text-sm text-muted mt-2">Share your website, Etsy shop, or Instagram page</p>
              </div>

              {/* Description */}
              <div className="form-group">
                <label className="form-label" htmlFor="description">Tell Us About Your Work *</label>
                <textarea
                  id="description"
                  className="input min-h-[150px]"
                  required
                  placeholder="Describe your artistic style, materials you use, and what makes your work unique..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              {/* Image Upload */}
              <div className="form-group">
                <label className="form-label">Sample Images</label>
                <div className="relative">
                  <input
                    type="file"
                    id="images"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    accept="image/*"
                    multiple
                  />
                  <div className="border-2 border-dashed border-border-strong p-12 text-center hover:border-amber transition-colors">
                    <Upload className="w-10 h-10 mx-auto mb-4 text-muted" />
                    <p className="body-md mb-2">
                      Drag & drop images here or <span className="text-amber underline">browse</span>
                    </p>
                    <p className="body-sm text-muted">Upload 3-5 images of your work (JPG, PNG)</p>
                  </div>
                </div>
              </div>

              {/* Availability */}
              <div className="form-group">
                <label className="form-label" htmlFor="availability">Availability</label>
                <select
                  id="availability"
                  className="input"
                  value={formData.availability}
                  onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                >
                  <option value="">Select availability...</option>
                  <option value="fulltime">Full-time artist</option>
                  <option value="parttime">Part-time / Side business</option>
                  <option value="seasonal">Seasonal / Occasional</option>
                </select>
              </div>

              {/* How did you hear */}
              <div className="form-group">
                <label className="form-label" htmlFor="hear">How did you hear about Ruby's Gift?</label>
                <input
                  type="text"
                  id="hear"
                  className="input"
                  placeholder="Word of mouth, social media, visited the store..."
                  value={formData.hear}
                  onChange={(e) => setFormData({ ...formData, hear: e.target.value })}
                />
              </div>

              {/* Agreement */}
              <div className="form-group">
                <label className="flex items-start gap-4 cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-1 w-5 h-5 accent-amber"
                    checked={formData.agree}
                    onChange={(e) => setFormData({ ...formData, agree: e.target.checked })}
                    required
                  />
                  <span className="body-sm text-slate-warm">
                    I understand that submission does not guarantee acceptance, and I agree to the terms of consignment if accepted.
                  </span>
                </label>
              </div>

              {/* Submit */}
              <div className="text-center pt-6">
                <button type="submit" className="btn btn-primary btn-lg">
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section bg-linen">
        <div className="container container-narrow">
          <h2 className="heading-lg mb-12 text-center">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="bg-white border border-border p-8">
                <h3 className="heading-md mb-3">{faq.question}</h3>
                <p className="body-md text-slate-warm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section">
        <div className="container text-center">
          <p className="body-lg text-slate-warm mb-6">
            Have questions before submitting?
          </p>
          <a href="mailto:hello@rubysgift.com" className="btn btn-outline">
            Contact Us
          </a>
        </div>
      </section>
    </>
  )
}