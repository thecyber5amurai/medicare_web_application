import {
  CircleQuestionMark,
  Clock,
  ParkingCircle,
  CalendarCheck,
  CalendarPlus,
} from "lucide-react";
import FaqItem from "../../components/contact/FaqItem";

const faqItems = [
  {
    id: "response-time",
    question: "How quickly will I receive a response to my inquiry?",
    answer:
      "Our patient coordination team responds to all online inquiries within 4 business hours during standard clinic operating times.",
    icon: <Clock className="w-5 h-5" />,
  },
  {
    id: "schedule-appointment",
    question: "How do I schedule or reschedule an in-clinic appointment?",
    answer:
      "You can book directly via the 'Book Appointment' button at the top, sign in to your Patient Portal, or call our direct scheduling desk at 1-800-MEDICARE.",
    icon: <CalendarCheck className="w-5 h-5" />,
  },
  {
    id: "first-visit",
    question: "What should I bring to my first clinic appointment?",
    answer:
      "Please bring a government-issued photo ID, your insurance card, and any relevant prior medical records or current medication lists.",
    icon: <CalendarPlus className="w-5 h-5" />,
  },
  {
    id: "parking",
    question: "Is free parking available at the medical center?",
    answer:
      "Yes, complimentary patient and visitor parking is available in Visitor Parking Garages P1 and P2 with clinic validation at reception.",
    icon: <ParkingCircle className="w-5 h-5" />,
  },
];

export default function Faqs() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-screen-2xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex gap-2 items-center px-4 py-2 text-xs font-semibold tracking-wider bg-slate-200 text-slate-700 uppercase rounded-full">
            <CircleQuestionMark className="w-6 h-6 text-sky-700" />
            <span>PATIENT FAQS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="max-w-2xl mx-auto text-base text-slate-600">
            Quick answers regarding clinic visits, appointments and medical support.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqItems.map((item) => (
            <FaqItem
              key={item.id}
              question={item.question}
              answer={item.answer}
              icon={item.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}