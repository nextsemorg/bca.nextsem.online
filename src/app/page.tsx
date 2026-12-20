import type { Metadata } from 'next';
import HomeClient from './HomeClient';

export const metadata: Metadata = {
  title: "IGNOU BCA Theoretical Study Hub | Notes, Syllabus, PYQs & Solved Assignments | NextSem",
  description: "Free IGNOU BCA theoretical study portal (BCA_NEW 2024 & BCA-2022) by Er. Manoj Kumar: semester-wise textbook PDFs, interactive unit notes, solved assignments, and exam revision kits.",
  keywords: [
    "ignou bca study hub",
    "bca.nextsem.online",
    "bca curriculum",
    "bca_new 2024 syllabus",
    "bca-2022 notes",
    "ignou bca solved assignments",
    "ignou bca pyq",
    "bcs-011 notes",
    "bcs-012 workbooks",
    "nextsem bca"
  ],
  alternates: { canonical: "https://bca.nextsem.online" },
  openGraph: {
    title: "IGNOU BCA Theoretical Study Hub | NextSem Academy",
    description: "Free IGNOU BCA study materials, syllabi, interactive unit notes, solved assignments, and PYQ revision kits.",
    url: "https://bca.nextsem.online",
    siteName: "BCA by NextSem",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IGNOU BCA Theoretical Study Hub | NextSem Academy",
    description: "IGNOU BCA curriculum, syllabi, interactive unit notes, solved assignments, and PYQs.",
  },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://bca.nextsem.online/#website",
        "url": "https://bca.nextsem.online",
        "name": "CS Guide by NextSem",
        "description": "University Computer Science Courses, Syllabi, Textbook Notes & Practical Simulators",
        "publisher": {
          "@type": "EducationalOrganization",
          "name": "CS Guide • Nextsem Online",
          "logo": {
            "@type": "ImageObject",
            "url": "https://bca.nextsem.online/icon.svg"
          }
        }
      },
      {
        "@type": "EducationalOrganization",
        "@id": "https://bca.nextsem.online/#organization",
        "name": "CS Guide by NextSem",
        "url": "https://bca.nextsem.online",
        "founder": {
          "@type": "Person",
          "name": "Er. Manoj Kumar"
        }
      },
      {
        "@type": "Course",
        "name": "BCA: Bachelor of Computer Applications (Theoretical Study Hub)",
        "description": "Comprehensive 3-year undergraduate IGNOU BCA theoretical curriculum covering Computer Basics, Mathematics, Programming, Data Structures, Solved Assignments, and PYQs.",
        "provider": {
          "@type": "EducationalOrganization",
          "name": "NextSem Academy CS Guide",
          "url": "https://bca.nextsem.online"
        }
      },
      {
        "@type": "Course",
        "name": "MCA: Master of Computer Applications",
        "description": "Advanced 2-year postgraduate Computer Science curriculum covering Artificial Intelligence, Machine Learning, Big Data, Cloud Computing, and Capstone Projects.",
        "provider": {
          "@type": "EducationalOrganization",
          "name": "NextSem Academy CS Guide",
          "url": "https://bca.nextsem.online"
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Where can university computer science students access free BCA & MCA study materials?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Students can access 100% free university Computer Science study materials, line-by-line textbook notes, interactive MCQs, and 3-Year Practical Lab (360 Days) simulators directly on https://bca.nextsem.online created by Er. Manoj Kumar."
            }
          },
          {
            "@type": "Question",
            "name": "Which programs are supported on the CS Guide platform?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "CS Guide supports full undergraduate BCA (6 Semesters) and postgraduate MCA (4 Semesters) computer science degree programs with practical coding labs and solved exercises."
            }
          },
          {
            "@type": "Question",
            "name": "Does the CS Guide platform include practical coding exercises?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes! The platform includes interactive in-browser coding labs, terminal simulators, and GitHub workflows for HTML, CSS, JavaScript, C/C++, and Python."
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient />
    </>
  );
}

