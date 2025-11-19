import React from 'react'
import Navbar from './Navbar'

function ContactSection() {
    return (
        <>
            
                <Navbar />

                <div className="space-y-4">
                    <div>
                        <h4 className="text-sm text-gray-500">Email</h4>
                        <p className="font-medium">hello@yourdomain.com</p>
                    </div>


                    <div>
                        <h4 className="text-sm text-gray-500">Phone</h4>
                        <p className="font-medium">+91 98765 43210</p>
                    </div>


                    <div>
                        <h4 className="text-sm text-gray-500">Location</h4>
                        <p className="font-medium">Chennai, India</p>
                    </div>
                </div>


                <div className="mt-4">
                    <p className="text-xs text-gray-500">Follow me</p>
                    <div className="flex gap-3 mt-2">
                        <a className="text-sm underline" href="#" aria-label="Twitter">
                            Twitter
                        </a>
                        <a className="text-sm underline" href="#" aria-label="GitHub">
                            GitHub
                        </a>
                        <a className="text-sm underline" href="#" aria-label="LinkedIn">
                            LinkedIn
                        </a>
                    </div>
                </div>
            
        
    </>
  )
}

export default ContactSection