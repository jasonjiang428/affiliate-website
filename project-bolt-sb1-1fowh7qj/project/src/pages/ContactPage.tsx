import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Mail, Send, CheckCircle, AlertCircle, Loader2, Clock } from 'lucide-react';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [body, setBody] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !body.trim()) return;
    setStatus('sending');
    const { error } = await supabase.from('messages').insert({
      name: name.trim(),
      email: email.trim(),
      body: body.trim(),
    });
    setStatus(error ? 'error' : 'sent');
    if (!error) {
      setName('');
      setEmail('');
      setBody('');
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="font-display text-4xl font-semibold text-stone-900">Contact Us</h1>
      <p className="mt-4 text-stone-500 leading-relaxed">
        Partnership inquiries, product suggestions, or a correction to one of our reviews — we read
        everything, and we usually reply within one or two business days.
      </p>

      <div className="mt-8 grid sm:grid-cols-2 gap-4">
        <div className="flex items-start gap-3 bg-white border border-stone-200 rounded-xl p-4">
          <Mail size={18} className="text-brand-600 mt-0.5" />
          <div>
            <p className="font-semibold text-stone-900">Email</p>
            <p className="text-sm text-stone-500">hello@hearthandhome.review</p>
          </div>
        </div>
        <div className="flex items-start gap-3 bg-white border border-stone-200 rounded-xl p-4">
          <Clock size={18} className="text-brand-600 mt-0.5" />
          <div>
            <p className="font-semibold text-stone-900">Response time</p>
            <p className="text-sm text-stone-500">Within 1–2 business days</p>
          </div>
        </div>
      </div>

      {status === 'sent' ? (
        <div className="mt-8 bg-brand-50 border border-brand-200 rounded-2xl p-10 text-center">
          <CheckCircle size={44} className="mx-auto text-brand-600" />
          <p className="mt-4 font-display text-xl font-semibold text-stone-900">Message sent — thank you!</p>
          <p className="mt-2 text-sm text-stone-500">We'll get back to you by email as soon as we can.</p>
          <button
            onClick={() => setStatus('idle')}
            className="mt-6 text-sm font-semibold text-brand-700 hover:underline"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-8 bg-white border border-stone-200 rounded-2xl p-6 space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-1.5">
                Your name <span className="text-red-500">*</span>
              </label>
              <input
                id="name"
                type="text"
                required
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="What should we call you?"
                className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-1.5">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                type="email"
                required
                maxLength={200}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="So we can reply"
                className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
              />
            </div>
          </div>
          <div>
            <label htmlFor="body" className="block text-sm font-medium text-stone-700 mb-1.5">
              Message <span className="text-red-500">*</span>
            </label>
            <textarea
              id="body"
              required
              maxLength={5000}
              rows={5}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="What's on your mind?"
              className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 resize-y"
            />
          </div>

          {status === 'error' && (
            <p className="flex items-center gap-2 text-sm text-red-600">
              <AlertCircle size={16} /> Something went wrong — please check your connection and try again.
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex items-center gap-2 bg-brand-700 text-white font-semibold px-7 py-3 rounded-full hover:bg-brand-800 disabled:opacity-60 transition-colors"
          >
            {status === 'sending' ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
        </form>
      )}

      <p className="mt-6 text-sm text-stone-400">
        This is an independent review site. We have no financial relationship with the brands we cover
        beyond affiliate commissions.
      </p>
    </div>
  );
}
