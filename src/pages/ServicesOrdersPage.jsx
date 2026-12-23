import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Upload,
  CheckCircle2,
  Truck,
  Sparkles,
  FileCode,
  Send,
  ArrowUpRight,
  Clock,
  Sliders,
} from 'lucide-react';
import { SERVICES, ORDER_PROCESS_STEPS, DELIVERY_TIERS } from '../data/servicesData';
import { siteConfig } from '../data/siteConfig';
import { useStudio } from '../hooks/useStudioContext';
import { SplitTextReveal } from '../animations/TextAnimations';
import { Tilt3DCard, MagneticButton } from '../animations/MouseInteractions';
import { buildWhatsAppLink } from '../utils/formatters';

export default function ServicesOrdersPage() {
  const { addEnquiry, enquiries } = useStudio();
  const [selectedService, setSelectedService] = useState(SERVICES[0].title);
  const [material, setMaterial] = useState('Matte PLA+ / Cast Acrylic');
  const [quantity, setQuantity] = useState(1);
  const [customText, setCustomText] = useState('');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [submittedTicket, setSubmittedTicket] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () =>
        setUploadedFile({ name: file.name, size: file.size, previewUrl: reader.result, isImage: true });
      reader.readAsDataURL(file);
    } else {
      setUploadedFile({ name: file.name, size: file.size, previewUrl: null, isImage: false });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    const entry = addEnquiry({
      customerName: name.trim(),
      contact: contact.trim(),
      service: selectedService,
      material,
      quantity: Number(quantity),
      customText,
      fileName: uploadedFile?.name || 'None attached',
      notes,
    });
    setSubmittedTicket(entry);
    setNotes('');
  };

  return (
    <main className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1380px] space-y-14">
        {/* Hero Intro */}
        <section className="rounded-3xl border-2 border-ink bg-pistachio-200 p-6 shadow-ink sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-ink bg-pistachio-50 px-3 py-1 font-jakarta text-xs font-bold tracking-wider text-raspberry uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Services & Custom Orders
          </span>
          <SplitTextReveal as="h1" className="mt-3 font-space text-3xl font-bold text-ink sm:text-5xl">
            From Custom Design Upload to Precision Fabrication
          </SplitTextReveal>
          <p className="mt-3 max-w-2xl font-inter text-sm leading-relaxed text-ink/80 sm:text-base">
            Configure your material, upload STL/SVG/PNG files, review our 4-step studio process,
            and submit an instant custom order enquiry with zero guesswork.
          </p>
        </section>

        {/* Available Services */}
        <section className="space-y-6">
          <div>
            <span className="font-jakarta text-xs font-bold tracking-[0.2em] text-raspberry uppercase">
              Studio Capabilities
            </span>
            <h2 className="mt-1 font-space text-3xl font-bold text-ink">Available Services</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((srv, idx) => (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Tilt3DCard className="flex h-full flex-col overflow-hidden rounded-3xl border-2 border-ink bg-pistachio-100 shadow-ink-sm">
                  <div className="aspect-[16/10] overflow-hidden border-b-2 border-ink">
                    <img
                      src={srv.image}
                      alt={srv.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-bebas text-2xl text-raspberry">{srv.code}</span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-ink bg-pistachio-200 px-2.5 py-0.5 font-jakarta text-[10px] font-bold text-ink">
                          <Clock className="h-3 w-3 text-raspberry" />
                          {srv.turnaround}
                        </span>
                      </div>
                      <h3 className="mt-1 font-sora text-lg font-bold text-ink">{srv.title}</h3>
                      <p className="font-jakarta text-xs font-semibold text-raspberry">
                        {srv.tolerance}
                      </p>
                      <p className="mt-2 font-inter text-xs leading-relaxed text-ink/80 sm:text-sm">
                        {srv.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedService(srv.title);
                        document.getElementById('order-enquiry-studio')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-ink bg-ink px-4 py-2 font-jakarta text-xs font-bold text-pistachio-100 transition-colors hover:border-raspberry hover:bg-raspberry hover:text-pistachio-50"
                    >
                      Select for Custom Order <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Step-by-Step Animated Order Process */}
        <section className="space-y-6">
          <div>
            <span className="font-jakarta text-xs font-bold tracking-[0.2em] text-raspberry uppercase">
              How It Works
            </span>
            <h2 className="mt-1 font-space text-3xl font-bold text-ink">
              Step-By-Step Order Process
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ORDER_PROCESS_STEPS.map((st, idx) => (
              <motion.div
                key={st.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="relative flex flex-col justify-between rounded-3xl border-2 border-ink bg-pistachio-100 p-6 shadow-ink-sm"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-ink bg-raspberry font-bebas text-2xl text-pistachio-50">
                      {st.step}
                    </span>
                    <span className="rounded-full border border-ink/30 bg-pistachio-200 px-3 py-1 font-jakarta text-[11px] font-bold text-ink">
                      {st.duration}
                    </span>
                  </div>
                  <h3 className="font-sora text-lg font-bold text-ink">{st.title}</h3>
                  <p className="mt-2 font-inter text-xs leading-relaxed text-ink/80 sm:text-sm">
                    {st.detail}
                  </p>
                </div>
                <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-pistachio-300">
                  <div
                    className="h-full bg-raspberry"
                    style={{ width: `${(idx + 1) * 25}%` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Custom Design Orders, Upload Your Design, Product Customization & Order Enquiry */}
        <section
          id="order-enquiry-studio"
          className="grid gap-8 rounded-3xl border-2 border-ink bg-pistachio-200 p-6 shadow-ink sm:p-10 lg:grid-cols-12"
        >
          <div className="space-y-6 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 font-jakarta text-xs font-bold tracking-wider text-raspberry uppercase">
                <Sliders className="h-3.5 w-3.5" />
                Product Customization & Upload
              </span>
              <h2 className="mt-1 font-space text-3xl font-bold text-ink">
                Custom Design Order Enquiry
              </h2>
              <p className="mt-2 font-inter text-sm leading-relaxed text-ink/80">
                Attach your CAD model, vector logo, or reference image and specify your custom
                inscription. Your enquiry receives a studio proof within 12 hours.
              </p>
            </div>

            {/* File Uploader with Preview */}
            <div className="rounded-2xl border-2 border-ink bg-pistachio-100 p-4">
              <label className="mb-2 block font-jakarta text-xs font-bold text-ink uppercase">
                Upload Your Design (STL, OBJ, SVG, DXF, PNG, JPG, PDF)
              </label>
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-ink/50 bg-pistachio-200/70 p-5 text-center transition-colors hover:border-raspberry hover:bg-pistachio-50">
                <Upload className="mb-2 h-7 w-7 text-raspberry" />
                <span className="font-jakarta text-xs font-bold text-ink">
                  {uploadedFile ? uploadedFile.name : 'Drop or select your custom design file'}
                </span>
                <span className="mt-1 font-inter text-[11px] text-ink/65">
                  Instant local preview before submitting
                </span>
                <input
                  type="file"
                  accept=".png,.jpg,.jpeg,.svg,.pdf,.stl,.obj,.3mf,.dxf"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              {uploadedFile && (
                <div className="mt-3 flex items-center gap-3 rounded-xl border border-ink bg-pistachio-50 p-2.5">
                  {uploadedFile.isImage && uploadedFile.previewUrl ? (
                    <img
                      src={uploadedFile.previewUrl}
                      alt="Uploaded design"
                      className="h-14 w-14 rounded-lg border border-ink/20 object-cover"
                    />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-ink text-raspberry">
                      <FileCode className="h-6 w-6" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-jakarta text-xs font-bold text-ink">
                      {uploadedFile.name}
                    </div>
                    <div className="font-inter text-[11px] text-ink/65">
                      {(uploadedFile.size / 1024).toFixed(1)} KB · Attached to enquiry
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Delivery Information */}
            <div className="space-y-2.5 rounded-2xl border-2 border-ink bg-pistachio-100 p-4">
              <div className="flex items-center gap-2 font-sora text-sm font-bold text-ink">
                <Truck className="h-4 w-4 text-raspberry" />
                Delivery Information
              </div>
              {DELIVERY_TIERS.map((tier) => (
                <div key={tier.zone} className="border-t border-ink/10 pt-2">
                  <div className="flex items-center justify-between font-jakarta text-xs font-bold text-ink">
                    <span>{tier.zone}</span>
                    <span className="text-raspberry">{tier.eta}</span>
                  </div>
                  <p className="font-inter text-[11px] text-ink/75">
                    {tier.cost} · {tier.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Form */}
          <div className="rounded-3xl border-2 border-ink bg-pistachio-100 p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-jakarta text-xs font-bold text-ink uppercase">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name / Studio"
                    className="w-full rounded-xl border-2 border-ink bg-pistachio-50 px-3.5 py-2.5 font-inter text-sm text-ink focus:border-raspberry focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-jakarta text-xs font-bold text-ink uppercase">
                    WhatsApp / Email *
                  </label>
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+91 ... or email@domain.com"
                    className="w-full rounded-xl border-2 border-ink bg-pistachio-50 px-3.5 py-2.5 font-inter text-sm text-ink focus:border-raspberry focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block font-jakarta text-xs font-bold text-ink uppercase">
                    Manufacturing Service
                  </label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full rounded-xl border-2 border-ink bg-pistachio-50 px-3.5 py-2.5 font-jakarta text-sm font-semibold text-ink focus:border-raspberry focus:outline-none"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block font-jakarta text-xs font-bold text-ink uppercase">
                    Quantity
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={5000}
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full rounded-xl border-2 border-ink bg-pistachio-50 px-3.5 py-2.5 font-space text-sm font-bold text-ink focus:border-raspberry focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-jakarta text-xs font-bold text-ink uppercase">
                    Preferred Material & Finish
                  </label>
                  <select
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    className="w-full rounded-xl border-2 border-ink bg-pistachio-50 px-3.5 py-2.5 font-jakarta text-xs font-bold text-ink focus:border-raspberry focus:outline-none sm:text-sm"
                  >
                    <option>Matte PLA+ / Cast Acrylic</option>
                    <option>8K Photopolymer Resin</option>
                    <option>AAA Ceramic / Stainless Sublimation</option>
                    <option>Kiln-Dried Walnut / Ash Hardwood</option>
                    <option>Brushed Anodized Aluminum / Brass</option>
                    <option>High-Density MDR Craft Board</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block font-jakarta text-xs font-bold text-ink uppercase">
                    Personalization Text / Engraving
                  </label>
                  <input
                    type="text"
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder="Names, dates, or logo text..."
                    className="w-full rounded-xl border-2 border-ink bg-pistachio-50 px-3.5 py-2.5 font-inter text-sm text-ink focus:border-raspberry focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-jakarta text-xs font-bold text-ink uppercase">
                  Project Dimensions & Creative Brief
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Describe size, colors, deadline, or packaging preferences..."
                  className="w-full rounded-xl border-2 border-ink bg-pistachio-50 px-3.5 py-2.5 font-inter text-sm text-ink focus:border-raspberry focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <MagneticButton
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-2xl border-2 border-ink bg-raspberry px-6 py-3 font-jakarta text-sm font-bold text-pistachio-50 shadow-ink-sm transition-colors hover:bg-ink"
                >
                  <Send className="h-4 w-4" />
                  Submit Studio Enquiry
                </MagneticButton>

                <a
                  href={buildWhatsAppLink(
                    siteConfig.whatsappNumber,
                    `Hello UNGAL CUSTOMIZER! Custom Order Enquiry:\nService: ${selectedService}\nMaterial: ${material}\nQty: ${quantity}\nCustom Text: ${
                      customText || 'N/A'
                    }\nFile: ${uploadedFile?.name || 'Will share in chat'}\nNotes: ${notes}`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border-2 border-ink bg-pistachio-200 px-5 py-3 font-jakarta text-xs font-bold text-ink hover:bg-ink hover:text-pistachio-100"
                >
                  Send Directly via WhatsApp <ArrowUpRight className="h-4 w-4 text-raspberry" />
                </a>
              </div>
            </form>

            {submittedTicket && (
              <div className="mt-5 rounded-2xl border-2 border-ink bg-pistachio-300 p-4">
                <div className="flex items-center gap-2 font-sora text-sm font-bold text-ink">
                  <CheckCircle2 className="h-5 w-5 text-raspberry" />
                  Enquiry Logged — Ticket #{submittedTicket.id}
                </div>
                <p className="mt-1 font-inter text-xs text-ink/80">
                  Saved for {submittedTicket.customerName} ({submittedTicket.service}, Qty:{' '}
                  {submittedTicket.quantity}). Our design team prepares digital proofs within 12
                  hours.
                </p>
              </div>
            )}

            {enquiries.length > 0 && (
              <div className="mt-5 border-t border-ink/15 pt-4">
                <div className="mb-2 font-jakarta text-xs font-bold text-ink/70 uppercase">
                  Recent Studio Enquiries ({enquiries.length})
                </div>
                <div className="space-y-2">
                  {enquiries.slice(0, 3).map((eq) => (
                    <div
                      key={eq.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-ink/25 bg-pistachio-50 px-3 py-2 text-xs"
                    >
                      <span className="font-space font-bold text-ink">
                        #{eq.id} · {eq.service}
                      </span>
                      <span className="rounded-full bg-raspberry/15 px-2 py-0.5 font-jakarta font-bold text-raspberry">
                        {eq.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
