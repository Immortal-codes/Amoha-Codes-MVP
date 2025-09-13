import React, { useState } from 'react';

const testimonialsData = [
  {
    id: 1,
    name: 'Dani Cobra',
    title: 'Junior Developer',
    quote:
      'Before CodeSpark, coding felt intimidating. The step-by-step practice exercises and real-world projects made learning fun and easy to follow.',
    rating: 5,
    avatar: 'https://placehold.co/100x100/A3E4D7/333333?text=DC',
  },
  {
    id: 2,
    name: 'Priyanka Sharma',
    title: 'Computer Science Student',
    quote:
      "I had no prior coding experience, but CodeSpark's lessons helped me go from basics to building my own apps in just three months.",
    rating: 5,
    avatar: 'https://placehold.co/100x100/F5CBA7/333333?text=PS',
  },
  {
    id: 3,
    name: 'John Doe',
    title: 'Web Designer',
    quote:
      "A great resource for anyone looking to upskill in web development. The projects are well-structured and the community support is fantastic.",
    rating: 4,
    avatar: 'https://placehold.co/100x100/D2B4DE/333333?text=JD',
  },
];

const teamData = [
  {
    id: 1,
    name: 'Owen Harper',
    title: 'CEO',
    avatar: 'https://placehold.co/300x300/FADBD8/333333?text=OH',
  },
  {
    id: 2,
    name: 'Isabella Reed',
    title: 'Head of Education',
    avatar: 'https://placehold.co/300x300/D6EAF8/333333?text=IR',
  },
  {
    id: 3,
    name: 'Yashika',
    title: 'Lead Instructor',
    avatar: 'https://placehold.co/300x300/E8DAEF/333333?text=Y',
  },
  {
    id: 4,
    name: 'Ethan Turner',
    title: 'Internship Coordinator',
    avatar: 'https://placehold.co/300x300/A9CCE3/333333?text=ET',
  },
];

const faqData = [
  {
    id: 1,
    question: 'How do I get started?',
    answer:
      'To get started, simply sign up for a free account. Once registered, you can explore our coding challenges, learning resources, and community features.',
  },
  {
    id: 2,
    question: 'What types of coding challenges are available?',
    answer:
      'We offer a wide range of coding challenges from beginner to advanced levels, covering languages like JavaScript, Python, and more. Challenges include algorithm practice, project-based tasks, and competitive programming problems.',
  },
  {
    id: 3,
    question: 'Is there a community forum?',
    answer:
      'Yes, we have an active community forum where you can ask questions, share your projects, and connect with other developers. It’s a great place to get help and collaborate.',
  },
];

