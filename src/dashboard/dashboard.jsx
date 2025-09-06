import React from 'react';
import { useState } from 'react';
import './Dashboard.css';
import './build-bot.css'
import ChatbotModal from './build-bot';

// Import icons from react-icons
import { 
    FiMessageSquare, FiFileText, FiTrendingUp, FiSearch, 
    FiFilter, FiPlay, FiPause, FiEdit2, FiMoreVertical, FiPlus, 
    FiUploadCloud, FiBarChart2, FiSettings, FiSun, FiActivity, FiClock 
} from 'react-icons/fi';
import { BsRobot } from 'react-icons/bs'; // Corrected: Added BsRobot for the bot icon

// --- Data (In a real app, this would come from an API) ---

const statsData = [
    { title: 'Total Conversations', value: '2,373', change: '+12%', icon: <FiMessageSquare /> },
    { title: 'Active Chatbots', value: '3', change: '+1', icon: <BsRobot /> }, // Corrected
    { title: 'Documents Processed', value: '35', change: '+5', icon: <FiFileText /> },
    { title: 'Response Rate', value: '98.2%', change: '+0.8%', icon: <FiTrendingUp /> },
];

const chatbotsData = [
    { name: 'Customer Support Bot', conversations: 1247, documents: 15, lastActivity: '2 minutes ago', status: 'active' },
    { name: 'Product FAQ Bot', conversations: 892, documents: 8, lastActivity: '1 hour ago', status: 'active' },
    { name: 'HR Assistant', conversations: 234, documents: 12, lastActivity: '3 days ago', status: 'paused' },
];

const recentActivityData = [
    { icon: <FiMessageSquare />, title: 'New conversation started', subtitle: 'Customer Support Bot', time: '2 min ago' },
    { icon: <FiFileText />, title: 'Document processed', subtitle: 'Product FAQ Bot', time: '1 hour ago' },
    { icon: <FiSettings />, title: 'Settings updated', subtitle: 'HR Assistant', time: '3 hours ago' },
];

const quickActionsData = [
    { icon: <FiPlus />, text: 'Create New Chatbot' },
    { icon: <FiUploadCloud />, text: 'Upload Documents' },
    { icon: <FiBarChart2 />, text: 'View Analytics' },
    { icon: <FiSettings />, text: 'Account Settings' },
];


// --- Sub-Components ---

const Header = () => (
    <header className="dashboard-header">
        <div className="logo-section">
            <img src='/LOGO2.png' className='logoImage'/>
            
        </div>
        <div className="user-section">
            <button className="theme-toggle"><FiSun /></button>
            <div className="user-profile">
                <span className="user-initials">U</span>
                <span className="user-name">User</span>
            </div>
        </div>
    </header>
);

const StatsCard = ({ title, value, change, icon }) => (
    <div className="stats-card">
        <div className="card-content">
            <p className="card-title">{title}</p>
            <h3 className="card-value">{value}</h3>
            <p className="card-change positive">{change} from last month</p>
        </div>
        <div className="card-icon-wrapper">
            {icon}
        </div>
    </div>
);

const ChatbotItem = ({ name, conversations, documents, lastActivity, status }) => (
    <div className="chatbot-item">
        <div className="chatbot-icon-wrapper"><BsRobot /></div> {/* Corrected */}
        <div className="chatbot-details">
            <p className="chatbot-name">{name}</p>
            <div className="chatbot-stats">
                <span><FiMessageSquare /> {conversations} conversations</span>
                <span><FiFileText /> {documents} documents</span>
                <span><FiClock /> {lastActivity}</span>
            </div>
        </div>
        <div className="chatbot-status-actions">
            <span className={`status-badge ${status}`}>{status}</span>
            <button className="action-btn">{status === 'active' ? <FiPause /> : <FiPlay />}</button>
            <button className="action-btn"><FiEdit2 /></button>
            <button className="action-btn"><FiMoreVertical /></button>
        </div>
    </div>
);

const ActivityItem = ({ icon, title, subtitle, time }) => (
    <div className="activity-item">
        <div className="activity-icon-wrapper">{icon}</div>
        <div className="activity-details">
            <p className="activity-title">{title}</p>
            <p className="activity-subtitle">{subtitle} • {time}</p>
        </div>
    </div>
);

const QuickAction = ({ icon, text }) => (
    <a href="#" className="quick-action-item">
        <div className="quick-action-icon-wrapper">{icon}</div>
        <span>{text}</span>
    </a>
);


// --- Main Dashboard Component ---

const Dashboard = () => {

    const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCreate = ({ chatbotName, file }) => {
    console.log("Chatbot name:", chatbotName);
    console.log("Uploaded file:", file);
    // here you can send data to backend
  };

    return (
        <div className="dashboard-container">
            <Header />
            <main className="dashboard-main">
                <section className="welcome-section">
                    <h1>Welcome back, User!</h1>
                    <p>Here's what's happening with your chatbots today.</p>
                </section>

                <section className="stats-grid">
                    {statsData.map((stat, index) => (
                        <StatsCard key={index} {...stat} />
                    ))}
                </section>

                <div className="content-grid">
                    <section className="main-content">
                        <div className="chatbot-list-header">
                            <div>
                                <h2>Your Chatbots</h2>
                                <p>Manage and monitor your AI assistants</p>
                            </div>
                            
                            <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
                            <FiPlus /> New Chatbot
                            </button>

                             <ChatbotModal
                                    isOpen={isModalOpen}
                                    onClose={() => setIsModalOpen(false)}
                                    onCreate={handleCreate}
                             />
                        </div>
                        <div className="list-controls">
                            <div className="search-bar">
                                <FiSearch />
                                <input type="text" placeholder="Search chatbots..." />
                            </div>
                            <button className="btn-secondary"><FiFilter /> Filter</button>
                        </div>
                        <div className="chatbot-list">
                            {chatbotsData.map((bot, index) => (
                                <ChatbotItem key={index} {...bot} />
                            ))}
                        </div>
                    </section>

                    <aside className="sidebar">
                        <div className="sidebar-widget">
                            <h3>Recent Activity</h3>
                            <div className="activity-feed">
                                {recentActivityData.map((activity, index) => (
                                    <ActivityItem key={index} {...activity} />
                                ))}
                            </div>
                        </div>
                        <div className="sidebar-widget">
                            <h3>Quick Actions</h3>
                            <div className="quick-actions-list">
                                {quickActionsData.map((action, index) => (
                                    <QuickAction key={index} {...action} />
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;