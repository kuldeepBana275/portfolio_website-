import { useState } from 'react'
import { Send, Phone, Mail } from 'lucide-react'
import contactImg from '../assets/contact.png'

const Contact = () => {
  const [status, setStatus] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('Sending...')

    const formData = new FormData(e.target)
    formData.append('access_key', '9d7e0194-ebcb-4933-87bc-ebea3b0e9f55')
    formData.append('subject', 'New Portfolio Contact Message')

    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData,
    })

    const data = await res.json()
    console.log('Form response:', data)

    if (data.success) {
      setStatus('Message sent successfully!')
      e.target.reset()
    } else {
      setStatus('Something went wrong. Please try again.')
    }
  }

  return (
    <section id='contact' className='py-20 relative overflow-hidden'>
      <div className='container mx-auto px-6 max-w-6xl relative z-10'>
        <div
          className='text-center mb-6'
          data-aos='fade-up'>
          <h2 className='text-3xl sm:text-4xl font-bold mb-3
            dark:text-white text-gray-900'>
            Get In <span
              className='text-red-500 dark:text-red-400'
            >Touch</span>
          </h2>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-16
          items-center'>
          <form
            onSubmit={handleSubmit}
            className='flex flex-col gap-5 dark:bg-zinc-900/30
              bg-white/50 p-8 sm:p-10 rounded-3xl border
              dark:border-zinc-800 border-gray-100
              backdrop-blur-sm w-full max-w-xl mx-auto
              lg:mx-0 order-2 lg:order-1'
            data-aos='fade-right'>
            <input
              type='text'
              name='name'
              placeholder='Name'
              className='w-full px-5 py-4 rounded-xl border
                outline-hidden text-base transition-all
                dark:border-zinc-800 border-gray-200
                dark:bg-zinc-900/60 bg-white
                dark:text-white text-gray-800
                focus:border-red-500 dark:focus:border-red-400'
              required
            />
            <input
              type='email'
              name='email'
              placeholder='Email'
              className='w-full px-5 py-4 rounded-xl border
                outline-hidden text-base transition-all
                dark:border-zinc-800 border-gray-200
                dark:bg-zinc-900/60 bg-white
                dark:text-white text-gray-800
                focus:border-red-500 dark:focus:border-red-400'
              required
              data-aos='fade-up'
              data-aos-delay='200'
            />
            <textarea
              name='message'
              rows='5'
              placeholder='Message'
              className='w-full px-5 py-4 rounded-xl border
                outline-hidden text-base transition-all
                dark:border-zinc-800 border-gray-200
                dark:bg-zinc-900/60 bg-white
                dark:text-white text-gray-800
                focus:border-red-500 dark:focus:border-red-400'
              required
              data-aos='fade-up'
              data-aos-delay='300'
            />
            <button
              type='submit'
              className='inline-flex items-center
                justify-center gap-2 px-8 py-4 rounded-xl
                text-white font-medium text-base
                bg-red-600 hover:bg-red-700
                active:scale-98 transition-all cursor-pointer
                w-full sm:w-fit'
              data-aos='fade-up'
              data-aos-delay='300'>
              <Send size={18} />
              Send Message
            </button>

            {status && (
              <p className='text-sm dark:text-gray-300 text-gray-700'>
                {status}
              </p>
            )}

            <div className='pt-4 border-t dark:border-zinc-800 border-gray-200 flex flex-col gap-2.5 text-sm dark:text-gray-300 text-gray-700'>
              <a
                href='tel:+919589790913'
                className='inline-flex items-center gap-2 hover:text-red-500 dark:hover:text-red-400 transition'
              >
                <Phone size={16} className='text-red-500' />
                <span>+91 95897 90913</span>
              </a>
              <a
                href='mailto:kuldeepsinghchouhan275@gmail.com'
                className='inline-flex items-center gap-2 hover:text-red-500 dark:hover:text-red-400 transition break-all'
              >
                <Mail size={16} className='text-red-500 shrink-0' />
                <span>kuldeepsinghchouhan275@gmail.com</span>
              </a>
            </div>
          </form>

          <div
            className='flex justify-center w-full relative
              order-1 lg:order-2'
            data-aos='fade-left'>
            <div className='absolute inset-0 flex items-center
              justify-center pointer-events-none'>
              <div className='w-75 h-90 rounded-full
                bg-red-400/65 dark:bg-red-500/40
                blur-3xl scale-110' />
            </div>
            <img
              src={contactImg}
              alt='Contact'
              className='w-96 h-110 object-cover
                rounded-3xl relative z-10'
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact