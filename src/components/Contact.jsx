import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import toast from 'react-hot-toast'

const Contact = () => {
  const formRef = useRef()
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)

    emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      formRef.current,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
      .then(() => {
        toast.success('Message sent successfully ')

        formRef.current.reset()
      })
      .catch((error) => {
        console.log(error)
        toast.error('Failed to send message - please try again later.')
      })
      .finally(() => {
        setLoading(false)
      })
  }

  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4 md:px-6">

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-center mb-10 text-gray-800 dark:text-white"
        >
            Contact Me
        </motion.h2>

        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
 
<motion.div
  initial={{ opacity: 0, x: -20 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
  className="space-y-6  p-6 rounded-2xl"
>

  {/* Title */}
  <h3 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
    Let's work together 
  </h3>

  {/* Description */}
  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
    I'm always open to new opportunities, freelance projects, or collaborations.
    Feel free to reach out anytime — I usually respond within 24 hours.
  </p>

 
  <div className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition">
    
 
    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
      📧
    </div>
 
    <div>
      <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
      <p className="font-medium text-gray-800 dark:text-white">
        omar.mohammedcs@gmail.com
      </p>
    </div>
  </div>



</motion.div>

          {/* Form */}
          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-gray-50 dark:bg-gray-700 p-6 rounded-xl shadow-md space-y-4"
          >

            {/* Name */}
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full px-4 py-2 border rounded-lg dark:bg-gray-600 dark:text-white"
            />

            {/* Email */}
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full px-4 py-2 border rounded-lg dark:bg-gray-600 dark:text-white"
            />

            <input
  type="text"
  name="subject"
  placeholder="Subject"
  required
  className="w-full px-4 py-2 border rounded-lg dark:bg-gray-600 dark:text-white"
/>

            {/* Message */}
            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              required
              className="w-full px-4 py-2 border rounded-lg dark:bg-gray-600 dark:text-white"
            ></textarea>

            {/* Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send Message'}
            </motion.button>

          </motion.form>

        </div>
      </div>
    </section>
  )
}

export default Contact