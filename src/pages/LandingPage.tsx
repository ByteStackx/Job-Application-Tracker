import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { FeaturesContainer } from '../containers/FeaturesContainer';
import styles from '../styles/LandingPage.module.css';
import Footer from '../components/Footer';

export const LandingPage = () => {
    const [features] = useState([
        { heading: 'Add Jobs Easily', text: 'Track applications with details like company, role, status, date applied, and notes.' },
        { heading: 'Update Anytime', text: 'Edit job information whenever you need.' },
        { heading: 'Delete with One Click', text: 'Remove old or irrelevant applications effortlessly.' },
        { heading: 'Filter by Status', text: 'Quickly narrow down your applications by job status.' },
        { heading: 'Sort by Date', text: 'View applications in ascending or descending order.' },
        { heading: 'Powerful Search', text: 'Search by company or role with results reflected in the URL for easy sharing.' }
    ]);

    return (
        <div className={styles.pageWrapper}>
            <Navbar links={[
                { label: 'Register', to: '/registration' },
                { label: 'Login', to: '/login' }
            ]} />

            <div className={styles.pageContent}>
                <div className={styles.headerSection}>
                    <h1 className={styles.title}>Welcome to the Job Application Tracker</h1>
                    <p className={styles.subtitle}>Track your job applications efficiently and effectively.</p>
                </div>

                <div className={styles.featuresGrid}>
                    <FeaturesContainer features={features} />
                </div>
            </div>
            <div className={styles.footer}>
                <Footer />
            </div>
        </div>
    );
};
