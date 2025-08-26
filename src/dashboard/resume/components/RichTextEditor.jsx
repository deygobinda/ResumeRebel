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

const PROMPT = 'Based on the position title: {positionTitle}, generate 5-7 professional bullet points describing key responsibilities and achievements for this role. Format the response as a clean HTML unordered list using <ul> and <li> tags only. Do not include experience level, JSON formatting, or any other text - just the HTML list.'

function RichTextEditor({ onRichTextEditorChange, index, defaultValue }) {
  const [value, setValue] = useState(defaultValue || '');
  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext)
  const [loading, setLoading] = useState(false);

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
      console.log('Sending prompt:', prompt);

      const result = await AIChatSession.sendMessage(prompt);
      const resp = await result.response.text();
      console.log('AI Response:', resp);

      let description = "";

      // Clean up the response - remove any markdown formatting or extra text
      let cleanResp = resp.trim();

      // Check if response contains HTML ul/li tags
      if (cleanResp.includes('<ul>') && cleanResp.includes('<li>')) {
        description = cleanResp;
      } else {
        // If it's plain text bullet points, convert to HTML
        const lines = cleanResp.split('\n').filter(line => line.trim());
        const bulletPoints = lines.map(line => {
          // Remove common bullet point prefixes
          let cleanLine = line.replace(/^[\s]*[-*•]\s*/, '').trim();
          return cleanLine;
        }).filter(line => line.length > 0);

        if (bulletPoints.length > 0) {
          description = `<ul>${bulletPoints.map(bp => `<li>${bp}</li>`).join('')}</ul>`;
        } else {
          description = cleanResp;
        }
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
      toast('Experience generated successfully!');
    } catch (error) {
      console.error('Error generating experience:', error);
      toast('Error generating experience. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div>
      <div className='flex justify-between my-2'>
        <label className='text-xs'>Summary</label>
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
