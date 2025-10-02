import React from 'react';

//1 ts

//2 html

//3 css o scss

interface ResultProps {
    value: number;
}

const Result: React.FC<ResultProps> = ({ value }) => {
    return (
        <div>
            <h2>Result: {value}</h2>
        </div>
    );
};

export default Result;