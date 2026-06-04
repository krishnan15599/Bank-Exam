import type { TopicStudyContent } from "@/types/bank-exam";

import { studyContent as numberSystem } from "@/data/topics/quantitative-aptitude/number-system";
import { studyContent as simplification } from "@/data/topics/quantitative-aptitude/simplification";
import { studyContent as bodmas } from "@/data/topics/quantitative-aptitude/bodmas";
import { studyContent as approximation } from "@/data/topics/quantitative-aptitude/approximation";
import { studyContent as arithmetic } from "@/data/topics/quantitative-aptitude/arithmetic";
import { studyContent as percentage } from "@/data/topics/quantitative-aptitude/percentage";
import { studyContent as ratioAndProportion } from "@/data/topics/quantitative-aptitude/ratio-and-proportion";
import { studyContent as partnership } from "@/data/topics/quantitative-aptitude/partnership";
import { studyContent as average } from "@/data/topics/quantitative-aptitude/average";
import { studyContent as profitAndLoss } from "@/data/topics/quantitative-aptitude/profit-and-loss";
import { studyContent as simpleInterest } from "@/data/topics/quantitative-aptitude/simple-interest";
import { studyContent as compoundInterest } from "@/data/topics/quantitative-aptitude/compound-interest";
import { studyContent as timeAndWork } from "@/data/topics/quantitative-aptitude/time-and-work";
import { studyContent as pipesAndCisterns } from "@/data/topics/quantitative-aptitude/pipes-and-cisterns";
import { studyContent as timeSpeedDistance } from "@/data/topics/quantitative-aptitude/time-speed-distance";
import { studyContent as boatAndStream } from "@/data/topics/quantitative-aptitude/boat-and-stream";
import { studyContent as ages } from "@/data/topics/quantitative-aptitude/ages";
import { studyContent as mixturesAndAllegations } from "@/data/topics/quantitative-aptitude/mixtures-and-allegations";
import { studyContent as dataInterpretation } from "@/data/topics/quantitative-aptitude/data-interpretation";
import { studyContent as quadraticEquations } from "@/data/topics/quantitative-aptitude/quadratic-equations";
import { studyContent as missingNumberSeries } from "@/data/topics/quantitative-aptitude/missing-number-series";
import { studyContent as wrongNumberSeries } from "@/data/topics/quantitative-aptitude/wrong-number-series";
import { studyContent as alphabetSeries } from "@/data/topics/reasoning/alphabet-series";
import { studyContent as numberSeries } from "@/data/topics/reasoning/number-series";
import { studyContent as codingDecoding } from "@/data/topics/reasoning/coding-decoding";
import { studyContent as bloodRelations } from "@/data/topics/reasoning/blood-relations";
import { studyContent as directionSense } from "@/data/topics/reasoning/direction-sense";
import { studyContent as syllogism } from "@/data/topics/reasoning/syllogism";
import { studyContent as inputOutput } from "@/data/topics/reasoning/input-output";
import { studyContent as dataSufficiency } from "@/data/topics/reasoning/data-sufficiency";
import { studyContent as seatingArrangement } from "@/data/topics/reasoning/seating-arrangement";
import { studyContent as circularArrangement } from "@/data/topics/reasoning/circular-arrangement";
import { studyContent as floorBasedPuzzles } from "@/data/topics/reasoning/floor-based-puzzles";
import { studyContent as boxPuzzles } from "@/data/topics/reasoning/box-puzzles";
import { studyContent as monthDatePuzzles } from "@/data/topics/reasoning/month-date-puzzles";
import { studyContent as orderRanking } from "@/data/topics/reasoning/order-ranking";
import { studyContent as inequality } from "@/data/topics/reasoning/inequality";

const topicStudyRegistry: Record<string, TopicStudyContent> = {
  "quantitative-aptitude:number-system": numberSystem,
  "quantitative-aptitude:simplification": simplification,
  "quantitative-aptitude:bodmas": bodmas,
  "quantitative-aptitude:approximation": approximation,
  "quantitative-aptitude:arithmetic": arithmetic,
  "quantitative-aptitude:percentage": percentage,
  "quantitative-aptitude:ratio-and-proportion": ratioAndProportion,
  "quantitative-aptitude:partnership": partnership,
  "quantitative-aptitude:average": average,
  "quantitative-aptitude:profit-and-loss": profitAndLoss,
  "quantitative-aptitude:simple-interest": simpleInterest,
  "quantitative-aptitude:compound-interest": compoundInterest,
  "quantitative-aptitude:time-and-work": timeAndWork,
  "quantitative-aptitude:pipes-and-cisterns": pipesAndCisterns,
  "quantitative-aptitude:time-speed-distance": timeSpeedDistance,
  "quantitative-aptitude:boat-and-stream": boatAndStream,
  "quantitative-aptitude:ages": ages,
  "quantitative-aptitude:mixtures-and-allegations": mixturesAndAllegations,
  "quantitative-aptitude:data-interpretation": dataInterpretation,
  "quantitative-aptitude:quadratic-equations": quadraticEquations,
  "quantitative-aptitude:missing-number-series": missingNumberSeries,
  "quantitative-aptitude:wrong-number-series": wrongNumberSeries,
  "reasoning:alphabet-series": alphabetSeries,
  "reasoning:number-series": numberSeries,
  "reasoning:coding-decoding": codingDecoding,
  "reasoning:blood-relations": bloodRelations,
  "reasoning:direction-sense": directionSense,
  "reasoning:syllogism": syllogism,
  "reasoning:input-output": inputOutput,
  "reasoning:data-sufficiency": dataSufficiency,
  "reasoning:seating-arrangement": seatingArrangement,
  "reasoning:circular-arrangement": circularArrangement,
  "reasoning:floor-based-puzzles": floorBasedPuzzles,
  "reasoning:box-puzzles": boxPuzzles,
  "reasoning:month-date-puzzles": monthDatePuzzles,
  "reasoning:order-ranking": orderRanking,
  "reasoning:inequality": inequality,
};

export function getTopicStudyContent(subjectKey: string, topicSlug: string) {
  return topicStudyRegistry[`${subjectKey}:${topicSlug}`];
}
