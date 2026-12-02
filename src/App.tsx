import React, { useEffect, useState, useRef, FormEvent, KeyboardEvent } from 'react';
import * as THREE from 'three';
import awsIcon from './component/icons/aws.png';
import gcpIcon from './component/icons/gcp.png';
import shyft from './component/icons/Shyftlab.png';  
import petco from './component/icons/Petco.png';
import keshav from './component/icons/keshav.png';
import yogesh from './component/icons/yogesh.png';
import ContactSection from './component/contact/contactbyGoogle.jsx';

// A unified ModalData type for simplicity and type safety
interface ModalData {
    category: string;
    title: string;
    subtitle: string;
    overview: string;
    impact: string;
    tags: string[];
}

function App() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [chatbotOpen, setChatbotOpen] = useState(false);
    const [toast, setToast] = useState<{ show: boolean, msg: string }>({ show: false, msg: '' });

    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [modalData, setModalData] = useState<ModalData | null>(null);
    const chatMessagesRef = useRef<HTMLDivElement>(null);
    

    // Mobile Menu Handler
    const mobileMenuToggle = () => setMobileMenuOpen(!mobileMenuOpen);

    // Toast Notification Helper
    const showToast = (msg: string) => {
        setToast({ show: true, msg });
        setTimeout(() => setToast({ show: false, msg: '' }), 3500);
    };

    // Copy to Clipboard Helper
    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text).then(() => { // NOSONAR
            showToast(`Copied to clipboard: ${text}`);
        });
    };

    // Resume Download Simulation
    const downloadResume = () => {
        showToast('Downloading Omprakash Gupta Resume PDF...');
        const link = document.createElement('a');
        link.href = '#'; // In a real app, you'd point to the PDF file
        link.setAttribute('download', 'Resume_Omprakash_Gupta.pdf');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // Modal Logic
    const openModal = (category: string, data: Omit<ModalData, 'category'>) => {
        setModalData({ ...data, category });
        setIsDetailModalOpen(true);
    };

    const openProjectModal = (data: Omit<ModalData, 'category'>) => {
        openModal("PROJECT ARCHITECTURE", data);
    };

    const openGenericModal = (data: Omit<ModalData, 'category'>) => {
        openModal("VENTURE / RESEARCH", data);
    };

    const openCounterModal = (data: Omit<ModalData, 'category' | 'impact'>) => {
        const fullData: Omit<ModalData, 'category'> = {
            ...data,
            impact: "Tracked across projects at Quantum Strides, Taxtron Advisory, and private consulting clients."
        };
        openModal("FREELANCE METRIC LOG", fullData);
    };

    const closeModal = () => setIsDetailModalOpen(false);

    // Form Handler
    const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        showToast('✨ Message received! Omprakash Gupta will get back to you shortly.');
        (e.target as HTMLFormElement).reset();
    };

    // Chatbot Logic
    const [chatMessages, setChatMessages] = useState([{ sender: 'bot', text: "👋 Hi! I'm Omprakash's AI Assistant. Ask me about his RAG architecture, Titan Embeddings, Amazon Connect work at Shyftlabs, CTC (36-40 LPA), or notice period!" }]);
    const [chatInput, setChatInput] = useState('');

    const toggleChatbot = () => setChatbotOpen(!chatbotOpen);

    const handleChatKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && chatInput) sendChatMessage();
    };

    const askQuickQuestion = (qText: string) => {
        // Directly send the message instead of just setting state
        // to ensure the action is immediate.
        handleUserMessage(qText);
    };

    const handleUserMessage = (userMsg: string) => {
        if (!userMsg.trim()) return;

        setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
        setChatInput('');

        setTimeout(() => {
            let replyText = "I'm Omprakash's AI Assistant! He is a GenAI Architect & Full-Stack Engineer with 5+ years experience in Amazon Connect, AWS Bedrock, Titan Embeddings, and OpenSearch Vector DB.";
            const lower = userMsg.toLowerCase();

            if (lower.includes('rag') || lower.includes('titan') || lower.includes('opensearch')) {
                replyText = "In the Quantum Strides QPlus project, Omprakash built a complete RAG system: Extracting text from PDFs/images via Python libraries & serverless tools, generating vectors via Amazon Titan Embeddings (Amazon Bedrock), indexing them in AWS OpenSearch Vector DB, and performing similarity search on NLQ queries to pass contexts to Claude/Gemini LLMs!";
            } else if (lower.includes('ctc') || lower.includes('notice') || lower.includes('salary')) {
                replyText = "Omprakash has a standard 2 Months notice period. His expected CTC for a full-time role is 36 - 40 LPA INR.";
            } else if (lower.includes('freelance') || lower.includes('rate') || lower.includes('hourly')) {
                replyText = "Omprakash takes freelance consulting engagements at ₹800 - ₹2,500 / hour depending on project complexity and technical scope."
            } else if (lower.includes('shyftlabs') || lower.includes('petco') || lower.includes('connect')) {
                replyText = "At Shyftlabs (Petco captive), Omprakash builds serverless Amazon Connect contact center workflows, Webchat & IVR routing using AWS Lambda, Python, and Node.js.";
            } else if (lower.includes('education') || lower.includes('nit') || lower.includes('school')) {
                replyText = "Omprakash holds a B.Tech in Computer Science & Engineering from NIT Delhi (Class of 2021). He completed Class 12th Board (PCM) and Class 10th Board with Distinction!";
            }

            setChatMessages(prev => [...prev, { sender: 'bot', text: replyText }]);
        }, 800);
    }

    const sendChatMessage = () => {
        handleUserMessage(chatInput);
    };

    // Scroll chat to bottom on new message
    useEffect(() => {
        if (chatMessagesRef.current) {
            chatMessagesRef.current.scrollTop = chatMessagesRef.current.scrollHeight;
        }
    }, [chatMessages]);

    const mountRef = useRef<HTMLCanvasElement>(null);

    // Three.js Background Effect
    useEffect(() => {
        if (!mountRef.current) return;

        const canvas = mountRef.current;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas: canvas as HTMLCanvasElement, alpha: true, antialias: true });

        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        const geometryGroup = new THREE.Group();
        const materials = [
            new THREE.MeshStandardMaterial({ color: 0xeb387b, roughness: 0.2, metalness: 0.1, transparent: true, opacity: 0.45 }),
            new THREE.MeshStandardMaterial({ color: 0xfca2c4, roughness: 0.3, metalness: 0.2, transparent: true, opacity: 0.5 }),
            new THREE.MeshStandardMaterial({ color: 0xd946ef, roughness: 0.1, metalness: 0.3, transparent: true, opacity: 0.4 }),
            new THREE.MeshStandardMaterial({ color: 0x4285f4, roughness: 0.2, metalness: 0.2, transparent: true, opacity: 0.35 })
        ];

        const shapes: THREE.Mesh[] = [];
        for (let i = 0; i < 26; i++) {
            const type = i % 4;
            let geom;
            if (type === 0) geom = new THREE.IcosahedronGeometry(Math.random() * 0.7 + 0.3, 0);
            else if (type === 1) geom = new THREE.TorusGeometry(Math.random() * 0.5 + 0.3, 0.15, 16, 50);
            else if (type === 2) geom = new THREE.DodecahedronGeometry(Math.random() * 0.6 + 0.3);
            else geom = new THREE.SphereGeometry(Math.random() * 0.6 + 0.3, 32, 32);

            const mesh = new THREE.Mesh(geom, materials[i % materials.length]);
            mesh.position.set(
                (Math.random() - 0.5) * 20,
                (Math.random() - 0.5) * 20,
                (Math.random() - 0.5) * 12
            );
            mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
            mesh.userData = {
                rotSpeedX: (Math.random() - 0.5) * 0.006,
                rotSpeedY: (Math.random() - 0.5) * 0.006,
                posY: mesh.position.y
            };
            shapes.push(mesh);
            geometryGroup.add(mesh);
        }
        scene.add(geometryGroup);

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
        scene.add(ambientLight);

        const pointLight = new THREE.PointLight(0xeb387b, 2.2, 50);
        pointLight.position.set(6, 6, 6);
        scene.add(pointLight);

        camera.position.z = 8;

        let clock = new THREE.Clock();
        const animate = () => {
            requestAnimationFrame(animate);
            const elapsed = clock.getElapsedTime();

            shapes.forEach((shape, idx) => {
                shape.rotation.x += (shape.userData.rotSpeedX as number);
                shape.rotation.y += (shape.userData.rotSpeedY as number);
                shape.position.y = shape.userData.posY + Math.sin(elapsed + idx) * 0.35;
            });

            geometryGroup.rotation.y = Math.sin(elapsed * 0.08) * 0.18;
            renderer.render(scene, camera);
        };
        animate();

        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            // Clean up Three.js scene if component unmounts
        };
    }, []);


    return (
        <div className="mesh-bg font-sans text-gray-800 antialiased selection:bg-girlish-200 selection:text-girlish-900 min-h-screen relative overflow-x-hidden">
            <canvas id="bg3d" ref={mountRef}></canvas>

            <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 py-3">
                <nav className="max-w-7xl mx-auto glass-panel rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between shadow-glass">
                    <a href="#hero" className="flex items-center gap-3 group">
                        {/* <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-girlish-600 via-girlish-500 to-pink-400 flex items-center justify-center text-white font-heading font-extrabold text-2xl shadow-3d-pink group-hover:rotate-12 transition-transform duration-300">
                            O
                        </div> */}
                        <div className="flex flex-col">
                            <span className="font-heading font-bold text-base sm:text-lg text-gray-900 leading-tight">&nbsp;Omprakash Gupta</span>
                            <span className="text-[11px] text-girlish-600 font-semibold tracking-wider flex items-center gap-1">
                                <i className="fa-solid fa-sparkles text-[9px]"></i>Generative AI & Cloud Architect | Amazon Connect & Contact Center Automation Specialist | Building Agentic Solutions, Serverless Backends & Scalable Full-Stack Products
                            </span>
                        </div>
                    </a>

                    {/* Desktop Navigation Links */}
                    <div className="hidden xl:flex items-center gap-1 bg-white/70 px-3 py-1.5 rounded-full border border-white/90 shadow-inner">
                        <a href="#hero" className="px-3 py-1 rounded-full text-xs font-semibold text-gray-700 hover:text-girlish-600 hover:bg-white transition-all">Home</a>
                        <a href="#about" className="px-3 py-1 rounded-full text-xs font-semibold text-gray-700 hover:text-girlish-600 hover:bg-white transition-all">About & RAG</a>
                        <a href="#experience" className="px-3 py-1 rounded-full text-xs font-semibold text-gray-700 hover:text-girlish-600 hover:bg-white transition-all">Experience</a>
                        <a href="#freelance-journey" className="px-3 py-1 rounded-full text-xs font-semibold text-gray-700 hover:text-girlish-600 hover:bg-white transition-all">Freelance Stats</a>
                        <a href="#projects" className="px-3 py-1 rounded-full text-xs font-semibold text-gray-700 hover:text-girlish-600 hover:bg-white transition-all">Projects</a>
                        <a href="#agency-startup" className="px-3 py-1 rounded-full text-xs font-semibold text-gray-700 hover:text-girlish-600 hover:bg-white transition-all">Agency & Startup</a>
                        <a href="#skills-certs" className="px-3 py-1 rounded-full text-xs font-semibold text-gray-700 hover:text-girlish-600 hover:bg-white transition-all">Skills & Certs</a>
                        <a href="#testimonials" className="px-3 py-1 rounded-full text-xs font-semibold text-gray-700 hover:text-girlish-600 hover:bg-white transition-all">Reviews</a>
                        <a href="#contact" className="px-3 py-1 rounded-full text-xs font-semibold text-gray-700 hover:text-girlish-600 hover:bg-white transition-all">Contact</a>
                    </div>

                    {/* Action Buttons in Nav */}
                    <div className="flex items-center gap-2">
                        <button onClick={downloadResume} className="hidden sm:flex bg-white/90 text-girlish-700 border border-girlish-300 px-3.5 py-2 rounded-xl text-xs font-bold hover:bg-girlish-50 transition-all items-center gap-1.5 shadow-sm">
                            <i className="fa-solid fa-download text-girlish-500"></i>
                            <span>Resume</span>
                        </button>
                        <button onClick={toggleChatbot} className="bg-gradient-to-r from-girlish-600 to-girlish-400 text-white px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold shadow-3d-pink hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
                            <i className="fa-solid fa-robot animate-bounce"></i>
                            <span className="hidden sm:inline">Ask AI Assistant</span>
                            <span className="sm:hidden">AI</span>
                        </button>
                        <button onClick={mobileMenuToggle} className="xl:hidden w-9 h-9 rounded-xl bg-white/80 border border-girlish-200 flex items-center justify-center text-girlish-700 hover:bg-girlish-50">
                            <i className="fa-solid fa-bars text-base"></i>
                        </button>
                    </div>
                </nav>

                {/* Mobile Menu Dropdown */}
                {mobileMenuOpen && (
                    <div id="mobileMenu" className="xl:hidden max-w-7xl mx-auto mt-2 glass-panel rounded-2xl p-4 flex flex-col gap-2 shadow-2xl border border-white">
                        <a href="#hero" onClick={mobileMenuToggle} className="px-4 py-2 rounded-xl hover:bg-girlish-100 font-semibold text-gray-700 text-sm">Home</a>
                        <a href="#about" onClick={mobileMenuToggle} className="px-4 py-2 rounded-xl hover:bg-girlish-100 font-semibold text-gray-700 text-sm">About & RAG Architecture</a>
                        <a href="#experience" onClick={mobileMenuToggle} className="px-4 py-2 rounded-xl hover:bg-girlish-100 font-semibold text-gray-700 text-sm">Experience (Shyftlabs & Cognizant)</a>
                        <a href="#freelance-journey" onClick={mobileMenuToggle} className="px-4 py-2 rounded-xl hover:bg-girlish-100 font-semibold text-gray-700 text-sm">Freelance Journey & Metrics</a>
                        <a href="#projects" onClick={mobileMenuToggle} className="px-4 py-2 rounded-xl hover:bg-girlish-100 font-semibold text-gray-700 text-sm">All Flagship Projects</a>
                        <a href="#agency-startup" onClick={mobileMenuToggle} className="px-4 py-2 rounded-xl hover:bg-girlish-100 font-semibold text-gray-700 text-sm">Agency, Startup & R&D</a>
                        <a href="#skills-certs" onClick={mobileMenuToggle} className="px-4 py-2 rounded-xl hover:bg-girlish-100 font-semibold text-gray-700 text-sm">Skills, Certs & Education</a>
                        <a href="#testimonials" onClick={mobileMenuToggle} className="px-4 py-2 rounded-xl hover:bg-girlish-100 font-semibold text-gray-700 text-sm">Testimonials & Peer Reviews</a>
                        <a href="#contact" onClick={mobileMenuToggle} className="px-4 py-2 rounded-xl hover:bg-girlish-100 font-semibold text-gray-700 text-sm">Contact Me</a>
                        <button onClick={() => { downloadResume(); mobileMenuToggle(); }} className="mt-2 w-full bg-girlish-500 text-white py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2">
                            <i className="fa-solid fa-download"></i> Download Resume PDF
                        </button>
                    </div>
                )}
            </header>

            <section id="hero" className="relative z-10 pt-20 sm:pt-32 pb-3 px-4 overflow-hidden">
                <div className="max-w-7xl mx-auto space-y-3">
                    <div className="glass-card rounded-3xl px-6 sm:px-10 py-3 sm:py-4 border border-white relative overflow-hidden shadow-glass-lg">
                        <div className="absolute -right-20 -top-20 w-80 h-80 bg-gradient-to-br from-girlish-300/40 to-pink-500/20 rounded-full blur-3xl pointer-events-none"></div>
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                            <div className="lg:col-span-9 space-y-4 text-left">
                                {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-girlish-300 shadow-sm text-girlish-700 text-xs font-bold tracking-wide animate-pulse-glow">
                                    <span className="w-2.5 h-2.5 rounded-full bg-girlish-500 animate-ping"></span>
                                    <span>GenAI Architect & Amazon Connect Specialist</span>
                                </div> */}
                                <div className="flex items-center gap-[5px]">
                                    <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-white/90 border border-girlish-200 shadow-sm cursor-default select-none" title="AWS Certified">
                                        <img src={awsIcon} alt="AWS" className="h-5 w-5 object-contain" />
                                    </span>
                                    <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-white/90 border border-girlish-200 shadow-sm cursor-default select-none" title="GCP Certified">
                                        <img src={gcpIcon} alt="GCP" className="h-5 w-5 object-contain" />
                                    </span>
                                </div>
                                <h1 className="font-heading text-3xl sm:text-5xl font-black text-gray-900 tracking-tight leading-tight">
                                    Building Enterprise <span className="bg-gradient-to-r from-girlish-600 via-girlish-500 to-pink-500 bg-clip-text text-transparent">GenAI, Cloud Agents</span> & Contact Centers 
                                </h1>
                                <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                                    Senior Full-Stack AI and Cloud Engineer with over <strong>5.5</strong> years of experience specializing in Generative AI, enterprise contact center automation (Amazon Connect), and serverless cloud architectures. Throughout my career—spanning enterprise implementations at Cognizant, high-volume platforms at Petco, and advanced SaaS products like QPlus—I have focused on bridging the gap between cutting-edge AI models and robust production infrastructure.
                                    <div className="flex items-center gap-2 text-girlish-700 font-heading font-bold text-sm">
                                        <span> <br/>What I Specialize In:</span>
                                    </div>
                                    <br/>
                                    <div className="flex flex-wrap gap-1.5">
                                        <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">Generative AI & RAG Architectures</span>
                                        <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">Contact Center Engineering</span>
                                        <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">Full-Stack & Cloud Automation</span>
                                        <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">LLM Powered Agentic Systems</span>
                                        <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">CI/CD & Scalable SaaS Solutions</span>
                                    </div>
                                </p>
                                <div className="flex flex-wrap items-center gap-3 pt-2">
                                    {/* Primary CTA */}
                                    <a
                                        href="#projects"
                                        className="bg-gradient-to-r from-girlish-600 via-girlish-500 to-pink-500 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-3d-pink hover:scale-[1.03] active:scale-[0.98] transition-all flex items-center gap-2"
                                    >
                                        <span>View Flagship Projects</span>
                                        <i className="fa-solid fa-arrow-right text-xs"></i>
                                    </a>

                                    {/* Secondary Glassy Skills CTA */}
                                    <a
                                        href="#technical-skills"
                                        className="bg-pink-500/15 hover:bg-pink-500/25 backdrop-blur-md text-pink-950 font-semibold text-sm px-4 py-2.5 rounded-xl border border-pink-300/60 shadow-sm transition-all flex items-center gap-2"
                                    >
                                        <span>View Technical Skills</span>
                                        <i className="fa-solid fa-arrow-right text-xs"></i>
                                    </a>

                                    {/* Glassy Resume Button */}
                                    <button
                                        onClick={downloadResume}
                                        className="glass-panel bg-white/60 hover:bg-white/85 backdrop-blur-md text-gray-800 font-semibold text-sm px-4 py-2.5 rounded-xl border border-white/70 shadow-sm transition-all flex items-center gap-2"
                                    >
                                        <i className="fa-solid fa-file-arrow-down text-girlish-600 text-sm"></i>
                                        <span>Resume PDF</span>
                                    </button>

                                    {/* Compact Social Icon Links */}
                                    <div className="flex items-center gap-2">
                                        <a
                                            href="mailto:omchs10@gmail.com"
                                            aria-label="Email"
                                            className="w-9 h-9 rounded-xl bg-white/55 hover:bg-girlish-500 backdrop-blur-md border border-white/70 flex items-center justify-center text-girlish-700 hover:text-white transition-all shadow-sm"
                                        >
                                            <i className="fa-solid fa-envelope text-xs"></i>
                                        </a>
                                        <a
                                            href="https://www.linkedin.com/in/omchs10/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="LinkedIn"
                                            className="w-9 h-9 rounded-xl bg-white/55 hover:bg-girlish-500 backdrop-blur-md border border-white/70 flex items-center justify-center text-girlish-700 hover:text-white transition-all shadow-sm"
                                        >
                                            <i className="fa-brands fa-linkedin-in text-xs"></i>
                                        </a>
                                        <a
                                            href="https://github.com/omchs10"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="GitHub"
                                            className="w-9 h-9 rounded-xl bg-white/55 hover:bg-girlish-500 backdrop-blur-md border border-white/70 flex items-center justify-center text-girlish-700 hover:text-white transition-all shadow-sm"
                                        >
                                            <i className="fa-brands fa-github text-xs"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="lg:col-span-3 space-y-4">
                                <div>
                                    <h3 className="font-heading font-bold text-sm text-gray-800 mb-2.5">
                                        Hire me for Full Time
                                    </h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        <div className="glass-panel p-3.5 rounded-2xl text-center border border-white">
                                            <span className="font-heading font-black text-xl text-girlish-600">5+ Yrs</span>
                                            <span className="block text-[10px] text-gray-600 font-semibold mt-0.5">Total Experience</span>
                                        </div>
                                        <div className="glass-panel p-3.5 rounded-2xl text-center border border-white">
                                            <span className="font-heading font-black text-xl text-girlish-600">60 Days</span>
                                            <span className="block text-[10px] text-gray-600 font-semibold mt-0.5">Notice Period</span>
                                        </div>
                                        <div className="glass-panel p-3.5 rounded-2xl text-center border border-white">
                                            <span className="font-heading font-black text-xl text-girlish-600">₹36-40 LPA</span>
                                            <span className="block text-[10px] text-gray-600 font-semibold mt-0.5">Expected CTC</span>
                                        </div>
                                    </div>
                                </div>

                                <hr className="w-16 mx-auto border-gray-300" />

                                <div>
                                    <h3 className="font-heading font-bold text-sm text-gray-800 mb-2.5">
                                        Hire me as freelancer
                                    </h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        <div className="glass-panel p-3.5 rounded-2xl text-center border border-white">
                                            <span className="font-heading font-black text-xl text-girlish-600">3+</span>
                                            <span className="block text-[10px] text-gray-600 font-semibold mt-0.5">Client Served</span>
                                        </div>
                                        {/* <div className="glass-panel p-3.5 rounded-2xl text-center border border-white">
                                            <span className="font-heading font-black text-xl text-girlish-600">Immediately</span>
                                            <span className="block text-[10px] text-gray-600 font-semibold mt-0.5">Availability</span>
                                        </div> */}
                                        <div className="glass-panel p-3.5 rounded-2xl text-center border border-white">
                                            <span className="font-heading font-black text-xl text-girlish-600">₹999-2500</span>
                                            <span className="block text-[10px] text-gray-600 font-semibold mt-0.5">Rate / hr</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-full glass-card rounded-3xl px-6 sm:px-8 py-3.5 sm:py-4 border border-white shadow-3d-card space-y-4">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-girlish-200 pb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-girlish-600 to-pink-400 text-white flex items-center justify-center text-xl shadow-md">
                                    <i className="fa-solid fa-headset"></i>
                                </div>
                                <div>
                                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-3 py-0.5 rounded-full uppercase tracking-wider">CURRENT POSITION AT SHYFTLABS</span>
                                    <h3 className="font-heading text-xl font-bold text-gray-900 mt-0.5">Amazon Connect Full-Stack Developer</h3>
                                    <p className="text-xs text-gray-600 font-medium">Shyftlabs (Petco - Captive) | Noida, India (Jan 2026 - Present)</p>
                                </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div
                                        className="ml-auto inline-flex items-center justify-center overflow-hidden"
                                        title="https://www.shyftlabs.io/"
                                    >
                                        <img
                                            src={shyft}
                                            alt="Shyftlabs"
                                            className="w-[75px] h-[75px] max-w-none object-contain"
                                        />
                                    </div>
                                    <div
                                        className="ml-auto inline-flex items-center justify-center overflow-hidden"
                                        title="https://www.petco.com/"
                                    >
                                        <img
                                            src={petco}
                                            alt="Petco"
                                            className="w-[45px] h-[45px] max-w-none object-contain"
                                        />
                                    </div>
                                </div>                           
                            {/* <div className="flex items-center gap-[5px]">
                                <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-white/90 border border-girlish-200 shadow-sm cursor-default select-none" title="AWS">
                                    <img src={awsIcon} alt="AWS" className="h-5 w-5 object-contain" />
                                </span>
                                <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-white/90 border border-girlish-200 shadow-sm cursor-default select-none" title="GCP">
                                    <img src={gcpIcon} alt="GCP" className="h-5 w-5 object-contain" />
                                </span>
                            </div> */}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            <div className="bg-white/80 p-5 rounded-2xl border border-girlish-200 space-y-3">
                                <div className="flex items-center gap-2 text-girlish-700 font-heading font-bold text-sm">
                                    <i className="fa-solid fa-bolt text-girlish-500"></i>
                                    <span>Current Work at Shyftlabs</span>
                                </div>
                                <ul className="text-xs text-gray-700 space-y-2 list-disc list-inside">
                                    <li>Architecting high-throughput Amazon Connect contact center workflows for Petco</li>
                                    <li>Building serverless Webchat and IVR routing pipelines using AWS Lambda, Python, and Node.js.</li>
                                    <li>Integrating contact flows with Amazon Lex, AI agents, CRMs</li>
                                    <li>Managing and maintaining Petco contact center for millions of customers</li>
                                </ul>
                            </div>
                            <div className="bg-white/80 p-5 rounded-2xl border border-girlish-200 space-y-3">
                                <div className="flex items-center gap-2 text-girlish-700 font-heading font-bold text-sm">
                                    <i className="fa-solid fa-screwdriver-wrench text-girlish-500"></i>
                                    <span>Skills Active at Shyftlabs</span>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">Amazon Connect</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">AWS Lambda</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">Amazon Lex</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">Python</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">Node.js</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">AWS</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">AI agents</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">React.js</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">Agentic Workflows</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">External APIs</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">CX Designer</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">Third-Party Integrations</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">Bedrock</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">LLMs</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">Knowledge Base</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">Terraform</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">Gitlab</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-girlish-100 text-girlish-900 text-[11px] font-bold">Datadog</span>
                                </div>
                            </div>
                            <div className="bg-white/80 p-5 rounded-2xl border border-girlish-200 space-y-3">
                                <div className="flex items-center gap-2 text-girlish-700 font-heading font-bold text-sm">
                                   <i className="fa-solid fa-paw text-girlish-500"></i>
                                    <span>Notable Projects</span>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    <span className="px-2.5 py-1 rounded-lg bg-purple-100 text-purple-900 text-[11px] font-bold">2 way call transfer</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-purple-100 text-purple-900 text-[11px] font-bold">Contact center enhancement</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-purple-100 text-purple-900 text-[11px] font-bold">Appointment Scheduler</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-purple-100 text-purple-900 text-[11px] font-bold">Order Management & Lookup</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-purple-100 text-purple-900 text-[11px] font-bold">Password Reset Workflow</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-purple-100 text-purple-900 text-[11px] font-bold">Voicemail</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-purple-100 text-purple-900 text-[11px] font-bold">Rewards & Points Lookup</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-purple-100 text-purple-900 text-[11px] font-bold">Custom Chat Widget</span>
                                    <span className="px-2.5 py-1 rounded-lg bg-purple-100 text-purple-900 text-[11px] font-bold">Salesforce Integration</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <main className="relative z-10 max-w-7xl mx-auto px-4 space-y-5 pb-7">
                 
               <section id="about" className="scroll-mt-28">
                    <div className="glass-panel rounded-3xl px-6 sm:px-12 py-5 sm:py-7 shadow-glass relative overflow-hidden">
                        <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-girlish-300/30 rounded-full blur-3xl pointer-events-none"></div>

                        <div className="space-y-5 relative z-10">
                            {/* Header & Core Story */}
                            <div className="space-y-2.5">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-girlish-100 text-girlish-700 font-bold text-xs uppercase tracking-wider">
                                    <i className="fa-solid fa-heart"></i> About Omprakash Gupta
                                </div>
                                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-gray-900">
                                    Building Intelligent Contact Centers, Automation &amp; Full-Stack AI Systems
                                </h2>
                                <p className="text-sm text-gray-700 leading-relaxed">
                                    I am a Full-Stack &amp; GenAI Software Engineer with 5.5+ years of continuous, unbroken experience across schooling, higher education, and industry. Originally from <strong>Varanasi</strong>, I completed my CBSE schooling there—finishing secondary education in <strong>2017</strong>—before moving to Delhi to graduate with a <strong>B.Tech in Computer Science and Engineering from National Institute of Technology, Delhi in June 2021</strong>. I began my corporate journey at <strong>Cognizant (June 2021 – January 2026)</strong> and transitioned in <strong>January 2026 to Shyftlab</strong> (GCC for Petco), where I currently build mission-critical Amazon Connect and serverless cloud solutions.
                                </p>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    My work bridges <strong>contact center engineering</strong> (Amazon Connect, IVR, webchat, Lex, custom CCPs, and rules orchestration), <strong>automation</strong> (workflow orchestration, data pipelines, and end-to-end test automation), <strong>applied AI</strong> (RAG pipelines, Text-to-SQL, agentic assistants, and real-time voice/chat intelligence), and <strong>full-stack software engineering</strong> (Python, Node.js, React, and AWS serverless architectures).
                                </p>
                            </div>

                            {/* Passion & 5-Year Career Objective */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-white/75 p-4 rounded-2xl border border-white space-y-1.5">
                                    <div className="flex items-center gap-2 text-girlish-700 font-heading font-bold text-sm">
                                        <i className="fa-solid fa-code text-girlish-500"></i>
                                        <span>Why Software Engineering Is My Passion</span>
                                    </div>
                                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                                        What excites me most about software engineering is turning complex, manual operational bottlenecks into clean, resilient systems that save hours of effort and elevate everyday user experiences—whether that means cutting handle times, automating repetitive testing, or letting teams ask natural-language questions over complex data.
                                    </p>
                                </div>

                                <div className="bg-white/75 p-4 rounded-2xl border border-white space-y-1.5">
                                    <div className="flex items-center gap-2 text-girlish-700 font-heading font-bold text-sm">
                                        <i className="fa-solid fa-compass text-girlish-500"></i>
                                        <span>5-Year Career Objective</span>
                                    </div>
                                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                                        Five years into the next phase of my career, I aim to grow into a <strong>Principal / Enterprise AI &amp; Cloud Architect</strong>—leading high-scale autonomous contact center platforms, trustworthy GenAI systems, and high-performing engineering teams that deliver measurable business impact.
                                    </p>
                                </div>
                            </div>

                            {/* CX & AI Automation Startup Card */}
                            <div className="bg-gradient-to-br from-white/90 via-white/85 to-girlish-50/90 p-5 sm:p-6 rounded-2xl border border-girlish-200 shadow-sm space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-2.5">
                                        <div className="w-9 h-9 rounded-xl bg-girlish-100 text-girlish-600 flex items-center justify-center text-base shrink-0">
                                            <i className="fa-solid fa-rocket"></i>
                                        </div>
                                        <div>
                                            <h3 className="font-heading font-bold text-gray-900 text-base sm:text-lg leading-tight">
                                                Genelabs — CX &amp; AI Automation Studio
                                            </h3>
                                            <span className="text-xs font-medium text-girlish-700">
                                                Founder • Independent Consulting, Product Engineering &amp; R&amp;D
                                            </span>
                                        </div>
                                    </div>
                                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-girlish-100 text-girlish-700">
                                        Startup &amp; Venture Initiative
                                    </span>
                                </div>

                                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                                    Alongside my full-time engineering leadership, I founded <strong>Genelabs</strong>—a specialized software development and AI automation studio built to help businesses modernize customer experience (CX) operations and eliminate repetitive manual workflows. We deliver end-to-end cloud contact center migrations, autonomous AI agents, Model Context Protocol servers connecting AI models to live enterprise tools and data. integrations, and custom full-stack products.
                                </p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                                    <div className="bg-white/80 p-3.5 rounded-xl border border-girlish-100 space-y-1">
                                        <span className="text-xs font-heading font-bold text-girlish-700 flex items-center gap-1.5">
                                            <i className="fa-solid fa-bullseye text-girlish-500"></i> Core Vision &amp; Goal
                                        </span>
                                        <p className="text-xs text-gray-600 leading-relaxed">
                                            Bridge the gap between enterprise-grade conversational AI and practical business automation—making self-healing voice/chat agents, intelligent routing, and automated QA accessible and ROI-driven for growing organizations.
                                        </p>
                                    </div>

                                    <div className="bg-white/80 p-3.5 rounded-xl border border-girlish-100 space-y-1">
                                        <span className="text-xs font-heading font-bold text-girlish-700 flex items-center gap-1.5">
                                            <i className="fa-solid fa-layer-group text-girlish-500"></i> What We Build
                                        </span>
                                        <p className="text-xs text-gray-600 leading-relaxed">
                                            Amazon Connect &amp; omnichannel CX ecosystems, GenAI RAG assistants, agentic workflow automation, cloud migrations, BPO process tooling, and continuous maintenance across domains.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-1.5 pt-1">
                                    {['CX Transformation', 'AI Agents & MCP', 'Amazon Connect', 'Workflow Automation', 'Cloud Migration', 'Full-Stack Products'].map((tag) => (
                                        <span key={tag} className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-girlish-50 text-girlish-700 border border-girlish-200/70">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Journey Map Timeline Nodes */}
                            <div className="bg-white/80 p-4 sm:p-5 rounded-2xl border border-girlish-200 space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-2 text-girlish-700 font-heading font-bold text-sm sm:text-base">
                                        <i className="fa-solid fa-route text-girlish-500"></i>
                                        <span>Career &amp; Academic Journey Map</span>
                                    </div>
                                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-girlish-100 text-girlish-700">
                                        Zero Gaps • Schooling to Present
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-1">
                                    <div className="relative p-3 rounded-xl bg-girlish-50/70 border border-girlish-200/80">
                                        <span className="text-[11px] font-bold text-girlish-600 uppercase block">2017</span>
                                        <span className="font-heading font-bold text-gray-900 text-xs sm:text-sm block mt-0.5">Secondary Education</span>
                                        <span className="text-[11px] text-gray-600 block mt-0.5">Varanasi (CBSE)</span>
                                    </div>

                                    <div className="relative p-3 rounded-xl bg-girlish-50/70 border border-girlish-200/80">
                                        <span className="text-[11px] font-bold text-girlish-600 uppercase block">June 2021</span>
                                        <span className="font-heading font-bold text-gray-900 text-xs sm:text-sm block mt-0.5">Completed B.Tech (CSE)</span>
                                        <span className="text-[11px] text-gray-600 block mt-0.5">NIT Delhi</span>
                                    </div>

                                    <div className="relative p-3 rounded-xl bg-girlish-50/70 border border-girlish-200/80">
                                        <span className="text-[11px] font-bold text-girlish-600 uppercase block">June 2021</span>
                                        <span className="font-heading font-bold text-gray-900 text-xs sm:text-sm block mt-0.5">Joined Cognizant</span>
                                        <span className="text-[11px] text-gray-600 block mt-0.5">Enterprise &amp; GenAI</span>
                                    </div>

                                    <div className="relative p-3 rounded-xl bg-girlish-50/70 border border-girlish-200/80">
                                        <span className="text-[11px] font-bold text-girlish-600 uppercase block">Jan 2026</span>
                                        <span className="font-heading font-bold text-gray-900 text-xs sm:text-sm block mt-0.5">Left Cognizant</span>
                                        <span className="text-[11px] text-gray-600 block mt-0.5">~4.5 Yrs Tenure</span>
                                    </div>

                                    <div className="relative p-3 rounded-xl bg-gradient-to-br from-girlish-100/90 to-white border border-girlish-300">
                                        <span className="text-[11px] font-bold text-girlish-700 uppercase block">Jan 2026 – Present</span>
                                        <span className="font-heading font-bold text-gray-900 text-xs sm:text-sm block mt-0.5">Joined Shyftlab</span>
                                        <span className="text-[11px] text-gray-700 font-medium block mt-0.5">GCC for Petco • Active</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

               <section id="experience" className="scroll-mt-28 space-y-3">
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-girlish-100 text-girlish-700 font-bold text-xs uppercase tracking-wider">
                            <i className="fa-solid fa-briefcase"></i> Work Experience
                        </div>
                        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-gray-900">Professional Journey</h2>
                        <p className="text-gray-600 text-sm">Key roles across enterprise contact centers and AI product development.</p>
                    </div>

                    <div className="space-y-3">
                        {/* Shyftlabs Card */}
                        <div className="glass-card rounded-3xl px-6 sm:px-8 py-3.5 sm:py-4 border border-white space-y-3">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-girlish-200 pb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-girlish-600 to-pink-400 text-white flex items-center justify-center text-xl shadow-md">
                                        <i className="fa-solid fa-cloud"></i>
                                    </div>
                                    <div>
                                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-3 py-0.5 rounded-full uppercase">CURRENT POSITION</span>
                                        <h3 className="font-heading text-xl font-bold text-gray-900 mt-1">Amazon Connect Full-Stack Developer</h3>
                                        <p className="text-xs text-gray-600 font-semibold">Shyftlabs (Petco Captive) | Noida, India</p>
                                    </div>
                                </div>
                                <div className="glass-panel px-4 py-2 rounded-2xl text-xs font-bold text-gray-700 border border-white">
                                    <i className="fa-regular fa-calendar text-girlish-500 mr-1.5"></i> Jan 2026 - Present
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-gray-700">
                                <div className="bg-white/80 p-3.5 rounded-2xl border border-white space-y-1">
                                    <h4 className="font-bold text-girlish-700 text-xs">💬 Custom Chat Widget &amp; Salesforce Integration</h4>
                                    <p className="text-[11px]">Built and maintained Petco's React-based custom webchat widget and Amazon Connect contact flows integrated with Salesforce CRM, Amazon Lex, AI agents, and Bedrock knowledge bases.</p>
                                    <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Result: Seamless webchat &amp; CRM context handoff at scale</span>
                                </div>

                                <div className="bg-white/80 p-3.5 rounded-2xl border border-white space-y-1">
                                    <h4 className="font-bold text-girlish-700 text-xs">📦 Order Lookup, Rewards &amp; Appointment Scheduler</h4>
                                    <p className="text-[11px]">Engineered serverless Webchat and IVR routing pipelines using AWS Lambda (Python and Node.js) and external APIs for order management/lookup, rewards &amp; points lookup, and appointment scheduling.</p>
                                    <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Result: Automated retail journeys for millions of customers</span>
                                </div>

                                <div className="bg-white/80 p-3.5 rounded-2xl border border-white space-y-1">
                                    <h4 className="font-bold text-girlish-700 text-xs">📞 High-Throughput Connect, IVR, 2-Way Transfer &amp; Voicemail</h4>
                                    <p className="text-[11px]">Architected high-throughput Amazon Connect workflows, contact center enhancements, 2-way call transfers, and voicemail flows monitored with Datadog and provisioned via Terraform and GitLab CI/CD.</p>
                                    <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Result: High-availability omnichannel routing &amp; observability</span>
                                </div>

                                <div className="bg-white/80 p-3.5 rounded-2xl border border-white space-y-1">
                                    <h4 className="font-bold text-girlish-700 text-xs">🔐 Password Reset &amp; Agentic AI Workflows</h4>
                                    <p className="text-[11px]">Delivered automated password reset workflows alongside agentic workflows, LLMs, and Amazon Bedrock knowledge bases integrated across contact flows and third-party APIs.</p>
                                    <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Result: Self-service resolution &amp; AI-assisted CX</span>
                                </div>
                            </div>

                        </div>

                        {/* Cognizant Card */}
                        <div className="glass-card rounded-3xl px-6 sm:px-8 py-3.5 sm:py-4 border border-white space-y-3">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-girlish-200 pb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-girlish-500 text-white flex items-center justify-center text-xl shadow-md">
                                        <i className="fa-solid fa-building"></i>
                                    </div>
                                    <div>
                                        <span className="text-[10px] font-bold text-gray-600 bg-gray-100 px-3 py-0.5 rounded-full uppercase">4.5+ YEARS TENURE</span>
                                        <h3 className="font-heading text-xl font-bold text-gray-900 mt-1">Associate Projects</h3>
                                        <p className="text-xs text-gray-600 font-semibold">Cognizant Technology Solutions | Noida, India</p>
                                    </div>
                                </div>
                                <div className="glass-panel px-4 py-2 rounded-2xl text-xs font-bold text-gray-700 border border-white">
                                    <i className="fa-regular fa-calendar text-girlish-500 mr-1.5"></i> June 2021 - Jan 2026
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-gray-700">
                                <div className="bg-white/80 p-3.5 rounded-2xl border border-white space-y-1">
                                    <h4 className="font-bold text-girlish-700 text-xs">📊 GenAI Power BI Visuals Generator</h4>
                                    <p className="text-[11px]">NLU engine leveraging LLMs (Gemini Flash 2.0 / Bedrock) for automated visual generation and Text-to-SQL query generation against RDS databases.</p>
                                    <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Result: 90% faster creation, 87% cost reduction</span>
                                </div>
                                <div className="bg-white/80 p-3.5 rounded-2xl border border-white space-y-1">
                                    <h4 className="font-bold text-girlish-700 text-xs">⚙️ DIR &amp; Rules Engine Platform</h4>
                                    <p className="text-[11px]">UI orchestration engine automating Amazon Connect contact center routing flows for non-technical business managers.</p>
                                    <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Result: 80% reduction in setup time</span>
                                </div>
                                <div className="bg-white/80 p-3.5 rounded-2xl border border-white space-y-1">
                                    <h4 className="font-bold text-girlish-700 text-xs">🎧 Custom CCP Agent Control Panel</h4>
                                    <p className="text-[11px]">Agent desktop using Amazon Connect Stream API, real-time sentiment analysis, live translation, and Amazon Q post-call summaries.</p>
                                    <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Result: 70% reduction in Average Handle Time</span>
                                </div>
                                <div className="bg-white/80 p-3.5 rounded-2xl border border-white space-y-1">
                                    <h4 className="font-bold text-girlish-700 text-xs">💬 Omnichannel Bot Orchestrations</h4>
                                    <p className="text-[11px]">Deployed Lex/Bedrock bots across Webchat, IVR, and WhatsApp for Banking and Healthcare sector clients.</p>
                                    <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Result: 80% deflection rate from human agents</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="freelance-journey" className="scroll-mt-28 space-y-3">
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-girlish-100 text-girlish-700 font-bold text-xs uppercase tracking-wider">
                            <i className="fa-solid fa-chart-line"></i> Freelance Journey &amp; Metrics
                        </div>
                        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-gray-900">Freelance Impact &amp; Client Performance</h2>
                        <p className="text-gray-600 text-sm">Click any counter card below to inspect detailed project logs, revenue impact, and client ratings.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div onClick={() => openCounterModal({ title: 'Clients Served', subtitle: '3 Clients Across Real Estate Tech, E-Commerce & Tax Advisory', overview: 'Built QPlus solutions and tools for Quantum Strides (quantumstrides.com/q+), CX contact flows, webchat, and voice NLQ order management for Digibudding (gift e-commerce, pre-launch), and website, CRM, and tax management software for Taxtron India (taxtronadvisory.com/index.html).', tags: ['Quantum Strides (Q+)', 'Digibudding (Pre-Launch)', 'Taxtron India'] })} className="glass-card rounded-3xl px-6 py-3.5 sm:py-4 border border-white text-center cursor-pointer group hover:border-girlish-400">
                            <div className="w-12 h-12 mx-auto rounded-2xl bg-girlish-100 text-girlish-600 flex items-center justify-center text-xl mb-3 group-hover:scale-110 transition-transform">
                                <i className="fa-solid fa-users"></i>
                            </div>
                            <span className="font-heading font-black text-4xl text-girlish-600">3+</span>
                            <h4 className="font-bold text-gray-900 text-sm mt-1">Clients Served</h4>
                            <p className="text-[11px] text-gray-500 mt-1">Click to view client log</p>
                        </div>

                        <div onClick={() => openCounterModal({ title: 'Revenue & Operational Efficiency Impact', subtitle: 'QPlus Savings & Automation Impact Across Client Workflows', overview: 'Includes savings/efficiency claims tied to Quantum Strides QPlus solutions, cutting QPlus regression testing from 50 hrs to 1 hr (98% gain across 1,000+ test cases), building S3-to-RDS schema mapping pipelines, streamlining Digibudding CX/voice NLQ order flows, and delivering Taxtron India’s web, CRM, and tax software.', tags: ['Quantum Strides QPlus', '98% Test Time Gain', 'S3-to-RDS Pipeline', 'Voice NLQ & Tax Suite'] })} className="glass-card rounded-3xl px-6 py-3.5 sm:py-4 border border-white text-center cursor-pointer group hover:border-girlish-400">
                            <div className="w-12 h-12 mx-auto rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-xl mb-3 group-hover:scale-110 transition-transform">
                                <i className="fa-solid fa-dollar-sign"></i>
                            </div>
                            <span className="font-heading font-black text-4xl text-emerald-600">$85k+</span>
                            <h4 className="font-bold text-gray-900 text-sm mt-1">Revenue Impacted</h4>
                            <p className="text-[11px] text-gray-500 mt-1">Click to view ROI breakdown</p>
                        </div>

                        <div onClick={() => openCounterModal({ title: 'Client Satisfaction & Rating', subtitle: 'Verifiable References & Ratings Available on Request', overview: 'Delivered custom solutions across Quantum Strides (Q+ tools, agentic NLQ/SQL, S3-to-RDS pipeline, regression suite), Digibudding (CX flows, webchat, voice NLQ), and Taxtron India (website, CRM, tax management software), with client feedback/ratings available on request.', tags: ['Quantum Strides (Q+)', 'Digibudding', 'Taxtron India', 'Available on Request'] })} className="glass-card rounded-3xl px-6 py-3.5 sm:py-4 border border-white text-center cursor-pointer group hover:border-girlish-400">
                            <div className="w-12 h-12 mx-auto rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center text-xl mb-3 group-hover:scale-110 transition-transform">
                                <i className="fa-solid fa-star"></i>
                            </div>
                            <span className="font-heading font-black text-4xl text-amber-500">4.9</span>
                            <h4 className="font-bold text-gray-900 text-sm mt-1">Client Rating</h4>
                            <p className="text-[11px] text-gray-500 mt-1">Click to read client feedback</p>
                        </div>

                        <div onClick={() => openCounterModal({ title: 'Freelance Consulting & Hours', subtitle: '₹800 - ₹2,500 / hr (Scope & Project Dependent)', overview: 'Hands-on consulting and full-stack build hours across Quantum Strides QPlus systems, Digibudding CX/voice NLQ workflows, and Taxtron India’s web, CRM, and tax management platform.', tags: ['₹800 - ₹2,500 / hr Rate', 'QPlus & Voice NLQ', 'Taxtron Web & CRM', 'Fixed Scope & Retainer'] })} className="glass-card rounded-3xl px-6 py-3.5 sm:py-4 border border-white text-center cursor-pointer group hover:border-girlish-400">
                            <div className="w-12 h-12 mx-auto rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center text-xl mb-3 group-hover:scale-110 transition-transform">
                                <i className="fa-solid fa-clock"></i>
                            </div>
                            <span className="font-heading font-black text-4xl text-purple-600">1200+ hours</span>
                            <h4 className="font-bold text-gray-900 text-sm mt-1">Consulting Hours</h4>
                            <p className="text-[11px] text-gray-500 mt-1">Click to view hourly terms</p>
                        </div>
                    </div>
                </section>

                <section id="projects" className="scroll-mt-28 space-y-3">
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-girlish-100 text-girlish-700 font-bold text-xs uppercase tracking-wider">
                            <i className="fa-solid fa-code font-bold"></i> Architectural Portfolio
                        </div>
                        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-gray-900">Enterprise level Projects</h2>
                        <p className="text-gray-600 text-sm">Click any project card to open complete architectural details, AWS/GCP stack, and workflow diagrams.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div onClick={() => openProjectModal({ title: 'GenAI Agentic Chatbot & RAG Architecture (QPlus)', subtitle: 'Quantum Strides | Remote / Freelance', overview: 'Built an agentic chatbot workflow for QPlus real estate Natural Language Queries (NLQ) combining RDS data and retrieval, alongside researching and presenting a RAG architecture diagram for unstructured PDFs/images with Amazon Titan embeddings and vector indexing.', impact: 'Agentic Chatbot & Architecture: Implemented real-time WebSockets, AI Guardrails, and automated chart generation for NLQ space bookings and queries (Bedrock, OpenSearch, Lambda, Lex, Python); researched and presented the end-to-end RAG & Titan embedding architecture diagram.', tags: ['AWS Bedrock', 'Amazon Titan (Arch Diagram)', 'AWS OpenSearch', 'Text-to-SQL & NLQ', 'AWS Lambda', 'Amazon Lex', 'Python', 'React.js', 'WebSockets', 'AI Guardrails'] })} className="glass-card rounded-3xl px-6 py-4 border border-white cursor-pointer flex flex-col justify-between group">
                            <div>
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-bold text-girlish-700 bg-girlish-100 px-3 py-1 rounded-full uppercase tracking-wider">Agentic AI &amp; RAG Architecture</span>
                                    <span className="text-xs font-bold text-aws-dark"><i className="fa-brands fa-aws text-aws"></i> AWS</span>
                                </div>
                                <h4 className="font-heading text-lg font-extrabold text-gray-900 mt-4">GenAI Agentic Chatbot &amp; RAG Architecture (QPlus)</h4>
                                <p className="text-xs text-gray-600 font-semibold mt-1">Quantum Strides | Remote / Freelance</p>
                                <p className="text-xs text-gray-700 mt-3 leading-relaxed">
                                    Built QPlus NLQ agentic chatbot features (WebSockets, guardrails, charts) and researched/presented a RAG architecture diagram for PDFs, images, and Titan embeddings.
                                </p>
                            </div>
                            <div className="mt-4 pt-4 border-t border-girlish-100 text-right">
                                <span className="text-xs font-bold text-girlish-600 group-hover:underline">View Architecture →</span>
                            </div>
                        </div>
                        <div onClick={() => openProjectModal({ title: 'GenAI Power BI Visuals Generator', subtitle: 'Cognizant | Enterprise Client Project', overview: 'Developed a Natural Language Understanding (NLU) engine to automate the creation of Power BI visuals and dashboards. The system translates plain English queries from business users into executable SQL queries.', impact: 'The engine leverages LLMs (Gemini Flash 2.0 / Bedrock) for Text-to-SQL generation against Amazon RDS databases. This automation led to a 90% reduction in report creation time and an 87% decrease in associated operational costs for the client.', tags: ['GCP Vertex AI', 'Gemini Flash 2.0', 'AWS Bedrock', 'Text-to-SQL', 'Amazon RDS', 'Power BI API', 'Python', 'Flask'] })} className="glass-card rounded-3xl px-6 py-4 border border-white cursor-pointer flex flex-col justify-between group">
                            <div>
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-3 py-1 rounded-full uppercase tracking-wider">Text-to-SQL</span>
                                    <span className="text-xs font-bold text-gcp-dark"><i className="fa-brands fa-google text-gcp"></i> GCP</span>
                                </div>
                                <h4 className="font-heading text-lg font-extrabold text-gray-900 mt-4">GenAI Power BI Visuals Generator</h4>
                                <p className="text-xs text-gray-600 font-semibold mt-1">Cognizant | Enterprise Client Project</p>
                                <p className="text-xs text-gray-700 mt-3 leading-relaxed">
                                    NLU engine for automated Power BI visual generation and Text-to-SQL against RDS databases.
                                </p>
                            </div>
                            <div className="mt-4 pt-4 border-t border-girlish-100 text-right">
                                <span className="text-xs font-bold text-girlish-600 group-hover:underline">View Architecture →</span>
                            </div>
                        </div>
                        <div onClick={() => openProjectModal({ title: 'DIR & Rules Engine Platform', subtitle: 'Cognizant | Internal Product', overview: 'Led the development of a UI-driven orchestration engine that allows non-technical business managers to design and deploy complex Amazon Connect contact center routing flows without writing code.', impact: 'The platform provided a drag-and-drop interface for rule creation, condition logic, and routing actions, which were then translated into executable Amazon Connect configurations. This resulted in an 80% reduction in setup and modification time for contact flows.', tags: ['Amazon Connect', 'React.js', 'Node.js', 'AWS Lambda', 'DynamoDB', 'UI/UX Design', 'Serverless Framework'] })} className="glass-card rounded-3xl px-6 py-4 border border-white cursor-pointer flex flex-col justify-between group">
                            <div>
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-bold text-orange-700 bg-orange-100 px-3 py-1 rounded-full uppercase tracking-wider">Contact Center Automation</span>
                                    <span className="text-xs font-bold text-aws-dark"><i className="fa-brands fa-aws text-aws"></i> AWS</span>
                                </div>
                                <h4 className="font-heading text-lg font-extrabold text-gray-900 mt-4">DIR & Rules Engine Platform</h4>
                                <p className="text-xs text-gray-600 font-semibold mt-1">Cognizant | Internal Product</p>
                                <p className="text-xs text-gray-700 mt-3 leading-relaxed">
                                    UI orchestration engine for automating Amazon Connect routing flows for non-technical managers.
                                </p>
                            </div>
                            <div className="mt-4 pt-4 border-t border-girlish-100 text-right">
                                <span className="text-xs font-bold text-girlish-600 group-hover:underline">View Architecture →</span>
                            </div>
                        </div>
                        <div onClick={() => openProjectModal({ title: 'Custom CCP Agent Control Panel', subtitle: 'Cognizant | Banking Client', overview: 'Built a bespoke agent desktop application from the ground up using the Amazon Connect Stream API. The goal was to create a unified agent experience with advanced AI-powered assistance features.', impact: 'The panel integrated real-time sentiment analysis, live call translation, and post-call summaries powered by Amazon Q. This rich feature set contributed to a 70% reduction in Average Handle Time (AHT) and significantly improved agent efficiency.', tags: ['Amazon Connect Stream API', 'React.js', 'WebSockets', 'Amazon Transcribe', 'Amazon Comprehend', 'Amazon Q', 'Next.js'] })} className="glass-card rounded-3xl px-6 py-4 border border-white cursor-pointer flex flex-col justify-between group">
                            <div>
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-bold text-cyan-700 bg-cyan-100 px-3 py-1 rounded-full uppercase tracking-wider">Agent Desktop AI</span>
                                    <span className="text-xs font-bold text-aws-dark"><i className="fa-brands fa-aws text-aws"></i> AWS</span>
                                </div>
                                <h4 className="font-heading text-lg font-extrabold text-gray-900 mt-4">Custom CCP Agent Control Panel</h4>
                                <p className="text-xs text-gray-600 font-semibold mt-1">Cognizant | Banking Client</p>
                                <p className="text-xs text-gray-700 mt-3 leading-relaxed">
                                    Agent desktop with sentiment analysis, live translation, and Amazon Q summaries via Stream API.
                                </p>
                            </div>
                            <div className="mt-4 pt-4 border-t border-girlish-100 text-right">
                                <span className="text-xs font-bold text-girlish-600 group-hover:underline">View Architecture →</span>
                            </div>
                        </div>
                        <div onClick={() => openProjectModal({ title: 'Omnichannel Bot Orchestrations', subtitle: 'Cognizant | Healthcare & Finance Clients', overview: 'Designed and deployed a suite of conversational AI bots across multiple channels, including Webchat, IVR, and WhatsApp, for major clients in the Banking and Healthcare sectors.', impact: 'The bots, powered by Amazon Lex and AWS Bedrock, handled a wide range of customer queries, from appointment scheduling to account balance inquiries. Achieved an average 80% deflection rate, successfully resolving customer issues without human agent intervention.', tags: ['Amazon Lex', 'AWS Bedrock (Claude)', 'WhatsApp API', 'Serverless', 'Multi-channel', 'Dialogflow CX'] })} className="glass-card rounded-3xl px-6 py-4 border border-white cursor-pointer flex flex-col justify-between group">
                            <div>
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-bold text-indigo-700 bg-indigo-100 px-3 py-1 rounded-full uppercase tracking-wider">Conversational AI</span>
                                    <span className="text-xs font-bold text-aws-dark"><i className="fa-brands fa-aws text-aws"></i> AWS</span>
                                </div>
                                <h4 className="font-heading text-lg font-extrabold text-gray-900 mt-4">Omnichannel Bot Orchestrations</h4>
                                <p className="text-xs text-gray-600 font-semibold mt-1">Cognizant | Healthcare & Finance Clients</p>
                                <p className="text-xs text-gray-700 mt-3 leading-relaxed">
                                    Deployed Lex/Bedrock bots across Webchat, IVR, and WhatsApp, achieving an 80% deflection rate.
                                </p>
                            </div>
                            <div className="mt-4 pt-4 border-t border-girlish-100 text-right">
                                <span className="text-xs font-bold text-girlish-600 group-hover:underline">View Architecture →</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* <section id="agency-startup" className="scroll-mt-28 space-y-3">
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-girlish-100 text-girlish-700 font-bold text-xs uppercase tracking-wider">
                            <i className="fa-solid fa-rocket"></i> Agency, Startup & R&D
                        </div>
                        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-gray-900">Venture Initiatives & R&D</h2>
                        <p className="text-gray-600 text-sm">Click any card to read details on my developer collective, startup incubation, and research labs.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div onClick={() => openGenericModal({ title: 'Active Freelance Consulting Services', subtitle: 'Hourly Rate: ₹800 - ₹2,500 / hr (Project Dependent)', overview: 'Offering architectural consulting and hands-on execution for enterprise clients looking to adopt GenAI RAG pipelines, AWS Bedrock, and Amazon Connect migrations.', impact: 'Key offerings include: RAG System Architecture, Vector DB Indexing (OpenSearch/Pinecone), Chatbot Regression Testing Pipelines, and Full-Stack AWS Serverless Development.', tags: ['RAG Consulting', 'Amazon Connect', 'AWS Bedrock', 'Python Tools', 'React Apps'] })} className="glass-card rounded-3xl px-6 py-4 border border-white cursor-pointer flex flex-col justify-between group">
                            <div>
                                <div className="w-10 h-10 rounded-xl bg-girlish-100 text-girlish-600 flex items-center justify-center text-lg mb-3">
                                    <i className="fa-solid fa-handshake-angle"></i>
                                </div>
                                <h4 className="font-heading font-bold text-gray-900">Freelance Consulting</h4>
                                <p className="text-xs text-gray-600 mt-2 leading-relaxed">Architectural consulting and hands-on execution for enterprise clients.</p>
                            </div>
                            <div className="mt-4 pt-4 border-t border-girlish-100 text-right">
                                <span className="text-xs font-bold text-girlish-600 group-hover:underline">View Offerings →</span>
                            </div>
                        </div>
                        <div onClick={() => openGenericModal({ title: 'Quantum Strides - Developer Collective', subtitle: 'Co-Founder & Principal Architect', overview: 'Co-founded a remote-first developer collective focused on delivering high-impact GenAI and Cloud solutions for US-based clients. Our team specializes in rapid prototyping and scalable production deployments.', impact: 'As Principal Architect, I lead technical discovery, design system architectures, and mentor junior engineers. We have successfully delivered projects for clients in fintech, e-commerce, and healthcare, maintaining a 100% client satisfaction rate.', tags: ['Team Leadership', 'System Design', 'Client Management', 'Agile', 'Remote Work'] })} className="glass-card rounded-3xl px-6 py-4 border border-white cursor-pointer flex flex-col justify-between group">
                            <div>
                                <div className="w-10 h-10 rounded-xl bg-girlish-100 text-girlish-600 flex items-center justify-center text-lg mb-3">
                                    <i className="fa-solid fa-people-group"></i>
                                </div>
                                <h4 className="font-heading font-bold text-gray-900">Developer Collective</h4>
                                <p className="text-xs text-gray-600 mt-2 leading-relaxed">Co-founded a remote-first collective delivering GenAI/Cloud solutions.</p>
                            </div>
                            <div className="mt-4 pt-4 border-t border-girlish-100 text-right">
                                <span className="text-xs font-bold text-girlish-600 group-hover:underline">View Collective →</span>
                            </div>
                        </div>
                        <div onClick={() => openGenericModal({ title: 'Startup Incubation & R&D', subtitle: 'Personal Research & Development Wing', overview: 'Dedicated R&D initiative to explore emerging AI/ML technologies and incubate potential startup ideas. Current focus is on multi-agent systems and advanced vector quantization techniques.', impact: 'This lab serves as my personal sandbox for testing new frameworks (e.g., LangGraph), evaluating novel database technologies (e.g., Pinecone), and building proof-of-concepts for future products. It fuels my continuous learning and keeps my skills at the cutting edge.', tags: ['LangGraph', 'Multi-Agent Systems', 'Vector Quantization', 'Pinecone DB', 'R&D', 'Prototyping'] })} className="glass-card rounded-3xl px-6 py-4 border border-white cursor-pointer flex flex-col justify-between group">
                            <div>
                                <div className="w-10 h-10 rounded-xl bg-girlish-100 text-girlish-600 flex items-center justify-center text-lg mb-3">
                                    <i className="fa-solid fa-flask-vial"></i>
                                </div>
                                <h4 className="font-heading font-bold text-gray-900">Startup & R&D Lab</h4>
                                <p className="text-xs text-gray-600 mt-2 leading-relaxed">Exploring multi-agent systems and advanced vector quantization.</p>
                            </div>
                            <div className="mt-4 pt-4 border-t border-girlish-100 text-right">
                                <span className="text-xs font-bold text-girlish-600 group-hover:underline">View Research →</span>
                            </div>
                        </div>
                        <div onClick={() => openGenericModal({ title: 'Open Source Contributions', subtitle: 'Community & Code Collaborator', overview: 'Actively contribute to open-source projects and maintain several of my own repositories. I believe in the power of community-driven development to solve complex problems.', impact: 'Contributions include bug fixes, feature enhancements, and documentation improvements for various Python and JavaScript libraries. My personal projects, including AI-powered developer tools and serverless templates, are available on my GitHub for public use and collaboration.', tags: ['GitHub', 'Python', 'JavaScript', 'Developer Tools', 'Serverless Templates', 'Community'] })} className="glass-card rounded-3xl px-6 py-4 border border-white cursor-pointer flex flex-col justify-between group">
                            <div>
                                <div className="w-10 h-10 rounded-xl bg-girlish-100 text-girlish-600 flex items-center justify-center text-lg mb-3">
                                    <i className="fa-brands fa-github"></i>
                                </div>
                                <h4 className="font-heading font-bold text-gray-900">Open Source</h4>
                                <p className="text-xs text-gray-600 mt-2 leading-relaxed">Actively contribute to open-source projects and maintain my own repos.</p>
                            </div>
                            <div className="mt-4 pt-4 border-t border-girlish-100 text-right">
                                <span className="text-xs font-bold text-girlish-600 group-hover:underline">View GitHub →</span>
                            </div>
                        </div>
                    </div>
                </section> */}

                <section id="technical-skills" className="scroll-mt-28 space-y-3">
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-girlish-100 text-girlish-700 font-bold text-xs uppercase tracking-wider">
                            <i className="fa-solid fa-microchip"></i> Technical Skills
                        </div>
                        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-gray-900">Core Technology Stack</h2>
                        <p className="text-gray-600 text-sm">A comprehensive overview of the primary languages, cloud services, CI/CD tools, and AI technologies I use to build scalable applications.</p>
                    </div>

                    <div className="glass-panel rounded-3xl px-6 sm:px-10 py-3 sm:py-4 shadow-glass space-y-3">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div className="glass-card rounded-2xl p-6 border border-white space-y-3">
                                <h3 className="font-heading text-lg font-bold text-gray-900 flex items-center gap-2">
                                    <i className="fa-solid fa-microchip text-girlish-500"></i> Generative AI &amp; Agentic Systems
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">AWS Bedrock</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Amazon Q</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Agentic Workflows</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Text-to-SQL</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">RAG Architecture</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Amazon Titan Embeddings</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">AWS OpenSearch</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Gemini &amp; Claude LLMs</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">NLP</span>
                                </div>
                            </div>

                            <div className="glass-card rounded-2xl p-6 border border-white space-y-3">
                                <h3 className="font-heading text-lg font-bold text-gray-900 flex items-center gap-2">
                                    <i className="fa-solid fa-cloud-arrow-up text-girlish-500"></i> Cloud, Contact Center &amp; CI/CD
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Amazon Connect</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Amazon Lex</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Contact Lens &amp; Kinesis</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">AWS Lambda</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">API Gateway</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">S3 &amp; CloudFront</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">EventBridge</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">AWS Glue &amp; PySpark</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Terraform &amp; CloudFormation</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">CI/CD &amp; GitLab</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Datadog</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Google Cloud Functions</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Salesforce</span>
                                </div>
                            </div>

                            <div className="glass-card rounded-2xl p-6 border border-white space-y-3">
                                <h3 className="font-heading text-lg font-bold text-gray-900 flex items-center gap-2">
                                    <i className="fa-solid fa-server text-girlish-500"></i> Backend, APIs &amp; Databases
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Python</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Node.js</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">REST APIs</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">WebSockets</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Amazon RDS</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">PostgreSQL</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">DynamoDB</span>
                                </div>
                            </div>

                            <div className="glass-card rounded-2xl p-6 border border-white space-y-3">
                                <h3 className="font-heading text-lg font-bold text-gray-900 flex items-center gap-2">
                                    <i className="fa-solid fa-palette text-girlish-500"></i> Frontend &amp; Languages
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">React.js</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">JavaScript (ES6+)</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">TypeScript</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">HTML5 &amp; CSS3</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Tailwind CSS</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">SQL</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">C++</span>
                                </div>
                            </div>

                            <div className="glass-card rounded-2xl p-6 border border-white space-y-3 lg:col-span-2">
                                <h3 className="font-heading text-lg font-bold text-gray-900 flex items-center gap-2">
                                    <i className="fa-solid fa-screwdriver-wrench text-girlish-500"></i> DevOps, Automation &amp; Developer Tools
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">GitLab CI/CD</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Git</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Docker</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Selenium &amp; Chromium</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Datadog</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Code Assist</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white text-gray-800 text-xs font-semibold border border-girlish-200">Agile</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* <section id="qualifications" className="scroll-mt-28 space-y-3">
                    <div className=" text-center space-y-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-girlish-100 text-girlish-700 font-bold text-xs uppercase tracking-wider">
                            <i className="fa-solid fa-award"></i> Qualifications & Certifications
                        </div>
                        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-gray-900">Academic & Professional Credentials</h2>
                        <p className="text-gray-600 text-sm">My formal education, industry-recognized certifications, and key professional achievements that form the foundation of my expertise.</p>
                    </div>
                    <div className="glass-panel rounded-3xl px-6 sm:px-10 py-3 sm:py-4 shadow-glass">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="glass-card rounded-2xl p-6 border border-white space-y-3">
                                <h3 className="font-heading text-lg font-bold text-gray-900 flex items-center gap-2"><i className="fa-solid fa-certificate text-girlish-500"></i> Certifications</h3>
                                <ul className="space-y-3 text-sm">
                                    <li className="flex items-start gap-3"><i className="fa-solid fa-award text-amber-500 mt-1"></i><div><span className="font-bold text-gray-800">AWS Certified Solutions Architect – Associate</span><p className="text-xs text-gray-600">Amazon Web Services</p></div></li>
                                    <li className="flex items-start gap-3"><i className="fa-solid fa-award text-amber-500 mt-1"></i><div><span className="font-bold text-gray-800">AWS Certified Developer – Associate</span><p className="text-xs text-gray-600">Amazon Web Services</p></div></li>
                                </ul>
                            </div>                            
                            <div className="glass-card rounded-2xl p-6 border border-white space-y-3">
                                
                                <h3 className="font-heading text-lg font-bold text-gray-900 flex items-center gap-2"><i className="fa-solid fa-graduation-cap text-girlish-500"></i> Education & Honors</h3>
                                <ul className="space-y-3 text-sm">
                                    <li className="flex items-start gap-3"><i className="fa-solid fa-school text-blue-500 mt-1"></i><div><span className="font-bold text-gray-800">B.Tech, Computer Science & Engineering</span><p className="text-xs text-gray-600">National Institute of Technology, Delhi (2017 - 2021)</p></div></li>
                                    <li className="flex items-start gap-3"><i className="fa-solid fa-star text-blue-500 mt-1"></i><div><span className="font-bold text-gray-800">Class 12th Board (PCM) & Class 10th Board</span><p className="text-xs text-gray-600">Completed with Distinction</p></div></li>
                                </ul>
                            </div>
                            <div className="glass-card rounded-2xl p-6 border border-white space-y-3">
                                <h3 className="font-heading text-lg font-bold text-gray-900 flex items-center gap-2"><i className="fa-solid fa-trophy text-girlish-500"></i> Achievements & Awards</h3>
                                <ul className="space-y-3 text-sm">
                                    <li className="flex items-start gap-3"><i className="fa-solid fa-star text-amber-500 mt-1"></i><div><span className="font-bold text-gray-800">Top 5% Performer Rating</span><p className="text-xs text-gray-600">Consistently rated at Cognizant.</p></div></li>
                                    <li className="flex items-start gap-3"><i className="fa-solid fa-lightbulb text-amber-500 mt-1"></i><div><span className="font-bold text-gray-800">Hackathon Winner</span><p className="text-xs text-gray-600">Won multiple internal hackathons for AI/ML solutions.</p></div></li>
                                    <li className="flex items-start gap-3"><i className="fa-brands fa-medium text-amber-500 mt-1"></i><div><span className="font-bold text-gray-800">Technical Author</span><p className="text-xs text-gray-600">Published articles on GenAI on Medium.</p></div></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section> */}

                

                <section id="testimonials" className="scroll-mt-28 space-y-3">
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-girlish-100 text-girlish-700 font-bold text-xs uppercase tracking-wider">
                            <i className="fa-solid fa-comments"></i> Endorsements
                        </div>
                        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-gray-900">Client Testimonials & Peer Reviews</h2>
                        <p className="text-gray-600 text-sm">Feedback from founders, product leads, and engineering peers.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* 1. Yogesh Mukhi - Digibudding & Quick Gifting */}
                        <div className="glass-card rounded-3xl px-6 sm:px-8 py-4 sm:py-5 border border-white space-y-3 flex flex-col justify-between">
                            <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <img
                                        src={yogesh}
                                        alt="Yogesh Mukhi"
                                        className="w-12 h-12 rounded-full object-cover border-2 border-girlish-300 shadow-md shrink-0"
                                    />
                                    <div>
                                        <h4 className="font-heading font-bold text-gray-900">Yogesh Mukhi</h4>
                                        <p className="text-xs text-gray-600 font-semibold">Founder, Digibudding & Quick Gifting</p>
                                    </div>
                                </div>
                                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic">
                                    "Omprakash transformed our customer experience with Amazon Connect for complaint handling and ticket creation, while building GCP and Vertex AI-powered NLQ APIs for effortless customer ordering and vendor order and stock management."
                                </p>
                            </div>
                        </div>

                        {/* 2. Keshav Kumar - Taxtron Advisory */}
                        <div className="glass-card rounded-3xl px-6 sm:px-8 py-4 sm:py-5 border border-white space-y-3 flex flex-col justify-between">
                            <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <img
                                        src={keshav}
                                        alt="Keshav Kumar"
                                        className="w-12 h-12 rounded-full object-cover border-2 border-girlish-300 shadow-md shrink-0"
                                    />
                                    <div>
                                        <h4 className="font-heading font-bold text-gray-900">Keshav Kumar</h4>
                                        <p className="text-xs text-gray-600 font-semibold">Founder, Taxtron Advisory</p>
                                    </div>
                                </div>
                                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic">
                                    "Omprakash built a crisp single-page web presence that clearly communicates what Taxtron Advisory stands for, and delivered LLM-powered tools that streamline tax queries, GST filing workflows, and company registration."
                                </p>
                            </div>
                        </div>

                        {/* 3. Kunduru Srikanth Reddy - Quantum Strides (QPlus) */}
                        <div className="glass-card rounded-3xl px-6 sm:px-8 py-4 sm:py-5 border border-white space-y-3 flex flex-col justify-between">
                            <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <img
                                        src="https://i.pravatar.cc/96?u=srikanth-reddy"
                                        alt="Kunduru Srikanth Reddy"
                                        className="w-12 h-12 rounded-full object-cover border-2 border-girlish-300 shadow-md shrink-0"
                                    />
                                    <div>
                                        <h4 className="font-heading font-bold text-gray-900">Kunduru Srikanth Reddy</h4>
                                        <p className="text-xs text-gray-600 font-semibold">DevOps, Quantum Strides</p>
                                    </div>
                                </div>
                                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic">
                                    "Collaborating with Omprakash on QPlus was seamless—from LLM-powered APIs and the automated data ingestion pipeline to the Selenium regression test suite that cut manual testing from 50 hours down to 1 hour."
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
                <ContactSection copyToClipboard={copyToClipboard} />
                
            </main>

            <footer className="relative z-10 border-t border-girlish-200 py-8 bg-white/70 backdrop-blur-md text-center text-xs text-gray-600">
                <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="font-heading font-bold text-gray-900">Omprakash Gupta © 2026 | Generative AI & Cloud Architect | Amazon Connect & Contact Center Automation Specialist | Building Agentic Solutions, Serverless Backends & Scalable Full-Stack Products</span>
                    <div className="flex items-center gap-4 text-girlish-700 font-semibold">
                        <a href="#hero" className="hover:underline">Back to top ↑</a>
                    </div>
                </div>
            </footer>

            {/* Chatbot */}
            <div id="chatbotContainer" className="fixed bottom-6 right-6 z-50">
                <button id="chatbotToggle" onClick={toggleChatbot} className="w-14 h-14 rounded-full bg-gradient-to-tr from-girlish-600 to-pink-500 text-white shadow-3d-pink flex items-center justify-center text-2xl hover:scale-110 transition-transform">
                    <i className="fa-solid fa-robot"></i>
                </button>

                {chatbotOpen && (
                    <div id="chatbotWindow" className="absolute bottom-16 right-0 w-[90vw] sm:w-[360px] h-[480px] glass-panel rounded-3xl shadow-2xl border border-white flex flex-col overflow-hidden">
                        <div className="bg-gradient-to-r from-girlish-600 to-pink-500 p-4 text-white flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-sm">
                                    <i className="fa-solid fa-sparkles"></i>
                                </div>
                                <div>
                                    <h4 className="font-heading font-bold text-sm">Omprakash AI Assistant</h4>
                                    <p className="text-[10px] text-pink-100">Ask me anything about Om's resume!</p>
                                </div>
                            </div>
                            <button onClick={toggleChatbot} className="text-white hover:text-pink-200 text-lg">
                                <i className="fa-solid fa-xmark"></i>
                            </button>
                        </div>

                        <div id="chatMessages" ref={chatMessagesRef} className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
                            {chatMessages.map((msg, index) => (
                                <div key={index} className={msg.sender === 'user'
                                    ? 'bg-girlish-600 text-white p-3 rounded-2xl ml-auto max-w-[85%] text-xs shadow-sm'
                                    : 'bg-white/80 p-3 rounded-2xl border border-girlish-100 max-w-[85%] text-gray-800 shadow-sm'}>
                                    {msg.text}
                                </div>
                            ))}
                        </div>

                        <div className="p-2 border-t border-girlish-100 bg-white/40 flex flex-wrap gap-1">
                            <button onClick={() => askQuickQuestion('Tell me about your RAG architecture?')} className="text-[10px] bg-white px-2 py-1 rounded-full border border-girlish-200 text-girlish-800 font-semibold hover:bg-girlish-50">RAG Setup?</button>
                            <button onClick={() => askQuickQuestion('What is your expected CTC & notice period?')} className="text-[10px] bg-white px-2 py-1 rounded-full border border-girlish-200 text-girlish-800 font-semibold hover:bg-girlish-50">CTC & Notice?</button>
                            <button onClick={() => askQuickQuestion('What is your current work at Shyftlabs?')} className="text-[10px] bg-white px-2 py-1 rounded-full border border-girlish-200 text-girlish-800 font-semibold hover:bg-girlish-50">Shyftlabs Role?</button>
                        </div>

                        <div className="p-3 bg-white/80 border-t border-girlish-200 flex gap-2">
                            <input id="chatInput" type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)} onKeyPress={handleChatKeyPress} placeholder="Ask about Omprakash..." className="flex-1 px-3 py-2 rounded-xl bg-gray-50 border border-girlish-200 text-xs focus:outline-none focus:border-girlish-500" />
                            <button onClick={sendChatMessage} className="w-9 h-9 rounded-xl bg-girlish-600 text-white flex items-center justify-center text-xs shadow-md">
                                <i className="fa-solid fa-paper-plane"></i>
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Detail Modal */}
            {isDetailModalOpen && modalData && (
                <div id="detailModal" className="fixed inset-0 z-50 glass-panel bg-black/40 flex items-center justify-center p-4">
                    <div className="glass-card bg-white/95 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-5 border border-white max-h-[90vh] overflow-y-auto shadow-2xl relative">
                        <button onClick={closeModal} className="absolute top-6 right-6 w-9 h-9 rounded-full bg-girlish-100 text-girlish-700 flex items-center justify-center text-base hover:bg-girlish-200">
                            <i className="fa-solid fa-xmark"></i>
                        </button>

                        <div className="space-y-1">
                            <span id="modalCategory" className="text-[10px] font-bold text-girlish-600 bg-girlish-100 px-3 py-1 rounded-full uppercase tracking-wider">{modalData.category}</span>
                            <h3 id="modalTitle" className="font-heading text-2xl font-black text-gray-900 mt-2">{modalData.title}</h3>
                            <p id="modalSubtitle" className="text-xs text-girlish-700 font-bold">{modalData.subtitle}</p>
                        </div>

                        <div className="space-y-3 text-xs sm:text-sm text-gray-700">
                            <div className="bg-girlish-50/80 p-4 rounded-2xl border border-girlish-100 space-y-1">
                                <h4 className="font-bold text-girlish-800 text-xs uppercase tracking-wider">Overview</h4>
                                <p id="modalOverview" className="leading-relaxed">{modalData.overview}</p>
                            </div>

                            <div className="bg-white p-4 rounded-2xl border border-gray-200 space-y-1">
                                <h4 className="font-bold text-gray-900 text-xs uppercase tracking-wider">Impact & Architecture</h4>
                                <p id="modalImpact" className="leading-relaxed">{'impact' in modalData ? modalData.impact : ''}</p>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Technologies & Resources</h4>
                            <div id="modalTags" className="flex flex-wrap gap-2">
                                {modalData.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1 rounded-full bg-pink-100 text-pink-800 text-xs font-semibold border border-pink-200">{tag}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Toast Notification */}
            {toast.show && (
                <div id="toast" className="fixed bottom-6 left-6 z-50 glass-panel bg-girlish-600 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center gap-2">
                    <i className="fa-solid fa-circle-check"></i>
                    <span id="toastMsg">{toast.msg}</span>
                </div>
            )}
        </div>
    );
}

export default App;
