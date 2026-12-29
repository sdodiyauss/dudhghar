import { Sun, Tag, PhoneCall } from 'lucide-react';
import Link from 'next/link';

export default function AnnouncementBar() {
  return (
    <div className="dg-announcement">
      <div className="container">
        <div className="dg-announcement-inner">
          <span className="dg-announcement-item">
            <Sun size={14} className="text-warning flex-shrink-0" />
            <span>Fresh milk delivered every morning before 7:00 AM</span>
          </span>
          <span className="dg-announcement-item dg-announcement-hide-mobile">
            <Tag size={14} className="text-warning flex-shrink-0" />
            <span>
              Use code <span className="dg-announcement-highlight">FRESH10</span> for 10% off •{' '}
              <Link href="/subscriptions" className="text-decoration-underline text-white">
                Save up to 18% on subscriptions
              </Link>
            </span>
          </span>
          <span className="dg-announcement-item dg-announcement-hide-mobile">
            <PhoneCall size={14} className="text-warning flex-shrink-0" />
            <a href="tel:+918041239800">+91 80 4123 9800</a>
          </span>
        </div>
      </div>
    </div>
  );
}
