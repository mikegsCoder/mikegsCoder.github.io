const timeline = [
    {
        date: 'September 2020',
        activities: [
            'Started a free Programming Basics course in C# out of curiosity. I was attracted by programming and I foud I\'m good at it and I like it!',
            'Hello World!'
        ],
        image: "hello-world.jpg",
        marginTop: '2.6rem'
    },
    {
        date: '2021',
        activities: [
            'Programming Fundamentals with C#',
            'C# Advanced',
            'C# Object Oriented Programming',
            'Fundamentals in Mathematics',
            'Data Structures Fundamentals (with C#)',
            'Data Structures Advanced (with C#)',
            'MS SQL Server',
            'Entity Framework Core'
        ],
        image: "learning-coding.jpg",
        marginTop: '0rem'
    },
    {
        date: '2022',
        activities: [
            'Algorithms Fundamentals with C#',
            'Algorithms Advanced with C#',
            'JavaScript Advanced',
            'JavaScript Applications',
            'HTML & CSS',
            'ReactJS',
            'ASP.NET Fundamentals',
            'ASP.NET Advanced'
        ],
        image: "coding-1.jpg",
        marginTop: '0rem'
    },
    {
        date: '2023',
        activities: [
            'Windows Presentation Foundation',
            'WPF project - Task Manager',
            'MongoDB with C#',
            'Design Patterns',
            'JS Back-End'
        ],
        image: "coding-2.jpg",
        marginTop: '4.45rem'
    },
    {
        date: '2024',
        activities: [
            'TypeScript',
            'Angular',
            'Angular project - Photo Site',
            'VueJS',
            'VueJS project - Photo Site'
        ],
        image: "coding-3.jpg",
        marginTop: '4.5rem'
    },
    {
      date: '2025',
      activities: [
            'PostgreSQL',
            'project - Weather App',
            '.NET MAUI',
            'MAUI project - Weather App'
      ],
      image: "coding-4.jpg",
      marginTop: '6.0rem'
    },
    {
      date: '2026',
      activities: [
            'NEXT project - Weather App',
            'Blazor',
            'Blazor project - Weather App',
            'Express project - Weather App',
            'HackerRank problem solutions'
      ],
      image: "coding-5.jpg",
      marginTop: '4.5rem'
    }
];

const sentenceArr = [
    {
        content: 'Before software can be reusable it first has to be usable.',
        author: 'Ralph Johnson'
    },
    {
        content: 'Programming isn\'t about what you know, it\'s about what you can figure out.',
        author: 'Chris Pine'
    },
    {
        content: 'Code is like humor. When you have to explain it, it\'s bad.',
        author: 'Cory House'
    },
    {
        content: 'Clean code always looks like it was written by someone who cares.',
        author: 'Robert C. Martin'
    },
    {
        content: 'First, solve the problem. Then, write the code.',
        author: 'John Johnson'
    },
    {
        content: 'It\'s not a bug, it\'s an undocumented feature.',
        author: 'Anonymous author'
    }
];

const certificates = [
    {
        name: 'ASP.NET Advanced - October 2022',
        date: 'December 2022',
        url: 'https://softuni.bg/certificates/details/152310/35110173'
    },
    {
        name: 'ASP.NET Fundamentals - September 2022',
        date: 'October 2022',
        url: 'https://softuni.bg/certificates/details/146563/519ce2b2'
    },
    {
        name: 'ReactJS - June 2022',
        date: 'August 2022',
        url: 'https://softuni.bg/certificates/details/140622/14fe73c6'
    },
    {
        name: 'HTML & CSS - May 2022',
        date: 'July 2022',
        url: 'https://softuni.bg/certificates/details/136945/49d8d54c'
    },
    {
        name: 'JS Applications - February 2022',
        date: 'Apr 2022',
        url: 'https://softuni.bg/certificates/details/130507/8da297c6'
    },
    {
        name: 'JS Advanced - January 2022',
        date: 'Feb 2022',
        url: 'https://softuni.bg/certificates/details/126433/c0bb0e29'
    },
    {
        name: 'Algorithms Advanced with C# - January 2022',
        date: 'Mar 2022',
        url: 'https://softuni.bg/certificates/details/127899/61e4eacf'
    },
    {
        name: 'Algorithms Fundamentals with C# - December 2021',
        date: 'Jan 2022',
        url: 'https://softuni.bg/certificates/details/123077/f9e03b4a'
    },
    {
        name: 'Entity Framework Core - October 2021',
        date: 'Dec 2021',
        url: 'https://softuni.bg/certificates/details/119011/23052f62'
    },
    {
        name: 'MS SQL Server - September 2021',
        date: 'Oct 2021',
        url: 'https://softuni.bg/certificates/details/113982/bdfd10f0'
    },
    {
        name: 'Data Structures Advanced (with C#) - August 2021',
        date: 'Sep 2021',
        url: 'https://softuni.bg/certificates/details/113750/5a62579e'
    },
    {
        name: 'Data Structures Fundamentals (with C#) - June 2021',
        date: 'Aug 2021',
        url: 'https://softuni.bg/certificates/details/110022/4c3da5ad'
    },
    {
        name: 'Fundamentals in Mathematics - May 2021',
        date: 'Jun 2020',
        url: 'https://softuni.bg/certificates/details/107586/2e993b11'
    },
    {
        name: 'C# OOP - June 2021',
        date: 'Aug 2021',
        url: 'https://softuni.bg/certificates/details/113008/f864a93e'
    },
    {
        name: 'C# Advanced - May 2021',
        date: 'Jul 2021',
        url: 'https://softuni.bg/certificates/details/108643/f7e63eb9'
    },
    {
        name: 'Programming Fundamentals with C# - January 2021',
        date: 'Apr 2021',
        url: 'https://softuni.bg/certificates/details/103576/f626985a'
    },
    {
        name: 'Programming Basics with C# - September 2020',
        date: 'Oct 2020',
        url: 'https://softuni.bg/certificates/details/89036/928fda17'
    }
];

const diplomas = [
    {
        img: 'img/Diplomas/Diploma-for-Back-End-Software-Engineer-with-CSharp.jpeg',
        url: 'https://softuni.bg/certificates/details/153472/e10a1751'
    },
    {
        img: 'img/Diplomas/Diploma-for-CSharp-Full-Stack-Developer.jpeg',
        url: 'https://softuni.bg/certificates/details/153420/65aa8f2a'
    }   
];

const csCourses = [
    {
        name: 'Programming Basics with C# - September 2020',
        url: 'https://softuni.bg/certificates/details/89036/928fda17'
    },
    {
        name: 'Programming Fundamentals with C# - January 2021',
        url: 'https://softuni.bg/certificates/details/103576/f626985a'
    },
    {
        name: 'C# Advanced - May 2021',
        url: 'https://softuni.bg/certificates/details/108643/f7e63eb9'
    },
    {
        name: 'C# OOP - June 2021',
        url: 'https://softuni.bg/certificates/details/113008/f864a93e'
    },
    {
        name: 'Fundamentals in Mathematics - May 2021',
        url: 'https://softuni.bg/certificates/details/107586/2e993b11'
    },
    {
        name: 'Data Structures Fundamentals (with C#) - June 2021',
        url: 'https://softuni.bg/certificates/details/110022/4c3da5ad'
    },
    {
        name: 'Data Structures Advanced (with C#) - August 2021',
        url: 'https://softuni.bg/certificates/details/113750/5a62579e'
    },
    {
        name: 'MS SQL Server - September 2021',
        url: 'https://softuni.bg/certificates/details/113982/bdfd10f0'
    },
    {
        name: 'Entity Framework Core - October 2021',
        url: 'https://softuni.bg/certificates/details/119011/23052f62'
    },
    {
        name: 'Algorithms Fundamentals with C# - December 2021',
        url: 'https://softuni.bg/certificates/details/123077/f9e03b4a'
    },
    {
        name: 'Algorithms Advanced with C# - January 2022',
        url: 'https://softuni.bg/certificates/details/127899/61e4eacf'
    },
    {
        name: 'ASP.NET Fundamentals - September 2022',
        url: 'https://softuni.bg/certificates/details/146563/519ce2b2'
    },
    {
        name: 'ASP.NET Advanced - October 2022',
        url: 'https://softuni.bg/certificates/details/152310/35110173'
    }
];

