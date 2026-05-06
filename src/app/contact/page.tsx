import { Mail, MapPin, Phone } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h1 className="text-4xl font-bold tracking-tight mb-4 text-zinc-900 dark:text-white">Contact Us</h1>
          <p className="text-zinc-500 max-w-xl mx-auto">
            Have questions, feedback, or partnership inquiries? We&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Mail, title: 'Email', detail: 'support@stationsense.in', href: 'mailto:support@stationsense.in' },
            { icon: Phone, title: 'Helpline', detail: '1800-XXX-XXXX', href: 'tel:1800XXXXXXXX' },
            { icon: MapPin, title: 'Office', detail: 'New Delhi, India', href: '#' },
          ].map((item, i) => (
            <a key={i} href={item.href}>
              <Card className="border-zinc-200 dark:border-zinc-800 hover:shadow-lg transition-shadow h-full">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="bg-emerald-100 dark:bg-emerald-900/30 p-3 rounded-2xl mb-4">
                    <item.icon className="h-6 w-6 text-emerald-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-1 text-zinc-900 dark:text-zinc-100">{item.title}</h3>
                  <p className="text-sm text-zinc-500">{item.detail}</p>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
