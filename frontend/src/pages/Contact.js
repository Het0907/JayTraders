import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle2, Clock3, Mail, MapPin, Phone, Plus, Trash2 } from 'lucide-react';
import axios from 'axios';
import API_ENDPOINTS from '../config/api';
import { business } from '../config/catalog';

const emptyForm = { name: '', email: '', phone: '', company: '', subject: '', message: '' };
const blankRow = { productName: '', quantity: '' };

const topics = [
  ['quotation', 'Bulk or custom quote'],
  ['industrial-pipes', 'Industrial pipes and boiler tubes'],
  ['ibr-certified', 'IBR fittings and flanges'],
  ['industrial-valves', 'Industrial valves'],
  ['engineering-hardware', 'Engineering hardware'],
  ['pharma-materials', 'Pharmaceutical packaging'],
  ['other', 'Other enquiry'],
];

const contactFields = [
  { name: 'name', label: 'Full name', autoComplete: 'name', required: true },
  { name: 'email', label: 'Work email', autoComplete: 'email', type: 'email', required: true },
  { name: 'phone', label: 'Phone number', autoComplete: 'tel', type: 'tel' },
  { name: 'company', label: 'Company', autoComplete: 'organization' },
];

export default function Contact() {
  const [formData, setFormData] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [mode, setMode] = useState('message');
  const [rows, setRows] = useState([blankRow]);
  const { search } = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(search);
    const product = params.get('product');
    const subject = params.get('subject');
    const validTopic = topics.some(([value]) => value === subject);
    if (product || validTopic) {
      setFormData(previous => ({
        ...previous,
        subject: validTopic ? subject : 'quotation',
        message: product
          ? 'I would like to inquire about ' + product + '. Please share pricing and availability.'
          : previous.message,
      }));
      if (product) setMode('message');
    }
  }, [search]);

  function changeField(event) {
    const { name, value } = event.target;
    setFormData(previous => ({ ...previous, [name]: value }));
  }

  function changeRow(index, field, value) {
    setRows(previous => previous.map((row, rowIndex) => (
      rowIndex === index ? { ...row, [field]: value } : row
    )));
  }

  async function submit(event) {
    event.preventDefault();
    setFeedback(null);

    const materials = rows.map(row => ({
      productName: row.productName.trim(),
      quantity: row.quantity.trim(),
    })).filter(row => row.productName || row.quantity);
    if (mode === 'list' && (!materials.length || materials.some(row => !row.productName || !row.quantity))) {
      setFeedback({ error: true, text: 'Enter a material and quantity for each item you want quoted.' });
      return;
    }

    const message = mode === 'list'
      ? materials.map((row, index) => (index + 1) + '. ' + row.productName + ' — Quantity: ' + row.quantity).join('\n')
      : formData.message.trim();
    if (!message) {
      setFeedback({ error: true, text: 'Enter the materials or specifications you need.' });
      return;
    }

    setIsSubmitting(true);
    try {
      await axios.post(API_ENDPOINTS.BASE_URL + '/api/contact', { ...formData, message });
      setFeedback({ text: 'Your request was sent. Our team will be in touch.' });
      setFormData(emptyForm);
      setRows([blankRow]);
      setMode('message');
    } catch (error) {
      setFeedback({
        error: true,
        text: error.response?.data?.message || 'We couldn’t send your request. Please try again or contact us by phone.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <section className="inner-hero">
        <div className="site-container">
          <p className="eyebrow">Sales &amp; enquiries</p>
          <h1>Request a Quote</h1>
          <p>Tell us what you need and where it’s going. We’ll confirm pricing, stock, and delivery options.</p>
        </div>
      </section>
      <div className="site-container section-space contact-layout">
        <section className="contact-panel" aria-labelledby="form-title">
          <h2 id="form-title">Your requirements</h2>
          <p>Include material grades, sizes, quantities, and delivery location where available.</p>
          <form onSubmit={submit}>
            <div className="form-fields">
              {contactFields.map(({ name, label, autoComplete, type = 'text', required }) => (
                <label className="form-field" key={name}>
                  <span>{label}{!required && <span className="field-optional"> (optional)</span>}</span>
                  <input name={name} type={type} value={formData[name]} onChange={changeField} autoComplete={autoComplete} required={required} />
                </label>
              ))}
            </div>
            <label className="form-field">
              Topic
              <select name="subject" value={formData.subject} onChange={changeField} required>
                <option value="" disabled>Select a topic</option>
                {topics.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
              </select>
            </label>
            <div className="detail-mode" role="group" aria-label="How to enter your requirements">
              <button type="button" aria-pressed={mode === 'message'} onClick={() => setMode('message')}>Write a message</button>
              <button type="button" aria-pressed={mode === 'list'} onClick={() => setMode('list')}>List materials</button>
            </div>
            {mode === 'message' ? (
              <label className="form-field">
                Message
                <textarea
                  name="message" rows={5} value={formData.message} required onChange={changeField}
                  placeholder="Specify pipe schedules, valve ratings, sizes, and quantities."
                />
              </label>
            ) : (
              <div className="detail-rows">
                {rows.map((row, index) => (
                  <div className="detail-row" key={index}>
                    <label className="form-field">
                      {index === 0 && 'Material'}
                      <input aria-label={'Material ' + (index + 1)} value={row.productName} placeholder="e.g. Gate valve"
                        onChange={event => changeRow(index, 'productName', event.target.value)} />
                    </label>
                    <label className="form-field">
                      {index === 0 && 'Quantity'}
                      <input aria-label={'Quantity ' + (index + 1)} value={row.quantity} placeholder="e.g. 20"
                        onChange={event => changeRow(index, 'quantity', event.target.value)} />
                    </label>
                    <button type="button" aria-label={'Remove material ' + (index + 1)} disabled={rows.length === 1}
                      onClick={() => setRows(previous => previous.filter((_, rowIndex) => rowIndex !== index))}>
                      <Trash2 size={18} aria-hidden="true" />
                    </button>
                  </div>
                ))}
                <button type="button" className="button button-outline" onClick={() => setRows(previous => [...previous, blankRow])}>
                  <Plus size={17} aria-hidden="true" /> Add Material
                </button>
              </div>
            )}
            <button className="button button-primary" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending…' : 'Send Quote Request'}
            </button>
          </form>
          {feedback && (
            <div className={'form-feedback' + (feedback.error ? ' form-error' : '')} role={feedback.error ? 'alert' : 'status'}>
              {!feedback.error && <CheckCircle2 size={20} aria-hidden="true" />}{feedback.text}
            </div>
          )}
        </section>

        <aside className="contact-panel" aria-labelledby="contact-title">
          <h2 id="contact-title">Contact Jay Traders</h2>
          <dl className="contact-info">
            <div><MapPin size={20} aria-hidden="true" /><div><dt>Address</dt><dd>{business.address}</dd></div></div>
            <div><Phone size={20} aria-hidden="true" /><div>
              <dt>Phone</dt>
              {business.phones.map(phone => <dd key={phone}><a href={'tel:' + phone.replaceAll(' ', '')}>{phone}</a></dd>)}
            </div></div>
            <div><Mail size={20} aria-hidden="true" /><div><dt>Email</dt><dd><a href={'mailto:' + business.email}>{business.email}</a></dd></div></div>
            <div><Clock3 size={20} aria-hidden="true" /><div><dt>Business hours</dt><dd>Monday–Saturday, 9:00 AM–7:00 PM IST</dd></div></div>
          </dl>
          <a className="button button-outline contact-directions" href={business.directions} target="_blank" rel="noreferrer">Get Directions</a>
        </aside>
      </div>
    </>
  );
}