const jsCourses = [
    {
        name: 'JS Advanced - January 2022',
        url: 'https://softuni.bg/certificates/details/126433/c0bb0e29'
    },
    {
        name: 'JS Applications - February 2022',
        url: 'https://softuni.bg/certificates/details/130507/8da297c6'
    },
    {
        name: 'HTML & CSS - May 2022',
        url: 'https://softuni.bg/certificates/details/136945/49d8d54c'
    },
    {
        name: 'ReactJS - June 2022',
        url: 'https://softuni.bg/certificates/details/140622/14fe73c6'
    }
];

const tuCourses = [
    'Linear algebra and analytical geometry',
    'Mathematical analysis - part I',
    'Physics - part I',
    'Chemistry',
    'Programming and use of computing systems - part I',
    'Techical drawing and standart',
    'Mathematical amalysis - part II',
    'Physics - part II',
    'Theoretical electrical technology - part I',
    'Technical mechanics - part I',
    'Technical drawing - project',
    'Mechanical technology',
    'English',
    'Selected chapters from mathematics',
    'Theoretical electrical technology - part II',
    'Electrical measurements',
    'Technical mechanics - part II',
    'Philosophy',
    'Programming and use of computing systems - part II',
    'Theoretical electrical technology - part III',
    'Electrotechnical materials',
    'Machine elements and mechanisms',
    'Industrial electronics',
    'Hydraulic part of Hydroelectric Power Plant',
    'Electrical apparatus',
    'Electrical machines - part I',
    'Transition Processes in Power Systems - part I',
    'Electrical networks and systems - part I',
    'General economic theory',
    'Economics and electrical planning',
    'Electrical machines - part II',
    'Thermal part of Thermal Power Plant and Nuclear Power Plant',
    'Electrical networks and systems - part II',
    'Electrical networks and systems - project',
    'Electrical part of power plants and substations - part I',
    'Organization and management of a power plant',
    'Transition Processes in Power Systems - part II',
    'Electrical part of power plants and substations - part II',
    'Electrical part of power plants and substations - project',
    'Basics of relay protection',
    'Labor protection',
    'High voltage technology',
    'Basics of automation of electric power systems',
    'Electricity supply to settlements',
    'Electricity supply to settlements - project',
    'Modes of operation of electricity systems',
    'Construction of electrical networks',
    'Mechanical part of electrical networks',
    'Design and exploitation of electrical networks',
    'Design and exploitation of electrical networks - project'
];

const seCourses = {
    csCourses: [
        {
            name: 'Windows Presentation Foundation - January 2023 to April 2023',
            url: 'https://github.com/mikegsCoder/Self-Education/tree/main/WPF'
        },
        {
            name: 'MongoDB with C# - May 2023 to June 2023',
            url: 'https://github.com/mikegsCoder/Self-Education/tree/main/MongoDB-with-CSharp'
        },
        {
            name: 'Design Patterns - July 2023 to August 2023',
            url: 'https://github.com/mikegsCoder/Self-Education/tree/main/Design-Patterns'
        },
        {
          name: 'PostgreSQL - December 2024 to March 2025',
          url: 'https://github.com/mikegsCoder/Self-Education/tree/main/PostgreSQL'
        },
        {
          name: '.NET MAUI - July 2025 to November 2025',
          url: 'https://github.com/mikegsCoder/Self-Education/tree/main/MAUI'
        },
        {
          name: 'Blazor - February 2026 to June 2026',
          url: 'https://github.com/mikegsCoder/Self-Education/tree/main/Blazor'
        }
    ],
    jsCourses:[
        {
            name: 'JS Back-End - September 2023 to January 2024',
            url: 'https://github.com/mikegsCoder/Self-Education/tree/main/JS-Back-End'
        },
        {
            name: 'TypeScript - January 2024 to March 2024',
            url: 'https://github.com/mikegsCoder/Self-Education/tree/main/TypeScript'
        },
        {
          name: 'Angular - March 2024 to July 2024',
          url: 'https://github.com/mikegsCoder/Self-Education/tree/main/Angular'
        },
        {
          name: 'VueJS - July 2024 to October 2024',
          url: 'https://github.com/mikegsCoder/Self-Education/tree/main/VueJS'
        },
    ]
};

