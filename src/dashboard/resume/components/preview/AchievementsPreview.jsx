import React from 'react'

const AchievementsPreview = ({ resumeInfo }) => {
    return (
        <div className='mt-6'>
            <h2 className='text-center font-bold text-sm mb-2'
                style={{
                    color: resumeInfo?.themeColor
                }}>Achievements & Awards</h2>
            <hr style={{
                borderColor: resumeInfo?.themeColor
            }} />
            {resumeInfo?.achievements?.map((achievement, index) => (
                <div key={index} className='my-5'>
                    <h2 className='text-sm font-bold'
                        style={{
                            color: resumeInfo?.themeColor
                        }}>{achievement?.title}</h2>
                    <p className='text-xs my-2'>{achievement?.description}</p>
                </div>
            ))}
        </div>
    )
}

export default AchievementsPreview
