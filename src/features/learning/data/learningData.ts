
import { LearningItem } from "../types";

export const learningData: LearningItem[] = [
  {
    id: 1,
    title: "Basic Self Defence",
    description: "Learn awareness, prevention and ways to escape unsafe situations.",
    category: "Self Defence",
    level: "Beginner",
    duration: "20 mins",
    image: "/images/self-defence.jpg",
    introduction:
      "Self-defence is about awareness, confidence and protecting yourself. The main goal is to reach safety, not to fight.",
    sections: [
      {
        heading: "1. Stay Alert",
        content: "Be aware of your surroundings, especially in unfamiliar or isolated places.",
        points: [
          "Avoid distractions while walking alone.",
          "Keep your phone accessible.",
          "Prefer well-lit and populated routes.",
          "Trust your instincts if a situation feels unsafe."
        ]
      },
      {
        heading: "2. Maintain Safe Distance",
        content: "If someone makes you uncomfortable, maintain distance and move towards a public place.",
        points: [
          "Use a firm and clear voice to say NO.",
          "Keep an exit route in mind.",
          "Move towards security guards, shops or crowds."
        ]
      },
      {
        heading: "3. If You Face Immediate Danger",
        content: "Prioritise escaping and getting help rather than confronting the person.",
        points: [
          "Create an opportunity to move away.",
          "Call 112 in an emergency in India.",
          "Inform someone you trust about your location."
        ]
      }
    ],
    safetyTips: [
      "Share your travel plan with someone you trust.",
      "Keep emergency contacts accessible.",
      "Attend a practical self-defence class for physical techniques.",
      "Your safety matters more than belongings."
    ],
    questions: [
      {
        question: "What is the main goal of self-defence?",
        options: ["To fight", "To reach safety", "To punish someone", "To show strength"],
        answer: 1,
        explanation: "The priority is to escape danger and reach a safe place."
      },
      {
        question: "What should you do if you feel unsafe?",
        options: ["Ignore your instincts", "Move to a public place", "Stay isolated", "Confront the person"],
        answer: 1,
        explanation: "Moving towards a populated and safer area can help you get assistance."
      }
    ]
  },
  {
    id: 2,
    title: "Emergency First Aid",
    description: "Understand basic first aid and emergency response.",
    category: "First Aid",
    level: "Beginner",
    duration: "30 mins",
    image: "/images/first-aid.jpg",
    introduction:
      "First aid is the immediate assistance given to someone who is injured or suddenly becomes ill before professional medical help arrives.",
    sections: [
      {
        heading: "1. Check the Scene",
        content: "Before helping, make sure the surroundings are safe for you and the injured person.",
        points: [
          "Check for traffic, fire or electrical hazards.",
          "Use gloves or a protective barrier if available.",
          "Ask someone to call emergency services."
        ]
      },
      {
        heading: "2. Check Responsiveness",
        content: "Speak loudly and check whether the person responds. If they are unresponsive or not breathing normally, seek emergency help immediately.",
        points: [
          "Call India's emergency number 112.",
          "Ask someone trained to provide CPR.",
          "Follow the emergency dispatcher's instructions."
        ]
      },
      {
        heading: "3. Basic First Aid",
        content: "For serious bleeding, apply firm direct pressure using a clean cloth or dressing while waiting for medical help.",
        points: [
          "Do not remove objects embedded in a wound.",
          "Do not give food or water to an unconscious person.",
          "For burns, cool the area under cool running water and seek medical help for serious burns."
        ]
      },
      {
        heading: "4. CPR Awareness",
        content: "CPR is an emergency procedure for someone who is unresponsive and not breathing normally. It should be performed according to recognised training and emergency dispatcher guidance.",
        points: [
          "Call emergency services immediately.",
          "Use an AED if available and follow its instructions.",
          "Learn hands-on CPR from a certified first-aid course."
        ]
      }
    ],
    safetyTips: [
      "Keep a first-aid kit at home.",
      "Never put yourself in danger while helping.",
      "Do not perform medical procedures beyond your training.",
      "Seek professional medical attention for serious injuries."
    ],
    questions: [
      {
        question: "What should you do first before providing first aid?",
        options: ["Give medicine", "Check scene safety", "Move the injured person immediately", "Give water"],
        answer: 1,
        explanation: "Always check that the scene is safe before approaching."
      },
      {
        question: "What is India's emergency response number?",
        options: ["1000", "112", "1010", "1080"],
        answer: 1,
        explanation: "112 is India's pan-India emergency response number."
      }
    ]
  },
  {
    id: 3,
    title: "Women's Legal Rights",
    description: "Understand important legal protections and support available to women in India.",
    category: "Women Rights",
    level: "Intermediate",
    duration: "25 mins",
    image: "/images/rights.jpg",
    introduction:
      "Indian laws provide protections against violence, harassment, discrimination and abuse. Knowing where to seek help is an important step towards safety.",
    sections: [
      {
        heading: "1. Protection from Domestic Violence",
        content: "The Protection of Women from Domestic Violence Act, 2005 provides civil remedies and protection for women facing domestic violence.",
        points: [
          "Protection orders may be available.",
          "Residence and monetary relief may be available.",
          "A Protection Officer or service provider can help explain available support."
        ]
      },
      {
        heading: "2. Workplace Safety",
        content: "The POSH Act, 2013 addresses sexual harassment of women at the workplace.",
        points: [
          "Workplaces covered by the Act must have an Internal Committee.",
          "Complaints can be made through the applicable workplace process.",
          "The law provides a framework for inquiry and protection."
        ]
      },
      {
        heading: "3. Help and Support",
        content: "Women can approach police, legal services authorities and support organisations.",
        points: [
          "Emergency response: 112.",
          "Women Helpline: 181, subject to local availability.",
          "Free legal aid may be available through legal services authorities."
        ]
      }
    ],
    safetyTips: [
      "Keep copies of important documents and relevant evidence safely.",
      "Seek help from a trusted person or qualified legal professional.",
      "For immediate danger, contact emergency services.",
      "Legal procedures and available services may vary by situation and location."
    ],
    questions: [
      {
        question: "Which Act addresses sexual harassment of women at workplaces?",
        options: ["POSH Act, 2013", "IT Act, 2000", "Motor Vehicles Act", "Consumer Protection Act"],
        answer: 0,
        explanation: "The POSH Act, 2013 provides a framework to address workplace sexual harassment."
      },
      {
        question: "Which number is India's pan-India emergency number?",
        options: ["1098", "112", "139", "1912"],
        answer: 1,
        explanation: "112 is the pan-India emergency response number."
      }
    ]
  },
  {
    id: 4,
    title: "Cyber Safety",
    description: "Protect yourself from online scams, cyberbullying and digital fraud.",
    category: "Cyber Safety",
    level: "Beginner",
    duration: "15 mins",
    image: "/images/cyber.jpg",
    introduction:
      "Cyber safety means using the internet responsibly and protecting your personal information, accounts and devices from online threats.",
    sections: [
      {
        heading: "1. Recognise Online Scams",
        content: "Scammers may pretend to be bank officials, delivery agents or people you know.",
        points: [
          "Never share OTP, PIN or passwords.",
          "Avoid suspicious links and unknown attachments.",
          "Verify requests through official websites or phone numbers."
        ]
      },
      {
        heading: "2. Secure Your Accounts",
        content: "Strong account security reduces the risk of unauthorised access.",
        points: [
          "Use unique and strong passwords.",
          "Enable two-factor authentication.",
          "Never share login credentials.",
          "Log out from shared devices."
        ]
      },
      {
        heading: "3. Report Cybercrime",
        content: "If you experience online financial fraud or cybercrime in India, use official reporting channels.",
        points: [
          "For financial cyber fraud, call 1930 as soon as possible.",
          "Report incidents at cybercrime.gov.in.",
          "Save transaction IDs, screenshots and relevant evidence."
        ]
      }
    ],
    safetyTips: [
      "Keep your phone and apps updated.",
      "Use privacy settings on social media.",
      "Do not accept unknown requests blindly.",
      "Think before sharing personal photos or information."
    ],
    questions: [
      {
        question: "Should you share your OTP with someone claiming to be a bank employee?",
        options: ["Yes", "Only on calls", "Never", "If they ask twice"],
        answer: 2,
        explanation: "Never share OTPs, PINs or passwords with anyone."
      },
      {
        question: "Which number is used to report financial cyber fraud in India?",
        options: ["1930", "100", "101", "1098"],
        answer: 0,
        explanation: "1930 is the national helpline for reporting financial cyber fraud."
      }
    ]
  },
  {
    id: 5,
    title: "Privacy Guide",
    description: "Learn how to protect your identity, personal data and online privacy.",
    category: "Privacy Guide",
    level: "Beginner",
    duration: "15 mins",
    image: "/images/privacy.jpg",
    introduction:
      "Online privacy means controlling how your personal information is collected, used and shared across websites, apps and social platforms.",
    sections: [
      {
        heading: "1. Protect Personal Information",
        content: "Avoid sharing information that can reveal your identity, address or daily routine publicly.",
        points: [
          "Avoid posting live location publicly.",
          "Do not share identity documents unnecessarily.",
          "Review what information your social profiles reveal."
        ]
      },
      {
        heading: "2. Review App Permissions",
        content: "Apps may request access to your camera, microphone, contacts and location.",
        points: [
          "Allow only permissions required for the app's purpose.",
          "Review location permissions regularly.",
          "Remove access that is no longer necessary."
        ]
      },
      {
        heading: "3. Protect Your Digital Identity",
        content: "Your online accounts contain personal information that should be protected.",
        points: [
          "Use different passwords for important accounts.",
          "Enable two-factor authentication.",
          "Review active sessions and sign out of unknown devices."
        ]
      }
    ],
    safetyTips: [
      "Use private account settings where appropriate.",
      "Avoid using public Wi-Fi for sensitive transactions unless protected.",
      "Check website addresses before entering personal details.",
      "Delete accounts you no longer use when possible."
    ],
    questions: [
      {
        question: "What should you do before allowing an app to access your location?",
        options: ["Always allow", "Check whether it is necessary", "Share it publicly", "Ignore permissions"],
        answer: 1,
        explanation: "Grant only the permissions necessary for the app's functionality."
      },
      {
        question: "Which is a good password practice?",
        options: ["Use the same password everywhere", "Share it with friends", "Use unique strong passwords", "Use your name only"],
        answer: 2,
        explanation: "Unique, strong passwords help protect individual accounts."
      }
    ]
  }
];