const workplaces = [
    {
        name: 'Self employed - Varna, Bulgaria',
        company: 'self employed',
        url: 'https://github.com/mikegsCoder/',
        roles: [
            {
                name: 'Web developer',
                identification: 'wdv',
                responsibilities: [
                    'Building various projects based on C#, JavaScript and TypeScript software technologies',
                    'Developing SQL and NoSQL databases using MS-SQL, PostgreSQL and MongoDB',
                    'Implementing MVC and MVVM software architectural design patterns'
                ]
            }
        ],
    },
    {
        name: 'Electricity System Operator - Varna, Bulgaria',
        company: 'eso.bg',
        url: 'https://www.eso.bg/',
        roles: [
            {
                name: 'Relay protection engineer',
                identification: 'rpev',
                responsibilities: [
                    'Setting up and maintenance of relay protection and automation devices in electrical substations',
                    'Setting up and maintenance of event recording and disturbance recording devices  in electrical substations',
                    'Electrical measurements and maintenance of high voltage facilities in electrical substations',
                    'Technical servicing of high voltage switchgears',
                    'Technical maintenance of high voltage facilities such as circuit breakers, disconnectors, voltage and current transformers'
                ]
            }
        ],
    },
    {
        name: 'Electricity Supply Company - Targovishte, Bulgaria',
        url: '',
        roles: [
            {
                name: 'Relay protection engineer',
                identification: 'rpet',
                responsibilities: [
                    'Setting up and maintenance of relay protection and automation devices in electrical substations',
                    'Setting up and maintenance of event recording and disturbance recording devices  in electrical substations',
                    'Electrical measurements and maintenance of high voltage facilities in electrical substations',
                    'Technical servicing of high voltage switchgears',
                    'Technical maintenance of high voltage facilities such as circuit breakers, disconnectors, voltage and current transformers'
                ]
            },
            {
                name: 'Operator in electrical substation',
                identification: 'ot',
                responsibilities: [
                    'Technical servicing of high voltage switchgears',
                    'Manipulations in high voltage electrical switchyards such as switch on/off and change the operating mode of different facilities and devices'
                ]
            }
        ],
    }
];

const socialIcons = [
    {
        url: 'https://github.com/mikegsCoder',
        class: 'fab fa-github'
    },
    // {
    //     url: 'https://bg-bg.facebook.com/mihail.sidov.5',
    //     class: 'fab fa-facebook'
    // },
    {
        url: 'https://www.linkedin.com/in/mihail-sidov-7a334b24a/',
        class: 'fab fa-linkedin-in'
    },
    {
        url: 'mailto:mikegsid@gmail.com',
        class: 'fas fa-envelope'
    }
];

