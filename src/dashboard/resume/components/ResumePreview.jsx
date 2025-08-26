import { ResumeInfoContext } from '@/context/ResumeInfoContext'
import React, { useContext } from 'react'
import PersonalDetailedPreview from './preview/PersonalDetailedPreview'
import SummaryPreview from './preview/SummaryPreview'
import ExpriencePrivew from './preview/ExpriencePrivew'
import EducationalPreview from './preview/EducationalPreview'
import ProjectsPreview from './preview/ProjectsPreview'
import SkillsPreview from './preview/SkillsPreview'
import AchievementsPreview from './preview/AchievementsPreview'

const ResumePreview = () => {
  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext)
  return (
    <div className='shadow-lg h-full p-14 border-t-[20px]'
      style={{
        borderColor: resumeInfo?.themeColor
      }}>
      <PersonalDetailedPreview resumInfo={resumeInfo} />
      <SummaryPreview resumeInfo={resumeInfo} />
      <ExpriencePrivew resumeInfo={resumeInfo} />
      <EducationalPreview resumeInfo={resumeInfo} />
      <ProjectsPreview resumeInfo={resumeInfo} />
      <SkillsPreview resumeInfo={resumeInfo} />
      <AchievementsPreview resumeInfo={resumeInfo} />
    </div>
  )
}

export default ResumePreview
