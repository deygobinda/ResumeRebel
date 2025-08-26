import { Input } from '@/components/ui/input'
import React, { useContext, useState } from 'react'
import { Rating } from '@smastrom/react-rating'
import '@smastrom/react-rating/style.css'
import { Button } from '@/components/ui/button'
import { LoaderCircle } from 'lucide-react'
import { ResumeInfoContext } from '@/context/ResumeInfoContext'
import GlobalApi from '../../../../../services/GlobalApi'
import { useParams } from 'react-router-dom'
import { toast } from 'sonner'

const Skills = ({ enabledNext }) => {
  const { resumeId } = useParams()
  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext)
  const [loading, setLoading] = useState(false)

  const skillsList = resumeInfo?.skills || []

  const handleChange = (index, name, value) => {
    enabledNext(false)
    const updated = [...skillsList]
    updated[index][name] = value
    setResumeInfo(prev => ({ ...prev, skills: updated }))
  }

  // Effect to handle enabledNext
  React.useEffect(() => {
    if (enabledNext) {
      const hasValidSkills = skillsList.length > 0 &&
        skillsList.some(skill => skill.name?.trim());
      enabledNext(hasValidSkills);
    }
  }, [skillsList, enabledNext])

  const AddNewSkills = () => {
    const updated = [...skillsList, { name: '', rating: 0 }]
    setResumeInfo(prev => ({ ...prev, skills: updated }))
  }

  const RemoveSkills = () => {
    const updated = skillsList.slice(0, -1)
    setResumeInfo(prev => ({ ...prev, skills: updated }))
  }

  const onSave = () => {
    setLoading(true)
    const data = {
      data: {
        skills: skillsList.map(({ id, ...rest }) => rest)
      }
    }

    GlobalApi.UpdateResumeDetail(resumeId, data)
      .then(() => {
        setLoading(false)
        toast('Details updated !')
        enabledNext(true)
      })
      .catch(() => {
        setLoading(false)
        toast('Server Error, Try again!')
        enabledNext(false)
      })
  }

  return (
    <div className='p-5 shadow-lg rounded-lg border-t-primary border-t-4 mt-10'>
      <h2 className='font-bold text-lg'>Skills</h2>
      <p>Add Your top professional key skills</p>

      <div>
        {skillsList.map((item, index) => (
          <div
            key={index}
            className='flex justify-between mb-2 border rounded-lg p-3'
          >
            <div>
              <label className='text-xs'>Name</label>
              <Input
                className='w-full'
                value={item.name}
                onChange={e => handleChange(index, 'name', e.target.value)}
              />
            </div>

            <Rating
              style={{ maxWidth: 120 }}
              value={item.rating / 20}
              onChange={v => handleChange(index, 'rating', v * 20)}
            />
          </div>
        ))}
      </div>

      <div className='flex justify-between'>
        <div className='flex gap-2'>
          <Button variant='outline' onClick={AddNewSkills} className='text-primary'>
            + Add More Skill
          </Button>
          <Button variant='outline' onClick={RemoveSkills} className='text-primary'>
            - Remove
          </Button>
        </div>

        <Button disabled={loading} onClick={onSave}>
          {loading ? <LoaderCircle className='animate-spin' /> : 'Save'}
        </Button>
      </div>
    </div>
  )
}

export default Skills
