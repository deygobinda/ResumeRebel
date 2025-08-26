import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ResumeInfoContext } from '@/context/ResumeInfoContext'
import { LoaderCircle } from 'lucide-react'
import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import GlobalApi from '../../../../../services/GlobalApi'
import { toast } from 'sonner'

const Achievements = ({ enabledNext }) => {
    const [loading, setLoading] = useState(false);
    const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext);
    const params = useParams();
    const [achievementList, setAchievementList] = useState([
        {
            title: '',
            description: ''
        }
    ])

    useEffect(() => {
        enabledNext(false)
        resumeInfo && setAchievementList(resumeInfo?.achievements || [
            {
                title: '',
                description: ''
            }
        ])
    }, [])

    const handleChange = (event, index) => {
        enabledNext(false)
        const newEntries = achievementList.slice();
        const { name, value } = event.target;
        newEntries[index][name] = value;
        setAchievementList(newEntries);
    }

    const AddNewAchievement = () => {
        setAchievementList([...achievementList,
        {
            title: '',
            description: ''
        }
        ])
    }

    const RemoveAchievement = () => {
        setAchievementList(achievementList => achievementList.slice(0, -1))
    }

    const onSave = () => {
        setLoading(true)
        const data = {
            data: {
                achievements: achievementList.map(({ id, ...rest }) => rest)
            }
        }

        GlobalApi.UpdateResumeDetail(params.resumeId, data).then(resp => {
            setLoading(false)
            toast('Details updated !')
            enabledNext(true)
        }, (error) => {
            setLoading(false);
            enabledNext(false)
            toast('Server Error, Please try again!')
        })
    }

    useEffect(() => {
        setResumeInfo({
            ...resumeInfo,
            achievements: achievementList
        })
        // Enable next - achievements are optional, so always enable next
        if (enabledNext) {
            enabledNext(true);
        }
    }, [achievementList, enabledNext])

    return (
        <div className='p-5 shadow-lg rounded-lg border-t-primary border-t-4 mt-10'>
            <h2 className='font-bold text-lg'>Achievements & Awards</h2>
            <p>Add Your notable achievements, awards, and recognitions</p>

            <div>
                {achievementList.map((item, index) => (
                    <div key={index}>
                        <div className='grid grid-cols-1 gap-3 border p-3 my-5 rounded-lg'>
                            <div>
                                <label>Achievement Title</label>
                                <Input name="title"
                                    onChange={(e) => handleChange(e, index)}
                                    defaultValue={item?.title}
                                    placeholder="e.g. Employee of the Month, Best Innovation Award"
                                />
                            </div>
                            <div>
                                <label>Description</label>
                                <Textarea name="description"
                                    onChange={(e) => handleChange(e, index)}
                                    defaultValue={item?.description}
                                    placeholder="Describe the achievement and its significance..."
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className='flex justify-between'>
                <div className='flex gap-2'>
                    <Button variant="outline" onClick={AddNewAchievement} className="text-primary"> + Add More Achievement</Button>
                    <Button variant="outline" onClick={RemoveAchievement} className="text-primary"> - Remove</Button>
                </div>
                <Button disabled={loading} onClick={() => onSave()}>
                    {loading ? <LoaderCircle className='animate-spin' /> : 'Save'}
                </Button>
            </div>
        </div>
    )
}

export default Achievements