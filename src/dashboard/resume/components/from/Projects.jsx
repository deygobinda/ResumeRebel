import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ResumeInfoContext } from '@/context/ResumeInfoContext'
import { LoaderCircle } from 'lucide-react'
import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import GlobalApi from '../../../../../services/GlobalApi'
import { toast } from 'sonner'

const Projects = ({ enabledNext }) => {
    const [loading, setLoading] = useState(false);
    const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext);
    const params = useParams();
    const [projectList, setProjectList] = useState([
        {
            projectName: '',
            technologies: '',
            projectUrl: '',
            startDate: '',
            endDate: '',
            description: ''
        }
    ])

    useEffect(() => {
        resumeInfo && setProjectList(resumeInfo?.projects || [
            {
                projectName: '',
                technologies: '',
                projectUrl: '',
                startDate: '',
                endDate: '',
                description: ''
            }
        ])
    }, [])

    const handleChange = (event, index) => {
        const newEntries = projectList.slice();
        const { name, value } = event.target;
        newEntries[index][name] = value;
        setProjectList(newEntries);
    }

    const AddNewProject = () => {
        setProjectList([...projectList,
        {
            projectName: '',
            technologies: '',
            projectUrl: '',
            startDate: '',
            endDate: '',
            description: ''
        }
        ])
    }

    const RemoveProject = () => {
        setProjectList(projectList => projectList.slice(0, -1))
    }

    const onSave = () => {
        setLoading(true)
        const data = {
            data: {
                projects: projectList.map(({ id, ...rest }) => rest)
            }
        }

        GlobalApi.UpdateResumeDetail(params.resumeId, data).then(resp => {
            setLoading(false)
            toast('Details updated !')
        }, (error) => {
            setLoading(false);
            toast('Server Error, Please try again!')
        })
    }

    useEffect(() => {
        setResumeInfo({
            ...resumeInfo,
            projects: projectList
        })
        // Enable next if we have at least one project with name
        if (enabledNext) {
            const hasValidProject = projectList.length > 0 &&
                projectList.some(project => project.projectName?.trim());
            enabledNext(hasValidProject);
        }
    }, [projectList, enabledNext])

    return (
        <div className='p-5 shadow-lg rounded-lg border-t-primary border-t-4 mt-10'>
            <h2 className='font-bold text-lg'>Projects</h2>
            <p>Add Your key projects and accomplishments</p>

            <div>
                {projectList.map((item, index) => (
                    <div key={index}>
                        <div className='grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg'>
                            <div className='col-span-2'>
                                <label>Project Name</label>
                                <Input name="projectName"
                                    onChange={(e) => handleChange(e, index)}
                                    defaultValue={item?.projectName}
                                />
                            </div>
                            <div>
                                <label>Technologies Used</label>
                                <Input name="technologies"
                                    onChange={(e) => handleChange(e, index)}
                                    defaultValue={item?.technologies}
                                    placeholder="e.g. React, Node.js, MongoDB"
                                />
                            </div>
                            <div>
                                <label>Project URL (Optional)</label>
                                <Input name="projectUrl"
                                    onChange={(e) => handleChange(e, index)}
                                    defaultValue={item?.projectUrl}
                                    placeholder="https://project-url.com"
                                />
                            </div>
                            <div>
                                <label>Start Date</label>
                                <Input type="date" name="startDate"
                                    onChange={(e) => handleChange(e, index)}
                                    defaultValue={item?.startDate} />
                            </div>
                            <div>
                                <label>End Date</label>
                                <Input type="date" name="endDate"
                                    onChange={(e) => handleChange(e, index)}
                                    defaultValue={item?.endDate} />
                            </div>
                            <div className='col-span-2'>
                                <label>Project Description</label>
                                <Textarea name="description"
                                    onChange={(e) => handleChange(e, index)}
                                    defaultValue={item?.description}
                                    placeholder="Describe your project, its features, and your role..."
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className='flex justify-between'>
                <div className='flex gap-2'>
                    <Button variant="outline" onClick={AddNewProject} className="text-primary"> + Add More Project</Button>
                    <Button variant="outline" onClick={RemoveProject} className="text-primary"> - Remove</Button>
                </div>
                <Button disabled={loading} onClick={() => onSave()}>
                    {loading ? <LoaderCircle className='animate-spin' /> : 'Save'}
                </Button>
            </div>
        </div>
    )
}

export default Projects
