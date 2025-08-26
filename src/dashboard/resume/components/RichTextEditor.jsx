import { Button } from '@/components/ui/button';
import { ResumeInfoContext } from '@/context/ResumeInfoContext';
import { Brain, LoaderCircle } from 'lucide-react';
import React, { useContext, useState } from 'react'
import {
  BtnBold, BtnBulletList, BtnItalic, BtnLink,
  BtnNumberedList, BtnStrikeThrough, BtnStyles,
  BtnUnderline, Editor, EditorProvider, Separator, Toolbar
} from 'react-simple-wysiwyg'
import { AIChatSession } from '../../../../services/AIModel';
import { toast } from 'sonner';

const PROMPT = 'position titile: {positionTitle} , Depends on position title give me 5-7 bullet points for my experience in resume (Please do not add experince level and No JSON array) , (give me result in raw standard HTML <ul> list)'

function RichTextEditor({ onRichTextEditorChange, index, defaultValue }) {
  const [value, setValue] = useState(defaultValue || '');
  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext)
  const [loading, setLoading] = useState(false);

  // Sync defaultValue changes with local state
  React.useEffect(() => {
    setValue(defaultValue || '');
  }, [defaultValue]);

  const GenerateSummeryFromAI = async () => {
    try {
      if (!resumeInfo?.Experience[index]?.title) {
        toast('Please Add Position Title');
        return;
      }
      setLoading(true);

      const prompt = PROMPT.replace('{positionTitle}', resumeInfo.Experience[index].title);
      const result = await AIChatSession.sendMessage(prompt);

      const resp =  result.response.text();
      let description = "";

      try {
        // Try parsing as JSON first
        const parsed = await JSON.parse(resp);
        if (parsed?.bulletPoints) {
          description = `<ul>${parsed.bulletPoints.map(bp => `<li>${bp}</li>`).join("")}</ul>`;
        }
      } catch (err) {
        // If not JSON, assume it's already HTML
        description = resp;
      }

      setValue(description);

      // Notify parent component of the change
      if (onRichTextEditorChange) {
        onRichTextEditorChange(description);
      }

      const updatedExperience = [...resumeInfo.Experience];
      updatedExperience[index] = {
        ...updatedExperience[index],
        workSummery: description,
      };
      setResumeInfo({
        ...resumeInfo,
        Experience: updatedExperience,
      });

      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <div>
      <div className='flex justify-between my-2'>
        <label className='text-xs'>Summery</label>
        <Button
          variant="outline"
          size="sm"
          onClick={GenerateSummeryFromAI}
          disabled={loading}
          className="flex gap-2 border-primary text-primary"
        >
          {loading ? (
            <LoaderCircle className='animate-spin' />
          ) : (
            <>
              <Brain className='h-4 w-4' /> Generate from AI
            </>
          )}
        </Button>
      </div>
      <EditorProvider>
        <Editor
          value={value}
          onChange={(e) => {
            const newValue = e.target.value;
            setValue(newValue);
            if (onRichTextEditorChange) {
              onRichTextEditorChange(newValue);
            }
          }}
        >
          <Toolbar>
            <BtnBold />
            <BtnItalic />
            <BtnUnderline />
            <BtnStrikeThrough />
            <Separator />
            <BtnNumberedList />
            <BtnBulletList />
            <Separator />
            <BtnLink />
          </Toolbar>
        </Editor>
      </EditorProvider>
    </div>
  )
}

export default RichTextEditor;
