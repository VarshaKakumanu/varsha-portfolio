/**
 * ResumeSection Component
 * Displays resume with download and preview options
 */

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { resumeContent } from "@/lib/content/resume";
import { RESUME_CONFIG } from "@/lib/constants";

export default function ResumeSection() {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = RESUME_CONFIG.downloadUrl;
    link.download = "Varsha_Kakumanu_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id='resume'
      className='py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900'>
      <div className='max-w-4xl mx-auto'>
        {/* Section Header */}
        <div className='text-center mb-12'>
          <h2 className='text-4xl font-bold text-gray-900 dark:text-white mb-4'>
            {resumeContent.title}
          </h2>
          <p className='text-lg text-gray-600 dark:text-gray-300 mb-2'>
            {resumeContent.description}
          </p>
          <p className='text-sm text-gray-500 dark:text-gray-400'>
            Last updated: {resumeContent.lastUpdated}
          </p>
        </div>

        {/* Resume Highlights */}
        <div className='bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-8'>
          <h3 className='text-2xl font-semibold text-gray-900 dark:text-white mb-2'>
            {resumeContent.sections.experience}
          </h3>
          <p className='text-lg text-blue-600 dark:text-blue-400 mb-6'>
            {resumeContent.sections.expertise}
          </p>

          <div className='mb-8'>
            <h4 className='text-lg font-semibold text-gray-900 dark:text-white mb-4'>
              Key Highlights:
            </h4>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
              {resumeContent.sections.highlights.map((highlight, index) => (
                <div
                  key={index}
                  className='flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg'>
                  <span className='text-blue-600 dark:text-blue-400 font-bold'>
                    ✓
                  </span>
                  <span className='text-gray-700 dark:text-gray-300'>
                    {highlight}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className='flex flex-col sm:flex-row gap-4 mt-8'>
            <Button
              onClick={handleDownload}
              className='flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors'>
              📥 {resumeContent.downloadButtonText}
            </Button>
            <Button
              onClick={() => setIsPreviewOpen(true)}
              variant='outline'
              className='flex-1 border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors'>
              👁️ {resumeContent.previewButtonText}
            </Button>
          </div>
        </div>

        {/* Additional Info */}
        <div className='bg-blue-50 dark:bg-gray-800 border-l-4 border-blue-600 p-6 rounded-lg'>
          <p className='text-gray-700 dark:text-gray-300'>
            <span className='font-semibold'>💡 Tip:</span> Download my resume to
            see detailed information about my projects, technical skills, and
            professional experience. Feel free to reach out if you'd like to
            discuss any opportunities!
          </p>
        </div>
      </div>

      {/* Resume Preview Dialog */}
      <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <DialogContent className='max-w-4xl max-h-[90vh] overflow-hidden flex flex-col'>
          <DialogHeader>
            <DialogTitle>Resume Preview</DialogTitle>
            <DialogDescription>
              View my resume below. Click the download button to save a copy.
            </DialogDescription>
          </DialogHeader>
          <div className='flex-1 overflow-auto'>
            <iframe
              src={RESUME_CONFIG.previewUrl}
              title='Resume Preview'
              className='w-full h-full min-h-[600px]'
              style={{ minHeight: "600px" }}
            />
          </div>
          <div className='flex gap-2 pt-4 border-t'>
            <Button
              onClick={handleDownload}
              className='flex-1 bg-blue-600 hover:bg-blue-700 text-white'>
              📥 Download Resume
            </Button>
            <Button
              onClick={() => setIsPreviewOpen(false)}
              variant='outline'
              className='flex-1'>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