const projects = [
    {
        title: 'Travel Destinations',
        subTitle: 'ReactJS course project @ SoftUni',
        description: 'My project for the ReactJS course at SoftUni (June 2022). This is a Web application where you can share the best travel destinations you have visited and to browse such destinations shared by other users. Each destination has title, description, image URL and geolocation. The project is deployed on Firebase.',
        codeUrl: 'https://github.com/mikegsCoder/Travel-Destinations',
        id: 'travel-destinations',
        builtWith: [
            'ReactJS',
            'React Router v6',
            'React Bootstrap',
            'React Leaflet',
            'JavaScript',
            'HTML 5',
            'CSS',
            'Font Awesome',
        ],
        projectIcon: './img/TravelDestinations/TravelDestinationsIcon.ico',
        projectUrl: 'https://travel-destinations-88814.firebaseapp.com/',
        images: [
            {
                url: './img/TravelDestinations/HomePage.jpg',
                description: 'Home Page'
            },
            {
                url: './img/TravelDestinations/DestinationCarousel.jpg',
                description: 'Destination Carousel'
            },
            {
                url: './img/TravelDestinations/DestinationDetails.jpg',
                description: 'Destination Details'
            },
            {
                url: './img/TravelDestinations/DestinationLocation.jpg',
                description: 'Destination Location'
            },
            {
                url: './img/TravelDestinations/Register.jpg',
                description: 'Register'
            },
            {
                url: './img/TravelDestinations/CreateDestination.jpg',
                description: 'Create Destination'
            },
            {
                url: './img/TravelDestinations/CommentsList.jpg',
                description: 'Comments List'
            },
            {
                url: './img/TravelDestinations/UserProfileStatistics.jpg',
                description: 'User Profile Statistics'
            },
            {
                url: './img/TravelDestinations/404.jpg',
                description: 'Page Not Found'
            }
        ]
    },
    {
        title: 'Interior Design',
        subTitle: 'ASP.NET course project @ SoftUni',
        description: 'My project for the ASP.NET Advanced course at SoftUni (October 2022). This is a Web application where you can order furniture, browse gallery with design images and send contact messages to the Interior Desing team. There are roles for Employee and Administrator inplemented. Implemented application email sender using Sendgrid. Implemented company chat using SignalR.',
        codeUrl: 'https://github.com/mikegsCoder/Interior-Design',
        id: 'interior-design',
        builtWith: [
            'ASP.NET',
            'Entity Framework Core',
            'MS SQL',
            'JavaScript',
            'SignalR',
            'Sendgrid',
            'HTML 5',
            'CSS',
            'Font Awesome',
        ],
        projectIcon: './img/InteriorDesign/InteriorDesignIcon.ico',
        projectUrl: 'http://mikegscoderasp-001-site1.atempurl.com/',
        images: [
            {
                url: './img/InteriorDesign/Home_Page.jpg',
                description: 'Home Page'
            },
            {
                url: './img/InteriorDesign/Gallery.jpg',
                description: 'Gallery'
            },
            {
                url: './img/InteriorDesign/ContactUs.jpg',
                description: 'Contact Us'
            },
            {
                url: './img/InteriorDesign/Map.jpg',
                description: 'Geolocation'
            },
            {
                url: './img/InteriorDesign/AboutUs.jpg',
                description: 'About Us'
            },
            {
                url: './img/InteriorDesign/OurTeam.jpg',
                description: 'Our Team'
            },
            {
                url: './img/InteriorDesign/AdminPanel.jpg',
                description: 'Admin Panel'
            },
            {
                url: './img/InteriorDesign/Admin_Testimonials.jpg',
                description: 'Admin Testimonials'
            },
            {
                url: './img/InteriorDesign/Admin_Gallery.jpg',
                description: 'Admin Gallery'
            }
        ]
    },
    {
        title: 'Task Manager',
        subTitle: 'Windows Presentation Foundation course project',
        description: 'My project for the Windows Presentation Foundation and MongoDB with C# courses. This is a desktop application where you can register, login and manage your own tasks. Each task has category, status and collection of remarks. Additionally I implemented this application with SQLite.',
        codeUrl: 'https://github.com/mikegsCoder/Task-Manager',
        id: 'task-manager',
        builtWith: [
            'WPF',
            'EF-Core and MSSQL for MSSQL version',
            'EF-Core and PostgreSQL for PostgreSQL version',
            'EF-Core and SQLite for SQLite version',
            'MongoDbDriver and MongoDB for MongoDB version',
            'C#'
        ],
        projectIcon: '',
        projectUrl: '',
        images: [
            {
                url: './img/TaskManager/MainWindow.jpg',
                description: 'Main Window'
            },
            {
                url: './img/TaskManager/Register.jpg',
                description: 'Register'
            },
            {
                url: './img/TaskManager/Login.jpg',
                description: 'Login'
            },
            {
                url: './img/TaskManager/AllTasks.jpg',
                description: 'All Tasks'
            },
            {
                url: './img/TaskManager/TaskAdd.jpg',
                description: 'Add Task Window'
            },
            {
                url: './img/TaskManager/TaskEdit.jpg',
                description: 'Edit Task Window'
            },
            {
                url: './img/TaskManager/TaskDelete.jpg',
                description: 'Delete Task Window'
            },
            {
                url: './img/TaskManager/Remarks.jpg',
                description: 'Remarks Window'
            },
            {
                url: './img/TaskManager/RemarkAdd.jpg',
                description: 'Add Remark Window'
            },
            {
                url: './img/TaskManager/RemarkEdit.jpg',
                description: 'Edit Remark Window'
            },
            {
                url: './img/TaskManager/RemarkDelete.jpg',
                description: 'Delete Remark Window'
            },
            {
                url: './img/TaskManager/ExportTasks.jpg',
                description: 'Export Tasks Window'
            }
        ]
    },
    {
      title: 'Photo Site',
      subTitle: 'Angular and VueJS course projects',
      description: 'My projects for the Angular and VueJS courses. They are a Web applications where you can post your best outdoor photos and browse such photos posted by other users. Each post has title, keyword, location, date of creation, image URL and description. The Server and Vue.JS project are deployed on Render.',
      codeUrl: 'https://github.com/mikegsCoder/Photo-Site',
      id: 'photo-site',
      builtWith: [
            'Angular and TypeSript for the Angular project',
            'VueJS and JavaScript for the VueJS project',
            'ExpressJS',
            'Mongo DB',
            'HTML 5',
            'CSS'
      ],
      projectIcon: './img/PhotoSite/PhotoSiteIcon.ico',
      projectUrl: 'https://photo-site-ondu.onrender.com/',
      images: [
            {
                url: './img/PhotoSite/HomePage.jpg',
                description: 'Home Page'
            },
            {
                url: './img/PhotoSite/AllPosts.jpg',
                description: 'All Posts'
            },
            {
                url: './img/PhotoSite/Details.jpg',
                description: 'Post Details'
            },
            {
                url: './img/PhotoSite/Login.jpg',
                description: 'Login'
            },
            {
                url: './img/PhotoSite/Register.jpg',
                description: 'Register'
            },
            {
                url: './img/PhotoSite/Create.jpg',
                description: 'Create Post'
            },
            {
                url: './img/PhotoSite/Edit.jpg',
                description: 'Edit Post'
            },
            {
                url: './img/PhotoSite/MyPosts.jpg',
                description: 'My Posts'
            },
            {
                url: './img/PhotoSite/Profile.jpg',
                description: 'Profile'
            }
        ]
    },
    {
      title: 'Weather App',
      subTitle: 'Simple Weather App',
      description: 'A simple Weather app built with different technologies. You can enter your city name and the application will provide you with weather data. If such a city does not exist you will be warned that invalid city name is provided. You can switch between Light and Dark theme. In WPF and MAUI projects you have an option to export weather data in JSON or XML format.',
      codeUrl: 'https://github.com/mikegsCoder/Weather-App',
      id: 'weather-app',
      builtWith: [
            'Tailwind CSS and HTML for the Angular, VueJS, React, ASP, Blazor, Express and Lit-HTML projects',
            'Angular and TypeScript for the Angular project',
            'VueJS and JavaScript for the VueJS project',
            'React and TypeScript for the React project',
            'NEXT and TypeScript for the NEXT project',
            'ASP and C# for the ASP project',
            'Blazor and C# for the Blazor project',
            'WPF and C# for the WPF project',
            '.NET MAUI and C# for the MAUI project',
            'Express and JavaScript for the Express project',
            'Lit-HTML and JavaScript for the Lit-HTML project'
      ],
      projectIcon: './img/WeatherApp/WeatherAppIcon.ico',
      projectUrl: 'https://my-weather-app-vi51.onrender.com/',
      images: [
            {
                url: './img/WeatherApp/MainWindowLight.jpg',
                description: 'Main Window Light Theme'
            },
            {
                url: './img/WeatherApp/MainWindowDark.jpg',
                description: 'Main Window Dark Theme'
            },
            {
                url: './img/WeatherApp/SearchResultLight.jpg',
                description: 'Search Result Light Theme'
            },
            {
                url: './img/WeatherApp/SearchResultDark.jpg',
                description: 'Search Result Dark Theme'
            },
            {
                url: './img/WeatherApp/NotFoundLight.jpg',
                description: 'Not Found Light Theme'
            },
            {
                url: './img/WeatherApp/NotFoundDark.jpg',
                description: 'Not Found Dark Theme'
            },
            {
                url: './img/WeatherApp/WeatherDataExport.jpg',
                description: 'Weather Data Export'
            },
            {
                url: './img/WeatherApp/ErrorBoundary.jpg',
                description: 'React Error Boundary'
            }
        ]
    }
];

