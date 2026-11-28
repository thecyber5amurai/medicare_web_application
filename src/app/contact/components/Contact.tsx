import { MessageCircleQuestion, SendHorizonal, Phone, Mail, MapPin, Clock, AlertCircle } from "lucide-react";
import ContactCard from "../ContactCard";
import { Button } from "../../components/ui/Button";

export default function Contact() {
    return (
        <section className="bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-screen-2xl mx-auto space-y-10">
                {/* The contact page heading */}
                <div className="text-center space-y-3">
                    <div className="inline-flex gap-2 items-center px-4 py-2 text-sm font-semibold tracking-wider bg-slate-200 text-slate-700 uppercase rounded-full w-[]">
                        <MessageCircleQuestion className="w-6 h-6 text-sky-700" />
                        <span>GET IN TOUCH</span>
                    </div>
                    <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">We're Here to Help</h1>
                    <p className="max-w-2xl mx-auto text-base text-slate-600">Have questions about appointments, clinical departments, or patient care? Reach our dedicated care team or find quick answers below.</p>
                </div>

                {/* The hospital contact inquiry form */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-screen-7xl mx-auto py-5">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                        <div className="mb-6 space-y-3">
                            <h2 className="text-2xl font-bold text-slate-900">Send an Inquiry</h2>
                            <p className="text-sm text-slate-500">Our on-duty patient coordination team will respond within 4 business hours.</p>
                        </div>
                        <form action="#" className="space-y-5">
                            <div>
                                <label htmlFor="fullName" className="block text-sm font-semibold uppercase tracking-wider text-slate-700 mb-1.5">Full Name <span className="text-red-500">*</span></label>
                                <input type="textn" id="fullName" placeholder="John Doe" required className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-400" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold uppercase tracking-wider text-slate-700 mb-1.5">Email Address <span className="text-red-500">*</span></label>
                                <input type="text" id="email" placeholder="patient@domain.com" required  className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-400"/>
                            </div>
                            <div>
                                <label htmlFor="inquiryTopic" className="block text-sm font-semibold uppercase tracking-wider text-slate-700 mb-1.5">Department / Inquiry Topic <span className="text-red-500">*</span></label>
                                <select id="inquiryTopic" required className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-400">
                                    <option value="" disabled>Select clinic department or topic....</option>
                                    <option value="appointment-scheduling">In-Clinic Appointment Scheduling</option>
                                    <option value="cardiology">Cardiology & Heart Health</option>
                                    <option value="pediatrics">Pediatrics & Family Medicine</option>
                                    <option value="orthopedics">Orthopedics & Sport Medicine</option>
                                </select>
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-semibold uppercase tracking-wider text-slate-700 mb-1.5">Message <span className="text-red-500">*</span></label>
                                <textarea id="message" rows={4} required placeholder="Please describe your inquiry, appointment preference, or clinical question..." className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-400"></textarea>
                            </div>
                            <Button variant="secondary" size="md" type="button" className="flex gap-5">
                                <SendHorizonal className="w-6 h-6" />
                                Submit Message
                            </Button>
                        </form>
                    </div>

                    {/* The hospital contact info cards section*/}
                    <div className="lg:row-span-5 space-y-4 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                        <h2 className="text-2xl font-bold text-slate-900">Direct Contact & Visiting</h2>

                        <div className="space-y-8">

                            {/* 1. Phone Card */}
                            <ContactCard
                                icon={<Phone className="w-5 h-5" />}
                                label="Direct Phone"
                                title={<span className="text-blue-900">1-800-MEDICARE</span>}
                                description="Appointments, Clinical Triage & Patient Inquiries"
                                badge={{ text: 'Nurse & Triage Desk', variant: 'blue' }}
                            />

                            {/* 2. Email Card */}
                            <ContactCard
                                icon={<Mail className="w-5 h-5" />}
                                label="Direct Email"
                                title={<span className="text-blue-600">support@medicare.health</span>}
                                description="General Inquiries, Pre-visit Records & Coordination"
                                badge={{ text: 'Response within 4 hrs', variant: 'slate' }}
                            />

                            {/* 3. Address Card */}
                            <ContactCard
                                icon={<MapPin className="w-5 h-5" />}
                                label="Clinic Address"
                                title="742 Evergreen Health Way, Suite 400"
                                description="Metro City, MC 98104 (Visitor Parking Garages P1 & P2)"
                            />

                            {/* 4. Hours Card (Using children for custom layout) */}
                            <ContactCard
                                icon={<Clock className="w-5 h-5" />}
                                label="Clinic Hours"
                                title={
                                    <div className="mt-1 space-y-1 text-slate-700 font-normal">
                                        <div className="flex justify-between">
                                            <span className="font-medium text-slate-900">Mon – Fri:</span>
                                            <span>8:00 AM – 6:00 PM</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="font-medium text-slate-900">Saturday:</span>
                                            <span>9:00 AM – 1:00 PM</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="font-medium text-slate-900">Sunday:</span>
                                            <span className="text-slate-500">Closed (Emergency on-call)</span>
                                        </div>
                                    </div>
                                }
                            />

                        </div>

                        {/* Emergency Alert Box */}
                        <div className="flex items-center gap-5 p-4 rounded-xl bg-red-50/55 border border-red-100 text-sm text-slate-700 mt-10">
                            <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                            <p>
                                For acute medical emergencies, please call <span className="font-bold text-red-600">911</span> immediately.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}