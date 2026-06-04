"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Bookmark, BookmarkCheck, CheckCircle2, ChevronRight, Eye, PencilLine, Sparkles } from "lucide-react";
import { subjects } from "@/data/subjects";
import { useLearning } from "@/components/providers/learning-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { SubjectKey } from "@/types/bank-exam";

type SubjectPageProps = {
  subjectKey: SubjectKey;
  initialTopicSlug?: string;
};

function topicId(subjectKey: string, topicSlug: string) {
  return `${subjectKey}:${topicSlug}`;
}

type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  topic: string;
  difficulty: string;
};

export function SubjectPage({ subjectKey, initialTopicSlug }: SubjectPageProps) {
  const subject = subjects.find((entry) => entry.key === subjectKey) ?? subjects[0];
  const { progress, hydrated, toggleBookmark, toggleComplete, toggleRevision, updateReadingProgress, saveNote, recordAttempt } =
    useLearning();
  const [practiceMode, setPracticeMode] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [revealedAnswer, setRevealedAnswer] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [score, setScore] = useState({ correct: 0, wrong: 0 });
  const [mistakeCounts, setMistakeCounts] = useState<Record<string, number>>({});

  const defaultTopic = subject.topics.find((topic) => topic.slug === initialTopicSlug) ?? subject.topics[0];
  const activeTopic = defaultTopic;
  const topicSelected = Boolean(initialTopicSlug);

  const activeTopicId = topicId(subject.key, activeTopic.slug);
  const quizQuestions = useMemo<QuizQuestion[]>(() => {
    const structuredQuestions = activeTopic.studyContent?.topicTest;

    if (structuredQuestions?.length) {
      return structuredQuestions.map((item, index) => ({
        id: `${activeTopicId}:quiz:${index + 1}`,
        question: item.question,
        options: item.options,
        answerIndex: Math.max(0, item.options.findIndex((option) => option === item.correctAnswer)),
        explanation: item.detailedExplanation,
        topic: item.topic,
        difficulty: item.difficulty,
      }));
    }

    return activeTopic.practiceQuestions.map((item, index) => ({
      id: item.id,
      question: item.question,
      options: item.options,
      answerIndex: item.answerIndex,
      explanation: item.explanation,
      topic: activeTopic.title,
      difficulty: index < 5 ? "Easy" : "Medium",
    }));
  }, [activeTopic, activeTopicId]);

  useEffect(() => {
    setPracticeMode(false);
    setCurrentQuestionIndex(0);
    setSelectedAnswer("");
    setRevealedAnswer(false);
    setQuizFinished(false);
    setScore({ correct: 0, wrong: 0 });
    setMistakeCounts({});
  }, [activeTopic.slug]);

  const isCompleted = progress.completedTopicIds.includes(activeTopicId);
  const isBookmarked = progress.bookmarkedTopicIds.includes(activeTopicId);
  const isRevision = progress.revisionTopicIds.includes(activeTopicId);
  const noteValue = progress.notesByTopic[activeTopicId] ?? "";
  const readingProgress = progress.readingProgressByTopic[activeTopicId] ?? 0;
  const completedCount = subject.topics.filter((topic) => progress.completedTopicIds.includes(topicId(subject.key, topic.slug))).length;
  const percent = Math.round((completedCount / subject.topics.length) * 100);
  const hasRichContent = Boolean(activeTopic.studyContent);
  const currentQuestion = quizQuestions[currentQuestionIndex];
  const totalQuestions = quizQuestions.length;
  const attemptedQuestions = score.correct + score.wrong;
  const accuracy = attemptedQuestions > 0 ? Math.round((score.correct / attemptedQuestions) * 100) : 0;
  const progressPercent = totalQuestions > 0 ? Math.round(((quizFinished ? totalQuestions : currentQuestionIndex) / totalQuestions) * 100) : 0;
  const weakAreas = Object.entries(mistakeCounts)
    .sort(([, left], [, right]) => right - left)
    .slice(0, 3)
    .map(([topic]) => topic);
  const recommendedTopics =
    weakAreas.length > 0
      ? weakAreas
      : hasRichContent
        ? activeTopic.studyContent?.importantConcepts.slice(0, 3).map((item) => item.concept) ?? [activeTopic.title]
        : [activeTopic.title];

  const resetPracticeSession = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer("");
    setRevealedAnswer(false);
    setQuizFinished(false);
    setScore({ correct: 0, wrong: 0 });
    setMistakeCounts({});
  };

  const handleSubmitQuestion = async () => {
    if (!currentQuestion || selectedAnswer === "") return;

    const selectedIndex = Number(selectedAnswer);
    const isCorrect = selectedIndex === currentQuestion.answerIndex;

    await recordAttempt({
      questionId: currentQuestion.id,
      selectedAnswer,
      isCorrect,
    });

    setScore((current) => ({
      correct: current.correct + (isCorrect ? 1 : 0),
      wrong: current.wrong + (isCorrect ? 0 : 1),
    }));

    if (!isCorrect) {
      setMistakeCounts((current) => ({
        ...current,
        [currentQuestion.topic]: (current[currentQuestion.topic] ?? 0) + 1,
      }));
    }

    setRevealedAnswer(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex >= totalQuestions - 1) {
      setQuizFinished(true);
      return;
    }

    setCurrentQuestionIndex((current) => current + 1);
    setSelectedAnswer("");
    setRevealedAnswer(false);
  };

  return (
    <main className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-border bg-white/90 p-4 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="transition-colors hover:text-slate-900">
            Home
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href={`/${subject.key}`} className="transition-colors hover:text-slate-900">
            {subject.title}
          </Link>
          {topicSelected ? (
            <>
              <ChevronRight className="h-4 w-4" />
              <Link
                href={`/${subject.key}?topic=${activeTopic.slug}`}
                className="font-medium text-slate-900 transition-colors hover:text-primary"
              >
                {activeTopic.title}
              </Link>
            </>
          ) : null}
        </div>

        <div className="mt-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="gap-2">
              <Sparkles className="h-3.5 w-3.5" />
              {subject.title}
            </Badge>
            <Badge variant="outline">{subject.topics.length} topics</Badge>
            <Badge variant="success">{hydrated ? "Progress saved locally" : "Loading progress..."}</Badge>
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{subject.title}</h1>
          <p className="mt-2 max-w-4xl text-slate-600">{subject.description}</p>
        </div>
      </div>

      {!topicSelected ? (
        <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {subject.topics.map((topic) => {
            const itemId = topicId(subject.key, topic.slug);
            const completed = progress.completedTopicIds.includes(itemId);

            return (
              <Card key={topic.slug} className="border-slate-200 shadow-sm transition-transform hover:-translate-y-0.5">
                <CardHeader>
                  <Badge className="w-fit bg-blue-50 text-blue-700">{subject.title}</Badge>
                  <CardTitle className="text-xl">{topic.title}</CardTitle>
                  <CardDescription>{topic.overview}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <span>{completed ? "Completed" : "Not completed yet"}</span>
                    <span>{completed ? "100%" : "0%"}</span>
                  </div>
                  <Progress value={completed ? 100 : 0} />
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <CheckCircle2 className={cn("h-4 w-4", completed ? "text-emerald-600" : "text-slate-400")} />
                    {completed ? "Saved in your study log" : "Open to start studying"}
                  </div>
                  <Button className="w-full" asChild>
                    <Link href={`${subject.route}?topic=${topic.slug}`}>Open topic</Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </section>
      ) : (
        <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_260px]">
          <section className="min-w-0 space-y-6">
            <Card className="border-blue-100 shadow-soft">
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="max-w-4xl">
                    <CardTitle className="text-2xl sm:text-3xl">{activeTopic.title}</CardTitle>
                    <CardDescription className="mt-1 text-base">{activeTopic.overview}</CardDescription>
                  </div>
                  <div className="grid w-full gap-2 sm:flex sm:w-auto sm:flex-wrap">
                    <Button
                      variant={isBookmarked ? "secondary" : "outline"}
                      className="w-full sm:w-auto"
                      onClick={() =>
                        toggleBookmark(activeTopicId, {
                          subjectKey: subject.key,
                          topicSlug: activeTopic.slug,
                          title: activeTopic.title,
                        })
                      }
                    >
                      {isBookmarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                      {isBookmarked ? "Bookmarked" : "Bookmark"}
                    </Button>
                    <Button
                      variant={isRevision ? "secondary" : "outline"}
                      className="w-full sm:w-auto"
                      onClick={() =>
                        toggleRevision(activeTopicId, {
                          subjectKey: subject.key,
                          topicSlug: activeTopic.slug,
                          title: activeTopic.title,
                        })
                      }
                    >
                      <Eye className="h-4 w-4" />
                      {isRevision ? "In revision list" : "Add to revision"}
                    </Button>
                    <Button
                      className="w-full sm:w-auto"
                      onClick={() =>
                        toggleComplete(activeTopicId, {
                          subjectKey: subject.key,
                          topicSlug: activeTopic.slug,
                          title: activeTopic.title,
                        })
                      }
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      {isCompleted ? "Mark incomplete" : "Mark completed"}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Subject progress</span>
                  <span className="font-medium text-slate-900">
                    {completedCount}/{subject.topics.length} topics
                  </span>
                </div>
                <Progress value={percent} />
                <p className="text-sm text-muted-foreground">{percent}% of this subject is completed.</p>
              </CardContent>
            </Card>

            {practiceMode ? (
              <Card className="border-blue-100 shadow-soft">
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <CardTitle className="text-2xl">Question Mode</CardTitle>
                      <CardDescription className="mt-1 text-base">
                        One question at a time with score, accuracy, and weak-area tracking.
                      </CardDescription>
                    </div>
                    <Badge variant="secondary">
                      {quizFinished ? "Completed" : `${currentQuestionIndex + 1}/${totalQuestions}`}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <span>
                      {quizFinished ? `Final score: ${score.correct}/${totalQuestions}` : `Question ${currentQuestionIndex + 1} of ${totalQuestions}`}
                    </span>
                    <span>Accuracy: {accuracy}%</span>
                  </div>
                  <Progress value={quizFinished ? 100 : progressPercent} />

                  {quizFinished ? (
                    <div className="space-y-5">
                      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        <div className="rounded-3xl border border-border bg-white p-4">
                          <p className="text-sm text-muted-foreground">Total Questions</p>
                          <p className="mt-2 text-3xl font-semibold text-slate-900">{totalQuestions}</p>
                        </div>
                        <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-4">
                          <p className="text-sm text-emerald-700">Correct Answers</p>
                          <p className="mt-2 text-3xl font-semibold text-emerald-900">{score.correct}</p>
                        </div>
                        <div className="rounded-3xl border border-rose-100 bg-rose-50 p-4">
                          <p className="text-sm text-rose-700">Wrong Answers</p>
                          <p className="mt-2 text-3xl font-semibold text-rose-900">{score.wrong}</p>
                        </div>
                        <div className="rounded-3xl border border-blue-100 bg-blue-50 p-4">
                          <p className="text-sm text-blue-700">Accuracy</p>
                          <p className="mt-2 text-3xl font-semibold text-blue-900">{accuracy}%</p>
                        </div>
                      </div>

                      <div className="grid gap-4 lg:grid-cols-2">
                        <div className="rounded-3xl border border-border bg-white p-5">
                          <h3 className="text-lg font-semibold text-slate-900">Weak Areas</h3>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {weakAreas.length > 0 ? (
                              weakAreas.map((item) => (
                                <Badge key={item} variant="outline">
                                  {item}
                                </Badge>
                              ))
                            ) : (
                              <p className="text-sm text-slate-600">No weak areas detected. Great job.</p>
                            )}
                          </div>
                        </div>
                        <div className="rounded-3xl border border-border bg-white p-5">
                          <h3 className="text-lg font-semibold text-slate-900">Recommended Revision Topics</h3>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {recommendedTopics.map((item) => (
                              <Badge key={item} variant="secondary">
                                {item}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col gap-3 sm:flex-row">
                        <Button
                          onClick={() => {
                            resetPracticeSession();
                            setPracticeMode(true);
                          }}
                        >
                          Restart Practice
                        </Button>
                        <Button variant="outline" onClick={() => setPracticeMode(false)}>
                          Back to Theory
                        </Button>
                      </div>
                    </div>
                  ) : currentQuestion ? (
                    <div className="rounded-3xl border border-border bg-slate-50 p-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-medium text-blue-700">
                            Question {currentQuestionIndex + 1} of {totalQuestions}
                          </p>
                          <h3 className="mt-1 text-xl font-semibold text-slate-900">{currentQuestion.question}</h3>
                        </div>
                        <Badge variant="outline">{currentQuestion.difficulty}</Badge>
                      </div>

                      <div className="mt-4 grid gap-2 md:grid-cols-2">
                        {currentQuestion.options.map((option, optionIndex) => {
                          const optionValue = String(optionIndex);
                          const isSelected = selectedAnswer === optionValue;
                          const isCorrect = revealedAnswer && optionIndex === currentQuestion.answerIndex;
                          const isWrongChoice = revealedAnswer && isSelected && optionIndex !== currentQuestion.answerIndex;

                          return (
                            <button
                              key={option}
                              type="button"
                              disabled={revealedAnswer}
                              onClick={() => setSelectedAnswer(optionValue)}
                              className={cn(
                                "rounded-2xl border px-4 py-3 text-left text-sm transition-colors",
                                isSelected ? "border-primary bg-blue-50 text-slate-900" : "border-border bg-white text-slate-700",
                                isCorrect ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "",
                                isWrongChoice ? "border-rose-200 bg-rose-50 text-rose-800" : "",
                              )}
                            >
                              {String.fromCharCode(65 + optionIndex)}. {option}
                            </button>
                          );
                        })}
                      </div>

                      {revealedAnswer ? (
                        <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50 p-4 text-sm text-slate-700">
                          <p className="font-medium text-slate-900">
                            Correct Answer: {String.fromCharCode(65 + currentQuestion.answerIndex)}.{" "}
                            {currentQuestion.options[currentQuestion.answerIndex]}
                          </p>
                          <p className="mt-1">{currentQuestion.explanation}</p>
                        </div>
                      ) : null}

                      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm text-muted-foreground">
                          Select one option, submit it, and then move to the next question.
                        </p>
                        <div className="flex flex-col gap-2 sm:flex-row">
                          <Button variant="outline" onClick={resetPracticeSession}>
                            Restart
                          </Button>
                          <Button type="button" onClick={revealedAnswer ? handleNextQuestion : handleSubmitQuestion} disabled={!revealedAnswer && selectedAnswer === ""}>
                            {revealedAnswer ? (currentQuestionIndex >= totalQuestions - 1 ? "Finish Test" : "Next Question") : "Submit"}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </CardContent>
              </Card>
            ) : (
              <>
                {hasRichContent ? (
                  <Card>
                    <CardHeader>
                      <CardTitle>Topic Information</CardTitle>
                      <CardDescription>Snapshot of the topic for quick orientation.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                      <div className="rounded-2xl border border-border bg-white p-4">
                        <p className="text-sm text-muted-foreground">Title</p>
                        <p className="mt-2 font-semibold text-slate-900">{activeTopic.studyContent?.topicInformation.title}</p>
                      </div>
                      <div className="rounded-2xl border border-border bg-white p-4 md:col-span-2">
                        <p className="text-sm text-muted-foreground">Description</p>
                        <p className="mt-2 text-sm text-slate-700">{activeTopic.studyContent?.topicInformation.description}</p>
                      </div>
                      <div className="rounded-2xl border border-border bg-white p-4">
                        <p className="text-sm text-muted-foreground">Difficulty</p>
                        <p className="mt-2 font-semibold text-slate-900">{activeTopic.studyContent?.topicInformation.difficultyLevel}</p>
                        <p className="mt-2 text-sm text-muted-foreground">{activeTopic.studyContent?.topicInformation.estimatedStudyTime}</p>
                      </div>
                    </CardContent>
                  </Card>
                ) : null}

                <Card>
                  <CardHeader>
                    <CardTitle>Theory Section</CardTitle>
                    <CardDescription>Beginner-friendly notes arranged for quick revision.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {hasRichContent
                      ? activeTopic.studyContent?.theorySection.map((item, index) => (
                          <div key={index} className="rounded-2xl border border-border bg-white p-4 text-sm text-slate-700">
                            <p className="text-base font-semibold text-slate-900">{item.heading}</p>
                            <p className="mt-2">{item.explanation}</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {item.examples.map((example) => (
                                <Badge key={example} variant="outline">
                                  {example}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        ))
                      : activeTopic.theoryNotes.map((item, index) => (
                          <div key={index} className="rounded-2xl border border-border bg-white p-4 text-sm text-slate-700">
                            {item}
                          </div>
                        ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Quick Notes</CardTitle>
                    <CardDescription>Fast revision points you can scan before the exam.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {(activeTopic.studyContent?.quickRevisionNotes ?? activeTopic.revisionNotes).map((note, index) => (
                      <div key={index} className="rounded-2xl border border-border bg-white p-4 text-sm text-slate-700">
                        {note}
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {hasRichContent ? (
                  <Card>
                    <CardHeader>
                      <CardTitle>Common Mistakes</CardTitle>
                      <CardDescription>Errors to avoid while solving Number System questions.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {activeTopic.studyContent?.commonMistakes.map((item, index) => (
                        <div key={index} className="rounded-2xl border border-border bg-white p-4 text-sm text-slate-700">
                          <p className="font-medium text-slate-900">{item.mistake}</p>
                          <p className="mt-1">{item.howToAvoid}</p>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                ) : (
                  <Card>
                    <CardHeader>
                      <CardTitle>Important Points</CardTitle>
                      <CardDescription>The key ideas that usually matter most in exams.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {activeTopic.importantPoints.map((item, index) => (
                        <div key={index} className="rounded-2xl border border-border bg-white p-4 text-sm text-slate-700">
                          {item}
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}

                <Card>
                  <CardHeader>
                    <CardTitle>Shortcut Tricks</CardTitle>
                    <CardDescription>Fast approaches to save time during practice and tests.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {hasRichContent
                      ? activeTopic.studyContent?.shortcutTricks.map((item, index) => (
                          <div key={index} className="rounded-2xl border border-border bg-white p-4 text-sm text-slate-700">
                            <p className="font-medium text-slate-900">{item.trick}</p>
                            <p className="mt-1">{item.explanation}</p>
                            <p className="mt-2 text-slate-600">Example: {item.example}</p>
                            <p className="mt-1 text-blue-700">Tip: {item.timeSavingTip}</p>
                          </div>
                        ))
                      : activeTopic.examTricks.map((item, index) => (
                          <div key={index} className="rounded-2xl border border-border bg-white p-4 text-sm text-slate-700">
                            {item}
                          </div>
                        ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Formula Box</CardTitle>
                    <CardDescription>Keep the quick rules at hand for revision.</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-3 md:grid-cols-2">
                    {activeTopic.formulaBox.map((formula, index) => (
                      <div key={index} className="rounded-2xl border border-blue-100 bg-blue-50 p-4 text-sm text-slate-700">
                        {formula}
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Previous Year Questions</CardTitle>
                    <CardDescription>Common exam patterns to keep in mind while revising.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {hasRichContent
                      ? activeTopic.studyContent?.previousYearQuestions.map((item, index) => (
                          <div key={index} className="rounded-2xl border border-border bg-white p-4 text-sm text-slate-700">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className="font-medium text-slate-900">
                                {index + 1}. {item.question}
                              </p>
                              <Badge variant="outline">{item.difficulty}</Badge>
                            </div>
                            <div className="mt-3 grid gap-2 md:grid-cols-2">
                              {item.options.map((option) => (
                                <div key={option} className="rounded-xl border border-border bg-slate-50 px-3 py-2 text-xs text-slate-700">
                                  {option}
                                </div>
                              ))}
                            </div>
                            <p className="mt-3 text-sm font-medium text-slate-900">Answer: {item.correctAnswer}</p>
                            <p className="mt-1 text-sm text-slate-600">{item.detailedExplanation}</p>
                          </div>
                        ))
                      : activeTopic.previousYearQuestions.map((question, index) => (
                          <div key={index} className="rounded-2xl border border-border bg-white p-4 text-sm text-slate-700">
                            {question}
                          </div>
                        ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Start Practice</CardTitle>
                    <CardDescription>Launch the one-question-at-a-time quiz and track your score.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button
                      className="w-full sm:w-auto"
                      onClick={() => {
                        resetPracticeSession();
                        setPracticeMode(true);
                      }}
                    >
                      Start Practice
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Detailed Solutions</CardTitle>
                    <CardDescription>Follow the step-by-step approach for revision.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {activeTopic.detailedSolutions.map((solution, index) => (
                      <div key={index} className="rounded-2xl border border-border bg-white p-4 text-sm text-slate-700">
                        {solution}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </>
            )}
          </section>

          <aside className="h-fit space-y-4 xl:sticky xl:top-24">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Topic progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Progress value={isCompleted ? 100 : 35} />
                <p className="text-sm text-muted-foreground">{isCompleted ? "Completed" : "In progress"} for this topic.</p>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className={cn("h-4 w-4", isCompleted ? "text-emerald-600" : "text-slate-400")} />
                  {isCompleted ? "Saved to your study log" : "Tap complete when you finish"}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Revision status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Badge variant={isRevision ? "success" : "outline"}>{isRevision ? "In revision list" : "Not flagged yet"}</Badge>
                <p className="text-sm text-muted-foreground">
                  Bookmarked topics and revision topics help you return to the right material quickly.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick notes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Textarea
                  value={noteValue}
                  onChange={(event) =>
                    saveNote(activeTopicId, event.target.value, {
                      subjectKey: subject.key,
                      topicSlug: activeTopic.slug,
                      title: activeTopic.title,
                    })
                  }
                  placeholder="Write short revision notes..."
                />
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() =>
                      saveNote(activeTopicId, "", {
                        subjectKey: subject.key,
                        topicSlug: activeTopic.slug,
                        title: activeTopic.title,
                      })
                    }
                  >
                    <PencilLine className="h-4 w-4" />
                    Clear
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Reading progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={readingProgress}
                  onChange={(event) =>
                    updateReadingProgress(activeTopicId, Number(event.target.value), {
                      subjectKey: subject.key,
                      topicSlug: activeTopic.slug,
                      title: activeTopic.title,
                    })
                  }
                  className="w-full accent-blue-600"
                />
                <div className="flex items-center justify-between text-sm text-slate-700">
                  <span>Reading progress</span>
                  <span>{readingProgress}%</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Use this slider to capture how far through the lesson you have read.
                </p>
              </CardContent>
            </Card>
          </aside>
        </div>
      )}
    </main>
  );
}
