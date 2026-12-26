import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import API_ENDPOINTS from './config/api';
import { business, telHref } from './config/catalog';
import { PageHeader } from './components/ui';
import { Seo } from './seo';

const materialOptions = [
  ['industrial-pipes', 'Industrial Pipes & Boiler Tubes'],
  ['ibr-certified', 'IBR Pipe Fittings & Flanges'],
  ['industrial-valves', 'Industrial Valves (Gate, Globe, Ball)'],
  ['engineering-hardware', 'Engineering Hardware & Taparia Tools'],
  ['pharma-materials', 'Pharmaceutical Packaging Aluminium Bags'],
  ['quotation', 'Custom BOQ / Bulk Project Quotation'],
  ['other', 'Other Plant Requirements'],
];

const Field = ({ label, optional, children }) => (
  <label className="block">
    <span className="mb-1.5 block font-semibold">{label}{optional && <span className="font-normal text-steel"> (optional)</span>}</span>
    {children}
  </label>
);

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const statusRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const product = params.get('product');
    const subject = params.get('subject');

    if (product) {
      setFormData(prev => ({
        ...prev,
        subject: subject || 'quotation',
        message: `I would like to inquire about ${product}. Please share availability, test certificate compliance, and quotation details.`
      }));
    }
  }, [location.search]);

  useEffect(() => {
    if (isSubmitted || submitError) statusRef.current?.focus();
  }, [isSubmitted, submitError]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setIsSubmitted(false);
    setSubmitError('');

    try {
      const response = await axios.post(`${API_ENDPOINTS.BASE_URL}/api/contact`, formData);
      
      if (response.status === 200) {
        setIsSubmitted(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          subject: '',
          message: ''
        });
      } else {
        console.error('Form submission failed with status:', response.status, response.data);
        setSubmitError('Failed to submit request. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitError(error.response?.data?.message || 'Failed to submit request. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <Seo
        title="Contact Jay Traders, Vadodara | Request a Quotation"
        description="Send your BOQ or material specifications to Jay Traders, 303/1/2 Makarpura GIDC, Vadodara. Call +91 99250 31497. Quotations within one working day."
        path="/contact"
        crumbs={[['Home', '/'], ['Contact us', '/contact']]}
        showBusiness
      />
      <PageHeader title="Request Quotation & Plant Supplies">
        <p>Submit your Bill of Quantities (BOQ), material specifications, or immediate plant maintenance requirements. Our Vadodara sales engineers quote within one working day.</p>
      </PageHeader>

      <div className="wrap grid items-start gap-x-20 gap-y-14 py-12 sm:py-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:py-20">
        <div>
          {isSubmitted ? (
            <div ref={statusRef} tabIndex={-1} role="status" className="rounded-lg bg-fog p-7 outline-none sm:p-10">
              <h2 className="h-section">Inquiry Logged Successfully</h2>
              <p className="mt-3 text-lg leading-relaxed text-steel">Your material request has been received by our Vadodara dispatch team. We will review your specs and respond within 24 hours.</p>
              <button type="button" onClick={() => setIsSubmitted(false)} className="btn btn-line mt-7">Send another request</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h2 className="display text-2xl">Material Requisition Sheet</h2>
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Contact Person">
                  <input type="text" name="name" placeholder="e.g. Rajesh Patel" autoComplete="name" value={formData.name} onChange={handleInputChange} required className="field" />
                </Field>
                <Field label="Company / Site Name" optional>
                  <input type="text" name="company" placeholder="e.g. Gujarat Refineries Ltd." autoComplete="organization" value={formData.company} onChange={handleInputChange} className="field" />
                </Field>
                <Field label="Direct Phone / WhatsApp">
                  <input type="tel" name="phone" placeholder="+91 98765 43210" autoComplete="tel" value={formData.phone} onChange={handleInputChange} required className="field" />
                </Field>
                <Field label="Official Email">
                  <input type="email" name="email" placeholder="name@company.com" autoComplete="email" value={formData.email} onChange={handleInputChange} required className="field" />
                </Field>
              </div>
              <Field label="Inquiry Vertical">
                <select name="subject" value={formData.subject} onChange={handleInputChange} required className="field">
                  <option value="">Select Material Category</option>
                  {materialOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </Field>
              <Field label="Specification Details / BOQ Quantities">
                <textarea name="message" value={formData.message} onChange={handleInputChange} required rows="7" className="field leading-relaxed" placeholder="Specify pipe schedules, valve pressure ratings, sizes, quantities, and destination pin code..." />
              </Field>
              {submitError && (
                <p ref={statusRef} tabIndex={-1} role="alert" className="rounded border border-crimson bg-[#FDF1F3] px-4 py-3 outline-none">
                  {submitError} You can also call <a href={telHref(business.phones[0])} className="text-link whitespace-nowrap">{business.phones[0]}</a>.
                </p>
              )}
              <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full sm:w-auto sm:px-8">
                {isSubmitting ? 'Processing Quotation Request...' : 'Submit Request for Quote'}
              </button>
            </form>
          )}
        </div>

        <aside aria-label="Contact details">
          <h2 className="display text-2xl">Vadodara Facility</h2>
          <dl className="mt-5 divide-y divide-mill border-y border-mill">
            <div className="py-4">
              <dt className="text-steel">Direct Lines</dt>
              <dd className="mt-1 flex flex-wrap gap-x-7 gap-y-1 text-xl font-semibold">
                {business.phones.map((phone) => <a key={phone} href={telHref(phone)} className="whitespace-nowrap py-1 hover:text-crimson hover:underline">{phone}</a>)}
              </dd>
            </div>
            <div className="py-4">
              <dt className="text-steel">Dispatch & Quotes Email</dt>
              <dd className="mt-1 text-lg font-semibold"><a href={`mailto:${business.email}`} className="break-words py-1 hover:text-crimson hover:underline">{business.email}</a></dd>
            </div>
            <div className="py-4">
              <dt className="text-steel">Warehouse Location</dt>
              <dd className="mt-1 text-lg leading-snug">
                <span className="block">303/1/2 Makarpura GIDC,<br />Near BSNL Telephone Exchange,<br />Vadodara, Gujarat - 390010</span>
                <a href={business.directions} target="_blank" rel="noopener noreferrer" className="text-link mt-2 inline-block py-1 text-base">Get directions</a>
              </dd>
            </div>
            <div className="py-4">
              <dt className="text-steel">Operating Hours</dt>
              <dd className="mt-1 text-lg leading-snug">Monday – Saturday: 9:00 AM – 7:00 PM IST<br />Sunday: Dispatch by appointment</dd>
            </div>
          </dl>
          <h3 className="mt-8 font-semibold">Makarpura Industrial Zone Map</h3>
          <div className="mt-3 h-[17.5rem] overflow-hidden rounded-lg bg-fog">
            <iframe
              title="Jay Traders Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29544.57294778869!2d73.14676148499771!3d22.237361305623025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc5ba7c433639%3A0x5bafe9e02689852c!2sJAY%20TRADERS!5e0!3m2!1sen!2sin!4v1748092120258!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ContactUs;
