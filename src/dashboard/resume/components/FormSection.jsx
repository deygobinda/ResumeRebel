import React, { useState } from 'react'
import PersonalDetails from './from/PersonalDetails'
import { Button } from '@/components/ui/button'
import { ArrowLeft, ArrowRight, Home, LayoutGridIcon } from 'lucide-react'
import Summary from './from/Summary'
import Experience from './from/Experience'
import Education from './from/Education'
import Projects from './from/Projects'
import Skills from './from/Skills'
import Achievements from './from/Achievements'
import { Link, Navigate, useParams } from 'react-router-dom'
import ThemeColor from './ThemeColor'

function FormSection() {
  const [activeFormIndex, setActiveFormIndex] = useState(1);
  const [enableNext, setEnableNext] = useState(true);
  const { resumeId } = useParams();
  return (
    <div>
      <div className='flex justify-between items-center'>
        <div className='flex gap-5'>
          <Link to={"/dashboard"}>
            <Button><Home /></Button>
          </Link>
          <ThemeColor />

        </div>
        <div className='flex gap-2'>
          {activeFormIndex > 1
            && <Button size="sm"
              onClick={() => setActiveFormIndex(activeFormIndex - 1)}> <ArrowLeft /> </Button>}
          <Button
            disabled={!enableNext}
            className="flex gap-2" size="sm"
            onClick={() => setActiveFormIndex(activeFormIndex + 1)}
          > Next
            <ArrowRight /> </Button>
        </div>
      </div>
      {/* Personal Detail  */}
      {activeFormIndex == 1 ?
        <PersonalDetails enabledNext={(v) => setEnableNext(v)} />
        : activeFormIndex == 2 ?
          <Summary enabledNext={(v) => setEnableNext(v)} />
          : activeFormIndex == 3 ?
            <Experience enabledNext={(v) => setEnableNext(v)} />
            : activeFormIndex == 4 ?
              <Education enabledNext={(v) => setEnableNext(v)} />
              : activeFormIndex == 5 ?
                <Projects enabledNext={(v) => setEnableNext(v)} />
                : activeFormIndex == 6 ?
                  <Skills enabledNext={(v) => setEnableNext(v)} />
                  : activeFormIndex == 7 ?
                    <Achievements enabledNext={(v) => setEnableNext(v)} />
                    : activeFormIndex == 8 ?
                      <Navigate to={'/my-resume/' + resumeId + "/view"} />

                      : null
      }


      {/* Experience  */}

      {/* Educational Details  */}

      {/* Skills  */}

    </div>
  )
}

export default FormSection