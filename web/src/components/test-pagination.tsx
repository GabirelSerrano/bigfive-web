'use client';

import { Button } from '@nextui-org/button';
import { Progress } from '@nextui-org/progress';
import { Card, CardBody } from '@nextui-org/card';
import { Chip } from '@nextui-org/react';
import { useTranslations } from 'next-intl';
import { formatTimer } from '@/lib/helpers';

interface TestPaginationProps {
  currentPage: number;
  totalPages: number;
  currentQuestionIndex: number;
  totalQuestions: number;
  answeredQuestions: number;
  timeElapsed: number;
  onNext: () => void;
  onPrevious: () => void;
  onSubmit?: () => void;
  nextDisabled?: boolean;
  prevDisabled?: boolean;
  isLoading?: boolean;
  isTestComplete?: boolean;
  nextText?: string;
  prevText?: string;
  submitText?: string;
}

export const TestPagination = ({
  currentPage,
  totalPages,
  currentQuestionIndex,
  totalQuestions,
  answeredQuestions,
  timeElapsed,
  onNext,
  onPrevious,
  onSubmit,
  nextDisabled = false,
  prevDisabled = false,
  isLoading = false,
  isTestComplete = false,
  nextText,
  prevText,
  submitText
}: TestPaginationProps) => {
  const t = useTranslations('test');
  
  const progress = Math.round((answeredQuestions / totalQuestions) * 100);
  const questionsRemaining = totalQuestions - answeredQuestions;

  return (
    <div className="space-y-4">
      {/* Progress Section */}
      <Card>
        <CardBody className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">
                {t('progress', { 
                  current: answeredQuestions, 
                  total: totalQuestions 
                }) || `${answeredQuestions} / ${totalQuestions}`}
              </span>
              <Chip size="sm" color="primary" variant="flat">
                {progress}%
              </Chip>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-default-600">
              <span>{formatTimer(timeElapsed)}</span>
              {questionsRemaining > 0 && (
                <Chip size="sm" color="warning" variant="flat">
                  {questionsRemaining} {t('remaining') || 'remaining'}
                </Chip>
              )}
            </div>
          </div>
          
          <Progress
            aria-label="Test progress"
            value={progress}
            className="w-full"
            color="secondary"
            size="lg"
            showValueLabel={false}
          />
          
          <div className="flex items-center justify-between text-xs text-default-500">
            <span>
              {t('page', { current: currentPage, total: totalPages }) || 
               `Page ${currentPage} of ${totalPages}`}
            </span>
            <span>
              {t('question', { current: currentQuestionIndex + 1, total: totalQuestions }) ||
               `Question ${currentQuestionIndex + 1} of ${totalQuestions}`}
            </span>
          </div>
        </CardBody>
      </Card>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between gap-4">
        <Button
          color="primary"
          variant="bordered"
          isDisabled={prevDisabled || isLoading}
          onClick={onPrevious}
          className="min-w-24"
        >
          {prevText || t('back') || 'Back'}
        </Button>

        <div className="flex gap-2">
          {!isTestComplete ? (
            <Button
              color="primary"
              isDisabled={nextDisabled || isLoading}
              onClick={onNext}
              className="min-w-24"
            >
              {nextText || t('next') || 'Next'}
            </Button>
          ) : (
            <Button
              color="secondary"
              onClick={onSubmit}
              isDisabled={isLoading}
              isLoading={isLoading}
              className="min-w-32"
            >
              {submitText || t('seeResults') || 'See Results'}
            </Button>
          )}
        </div>
      </div>

      {/* Completion Status */}
      {isTestComplete && (
        <Card className="bg-success/10 border-success/20">
          <CardBody className="text-center">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-success">
                {t('testComplete') || 'Test Complete!'}
              </h3>
              <p className="text-sm text-success-600">
                {t('testCompleteDescription') || 
                 'You have answered all questions. Click "See Results" to view your personality profile.'}
              </p>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
};