const exams = [
    {
        title: 'Pet Care',
        subTitle: 'JS Applications Exam @ SoftUni',
        description: 'My exam for the JS Applications course at SoftUni (February 2022). This is a simple Single Page Application where you can add, edit, remove pets or make donations.',
        codeUrl: 'https://github.com/mikegsCoder/SoftUni-JavaScript-and-Front-End-Courses/tree/main/02.%20JS-Applications/10.%20My-Exam',
        id: 'pet-care',
        builtWith: [
            'JavaScript',
            'Lit-html',
            'Page',
            'HTML 5',
            'CSS'
        ],
        projectUrl: 'https://mikegscoder.github.io/exams/petCare/',
        images: [
            {
                url: './exams/petCare/images/screenShots/Home.jpg',
                description: 'Home page'
            },
            {
                url: './exams/petCare/images/screenShots/Register.jpg',
                description: 'Register page'
            },
            {
                url: './exams/petCare/images/screenShots/Login.jpg',
                description: 'Login page'
            },
            {
                url: './exams/petCare/images/screenShots/Dashboard.jpg',
                description: 'Dashboard'
            },
            {
                url: './exams/petCare/images/screenShots/Create.jpg',
                description: 'Create pet'
            },
            {
                url: './exams/petCare/images/screenShots/Edit.jpg',
                description: 'Edit pet'
            },
            {
                url: './exams/petCare/images/screenShots/Details.jpg',
                description: 'Details page'
            }
        ]
    },
    {
        title: 'Book Library',
        subTitle: 'ASP.NET Fundamentals Exam @ SoftUni',
        description: 'My exam for the ASP.NET Fundamentals course at SoftUni (September 2022). This is a simple Web Application where you can add books to the library, add them to your wish list or remove them.',
        codeUrl: 'https://github.com/mikegsCoder/SoftUni-CSharp-Main-Program/tree/main/07.%20ASP.NET-Fundamentals/12.%20My_Exam',
        id: 'book-library',
        builtWith: [
            'C#',
            'ASP.NET',
            'EF Core',
            'HTML 5',
            'CSS'
        ],
        projectUrl: 'http://mikegscoderasp-001-site2.atempurl.com/',
        images: [
            {
                url: './img/BookLibrary/HomePage.jpg',
                description: 'Home page'
            },
            {
                url: './img/BookLibrary/Register.jpg',
                description: 'Register page'
            },
            {
                url: './img/BookLibrary/Login.jpg',
                description: 'Login page'
            },
            {
                url: './img/BookLibrary/AllBooks.jpg',
                description: 'All books'
            },
            {
                url: './img/BookLibrary/AddBook.jpg',
                description: 'Add book'
            },
            {
                url: './img/BookLibrary/MyBooks.jpg',
                description: 'My books'
            }
        ]
    },
    {
        title: 'Shared Trip',
        subTitle: 'JS Back-End Exam @ SoftUni',
        description: 'My solution for the JS Back-End exam created by SoftUni. This is a simple Multi Page Application where you can create, edit, delete shared trips or join the trips created by other users.',
        codeUrl: 'https://github.com/mikegsCoder/Self-Education/tree/main/JS-Back-End/12.%20Exams/08.%20Shared-Trip',
        id: 'shared-trip',
        builtWith: [
            'JavaScript',
            'ExpressJS',
            'Mongoose',
            'MongoDB',
            'Jsonwebtoken',
            'Bcrypt',
            'Handlebars',
            'HTML 5',
            'CSS'
        ],
        projectUrl: 'https://sharedtrip.onrender.com/',
        images: [
            {
                url: './img/SharedTrip/HomePage.jpg',
                description: 'Home page'
            },
            {
                url: './img/SharedTrip/SharedTrips.jpg',
                description: 'Shared trips'
            },
            {
                url: './img/SharedTrip/RegisterPage.jpg',
                description: 'Register page'
            },
            {
                url: './img/SharedTrip/LoginPage.jpg',
                description: 'Login page'
            },
            {
                url: './img/SharedTrip/OfferTrip.jpg',
                description: 'Offer trip'
            },
            {
                url: './img/SharedTrip/EditTrip.jpg',
                description: 'Edit trip'
            },
            {
                url: './img/SharedTrip/TripDetails.jpg',
                description: 'Trip details'
            },
            {
                url: './img/SharedTrip/ProfilePage.jpg',
                description: 'Profile page'
            }
        ]
    }
];