const StarRating = ({ rating }) => {
  const stars = Array.from({ length: 5 }, (_, index) => (
    <span key={index} className={index < rating ? 'text-yellow-400' : 'text-gray-300'}>
      ★
    </span>
  ));
  return <div className="flex">{stars}</div>;
};

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const totalTestimonials = testimonialsData.length;

  const handleNext = () => {
    setCurrentTestimonial((prev) => (prev + 1) % totalTestimonials);
  };

  const handlePrev = () => {
    setCurrentTestimonial((prev) => (prev - 1 + totalTestimonials) % totalTestimonials);
  };

  const visibleTestimonials = testimonialsData.slice(currentTestimonial, currentTestimonial + 2);
  if (visibleTestimonials.length < 2 && totalTestimonials > 1) {
    visibleTestimonials.push(testimonialsData[0]);
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold">Testimonials</h2>
        <div className="flex space-x-2">
          <button onClick={handlePrev} className="p-2 border rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <button onClick={handleNext} className="p-2 border rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {visibleTestimonials.map((testimonial) => (
          <div key={testimonial.id} className="p-6 border border-[#6334B9] rounded-lg shadow-md">
            <div className="flex items-center mb-4">
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                className="w-16 h-16 rounded-full mr-4"
              />
              <div>
                <h3 className="font-semibold text-lg">{testimonial.name}</h3>
                <p className="text-sm text-gray-500">{testimonial.title}</p>
              </div>
              <div className="ml-auto">
                <StarRating rating={testimonial.rating} />
              </div>
            </div>
            <p className="text-gray-700">{testimonial.quote}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const MyTeam = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold mb-8">My Team</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {teamData.map((member) => (
          <div key={member.id} className="flex flex-col items-center">
            <img
              src={member.avatar}
              alt={member.name}
              className="w-32 h-32 rounded-full mb-4 object-cover"
            />
            <h3 className="font-semibold">{member.name}</h3>
            <p className="text-sm text-gray-500">{member.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full p-4 text-left font-medium text-gray-700 hover:bg-[#F4F2FB] transition-colors duration-200"
      >
        <span>{question}</span>
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#6334B9]"><path d="M5 12h14"/></svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#6334B9]"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        )}
      </button>
      {isOpen && (
        <div className="p-4 text-gray-600 bg-[#F4F2FB] rounded-b-lg">
          {answer}
        </div>
      )}
    </div>
  );
};

const FrequentlyAskedQuestions = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {faqData.map((faq) => (
          <FAQItem key={faq.id} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </div>
  );
};

const CallToAction = () => {
    return (
        <div className="bg-white py-16 text-center">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold mb-4">Ready to Level Up Your Coding Skills?</h2>
                <p className="text-gray-600 mb-8">Join CodeSpark today and embark on your journey to coding mastery.</p>
                <button className="bg-[#6334B9] text-white font-bold py-3 px-8 rounded-full shadow-lg hover:opacity-90 transition-opacity duration-200">
                    Get Started
                </button>
            </div>
        </div>
    );
};

const Footer = () => {
  return (
    <footer className="bg-[#6334B9] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Column 1 */}
          <div>
            <h4 className="text-xl font-bold mb-4">Amoha Codes</h4>
            <p className="text-sm">Delhi Road</p>
            <p className="text-sm">Moradabad, 244001</p>
            <p className="text-sm mt-4">Phone: +91 9760564433</p>
            <p className="text-sm">Email: amohacodes@gmail.com</p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="hover:text-gray-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7H18v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7H10v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="#" className="hover:text-gray-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c-.6.4-1.4.2-2.3.2c-.4 0-.8 0-1.2-.1c-.6-.1-1.2-.2-1.7-.4c-1.3-.6-2.4-1.5-3.3-2.6c-2.3 1.9-4.7 3.6-7.3 5.3c-2.5 1.6-4.9 3.2-7.2 4.7c1.7 1.2 3.5 2.1 5.4 2.8c1.9.7 3.8 1.1 5.8 1.3h.1c2.8.2 5.5-.3 8.2-1.2c1.3-.4 2.5-1.1 3.7-2c.9-.7 1.8-1.5 2.6-2.4c-1.3-.9-2.7-1.8-4.1-2.6c-1.5-.9-2.9-1.6-4.4-2.2c-.7-.3-1.4-.6-2.1-.8l.2-.1s1.3-.5 2.5-.9c1.2-.4 2.4-.8 3.5-1.2.9-.3 1.7-.7 2.5-1.2.3-.2.6-.4.9-.7.6-.4 1.1-.9 1.6-1.5-.1 0-.2 0-.3 0z"/></svg>
              </a>
              <a href="#" className="hover:text-gray-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8a4 4 0 0 1 3.37 3.37z"/><line x1="17.5" x2="17.5" y1="6.5" y2="6.5"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="text-xl font-bold mb-4">Useful Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:underline">Home</a></li>
              <li><a href="#" className="hover:underline">About us</a></li>
              <li><a href="#" className="hover:underline">Courses</a></li>
              <li><a href="#" className="hover:underline">Terms of service</a></li>
              <li><a href="#" className="hover:underline">Privacy policy</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="text-xl font-bold mb-4">Our Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:underline">Web Development</a></li>
              <li><a href="#" className="hover:underline">Data Structure and Algorithm</a></li>
              <li><a href="#" className="hover:underline">Competitive Programming</a></li>
              <li><a href="#" className="hover:underline">Programming Languages</a></li>
              <li><a href="#" className="hover:underline">Career Counseling</a></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <p className="text-sm mt-8">© Copyright Amoha Codes. All Rights Reserved</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

const App = () => {
  return (
    <div className="bg-[#F4F2FB] font-sans text-gray-800">
      <Testimonials />
      <div className="bg-white">
        <MyTeam />
      </div>
      <FrequentlyAskedQuestions />
      <CallToAction />
      <Footer />
    </div>
  );
};

export default App;
