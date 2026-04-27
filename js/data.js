const defaultData = {
    personal: {
        name: "MUHAMMAD shahzaib",
        title: "Java / Back end developer",
        email: "mshahzaib6699@gmail.com",
        phone: "+1 (555) 123-4567",
        address: "XYZ",
        summary: "Creative and detail-oriented Java Developer with over 2 years of experience in delivering user-centric digital solutions. Proven track record of improving user engagement and conversion rates through innovative strategies."
    },
    links: [
        { title: "LinkedIn", url: "linkedin.com/in/" },
        { title: "Portfolio", url: "ms.design" }
    ],
    experience: [
                {
            title: "Java Developer",
            company: "Virtual Proz.",
            start: "July 2024",
            end: "",
            current: true,
            desc: "- Designed responsive client projects.\n- Developed and maintained systems to ensure consistency.\n- Mentored junior designers and led weekly development critiques.",
            leaving: ""
        },
        {
            title: "Senior Game Developer",
            company: "ADC Games",
            start: "Sep 2021",
            end: "June 2024",
            current: false,
            desc: "- Lead the development, user research and usability testing to inform game decisions.\n- Collaborate cross-functionally with product and engineering teams.",
            leaving: "Seeking new challenges and career growth."
        }
    ],
    education: [
        {
            degree: "Batchelors in Computer Science",
            school: "Government College University , Lahore",
            start: "2017",
            end: "2021",
            desc: "Graduated with Honors. Gold medalist."
        }
    ],
    skills: [
        { name: "Java", level: "Expert" },
        { name: "Problem solving", level: "Advanced" },
        { name: "User Research", level: "Advanced" },
        { name: "HTML/CSS", level: "Intermediate" }
    ],
    projects: [
        {
            name: "Hospital management system",
            link: "hms.app",
            desc: "Designed from scratch a hospital management application that helps users manage their hospital activities."
        }
    ],
    languages: [
        { name: "English", level: "Native" },
        { name: "Spanish", level: "Intermediate" }
    ]
};

window.defaultData = defaultData;
