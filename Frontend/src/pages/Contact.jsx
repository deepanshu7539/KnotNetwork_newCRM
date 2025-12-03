import { useRef, useState } from "react";
import Breadcrumb from "../components/Common/Breadcrumb";

const Contact = () => {
  const form = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ success: false, message: '' });
  const [validationErrors, setValidationErrors] = useState({});
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ success: false, message: '' });
    setValidationErrors({});
    
    if (form.current) {
      try {
        const formData = new FormData(form.current);
        const contactData = {
          user_name: formData.get('user_name'),
          user_email: formData.get('user_email'),
          user_phone: formData.get('user_phone'),
          subject: formData.get('subject'),
          message: formData.get('message')
        };

        const response = await fetch('/api/contact/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(contactData)
        });

        const result = await response.json();

        if (response.ok && result.success) {
          setSubmitStatus({
            success: true,
            message: result.message
          });
          
          // Reset the form after successful submission
          form.current.reset();
        } else {
          // Handle validation errors
          if (result.errors && Array.isArray(result.errors)) {
            const errors = {};
            result.errors.forEach(error => {
              errors[error.field] = error.message;
            });
            setValidationErrors(errors);
            setSubmitStatus({
              success: false,
              message: 'Please fix the validation errors below.'
            });
          } else {
            setSubmitStatus({
              success: false,
              message: result.message || 'There was an error sending your message. Please try again.'
            });
          }
        }
      } catch (error) {
        setSubmitStatus({
          success: false,
          message: 'There was an error sending your message. Please try again or contact us directly.'
        });
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <>
      {/* <Breadcrumb
        pageName="Contact Us"
        description="What are the leading network services and apps that your company uses? Do you need remote access, VoIP phone service, video conferencing, cloud storage, or high-speed internet access, for instance? Whatever your need, reach out!"
      /> */}

      <section id="contact" className="overflow-hidden py-8 md:py-10 lg:py-16">
        <div className="container max-w-6xl mx-auto">
          <div className="-mx-4 flex flex-wrap">
            <div className="w-full px-4 lg:mx-auto">
              <div
                className="wow fadeInUp shadow-three mb-12 rounded-sm bg-white px-8 py-11 sm:p-[55px] lg:mb-5 lg:px-8 xl:p-[55px]"
                data-wow-delay=".15s"
              >
                <h2 className="mb-3 text-2xl font-bold text-black sm:text-3xl lg:text-2xl xl:text-3xl">
                  Contact Us
                </h2>
                <p className="mb-12 text-base font-medium text-body-color">
                  Our support team will get back to you ASAP via email.
                </p>

                {submitStatus.message && (
                  <div
                    className={`p-4 mb-6 rounded-md ${
                      submitStatus.success
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {submitStatus.message}
                  </div>
                )}

                <form ref={form} onSubmit={handleSubmit}>
                  <div className="-mx-4 flex flex-wrap">
                    <div className="w-full px-4 md:w-1/2">
                      <div className="mb-2">
                        <label
                          htmlFor="name"
                          className="mb-3 block text-sm font-medium text-dark "
                        >
                          Your Name
                        </label>
                        <input
                          type="text"
                          name="user_name"
                          id="name"
                          placeholder="Enter your name"
                          className={`border-stroke w-full rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none focus:border-primary ${
                            validationErrors.user_name ? 'border-red-500' : ''
                          }`}
                          required
                        />
                        {validationErrors.user_name && (
                          <p className="text-red-500 text-sm mt-1">{validationErrors.user_name}</p>
                        )}
                      </div>
                    </div>
                    <div className="w-full px-4 md:w-1/2">
                      <div className="mb-2">
                        <label
                          htmlFor="email"
                          className="mb-3 block text-sm font-medium text-dark "
                        >
                          Your Email
                        </label>
                        <input
                          type="email"
                          name="user_email"
                          id="email"
                          placeholder="Enter your email"
                          className={`border-stroke w-full rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none focus:border-primary ${
                            validationErrors.user_email ? 'border-red-500' : ''
                          }`}
                          required
                        />
                        {validationErrors.user_email && (
                          <p className="text-red-500 text-sm mt-1">{validationErrors.user_email}</p>
                        )}
                      </div>
                    </div>
                    <div className="w-full px-4 md:w-1/2">
                      <div className="mb-2">
                        <label
                          htmlFor="phone"
                          className="mb-3 block text-sm font-medium text-dark "
                        >
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="user_phone"
                          id="phone"
                          placeholder="Enter your phone number"
                          className={`border-stroke w-full rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none focus:border-primary ${
                            validationErrors.user_phone ? 'border-red-500' : ''
                          }`}
                          required
                        />
                        {validationErrors.user_phone && (
                          <p className="text-red-500 text-sm mt-1">{validationErrors.user_phone}</p>
                        )}
                      </div>
                    </div>
                    <div className="w-full px-4 md:w-1/2">
                      <div className="mb-2">
                        <label
                          htmlFor="subject"
                          className="mb-3 block text-sm font-medium text-dark "
                        >
                          Subject
                        </label>
                        <input
                          type="text"
                          name="subject"
                          id="subject"
                          placeholder="Enter your subject"
                          className={`border-stroke w-full rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none focus:border-primary ${
                            validationErrors.subject ? 'border-red-500' : ''
                          }`}
                          required
                        />
                        {validationErrors.subject && (
                          <p className="text-red-500 text-sm mt-1">{validationErrors.subject}</p>
                        )}
                      </div>
                    </div>
                    <div className="w-full px-4">
                      <div className="mb-2">
                        <label
                          htmlFor="message"
                          className="mb-3 block text-sm font-medium text-dark"
                        >
                          Your Message
                        </label>
                        <textarea
                          name="message"
                          id="message"
                          rows={5}
                          placeholder="Enter your Message"
                          className={`border-stroke w-full resize-none rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none focus:border-primary ${
                            validationErrors.message ? 'border-red-500' : ''
                          }`}
                          required
                        ></textarea>
                        {validationErrors.message && (
                          <p className="text-red-500 text-sm mt-1">{validationErrors.message}</p>
                        )}
                      </div>
                    </div>
                    <div className="w-full px-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="shadow-submit rounded-sm bg-primary px-9 py-4 text-base font-medium text-white duration-300 hover:bg-primary/90 disabled:opacity-50"
                      >
                        {isSubmitting ? "Sending..." : "Submit"}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      {/* <section className="py-10 md:py-16 lg:py-10 bg-gray-50 ">
        <div className="container max-w-6xl mx-auto">
          <div className="mb-16 text-center">
            <div className="mb-4 inline-flex items-center rounded-lg bg-primary/10 px-4 py-2">
              <span className="text-base font-medium text-slate-700">
                Get In Touch
              </span>
            </div>
            <h2 className="mb-4 text-3xl font-bold text-black xl:text-sectiontitle2">
              Contact Information
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            <div className="wow fadeInUp" data-wow-delay=".15s">
              <div className="group relative rounded-lg bg-white p-8 shadow-three transition-all duration-300 hover:shadow-four">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <svg
                    className="h-6 w-6 text-slate-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h3 className="mb-4 text-xl font-bold text-black">Email Us</h3>
                <p className="text-base font-medium text-body-color">
                  support@knotnetworks.com
                </p>
                <p className="text-base font-medium text-body-color">
                  info@knotnetworks.com
                </p>
              </div>
            </div>

            <div className="wow fadeInUp" data-wow-delay=".2s">
              <div className="group relative rounded-lg bg-white p-8 shadow-three transition-all duration-300 hover:shadow-four">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <svg
                    className="h-6 w-6 text-slate-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <h3 className="mb-4 text-xl font-bold text-black">Call Us</h3>
                <p className="text-base font-medium text-body-color">
                  +1 (555) 123-4567
                </p>
                <p className="text-base font-medium text-body-color">
                  Toll Free: 1-800-KNOT-CRM
                </p>
              </div>
            </div>

            <div className="wow fadeInUp" data-wow-delay=".25s">
              <div className="group relative rounded-lg bg-white p-8 shadow-three transition-all duration-300 hover:shadow-four">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <svg
                    className="h-6 w-6 text-slate-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <h3 className="mb-4 text-xl font-bold text-black">Visit Us</h3>
                <p className="text-base font-medium text-body-color">
                  100 Main St, Suite 10
                </p>
                <p className="text-base font-medium text-body-color">
                  Springfield, DE 19701
                </p>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Team Support Section */}
      <section className="py-10 md:py-10 lg:py-10">
        <div className="container max-w-6xl mx-auto">
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-2">
            <div className="animate_left">
              <div className="mb-8 inline-flex items-center rounded-lg bg-primary/10 px-4 py-2">
                <span className="text-base font-medium text-slate-700">
                  Our Support Team
                </span>
              </div>
              <h2 className="mb-6 text-3xl font-bold text-black xl:text-sectiontitle2">
                Professional Customer Support
              </h2>
              <p className="mb-6 text-base font-medium text-body-color">
                Our dedicated support team is here to help you with any
                questions or concerns you may have. We pride ourselves on
                providing exceptional customer service and ensuring your
                satisfaction.
              </p>
              <p className="mb-6 text-base font-medium text-body-color">
                Whether you need technical assistance, have billing questions,
                or want to learn more about our services, our experienced team
                is ready to assist you 24/7.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center">
                  <svg
                    className="h-5 w-5 text-green-500 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-base font-medium text-body-color">
                    24/7 Support Available
                  </span>
                </div>
                <div className="flex items-center">
                  <svg
                    className="h-5 w-5 text-green-500 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-base font-medium text-body-color">
                    Expert Technical Team
                  </span>
                </div>
                <div className="flex items-center">
                  <svg
                    className="h-5 w-5 text-green-500 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-base font-medium text-body-color">
                    Fast Response Times
                  </span>
                </div>
              </div>
            </div>
            <div className="animate_right relative mx-auto aspect-[25/24] max-w-[500px]">
              <img
                src="/src/assets/images/hero/colleagues-working-together-call-center-with-headphones.jpg"
                alt="Customer Support Team"
                className="mx-auto max-w-full rounded-lg shadow-three lg:mr-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;


