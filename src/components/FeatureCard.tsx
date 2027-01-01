import React from 'react';
import { Text } from './Text';
import styles from '../styles/FeatureCard.module.css';

export type FeatureCardProps = {
  heading: string;
  text: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ heading, text }) => {
  return (
    <div className={styles['feature-card']}>
      <div className={styles.content}>
        <Text variant='h4'>{heading}</Text>
        <Text variant='p'>{text}</Text>
      </div>
    </div>
  );
}
