import React from 'react';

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

export default CallToAction;
