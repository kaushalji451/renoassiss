
import React, { useState } from 'react';
import ListCard from './ListCard';
import GridCard from './GridCard';

const SchoolCard = ({ school, index, viewMode }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);
    if (viewMode === 'list') {
        return (
            <ListCard school={school} index={index} isHovered={isHovered} setIsHovered={setIsHovered} setImageLoaded={setImageLoaded} imageLoaded={imageLoaded} />
        );
    }

    return (
        <GridCard school={school} index={index} isHovered={isHovered} setIsHovered={setIsHovered} setImageLoaded={setImageLoaded} imageLoaded={imageLoaded} />
    );
};
export default SchoolCard;