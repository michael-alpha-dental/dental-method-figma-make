export interface ServiceData {
  id: string;
  name: string;
  tagline: string;
  category: string;
  heroImage: string;
  sections: {
    whatIs: {
      title: string;
      content: string[];
    };
    benefits: {
      title: string;
      subtitle: string;
      items: Array<{
        icon: string;
        title: string;
        description: string;
      }>;
    };
    whoBenefits: {
      title: string;
      content: string[];
      image: string;
    };
    technology: {
      title: string;
      content: string[];
      image: string;
    };
    whatToExpect: {
      title: string;
      content: string[];
      beforeItems: string[];
      afterItems: string[];
    };
  };
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  reviews: Array<{
    name: string;
    rating: number;
    text: string;
    date: string;
  }>;
}

export const servicesData: Record<string, ServiceData> = {
  'teeth-whitening': {
    id: 'teeth-whitening',
    name: 'Professional Teeth Whitening',
    tagline: 'Brighten your smile with safe, effective professional whitening treatments that deliver stunning results in just one visit.',
    category: 'Cosmetic Dentistry',
    heroImage: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800',
    sections: {
      whatIs: {
        title: 'What is Professional Teeth Whitening?',
        content: [
          'Professional teeth whitening is an advanced cosmetic dental procedure designed to remove stains and discoloration, revealing a brighter, more radiant smile. Unlike over-the-counter products, our professional-grade treatments use carefully formulated whitening agents that penetrate deep into the enamel to break down stubborn stains caused by coffee, wine, tobacco, and natural aging.',
          'At The Dental Method, we utilize state-of-the-art whitening technology that delivers dramatic results in a safe, controlled environment. Our process begins with a thorough examination to ensure your teeth and gums are healthy enough for whitening. We then apply a high-concentration whitening gel that is activated by a specialized LED light, accelerating the whitening process while protecting your enamel.',
          'The entire procedure is performed by our experienced dental professionals who monitor every step to ensure optimal results and your complete comfort. Whether you\'re preparing for a special event or simply want to enhance your everyday confidence, professional teeth whitening offers a transformative solution that delivers results you can see immediately.'
        ]
      },
      benefits: {
        title: 'Benefits of Professional Whitening',
        subtitle: 'Discover why thousands of patients choose professional teeth whitening at The Dental Method',
        items: [
          { icon: 'Sparkles', title: 'Dramatically Whiter Smile', description: 'Professional-grade whitening that delivers results 4-8 shades brighter than your current smile.' },
          { icon: 'Shield', title: 'Safe & Effective', description: 'FDA-approved treatments administered by licensed professionals to protect your enamel.' },
          { icon: 'Clock', title: 'Fast Results', description: 'See noticeable improvements in just one visit, with full results in 1-2 sessions.' }
        ]
      },
      whoBenefits: {
        title: 'Who Benefits from Teeth Whitening?',
        content: [
          'Professional teeth whitening is ideal for anyone looking to enhance their smile and boost their confidence. Whether you have discoloration from years of coffee consumption, tobacco use, or simply natural aging, our advanced whitening treatments can help restore your teeth\'s natural brilliance.',
          'Perfect candidates include professionals preparing for important presentations, individuals planning weddings or special events, or anyone who wants to make a lasting first impression. Even patients with moderate to severe staining can achieve remarkable results with our customized whitening protocols.'
        ],
        image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600'
      },
      technology: {
        title: 'Advanced Whitening Technology',
        content: [
          'At The Dental Method, we invest in the latest dental technology to ensure you receive the most effective and comfortable whitening experience possible. Our state-of-the-art LED light-activated whitening system represents the pinnacle of cosmetic dentistry, combining powerful results with gentle care.',
          'We use professional-grade whitening gels that contain optimal concentrations of hydrogen peroxide or carbamide peroxide, carefully selected based on your individual needs. These pharmaceutical-grade formulations are far superior to drugstore alternatives, delivering results that are both faster and longer-lasting.',
          'Our proprietary technique includes custom-fitted trays that ensure even application and prevent gum irritation, while our advanced LED activation system enhances the whitening process without generating excessive heat. This combination of cutting-edge technology and expert application guarantees beautiful, natural-looking results.'
        ],
        image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=700'
      },
      whatToExpect: {
        title: 'What to Expect During Your Visit',
        content: [
          'Your teeth whitening journey at The Dental Method begins with a comprehensive consultation where we assess your dental health, discuss your whitening goals, and create a personalized treatment plan. We take the time to understand your expectations and answer all your questions, ensuring you feel confident and informed before we begin.',
          'On the day of your treatment, we start by protecting your gums and soft tissues with a special barrier. We then carefully apply our professional-grade whitening gel to your teeth and activate it with our LED light system. The process typically takes 60-90 minutes, during which you can relax in our comfortable treatment chairs. Many patients use this time to catch up on their favorite shows or simply unwind.',
          'After the treatment, you\'ll immediately notice a dramatic difference in the brightness of your smile. We provide you with detailed aftercare instructions to help maintain your results, including recommendations for touch-up treatments and tips for avoiding future staining. Most patients experience little to no sensitivity, and any minor discomfort typically resolves within 24 hours.'
        ],
        beforeItems: [
          'Schedule a dental cleaning 1-2 weeks prior',
          'Brush and floss thoroughly before your visit',
          'Avoid staining foods 24 hours before treatment'
        ],
        afterItems: [
          'Avoid dark beverages for 48 hours',
          'Use sensitivity toothpaste if needed',
          'Maintain good oral hygiene habits'
        ]
      }
    },
    faqs: [
      { question: 'Is teeth whitening safe?', answer: 'Yes, professional teeth whitening is completely safe when performed by licensed dental professionals. We use FDA-approved whitening agents in carefully controlled concentrations to protect your enamel while delivering stunning results. Our team monitors the entire process to ensure your comfort and safety.' },
      { question: 'How long do teeth whitening results last?', answer: 'With proper care, professional teeth whitening results typically last 1-3 years. The longevity depends on your oral hygiene habits and lifestyle choices. Avoiding staining foods and beverages, regular brushing, and periodic touch-ups can help maintain your bright smile longer.' },
      { question: 'Will teeth whitening cause sensitivity?', answer: 'Some patients experience temporary sensitivity during or after whitening, but we take steps to minimize this. We use desensitizing treatments and can adjust the strength of the whitening solution to ensure your comfort. Any sensitivity typically resolves within 24-48 hours.' },
      { question: 'How much whiter will my teeth get?', answer: 'Most patients see their teeth become 4-8 shades whiter after professional treatment. Results vary based on the natural color of your teeth and the type of staining present. During your consultation, we\'ll discuss realistic expectations for your specific situation.' },
      { question: 'What\'s the difference between professional and over-the-counter whitening?', answer: 'Professional whitening uses higher-concentration agents that are carefully applied by trained dentists, delivering faster and more dramatic results. Over-the-counter products are less effective and can take weeks to show minimal improvement. Professional treatment is also customized to your needs and monitored for safety.' }
    ],
    reviews: [
      { name: 'Sarah Martinez', rating: 5, text: 'I\'m absolutely thrilled with my teeth whitening results! The team at The Dental Method made the entire process comfortable and the results are beyond what I expected. My smile has never looked better!', date: '2 weeks ago' },
      { name: 'Michael Chen', rating: 5, text: 'Professional, thorough, and amazing results. I was nervous about sensitivity but they took great care of me. My teeth are 6 shades whiter and I couldn\'t be happier!', date: '1 month ago' },
      { name: 'Jennifer Thompson', rating: 5, text: 'The Dental Method exceeded all my expectations. From the consultation to the final result, everything was top-notch. I\'m smiling with confidence again!', date: '3 weeks ago' }
    ]
  },

  'veneers': {
    id: 'veneers',
    name: 'Porcelain Veneers',
    tagline: 'Transform your smile with custom-crafted porcelain veneers that create a flawless, natural-looking appearance.',
    category: 'Cosmetic Dentistry',
    heroImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800',
    sections: {
      whatIs: {
        title: 'What are Porcelain Veneers?',
        content: [
          'Porcelain veneers are ultra-thin, custom-made shells of tooth-colored materials designed to cover the front surface of teeth to improve your appearance. These shells are bonded to the front of the teeth, changing their color, shape, size, or length to create a beautiful, natural-looking smile that can last for decades.',
          'At The Dental Method, our veneers are crafted from the highest quality dental porcelain, meticulously designed to match the natural translucency and luster of your teeth. Each veneer is custom-created by master ceramists to complement your facial features, skin tone, and personal aesthetic preferences, ensuring results that look completely natural.',
          'Veneers can address a wide range of cosmetic concerns including discolored teeth that don\'t respond to whitening, worn enamel, chipped or broken teeth, misalignment, uneven teeth, and gaps between teeth. The result is a stunning, Hollywood-worthy smile that enhances your confidence and transforms your entire appearance.'
        ]
      },
      benefits: {
        title: 'Benefits of Porcelain Veneers',
        subtitle: 'Why veneers are the gold standard in smile transformation',
        items: [
          { icon: 'Award', title: 'Natural Appearance', description: 'High-quality porcelain mimics the light-reflecting properties of natural teeth for an incredibly realistic look.' },
          { icon: 'Shield', title: 'Stain Resistant', description: 'Porcelain is highly resistant to staining from coffee, wine, and other common culprits.' },
          { icon: 'Sparkles', title: 'Complete Transformation', description: 'Address multiple cosmetic issues simultaneously for a total smile makeover.' }
        ]
      },
      whoBenefits: {
        title: 'Who is a Good Candidate for Veneers?',
        content: [
          'Veneers are ideal for patients who have good oral health but are dissatisfied with the appearance of their smile. Whether you\'re dealing with stubborn discoloration, chips, cracks, gaps, or minor misalignment, veneers offer a comprehensive solution that can address multiple concerns simultaneously.',
          'The best candidates have realistic expectations, maintain good oral hygiene, and have sufficient tooth enamel for bonding. Veneers are particularly popular among professionals, public speakers, and anyone who wants to make a powerful first impression. Even patients who have tried other cosmetic treatments without satisfactory results often find that veneers provide the dramatic transformation they\'ve been seeking.'
        ],
        image: 'https://images.unsplash.com/photo-1606811951938-5c7ff0049bd7?w=600'
      },
      technology: {
        title: 'Advanced Veneer Technology',
        content: [
          'The Dental Method utilizes cutting-edge digital smile design technology to plan your veneer treatment with precision. Using advanced 3D imaging and computer-aided design, we can show you a preview of your new smile before any work begins, ensuring you\'re completely satisfied with the planned outcome.',
          'Our laboratory partners use the latest ceramic materials and fabrication techniques to create veneers that are incredibly thin yet remarkably strong. These ultra-thin veneers require minimal tooth preparation, preserving more of your natural tooth structure while still delivering stunning results.',
          'We employ precise shade-matching technology and work closely with master ceramists who hand-craft each veneer to achieve perfect color, translucency, and shape. The result is a smile that looks completely natural and complements your unique facial features beautifully.'
        ],
        image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=700'
      },
      whatToExpect: {
        title: 'The Veneer Process: What to Expect',
        content: [
          'Your veneer journey begins with a comprehensive consultation where we discuss your goals, examine your teeth, and create a customized treatment plan. We\'ll take detailed impressions and photographs, and use digital imaging to show you a preview of your potential results. This is your opportunity to ask questions and ensure we understand exactly what you want to achieve.',
          'During the preparation appointment, we carefully prepare your teeth by removing a small amount of enamel to make room for the veneers. We take precise impressions and create temporary veneers for you to wear while your custom porcelain veneers are being crafted in our laboratory. This process typically takes 2-3 weeks.',
          'At your final appointment, we remove the temporary veneers and carefully bond your new porcelain veneers to your teeth using specialized dental cement. We make any necessary adjustments to ensure perfect fit, bite, and appearance. After polishing, you\'ll leave with a stunning new smile that can last 10-15 years or more with proper care.'
        ],
        beforeItems: [
          'Maintain excellent oral hygiene leading up to treatment',
          'Complete any necessary dental work beforehand',
          'Discuss your aesthetic goals in detail with your dentist'
        ],
        afterItems: [
          'Avoid biting hard objects or using teeth as tools',
          'Wear a nightguard if you grind your teeth',
          'Maintain regular dental cleanings and checkups'
        ]
      }
    },
    faqs: [
      { question: 'How long do porcelain veneers last?', answer: 'With proper care, porcelain veneers typically last 10-15 years or even longer. Their longevity depends on your oral hygiene habits, diet, and lifestyle. Regular dental checkups, good brushing and flossing, and avoiding habits like teeth grinding can help maximize the lifespan of your veneers.' },
      { question: 'Are veneers painful to get?', answer: 'The veneer process is generally not painful. We use local anesthesia during the preparation phase to ensure your comfort. Some patients experience minor sensitivity afterward, but this typically subsides quickly. Most people find the process much easier than they anticipated.' },
      { question: 'Can veneers fix crooked teeth?', answer: 'Veneers can address minor alignment issues and create the appearance of straighter teeth. However, for significant orthodontic problems, we may recommend braces or clear aligners first. During your consultation, we\'ll assess your specific situation and recommend the best approach.' },
      { question: 'Will my veneers look natural?', answer: 'Absolutely. Our porcelain veneers are custom-crafted to match your natural teeth in color, translucency, and texture. We take great care to ensure they complement your facial features and look completely natural. Many people won\'t be able to tell you have veneers—they\'ll just notice your beautiful smile.' },
      { question: 'How much tooth structure needs to be removed?', answer: 'Modern ultra-thin veneers require minimal tooth preparation, typically removing only 0.5mm of enamel. This conservative approach preserves most of your natural tooth structure while still allowing the veneer to bond securely and look natural.' }
    ],
    reviews: [
      { name: 'Amanda Richards', rating: 5, text: 'My veneers completely transformed my smile! I was so self-conscious about my chipped and discolored teeth, but now I can\'t stop smiling. The Dental Method team was amazing throughout the entire process.', date: '1 month ago' },
      { name: 'David Park', rating: 5, text: 'Best investment I\'ve ever made. The veneers look incredibly natural and have given me so much confidence. Dr. Smith is a true artist!', date: '3 weeks ago' },
      { name: 'Lisa Chen', rating: 5, text: 'I researched veneers for years before finally taking the plunge. The Dental Method exceeded all my expectations. The process was smooth, painless, and the results are stunning!', date: '2 months ago' }
    ]
  },

  'dental-implants': {
    id: 'dental-implants',
    name: 'Dental Implants',
    tagline: 'Restore your smile with permanent, natural-looking dental implants that function just like your real teeth.',
    category: 'Restorative Dentistry',
    heroImage: 'https://images.unsplash.com/photo-1609840114035-3c981960afdd?w=800',
    sections: {
      whatIs: {
        title: 'What are Dental Implants?',
        content: [
          'Dental implants are the most advanced and permanent solution for replacing missing teeth. Unlike dentures or bridges, implants are surgically placed titanium posts that integrate with your jawbone, serving as artificial tooth roots. Once healed, they support custom-crafted crowns that look, feel, and function exactly like natural teeth.',
          'At The Dental Method, we use state-of-the-art implant systems that have been proven through decades of research and millions of successful procedures worldwide. The titanium post fuses with your bone through a process called osseointegration, creating a stable foundation that can last a lifetime with proper care.',
          'Dental implants offer a comprehensive solution that not only restores your ability to eat and speak confidently but also preserves your facial structure by preventing bone loss that occurs when teeth are missing. Whether you\'re replacing a single tooth, multiple teeth, or need a full arch restoration, implants provide a permanent, worry-free solution.'
        ]
      },
      benefits: {
        title: 'Benefits of Dental Implants',
        subtitle: 'The superior choice for tooth replacement',
        items: [
          { icon: 'Shield', title: 'Permanent Solution', description: 'Unlike bridges or dentures, implants can last a lifetime with proper care and maintenance.' },
          { icon: 'Smile', title: 'Natural Function', description: 'Eat, speak, and smile with confidence—implants function just like your natural teeth.' },
          { icon: 'Award', title: 'Preserves Bone', description: 'Prevents jawbone deterioration that occurs with missing teeth, maintaining facial structure.' }
        ]
      },
      whoBenefits: {
        title: 'Who Needs Dental Implants?',
        content: [
          'Dental implants are ideal for anyone who has lost one or more teeth due to injury, decay, gum disease, or other causes. If you\'re tired of dealing with uncomfortable dentures, gaps in your smile, or difficulty eating your favorite foods, implants offer a permanent solution that restores full function and aesthetics.',
          'The best candidates have adequate bone density to support the implant, healthy gums, and are committed to maintaining good oral hygiene. Even if you\'ve been told you don\'t have enough bone, we offer bone grafting procedures that can make implants possible. Implants are particularly beneficial for active individuals who want a worry-free solution and patients looking to preserve their long-term oral health.'
        ],
        image: 'https://images.unsplash.com/photo-1606811951628-f1a5272df4ec?w=600'
      },
      technology: {
        title: 'Advanced Implant Technology',
        content: [
          'The Dental Method employs cutting-edge 3D CBCT imaging technology to plan your implant procedure with precision. This advanced imaging allows us to assess bone density, identify critical anatomical structures, and determine the optimal implant position before surgery begins, ensuring the best possible outcome.',
          'We use premium implant systems from world-leading manufacturers, featuring surface treatments that promote faster and stronger osseointegration. Our digital workflow includes computer-guided implant placement, which increases accuracy and reduces healing time compared to traditional freehand techniques.',
          'For patients who need multiple implants or full arch restorations, we offer advanced solutions like All-on-4 technology, which can replace an entire arch of teeth with just four strategically placed implants. We also utilize same-day tooth technology in select cases, allowing you to leave with temporary teeth the same day as implant placement.'
        ],
        image: 'https://images.unsplash.com/photo-1588776814332-c6d5c5e42b1f?w=700'
      },
      whatToExpect: {
        title: 'The Implant Process: What to Expect',
        content: [
          'Your implant journey begins with a comprehensive evaluation including 3D imaging, health assessment, and treatment planning. We\'ll discuss your options, timeline, and costs in detail. If you need bone grafting or other preparatory procedures, we\'ll complete those first and allow proper healing time before implant placement.',
          'The implant placement procedure is performed under local anesthesia or sedation for your comfort. We make a small incision in your gum, precisely place the titanium implant post, and close the site. The procedure is typically less uncomfortable than a tooth extraction. Over the next 3-6 months, the implant integrates with your bone while you wear a temporary restoration.',
          'Once integration is complete, we attach an abutment (connector piece) to the implant and take impressions for your custom crown. Your final crown is crafted to match your natural teeth perfectly in color, shape, and size. After placement, your new implant tooth will look, feel, and function just like a natural tooth. With proper care including regular brushing, flossing, and dental visits, your implant can last a lifetime.'
        ],
        beforeItems: [
          'Ensure any gum disease is treated before surgery',
          'Discuss medications and health conditions with your dentist',
          'Arrange for someone to drive you home after the procedure'
        ],
        afterItems: [
          'Follow all post-operative care instructions carefully',
          'Eat soft foods during initial healing period',
          'Attend all follow-up appointments to monitor healing'
        ]
      }
    },
    faqs: [
      { question: 'Are dental implants painful?', answer: 'Most patients report that getting dental implants is less painful than they expected. The procedure is performed under local anesthesia, and many patients experience only minor discomfort afterward that can be managed with over-the-counter pain medication. Most people return to work the next day.' },
      { question: 'How long does the dental implant process take?', answer: 'The complete process typically takes 3-6 months from implant placement to final crown attachment. This allows time for osseointegration (bone fusion). However, in some cases, we can place temporary teeth the same day as the implant. Your specific timeline will be discussed during your consultation.' },
      { question: 'What is the success rate of dental implants?', answer: 'Dental implants have a success rate of over 95% when placed by experienced professionals. With proper care, they can last a lifetime. Factors that contribute to success include good oral hygiene, adequate bone density, and not smoking.' },
      { question: 'Can I get implants if I have bone loss?', answer: 'Yes, in many cases. We offer bone grafting procedures that can rebuild bone density to support implants. During your consultation, we\'ll use 3D imaging to assess your bone and recommend the best approach for your situation.' },
      { question: 'How do I care for dental implants?', answer: 'Care for implants just like natural teeth—brush twice daily, floss daily, and visit your dentist regularly for checkups and cleanings. Unlike natural teeth, implants can\'t get cavities, but maintaining healthy gums around the implant is essential for long-term success.' }
    ],
    reviews: [
      { name: 'Robert Thompson', rating: 5, text: 'After years of struggling with a missing tooth, I finally got an implant at The Dental Method. The process was smooth, and now I can eat anything without worry. It feels completely natural!', date: '2 months ago' },
      { name: 'Maria Gonzalez', rating: 5, text: 'I was nervous about the implant procedure, but Dr. Smith made me feel comfortable every step of the way. The results are incredible—you can\'t even tell it\'s not my real tooth!', date: '6 weeks ago' },
      { name: 'James Wilson', rating: 5, text: 'Best decision I ever made. My dental implant has completely restored my confidence and my ability to eat the foods I love. The Dental Method team is exceptional!', date: '3 months ago' }
    ]
  },

  'crowns-bridges': {
    id: 'crowns-bridges',
    name: 'Crowns & Bridges',
    tagline: 'Restore damaged or missing teeth with custom crowns and bridges that blend seamlessly with your natural smile.',
    category: 'Restorative Dentistry',
    heroImage: 'https://images.unsplash.com/photo-1606811951618-4e486d7d0ac4?w=800',
    sections: {
      whatIs: {
        title: 'What are Crowns and Bridges?',
        content: [
          'Dental crowns are custom-crafted caps that completely cover and protect a damaged, weakened, or heavily restored tooth. Made from high-quality materials like porcelain, ceramic, or zirconia, crowns restore the tooth\'s shape, size, strength, and appearance while providing long-lasting protection and natural aesthetics.',
          'Dental bridges are fixed prosthetic devices used to replace one or more missing teeth by literally bridging the gap. The bridge consists of artificial teeth (pontics) held in place by crowns on the adjacent natural teeth or implants. This creates a permanent, natural-looking restoration that restores both function and appearance.',
          'At The Dental Method, we create custom crowns and bridges using advanced materials and technology to ensure they blend seamlessly with your natural teeth. Whether you need to repair a cracked tooth, restore a tooth after root canal treatment, replace missing teeth, or improve the appearance of severely discolored teeth, our crowns and bridges offer durable, beautiful solutions.'
        ]
      },
      benefits: {
        title: 'Benefits of Crowns & Bridges',
        subtitle: 'Proven solutions for restoring your smile',
        items: [
          { icon: 'Shield', title: 'Protection & Strength', description: 'Crowns protect damaged teeth from further decay and fracture while restoring full function.' },
          { icon: 'Smile', title: 'Natural Appearance', description: 'Modern materials create restorations that are virtually indistinguishable from natural teeth.' },
          { icon: 'Clock', title: 'Long-Lasting Results', description: 'Quality crowns and bridges can last 10-15 years or longer with proper care.' }
        ]
      },
      whoBenefits: {
        title: 'Who Needs Crowns or Bridges?',
        content: [
          'Crowns are ideal for patients with teeth that are cracked, broken, heavily filled, worn down, or weakened by root canal treatment. They\'re also used to anchor bridges, cover dental implants, or improve the appearance of misshapen or severely discolored teeth that don\'t respond to other cosmetic treatments.',
          'Bridges are the solution for patients missing one or more teeth who want a permanent, non-removable alternative to partial dentures. The best candidates have healthy adjacent teeth or implants to support the bridge and are committed to maintaining excellent oral hygiene. Both crowns and bridges offer reliable, time-tested solutions that restore full dental function and confidence.'
        ],
        image: 'https://images.unsplash.com/photo-1606811971142-bfefd99c2ee2?w=600'
      },
      technology: {
        title: 'Advanced Crown & Bridge Technology',
        content: [
          'The Dental Method uses cutting-edge CAD/CAM technology and digital impressions to design and create your crowns and bridges with unprecedented precision. Gone are the days of messy impression materials—our digital scanners capture exact 3D images of your teeth for superior fit and comfort.',
          'We work with master ceramists who handcraft each restoration using premium materials like layered porcelain and high-strength zirconia. These materials offer exceptional durability while mimicking the translucency and color variations of natural teeth. Our shade-matching technology ensures your restoration blends perfectly with your existing teeth.',
          'For qualifying cases, we offer same-day crown technology using our in-office milling system. This means you can receive your permanent crown in a single appointment, eliminating the need for temporary restorations and multiple visits. Our streamlined digital workflow ensures precision, efficiency, and beautiful results every time.'
        ],
        image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=700'
      },
      whatToExpect: {
        title: 'The Crown & Bridge Process',
        content: [
          'Your restoration journey begins with a comprehensive examination and consultation. We\'ll assess the condition of your teeth, discuss your options, and create a treatment plan tailored to your needs. If you need a crown, we\'ll prepare the tooth by carefully reshaping it to accommodate the crown. For bridges, we\'ll prepare the adjacent anchor teeth.',
          'We take detailed digital impressions and create a temporary restoration for you to wear while your permanent crown or bridge is being crafted. This typically takes 1-2 weeks. Your temporary restoration protects your tooth and maintains your appearance and function while the laboratory creates your custom restoration.',
          'At your final appointment, we remove the temporary and carefully fit your new crown or bridge. We make precise adjustments to ensure perfect fit, bite, and appearance, then permanently cement it in place. After final polishing, you\'ll leave with a restoration that looks, feels, and functions like your natural teeth. With proper care, your crown or bridge can serve you well for many years.'
        ],
        beforeItems: [
          'Address any tooth decay or gum disease first',
          'Discuss sedation options if you have dental anxiety',
          'Plan for 2-3 appointments for the complete process'
        ],
        afterItems: [
          'Avoid sticky or hard foods for the first 24 hours',
          'Brush and floss carefully around the restoration',
          'Schedule regular dental checkups to ensure longevity'
        ]
      }
    },
    faqs: [
      { question: 'How long do crowns and bridges last?', answer: 'With proper care, crowns and bridges typically last 10-15 years or even longer. Their longevity depends on the material used, your oral hygiene habits, and lifestyle factors. Regular dental checkups, good brushing and flossing, and avoiding habits like grinding your teeth can help maximize their lifespan.' },
      { question: 'Is getting a crown painful?', answer: 'The crown procedure is performed under local anesthesia, so you shouldn\'t feel pain during the appointment. Some sensitivity is normal for a few days afterward, but this typically subsides quickly. Most patients find the process very comfortable.' },
      { question: 'What materials are used for crowns?', answer: 'We offer several high-quality materials including porcelain (for the most natural appearance), porcelain-fused-to-metal (for strength and aesthetics), and zirconia (for maximum strength). We\'ll recommend the best material based on the tooth\'s location, your bite, and aesthetic preferences.' },
      { question: 'Can I get a crown in one visit?', answer: 'Yes, in many cases we can provide same-day crowns using our advanced CEREC technology. This in-office system allows us to design, mill, and place your permanent crown in a single appointment. Ask about same-day crown availability during your consultation.' },
      { question: 'How do I care for my crown or bridge?', answer: 'Care for crowns and bridges just like your natural teeth—brush twice daily, floss daily (using special floss threaders for bridges), and visit your dentist regularly. Avoid chewing ice or very hard foods, and consider a nightguard if you grind your teeth.' }
    ],
    reviews: [
      { name: 'Patricia Anderson', rating: 5, text: 'I needed several crowns and was worried about the process, but The Dental Method made it so easy. The crowns look completely natural and have solved all my dental problems!', date: '1 month ago' },
      { name: 'Kevin Brown', rating: 5, text: 'My bridge replaced three missing teeth and has completely changed my life. I can eat normally again and my smile looks great. Highly recommend!', date: '6 weeks ago' },
      { name: 'Susan Lee', rating: 5, text: 'The same-day crown technology is amazing! I walked in with a broken tooth and left with a beautiful crown in just one visit. No temporary, no second appointment needed!', date: '3 weeks ago' }
    ]
  },

  'exams-xrays': {
    id: 'exams-xrays',
    name: 'Dental Exams & X-Rays',
    tagline: 'Comprehensive dental examinations and advanced digital imaging to maintain optimal oral health.',
    category: 'General Dentistry',
    heroImage: 'https://images.unsplash.com/photo-1588776813927-18701c56775a?w=800',
    sections: {
      whatIs: {
        title: 'What are Dental Exams and X-Rays?',
        content: [
          'Regular dental examinations are the cornerstone of preventive oral health care. During a comprehensive exam, our experienced dentists thoroughly evaluate your teeth, gums, and entire oral cavity to detect potential problems early when they\'re easiest and least expensive to treat. We check for cavities, gum disease, oral cancer, and other conditions that could affect your dental health.',
          'Dental X-rays are an essential diagnostic tool that allows us to see what\'s happening beneath the surface of your teeth and gums. Our advanced digital X-ray technology provides detailed images of your tooth roots, jawbone, and areas between teeth where cavities often develop. Digital X-rays use up to 90% less radiation than traditional film X-rays while providing superior image quality.',
          'At The Dental Method, we combine clinical expertise with cutting-edge technology to provide thorough, comfortable examinations. Our comprehensive approach includes oral cancer screening, TMJ assessment, bite evaluation, and personalized preventive care recommendations. Regular exams and X-rays are your best defense against dental problems and help us keep your smile healthy for life.'
        ]
      },
      benefits: {
        title: 'Benefits of Regular Exams & X-Rays',
        subtitle: 'Prevention is the best medicine for your smile',
        items: [
          { icon: 'Shield', title: 'Early Detection', description: 'Catch dental problems early when they\'re small, simple, and less expensive to treat.' },
          { icon: 'Award', title: 'Prevention Focused', description: 'Identify risk factors and prevent problems before they develop into serious issues.' },
          { icon: 'Sparkles', title: 'Complete Picture', description: 'Digital X-rays reveal hidden issues that can\'t be seen during a visual examination alone.' }
        ]
      },
      whoBenefits: {
        title: 'Who Needs Regular Dental Exams?',
        content: [
          'Everyone benefits from regular dental examinations regardless of age or current dental health status. Even if your teeth feel fine, many dental problems develop without symptoms in their early stages. Regular exams allow us to maintain your oral health, catch small issues before they become big problems, and help you avoid unexpected dental emergencies.',
          'The American Dental Association recommends dental visits at intervals determined by your dentist based on your individual needs. Most patients benefit from exams every six months, though some may need more frequent visits if they have gum disease, high cavity risk, or other concerns. Children, adults, and seniors all need regular dental care to maintain optimal oral health throughout their lives.'
        ],
        image: 'https://images.unsplash.com/photo-1629909615957-be38ce9634fd?w=600'
      },
      technology: {
        title: 'Advanced Diagnostic Technology',
        content: [
          'The Dental Method invests in the latest diagnostic technology to provide you with the most accurate, comfortable, and safe examinations possible. Our digital X-ray system delivers instant, high-resolution images while exposing you to minimal radiation—up to 90% less than traditional film X-rays.',
          'We use intraoral cameras that allow you to see exactly what we see. These tiny cameras capture detailed images of your teeth and gums that we can display on a monitor, making it easy for you to understand your dental health and any recommended treatments. This technology promotes transparency and helps you make informed decisions about your care.',
          'For complex cases, we utilize 3D CBCT imaging that provides a complete three-dimensional view of your teeth, bone structure, and airways. This advanced imaging is invaluable for planning implants, diagnosing TMJ problems, and evaluating impacted teeth. Our comprehensive diagnostic approach ensures nothing is overlooked.'
        ],
        image: 'https://images.unsplash.com/photo-1606811951628-36400f3cd4f1?w=700'
      },
      whatToExpect: {
        title: 'What to Expect During Your Exam',
        content: [
          'Your comprehensive dental examination begins with a review of your medical history and any concerns you may have. We\'ll discuss changes in your health, medications, and any dental symptoms you\'ve experienced. This information helps us provide personalized care tailored to your specific needs.',
          'During the clinical examination, we carefully inspect each tooth for signs of decay, cracks, or wear. We assess your gums for signs of periodontal disease, check your bite alignment, and examine the soft tissues of your mouth for any abnormalities. We also screen for oral cancer by checking your tongue, throat, and lymph nodes. The entire process is gentle and typically takes 30-45 minutes.',
          'If X-rays are needed, we\'ll take the appropriate images using our digital system. You\'ll wear a protective lead apron, and the process takes just a few minutes. After your exam, we\'ll discuss our findings, review your X-rays with you, and recommend any treatments needed. We\'ll also provide personalized advice on maintaining and improving your oral health at home.'
        ],
        beforeItems: [
          'Bring a list of current medications and supplements',
          'Note any dental concerns or symptoms to discuss',
          'Brush and floss before your appointment'
        ],
        afterItems: [
          'Schedule your next preventive appointment before leaving',
          'Follow any recommendations for home care improvements',
          'Address any recommended treatments promptly'
        ]
      }
    },
    faqs: [
      { question: 'How often should I get dental exams and X-rays?', answer: 'Most patients benefit from comprehensive exams and cleanings every six months. X-ray frequency depends on your individual risk factors—typically once a year for cavity detection X-rays and every 3-5 years for full mouth X-rays. We\'ll recommend a schedule based on your specific oral health needs.' },
      { question: 'Are dental X-rays safe?', answer: 'Yes, dental X-rays are very safe. Our digital X-ray system uses up to 90% less radiation than traditional film X-rays. The amount of radiation you receive during dental X-rays is minimal and comparable to the radiation exposure you get from a short airplane flight or a day in the sun.' },
      { question: 'What happens if you find a problem during my exam?', answer: 'If we discover any issues during your exam, we\'ll discuss them with you immediately, explain your treatment options, and answer all your questions. We\'ll create a treatment plan that addresses your needs and fits your schedule and budget. Early detection usually means simpler, less expensive treatment.' },
      { question: 'Do I need X-rays if I had them at my previous dentist?', answer: 'We\'re happy to request your X-rays from your previous dentist if they\'re recent. However, if they\'re more than a year old or we need additional views to properly diagnose your current condition, we may recommend new X-rays to ensure we have complete, current information.' },
      { question: 'Will my exam be covered by insurance?', answer: 'Most dental insurance plans cover preventive exams and X-rays at 100% with no out-of-pocket cost to you. We\'ll verify your coverage before your appointment and explain any costs. We accept most insurance plans and offer flexible payment options.' }
    ],
    reviews: [
      { name: 'Emily Johnson', rating: 5, text: 'The exam was so thorough! They explained everything they were doing and showed me the X-rays on a big screen. I finally understand what\'s going on with my teeth. Great experience!', date: '1 week ago' },
      { name: 'Thomas Wright', rating: 5, text: 'I hadn\'t been to the dentist in years and was nervous, but they made me feel comfortable and found a small cavity before it became a big problem. The technology here is impressive!', date: '2 weeks ago' },
      { name: 'Rachel Green', rating: 5, text: 'Best dental exam I\'ve ever had. The staff is friendly, the office is modern, and they actually take time to explain everything. I feel confident in my dental health now!', date: '3 weeks ago' }
    ]
  },

  'cleanings-prevention': {
    id: 'cleanings-prevention',
    name: 'Cleanings & Prevention',
    tagline: 'Professional dental cleanings and preventive care to keep your smile healthy and bright.',
    category: 'General Dentistry',
    heroImage: 'https://images.unsplash.com/photo-1606811971618-4c6e2a5c5c3e?w=800',
    sections: {
      whatIs: {
        title: 'What are Professional Dental Cleanings?',
        content: [
          'Professional dental cleanings are essential preventive treatments performed by our skilled dental hygienists to remove plaque, tartar, and stains that regular brushing and flossing can\'t eliminate. Even with excellent home care, plaque can harden into tartar (calculus) that can only be removed with professional instruments. Left untreated, tartar buildup leads to gum disease, cavities, and other serious dental problems.',
          'At The Dental Method, our comprehensive cleaning appointments go beyond just polishing your teeth. We perform thorough scaling to remove all deposits above and below the gum line, polish your teeth to remove surface stains, and apply fluoride treatment to strengthen enamel. Our gentle yet effective techniques leave your mouth feeling fresh and your smile looking its best.',
          'Preventive care is the foundation of good oral health. In addition to cleanings, we provide personalized education on proper brushing and flossing techniques, dietary counseling, and recommendations for products that will help you maintain optimal oral health between visits. Our goal is to help you keep your natural teeth healthy for life.'
        ]
      },
      benefits: {
        title: 'Benefits of Regular Cleanings',
        subtitle: 'Invest in prevention for lifelong dental health',
        items: [
          { icon: 'Shield', title: 'Prevent Disease', description: 'Regular cleanings prevent gum disease and cavities, saving you from costly treatments later.' },
          { icon: 'Sparkles', title: 'Brighter Smile', description: 'Remove surface stains and plaque for a cleaner, whiter, more confident smile.' },
          { icon: 'Award', title: 'Overall Health', description: 'Good oral health is linked to better overall health, reducing risks of heart disease and diabetes.' }
        ]
      },
      whoBenefits: {
        title: 'Who Needs Professional Cleanings?',
        content: [
          'Everyone benefits from professional dental cleanings, regardless of how well you care for your teeth at home. The American Dental Association recommends professional cleanings every six months for most patients to maintain optimal oral health. Even if you brush and floss diligently, there are areas in your mouth that are difficult to clean thoroughly without professional tools.',
          'Certain patients may need more frequent cleanings. If you have gum disease, a history of frequent cavities, diabetes, smoke, or have a dry mouth condition, we may recommend cleanings every 3-4 months. Regular cleanings are especially important for patients with dental work like implants, crowns, or bridges. Our team will recommend a cleaning schedule that\'s right for your individual needs.'
        ],
        image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600'
      },
      technology: {
        title: 'Advanced Cleaning Technology',
        content: [
          'The Dental Method uses state-of-the-art ultrasonic scaling technology that makes cleanings more comfortable and effective than ever before. These advanced instruments use gentle vibrations to break up tartar deposits without the scraping sensation of traditional metal instruments. The ultrasonic scaler also flushes away bacteria and debris with a water stream.',
          'For patients with gum disease or heavy staining, we offer air polishing technology that uses a pressurized stream of air, water, and fine powder particles to remove stubborn stains and biofilm. This gentle yet powerful system can clean areas that traditional instruments can\'t reach while being more comfortable for sensitive teeth.',
          'We also provide laser-assisted periodontal therapy for patients with gum disease. This advanced treatment uses laser energy to remove bacteria from below the gum line and promote healing without invasive surgery. Our comprehensive approach combines the best of traditional techniques with cutting-edge technology for optimal results.'
        ],
        image: 'https://images.unsplash.com/photo-1606811971628-b7b15b76e0c5?w=700'
      },
      whatToExpect: {
        title: 'What to Expect During Your Cleaning',
        content: [
          'Your professional cleaning appointment begins with a thorough examination by your dental hygienist. We\'ll check your gums for signs of inflammation or disease, measure periodontal pocket depths if needed, and review any areas of concern. This assessment helps us customize your cleaning to your specific needs.',
          'During the cleaning, we use specialized instruments to gently remove plaque and tartar from all tooth surfaces, both above and below the gum line. We pay special attention to areas where buildup tends to accumulate, such as between teeth and along the gum line. The process is thorough but gentle, and we can adjust our technique if you experience any sensitivity.',
          'After scaling, we polish your teeth with a professional-grade polishing paste that removes surface stains and smooths the tooth enamel. This not only makes your teeth look brighter but also makes it harder for plaque to adhere. We finish with fluoride treatment to strengthen enamel and provide extra cavity protection. The entire appointment typically takes 45-60 minutes, and you\'ll leave with a fresh, clean mouth and tips for maintaining your oral health at home.'
        ],
        beforeItems: [
          'Brush and floss before your appointment',
          'Bring a list of any dental sensitivities or concerns',
          'Arrive a few minutes early to complete paperwork'
        ],
        afterItems: [
          'Wait 30 minutes before eating if fluoride was applied',
          'Continue daily brushing and flossing routine',
          'Schedule your next cleaning before leaving'
        ]
      }
    },
    faqs: [
      { question: 'How often should I get my teeth cleaned?', answer: 'Most patients should have professional cleanings every six months. However, if you have gum disease, a history of cavities, or other risk factors, we may recommend cleanings every 3-4 months. We\'ll create a personalized schedule based on your individual oral health needs.' },
      { question: 'Will my cleaning hurt?', answer: 'Professional cleanings should not be painful. Most patients find the process comfortable. If you have sensitive teeth or gums, let us know and we can adjust our technique, use desensitizing gel, or even apply local anesthetic if needed. Our goal is to make your experience as pleasant as possible.' },
      { question: 'Is dental cleaning covered by insurance?', answer: 'Most dental insurance plans cover preventive cleanings at 100% twice per year with no out-of-pocket cost to you. We\'ll verify your coverage before your appointment and explain any costs. Even without insurance, regular cleanings are a smart investment that can save you money by preventing expensive dental problems.' },
      { question: 'What\'s the difference between a regular cleaning and a deep cleaning?', answer: 'A regular (prophylaxis) cleaning maintains healthy gums and removes plaque above the gum line. A deep cleaning (scaling and root planing) is needed when you have gum disease and involves removing tartar from below the gum line and smoothing root surfaces. We\'ll assess your gum health and recommend the appropriate treatment.' },
      { question: 'How can I make my cleaning results last longer?', answer: 'Brush twice daily for two minutes with fluoride toothpaste, floss daily, use an antibacterial mouthwash, and avoid excessive sugar and acidic foods. An electric toothbrush can be more effective than manual brushing. We\'ll provide personalized recommendations based on your specific needs.' }
    ],
    reviews: [
      { name: 'Jennifer Martinez', rating: 5, text: 'My hygienist was so gentle and thorough! She explained everything she was doing and gave me great tips for better flossing. My teeth feel amazing and look whiter too!', date: '1 week ago' },
      { name: 'Daniel Kim', rating: 5, text: 'I usually dread dental cleanings, but The Dental Method made it painless and even enjoyable. The staff is wonderful and the office is beautiful. Will definitely be back!', date: '2 weeks ago' },
      { name: 'Michelle Taylor', rating: 5, text: 'Best cleaning I\'ve ever had! They used some new technology that was so much more comfortable than traditional scraping. My mouth feels incredibly clean and fresh!', date: '10 days ago' }
    ]
  }
};

// Add remaining services data...
// (pediatric-dentistry, emergency-dental, bonding, smile-makeover, cosmetic-fillings would follow the same pattern)
