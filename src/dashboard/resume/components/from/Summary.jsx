import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import GlobalApi from '../../../../../services/GlobalApi'
import { Brain, LoaderCircle } from 'lucide-react';
import { toast } from 'sonner';
import { AIJSONSession } from '../../../../../services/AIModel';
import { ResumeInfoContext } from '@/context/ResumeInfoContext';

const prompt = "Job Title: {jobTitle}, generate professional summaries for 3 experience levels: Senior, Mid Level, and Fresher. Each summary should be 3-4 lines describing skills, achievements, and career focus. Return as JSON array with 'summary' and 'experience_level' fields."
function Summery({ enabledNext }) {
    const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext);
    const [summery, setSummery] = useState();
    const [loading, setLoading] = useState(false);
    const params = useParams();
    const [aiGeneratedSummeryList, setAiGenerateSummeryList] = useState([]);

    // Initialize summary from resumeInfo when component loads
    useEffect(() => {
        if (resumeInfo?.summery && !summery) {
            setSummery(resumeInfo.summery);
        }
    }, [resumeInfo]);

    useEffect(() => {
        if (summery) {
            setResumeInfo({
                ...resumeInfo,
                summery: summery
            });
        }
        // Enable next if summary is provided
        if (enabledNext) {
            enabledNext(summery && summery.trim().length > 0);
        }
    }, [summery, enabledNext])

    const GenerateSummeryFromAI = async () => {
        try {
            if (!resumeInfo?.jobTitle) {
                toast('Please add job title first');
                return;
            }

            setLoading(true);
            const PROMPT = prompt.replace('{jobTitle}', resumeInfo.jobTitle);
            console.log('Sending prompt:', PROMPT);

            const result = await AIJSONSession.sendMessage(PROMPT);
            const responseText = await result.response.text();
            console.log('AI Response:', responseText);

            let parsedData;
            try {
                parsedData = JSON.parse(responseText);
            } catch (parseError) {
                console.error('Failed to parse JSON response:', parseError);
                toast('Error parsing AI response. Please try again.');
                setLoading(false);
                return;
            }

            if (Array.isArray(parsedData)) {
                setAiGenerateSummeryList(parsedData);
                toast('Summaries generated successfully!');
            } else if (parsedData.summaries && Array.isArray(parsedData.summaries)) {
                setAiGenerateSummeryList(parsedData.summaries);
                toast('Summaries generated successfully!');
            } else {
                console.error('Unexpected AI response format:', parsedData);
                setAiGenerateSummeryList([]);
                toast('Unexpected response format. Please try again.');
            }
        } catch (error) {
            console.error('Error generating summaries:', error);
            toast('Error generating summaries. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    const onSave = (e) => {
        e.preventDefault();

        setLoading(true)
        const data = {
            data: {
                summery: summery
            }
        }
        GlobalApi.UpdateResumeDetail(params?.resumeId, data).then(resp => {
            setLoading(false);
            toast("Details updated")
        }, (error) => {
            setLoading(false);
        })
    }
    return (
        <div>
            <div className='p-5 shadow-lg rounded-lg border-t-primary border-t-4 mt-10'>
                <h2 className='font-bold text-lg'>Summary</h2>
                <p>Add Summary for your job title</p>

                <form className='mt-7' onSubmit={onSave}>
                    <div className='flex justify-between items-end'>
                        <label>Add Summary</label>
                        <Button variant="outline" onClick={() => GenerateSummeryFromAI()}
                            type="button" size="sm" className="border-primary text-primary flex gap-2">
                            <Brain className='h-4 w-4' />  Generate from AI</Button>
                    </div>
                    <Textarea className="mt-5" required
                        value={summery}
                        defaultValue={summery ? summery : resumeInfo?.summery}
                        onChange={(e) => setSummery(e.target.value)}
                    />
                    <div className='mt-2 flex justify-end'>
                        <Button type="submit"
                            disabled={loading}>
                            {loading ? <LoaderCircle className='animate-spin' /> : 'Save'}
                        </Button>
                    </div>
                </form>
            </div>


            {aiGeneratedSummeryList && <div className='my-5'>
                <h2 className='font-bold text-lg'>Suggestions</h2>
                {aiGeneratedSummeryList?.map((item, index) => (
                    <div key={index}
                        onClick={() => setSummery(item?.summary)}
                        className='p-5 shadow-lg my-4 rounded-lg cursor-pointer'>
                        <h2 className='font-bold my-1 text-primary'>Level: {item?.experience_level}</h2>
                        <p>{item?.summary}</p>
                    </div>
                ))}
            </div>}

        </div>
    )
}

export default Summery