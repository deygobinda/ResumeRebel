import { Link, Link2, Link2Icon } from 'lucide-react'
import React from 'react'

const ProjectsPreview = ({ resumeInfo }) => {
    return (
        <div className='mt-6'>
            <h2 className='text-center font-bold text-sm mb-2'
                style={{
                    color: resumeInfo?.themeColor
                }}>Projects</h2>
            <hr style={{
                borderColor: resumeInfo?.themeColor
            }} />
            {resumeInfo?.projects?.map((project, index) => (
                <div key={index} className='my-5'>
                    <div className='flex justify-between'>
                        <h2 className='text-sm font-bold'
                            style={{
                                color: resumeInfo?.themeColor
                            }}>{project?.projectName}</h2>
                        {project?.projectUrl && (
                            <p className='text-xs text-blue-600 my-1 flex items-center gap-1'>
                                <a href={project?.projectUrl} target="_blank" rel="noopener noreferrer">
                                    <span className='underline' style={{
                                        color: resumeInfo?.themeColor}}>Link</span>
                                </a>
                            </p>
                        )}
                    </div>
                    <h2 className='flex justify-between text-xs'>
                        <span>{project?.technologies}</span>
                        <span>{project?.startDate} to {project?.endDate}</span>
                    </h2>

                    <p className='text-xs my-2'>{project?.description}</p>
                </div>
            ))}
        </div>
    )
}

export default ProjectsPreview
