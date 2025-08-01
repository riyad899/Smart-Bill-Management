import React from 'react'

export const Footer = () => {
  return (
    <footer className="w-full bg-gray-900 text-white py-12 mt-8">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-2 md:mb-0">
          <span className="font-bold text-lg">BillManager</span> &copy; {new Date().getFullYear()}
        </div>
        <div className="flex flex-col md:flex-row gap-2 md:gap-6 text-sm">
          <span>Contact: support@billmanager.com</span>
          <span>Phone: +880 1234-567890</span>
          <span>Made with <span className="text-red-500">&#10084;</span> in Bangladesh</span>
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>FAQ</span>
          <span>Careers</span>
        </div>
      </div>
    </footer>
  )
}
