// import React from 'react';
// import styles from './Testing.module.css';
// import { FaBriefcase, FaUsers, FaCheckCircle, FaClipboardList } from 'react-icons/fa';
// import { PieChart, Pie, Cell } from 'recharts';
// import OrganizationNavbar from '../components/OrganizationNavbar';
// import Button from '../components/Button';

// const pieData = [
//   { name: 'Applied', value: 42, color: '#A084E8' },
//   { name: 'Hired', value: 33, color: '#387ADF' },
//   { name: 'Rejected', value: 8, color: '#FF5D5D' },
//   { name: 'Shortlisted', value: 17, color: '#F7E987' },
// ];

// const Dashboard = () => {
//   return (
//     <>
//       <div className={styles.wrapper}>
//         <OrganizationNavbar />
//         <div className={styles.container}>
//           <aside className={styles.sidebar}>
//             <h2 className={styles.logo}>EBM</h2>
//             <nav className={styles.menu}>
//               <ul>
//                 <li className={styles.active}>Overview</li>
//                 <li>Posted Events</li>
//                 <li>Applications</li>
//                 <li>Account Settings</li>
//               </ul>
//             </nav>
//           </aside>

//           <main className={styles.main}>
//             <h1 className={styles.heading}>Event Organizer Dashboard</h1>

//             <div className={styles.stats}>
//               <div className={styles.statBox}><FaBriefcase /> <span>12</span><p>Events Posted</p></div>
//               <div className={styles.statBox}><FaUsers /> <span>344</span><p>Total Applications</p></div>
//               <div className={styles.statBox}><FaCheckCircle /> <span>65</span><p>Accepted</p></div>
//               <div className={styles.statBox}><FaClipboardList /> <span>21</span><p>Shortlisted</p></div>
//             </div>

//             <div className={styles.content}>
//               <section className={styles.recentApps}>
//                 <h2>Recent Applications</h2>
//                 <p>Latest applicants for your events</p>
//                 <ul className={styles.applicationList}>
//                   {Array(5).fill(0).map((_, i) => (
//                     <li key={i}>
//                       <img src="https://via.placeholder.com/40" alt="user" />
//                       <div>
//                         <strong>Alex Rana</strong>
//                         <p>Applied for Food Fest 2025</p>
//                       </div>
//                       <span>2d ago</span>
//                       <a href="#">View</a>
//                     </li>
//                   ))}
//                 </ul>
//                 <Button>View All Applications</Button>
//               </section>

//               <section className={styles.jobPerformance}>
//                 <h2>Application Overview</h2>
//                 <p>Analyze your event application statuses</p>
//                 <PieChart width={250} height={250}>
//                   <Pie
//                     data={pieData}
//                     cx="50%"
//                     cy="50%"
//                     innerRadius={60}
//                     outerRadius={100}
//                     fill="#8884d8"
//                     paddingAngle={3}
//                     dataKey="value"
//                   >
//                     {pieData.map((entry, index) => (
//                       <Cell key={`cell-${index}`} fill={entry.color} />
//                     ))}
//                   </Pie>
//                 </PieChart>
//                 <div className={styles.legend}>
//                   {pieData.map((item) => (
//                     <div key={item.name}>
//                       <span style={{ backgroundColor: item.color }}></span>
//                       {item.name}
//                     </div>
//                   ))}
//                 </div>
//               </section>
//             </div>
//           </main>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Dashboard;
