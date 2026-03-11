export const SRI_RAM_KNOWLEDGE = {
    name: "Sri Ram P",
    role: "AI & Full Stack Developer",
    location: "Tenkasi, Tamil Nadu",
    about: "Motivated Computer Science graduate interested in AI, emerging technologies, and web development. Passionate about building scalable digital solutions.",
    skills: {
        technical: ["Full Stack Development", "Machine Learning & AI", "Database Management", "Data Visualization", "Version Control"],
        tools: ["React", "Node.js", "Express.js", "MySQL", "Python", "Docker", "GSAP", "Framer Motion"],
        expertise: ["Real-time Apps", "ML Systems", "Interactive Dashboards", "UI/UX Engineering"]
    },
    projects: [
        { name: "Smart Digital Barter System", tech: "Node.js, MySQL" },
        { name: "AI Fishing Detection", tech: "Python, ML" },
        { name: "Intelli-Credit AI", tech: "Python, OCR, ML" },
        { name: "Expense Tracker", tech: "React, GSAP" },
        { name: "Ticket Reservation Platform", tech: "Full Stack" },
        { name: "Lorry Load Management", tech: "Node.js, Google Sheets" }
    ],
    achievements: [
        "2nd Prize in Paper Presentation (Hindustan College)",
        "3rd Place in Ideathon (Sri Ramakrishna College)",
        "Best Performer in Zonal Volleyball"
    ],
    contact: {
        email: "sriramponraj4057@gmail.com",
        phone: "7540014057",
        linkedin: "linkedin.com/in/sri-ram-37b112300/",
        github: "github.com/kavinnnnnnnnnnnn"
    }
};

export const getAIResponse = (input) => {
    const text = input.toLowerCase();

    if (text.includes("hello") || text.includes("hi")) {
        return "Hi there! I'm Sri Ram's AI assistant. Ask me anything about his projects, skills, or achievements!";
    }
    if (text.includes("project")) {
        return "Sri Ram has worked on several impactful projects including a Smart Barter System, AI Illegal Fishing Detection, and an Intelli-Credit AI system. Which one should I tell you more about?";
    }
    if (text.includes("skill") || text.includes("technology") || text.includes("tech")) {
        return `Sri Ram is proficient in ${SRI_RAM_KNOWLEDGE.skills.technical.join(", ")}. He uses tools like ${SRI_RAM_KNOWLEDGE.skills.tools.slice(0, 5).join(", ")}.`;
    }
    if (text.includes("contact") || text.includes("email") || text.includes("reach")) {
        return `You can reach Sri Ram at ${SRI_RAM_KNOWLEDGE.contact.email} or call him at ${SRI_RAM_KNOWLEDGE.contact.phone}.`;
    }
    if (text.includes("achievement") || text.includes("prize")) {
        return `Some of his highlights include: ${SRI_RAM_KNOWLEDGE.achievements[0]} and ${SRI_RAM_KNOWLEDGE.achievements[1]}.`;
    }
    if (text.includes("who") || text.includes("about")) {
        return SRI_RAM_KNOWLEDGE.about;
    }
    if (text.includes("fishing")) {
        return "The AI-Based Illegal Fishing Detection System uses vessel movement and satellite data ML models to identify suspicious patterns.";
    }
    if (text.includes("barter")) {
        return "The Smart Digital Barter System allows money-less exchange of goods using intelligent matching and a chatbot helper.";
    }

    return "That's a great question! I'm still learning, but I can tell you that Sri Ram is highly skilled in AI and Full Stack development. Try asking about his 'projects' or 'skills'!";
};
