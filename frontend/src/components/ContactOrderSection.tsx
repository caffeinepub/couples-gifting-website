import { useState } from 'react';
import { Heart, Send, CheckCircle, Loader2 } from 'lucide-react';
import { useSubmitCustomOrderInquiry } from '../hooks/useQueries';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface FormState {
  name: string;
  contactNumber: string;
  occasion: string;
  productInterest: string;
  specialMessage: string;
}

const initialForm: FormState = {
  name: '',
  contactNumber: '',
  occasion: '',
  productInterest: '',
  specialMessage: '',
};

export default function ContactOrderSection() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const submitInquiry = useSubmitCustomOrderInquiry();

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.contactNumber || !form.productInterest) return;

    try {
      await submitInquiry.mutateAsync({
        name: form.name,
        contactNumber: form.contactNumber,
        occasion: form.occasion,
        productInterest: form.productInterest,
        specialMessage: form.specialMessage,
      });
      setSubmitted(true);
      setForm(initialForm);
    } catch (err) {
      console.error('Failed to submit inquiry:', err);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28"
      style={{ background: 'linear-gradient(180deg, oklch(0.96 0.02 15 / 0.2) 0%, oklch(0.95 0.025 340 / 0.3) 100%)' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="h-px w-8" style={{ backgroundColor: 'oklch(var(--dusty-mauve))' }} />
              <span className="font-script text-xl" style={{ color: 'oklch(var(--warm-rose))' }}>
                Let's Create Something Special
              </span>
              <div className="h-px w-8" style={{ backgroundColor: 'oklch(var(--dusty-mauve))' }} />
            </div>
            <h2 className="section-heading mb-3">
              Place Your{' '}
              <span className="italic" style={{ color: 'oklch(var(--warm-rose))' }}>
                Custom Order
              </span>
            </h2>
            <p className="font-body text-base md:text-lg leading-relaxed" style={{ color: 'oklch(var(--muted-foreground))' }}>
              Tell us about your dream gift and we'll craft it with love, just for you.
            </p>
            <div className="flex items-center justify-center gap-3 mt-4">
              <div className="h-px w-12" style={{ backgroundColor: 'oklch(var(--dusty-mauve) / 0.4)' }} />
              <span style={{ color: 'oklch(var(--warm-rose))' }}>♥</span>
              <div className="h-px w-12" style={{ backgroundColor: 'oklch(var(--dusty-mauve) / 0.4)' }} />
            </div>
          </div>

          {/* Form Card */}
          <div
            className="rounded-3xl p-8 md:p-10 shadow-warm-lg border border-border/60"
            style={{ backgroundColor: 'oklch(var(--card))' }}
          >
            {submitted ? (
              /* Success State */
              <div className="text-center py-8">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{ backgroundColor: 'oklch(var(--blush))' }}
                >
                  <CheckCircle className="w-10 h-10" style={{ color: 'oklch(var(--warm-rose))' }} />
                </div>
                <h3 className="font-display text-2xl font-semibold mb-3" style={{ color: 'oklch(var(--foreground))' }}>
                  Your Order is Received! 🌹
                </h3>
                <p className="font-body text-base leading-relaxed mb-2" style={{ color: 'oklch(var(--muted-foreground))' }}>
                  Thank you for choosing LoveNest Gifts. We've received your inquiry and will reach out to you soon to craft your perfect gift.
                </p>
                <p className="font-script text-lg" style={{ color: 'oklch(var(--warm-rose))' }}>
                  Made with love, just for you ♥
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-outline-rose mt-6"
                >
                  Place Another Order
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name & Contact Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-body text-sm font-medium" style={{ color: 'oklch(var(--foreground))' }}>
                      Your Name <span style={{ color: 'oklch(var(--warm-rose))' }}>*</span>
                    </Label>
                    <Input
                      id="name"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="e.g. Priya Sharma"
                      required
                      className="rounded-xl font-body"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact" className="font-body text-sm font-medium" style={{ color: 'oklch(var(--foreground))' }}>
                      Contact Number <span style={{ color: 'oklch(var(--warm-rose))' }}>*</span>
                    </Label>
                    <Input
                      id="contact"
                      value={form.contactNumber}
                      onChange={(e) => handleChange('contactNumber', e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      required
                      className="rounded-xl font-body"
                    />
                  </div>
                </div>

                {/* Occasion */}
                <div className="space-y-2">
                  <Label htmlFor="occasion" className="font-body text-sm font-medium" style={{ color: 'oklch(var(--foreground))' }}>
                    Occasion
                  </Label>
                  <Input
                    id="occasion"
                    value={form.occasion}
                    onChange={(e) => handleChange('occasion', e.target.value)}
                    placeholder="e.g. Anniversary, Birthday, Valentine's Day..."
                    className="rounded-xl font-body"
                  />
                </div>

                {/* Product Interest */}
                <div className="space-y-2">
                  <Label htmlFor="product" className="font-body text-sm font-medium" style={{ color: 'oklch(var(--foreground))' }}>
                    Product Interest <span style={{ color: 'oklch(var(--warm-rose))' }}>*</span>
                  </Label>
                  <Select
                    value={form.productInterest}
                    onValueChange={(val) => handleChange('productInterest', val)}
                    required
                  >
                    <SelectTrigger className="rounded-xl font-body">
                      <SelectValue placeholder="Select a product category..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Gift Combos">🎁 Gift Combos</SelectItem>
                      <SelectItem value="Bouquets">🌹 Bouquets</SelectItem>
                      <SelectItem value="T-Shirts">👕 Custom T-Shirts</SelectItem>
                      <SelectItem value="Letters & Cards">💌 Letters & Cards</SelectItem>
                      <SelectItem value="Name Plates">🏠 Lipan Art Name Plates</SelectItem>
                      <SelectItem value="Multiple Items">✨ Multiple Items / Full Combo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Special Message */}
                <div className="space-y-2">
                  <Label htmlFor="message" className="font-body text-sm font-medium" style={{ color: 'oklch(var(--foreground))' }}>
                    Special Message / Requirements
                  </Label>
                  <Textarea
                    id="message"
                    value={form.specialMessage}
                    onChange={(e) => handleChange('specialMessage', e.target.value)}
                    placeholder="Tell us about your special requirements, names to include, colors you love, or any personal touch you'd like..."
                    rows={4}
                    className="rounded-xl font-body resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitInquiry.isPending || !form.name || !form.contactNumber || !form.productInterest}
                  className="btn-rose w-full py-3.5 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitInquiry.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending with Love...
                    </>
                  ) : (
                    <>
                      <Heart className="w-4 h-4 fill-current" />
                      Send My Order Request
                    </>
                  )}
                </button>

                {submitInquiry.isError && (
                  <p className="text-center text-sm font-body" style={{ color: 'oklch(var(--destructive))' }}>
                    Something went wrong. Please try again.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
