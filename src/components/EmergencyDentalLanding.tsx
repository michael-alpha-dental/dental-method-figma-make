import { ServiceLandingPage } from './ServiceLandingPage';
import { AlertCircle, Phone, Clock, Shield } from 'lucide-react';

export function EmergencyDentalLanding() {
  const serviceData = {
    serviceTitle: "Emergency Dental Care When You Need It Most",
    serviceDescription: "Dental emergencies don't wait for convenient times. Whether it's severe pain, a broken tooth, or an urgent dental issue, our team in Dallas is here to provide immediate, expert care when you need it most.",
    category: "EMERGENCY DENTISTRY",
    heroImage: "https://images.unsplash.com/photo-1653508311277-1ecf6ee52c5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW50YWwlMjB0ZWFtJTIwc3RhbmRpbmclMjBvdXRzaWRlJTIwY2xpbmljfGVufDF8fHx8MTc2NDk4NDgyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    
    relatedServices: [
      {
        title: "Severe Toothache",
        description: "Immediate relief for dental pain and discomfort. We diagnose the cause and provide effective treatment to eliminate your pain.",
        link: "/services/emergency-dental",
        icon: AlertCircle
      },
      {
        title: "Broken or Chipped Tooth",
        description: "Fast repair for damaged teeth using advanced bonding, crowns, or veneers to restore function and appearance.",
        link: "/services/emergency-dental",
        icon: Shield
      },
      {
        title: "Knocked-Out Tooth",
        description: "Time-sensitive care to potentially save your tooth. Call immediately for the best chance of successful reimplantation.",
        link: "/services/emergency-dental",
        icon: Clock
      },
      {
        title: "Lost Filling or Crown",
        description: "Same-day replacement of lost dental work to protect your tooth and prevent further damage or sensitivity.",
        link: "/services/emergency-dental",
        icon: Shield
      }
    ],

    processTitle: "What to Do in a Dental Emergency",
    processContent: [
      "When a dental emergency strikes, quick action can make all the difference. At The Dental Method in Dallas, TX, we prioritize emergency cases and offer same-day appointments whenever possible. The first step is always to call us immediately at (214) 555-0123 — our team will guide you through immediate care steps while we prepare to see you.",
      "For knocked-out teeth, time is critical. Gently rinse the tooth without touching the root, try to place it back in the socket if possible, or keep it in milk or saliva. For severe pain, rinse with warm salt water and take over-the-counter pain medication as directed. Apply a cold compress to reduce swelling.",
      "Our experienced team is equipped with advanced technology to diagnose and treat your emergency quickly and effectively. We focus on immediate pain relief, stabilization, and creating a treatment plan to fully resolve the issue. Don't wait — dental emergencies require prompt professional care to prevent complications and save your tooth."
    ],

    processSteps: [
      {
        number: 1,
        title: "Call Immediately",
        description: "Contact us right away at (214) 555-0123. Our team will assess your situation over the phone and provide immediate guidance while scheduling your emergency appointment. We prioritize urgent cases and can often see you within hours."
      },
      {
        number: 2,
        title: "Emergency Examination",
        description: "When you arrive, we'll perform a thorough examination including X-rays if needed. Our focus is on diagnosing the issue quickly and accurately so we can provide the most effective treatment immediately."
      },
      {
        number: 3,
        title: "Immediate Treatment",
        description: "We'll address your emergency with appropriate treatment to relieve pain, stabilize the situation, and prevent further damage. Whether it's a root canal, extraction, repair, or temporary restoration, we'll get you comfortable and on the path to recovery."
      }
    ],

    reviews: [
      {
        name: "Michael Robertson",
        rating: 5,
        text: "I broke my front tooth on a Friday night and was in a panic. Dr. Stegall saw me Saturday morning and completely fixed it. You can't even tell it was broken. Absolutely incredible service!"
      },
      {
        name: "Jennifer Lewis",
        rating: 5,
        text: "Severe toothache on Sunday — called the emergency line and was seen within 2 hours. The pain relief was immediate. This team is professional, compassionate, and truly cares about their patients."
      },
      {
        name: "David Martinez",
        rating: 5,
        text: "My son knocked out his tooth during a basketball game. We called immediately, and they walked us through what to do and got us in right away. They saved the tooth! Forever grateful to this amazing team."
      },
      {
        name: "Sarah Thompson",
        rating: 5,
        text: "Lost a crown on a weekend and was in so much pain. Dr. Stegall fit me in that same day, replaced it, and I felt immediate relief. This practice goes above and beyond for their patients."
      }
    ],

    gallery: [
      "https://images.unsplash.com/photo-1606811951628-f1a5272df4ec?w=600",
      "https://images.unsplash.com/photo-1598531228433-d9f0cb960816?w=600",
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600",
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600"
    ]
  };

  return <ServiceLandingPage {...serviceData} />;
}