const devicons = [
    {
        name: 'csharp',
        image: './img/Devicons/csharp.svg',
        url: 'https://www.w3schools.com/cs'
    },
    {
        name: 'dotnet',
        image: './img/Devicons/dotnet.svg',
        url: 'https://dotnet.microsoft.com'
    },
    {
        name: 'mssql',
        image: './img/Devicons/sqlserver.svg',
        url: 'https://www.microsoft.com/en-us/sql-server'
    },
    {
      name: 'postgresql',
      image: './img/Devicons/postgresql.png',
      url: 'https://www.postgresql.org'
    },
    {
        name: 'efcore',
        image: './img/Devicons/efcore.png',
        url: 'https://learn.microsoft.com/en-us/ef/core'
    },
    {
        name: 'wpf',
        image: './img/Devicons/wpf.png',
        url: 'https://learn.microsoft.com/en-us/dotnet/desktop/wpf'
    },
        {
        name: 'maui',
        image: './img/Devicons/maui.png',
        url: 'https://learn.microsoft.com/en-us/dotnet/maui'
    },
    {
        name: 'asp',
        image: './img/Devicons/asp.png',
        url: 'https://learn.microsoft.com/en-us/aspnet/core'
    },
        {
        name: 'blazor',
        image: './img/Devicons/blazor.png',
        url: 'https://dotnet.microsoft.com/en-us/apps/aspnet/web-apps/blazor'
    },
    {
        name: 'git',
        image: './img/Devicons/git.svg',
        url: 'https://git-scm.com'
    },
    {
        name: 'postman',
        image: './img/Devicons/postman.svg',
        url: 'https://postman.com'
    },
    {
        name: 'javascript',
        image: './img/Devicons/javascript.svg',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript'
    },
    {
        name: 'typescript',
        image: './img/Devicons/typescript.svg',
        url: 'https://www.typescriptlang.org'
    },
    {
        name: 'mocha',
        image: './img/Devicons/mocha.svg',
        url: 'https://mochajs.org'
    },
    {
        name: 'Node.js',
        image: './img/Devicons/nodejs.svg',
        url: 'https://nodejs.org'
    },
    {
        name: 'mongoDB',
        image: './img/Devicons/mongodb.svg',
        url: 'https://www.mongodb.com'
    },
    {
        name: 'html5',
        image: './img/Devicons/html5.svg',
        url: 'https://www.w3.org/html'
    },
    {
        name: 'css',
        image: './img/Devicons/css.svg',
        url: 'https://www.w3schools.com/Css'
    },
    {
        name: 'reactjs',
        image: './img/Devicons/react.svg',
        url: 'https://reactjs.org'
    },
    {
        name: 'angular',
        image: './img/Devicons/angular.png',
        url: 'https://angular.io'
    },
    {
      name: 'vuejs',
      image: './img/Devicons/vuejs.svg',
      url: 'https://vuejs.org'
    }
];

const skills = [
    'Persistence',
    'Discipline',
    'Algorithmic thinking',
    'Ability to learn new technologies',
    'Problem solving',
    'Communication',
    'Teamwork'
];

export {
    timeline,
    sentenceArr,
    certificates,
    diplomas,
    csCourses,
    jsCourses,
    tuCourses,
    seCourses,
    workplaces,
    socialIcons,
    projects,
    devicons,
    skills,
    exams
};